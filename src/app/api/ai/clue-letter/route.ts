import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import { callRuntimeAi } from "@/lib/ai-runtime";
import type { BotPersonaId } from "@/lib/word-engine";

export const dynamic = "force-dynamic";

const VALID_PERSONAS = new Set<BotPersonaId>(["classic", "detective", "poet", "chaos"]);

function sanitizeAlpha(raw: unknown, maxLen: number): string {
  if (typeof raw !== "string") return "";
  return raw.toUpperCase().replace(/[^A-Z]/g, "").slice(0, maxLen);
}

function buildBanter(
  persona: BotPersonaId,
  reaction: "jibber" | "jabble",
  action: "letter" | "stop"
): string {
  if (action === "stop") {
    if (persona === "detective") return "Jibber. STOP — solid clue locked!";
    if (persona === "poet") return "Jibber! STOP — a finished stanza!";
    if (persona === "chaos") return "STOP!! Mic drop on that clue!";
    return reaction === "jabble"
      ? "Jabble! STOP — let's lock this phonetic clue!"
      : "Jibber! STOP — that's a complete clue!";
  }
  if (reaction === "jabble") {
    if (persona === "detective") return "Jabble... intriguing phonetic twist! Steering with:";
    if (persona === "poet") return "Jabble?! A phonetic turn! Weaving:";
    if (persona === "chaos") return "JABBLE?! Wild spelling, I'm rolling with:";
    return "Jabble?! Steering phonetically with:";
  }
  if (persona === "detective") return "Jibber. I see the clue taking shape.";
  if (persona === "poet") return "Jibber! Our minds rhyme together.";
  if (persona === "chaos") return "JIBBER!! Big brain energy!";
  return "Jibber! I see where you're going!";
}

function parseClueLetterOutput(
  rawOutput: string,
  currentWord: string,
  secretWord: string,
  mode: "start" | "respond"
): {
  reaction: "jibber" | "jabble";
  action: "letter" | "stop";
  letter?: string;
  targetHint?: string;
} {
  const text = rawOutput.toUpperCase();

  const reactionMatch = text.match(/REACTION\s*:\s*(JIBBER|JABBLE)/);
  const reaction: "jibber" | "jabble" =
    reactionMatch && reactionMatch[1] === "JABBLE" ? "jabble" : "jibber";

  const wordMatch = text.match(/WORD\s*:\s*([A-Z]{2,24})/);
  const rawTarget = wordMatch ? wordMatch[1] : undefined;
  // Never adopt the secret word itself as a clue target
  const targetHint = rawTarget && rawTarget !== secretWord ? rawTarget : undefined;

  const stopMatch = Boolean(text.match(/ACTION\s*:\s*STOP\b/));
  const letterMatch = text.match(/ACTION\s*:\s*(?:LETTER\s+)?([A-Z])\b/);
  const explicitLetter = letterMatch ? letterMatch[1] : undefined;

  if (mode === "start") {
    const startLetter = targetHint ? targetHint[0] : explicitLetter || "S";
    return {
      reaction: "jibber",
      action: "letter",
      letter: startLetter,
      targetHint,
    };
  }

  // Primary rule: if the AI committed to a target clue word that extends currentWord,
  // ALWAYS emit the exact next letter of that word and NEVER stop prematurely.
  if (targetHint && targetHint.startsWith(currentWord) && targetHint.length > currentWord.length) {
    return {
      reaction,
      action: "letter",
      letter: targetHint[currentWord.length],
      targetHint,
    };
  }

  // Only allow STOP when the word is at least 3 letters AND either:
  // 1) the target word exactly matches currentWord (word is finished), OR
  // 2) the AI explicitly chose STOP without providing a longer extending word.
  if (currentWord.length >= 3) {
    if (targetHint && targetHint === currentWord) {
      return { reaction, action: "stop", targetHint };
    }
    if (stopMatch && !explicitLetter) {
      return { reaction, action: "stop", targetHint: currentWord };
    }
  }

  // If the AI provided an explicit next letter, use it.
  if (explicitLetter) {
    return {
      reaction,
      action: "letter",
      letter: explicitLetter,
      targetHint,
    };
  }

  // If currentWord is very long (>= 10) and no next letter was produced, stop cleanly.
  if (currentWord.length >= 10) {
    return { reaction, action: "stop", targetHint: currentWord };
  }

  // Last-resort phonetic vowel/consonant continuation
  const lastChar = currentWord[currentWord.length - 1] || "";
  const fallbackLetter = "AEIOU".includes(lastChar) ? "N" : "E";
  return { reaction: "jabble", action: "letter", letter: fallbackLetter, targetHint };
}

export async function POST(request: Request) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json(
      { error: "Sign in to use AI clue spelling.", code: "auth_required" },
      { status: 401 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const secretWord = sanitizeAlpha(body.secretWord, 32);
  if (!secretWord) {
    return NextResponse.json(
      { error: "Secret word is required for clue-building rounds.", code: "missing_secret_word" },
      { status: 400 }
    );
  }

  const currentWord = sanitizeAlpha(body.currentWord, 24);
  const previousTargetHint = sanitizeAlpha(body.previousTargetHint, 24);
  const existingClues = Array.isArray(body.existingClues)
    ? body.existingClues
        .map((c) => sanitizeAlpha(c, 24))
        .filter(Boolean)
        .slice(0, 3)
    : [];
  const mode: "start" | "respond" = body.mode === "start" ? "start" : "respond";
  const rawPersona = typeof body.persona === "string" ? (body.persona as BotPersonaId) : "classic";
  const persona: BotPersonaId = VALID_PERSONAS.has(rawPersona) ? rawPersona : "classic";

  // Keep instructions strictly <= 400 chars per runtime AI spec.
  const instructions =
    "Jibber Jabble clue partner. Pick ONE strong clue word strongly related to the secret word (never the secret word or an existing clue). WORD MUST start with the given prefix using exact English OR close phonetic spelling (e.g. FONE, KAT, KOOL, NITE). Only STOP when prefix is a complete 3+ letter clue word. Output ONLY:\nWORD: <WORD>\nREACTION: JIBBER|JABBLE\nACTION: LETTER <A-Z>|STOP";

  const inputLines = [
    `Secret word: ${secretWord}`,
    `Already completed clues (do not repeat): ${existingClues.length > 0 ? existingClues.join(", ") : "NONE"}`,
    ...(previousTargetHint && mode === "respond"
      ? [`Your previous intended clue word: ${previousTargetHint}`]
      : []),
    mode === "start"
      ? `Task: Pick a fresh, obvious 1-word clue (4-8 letters) strongly related to "${secretWord}" that is NOT in completed clues. Output WORD first, REACTION: JIBBER, and ACTION: LETTER <first letter of WORD>.`
      : `Current letters spelled so far: "${currentWord}"\nTask:\n1. Find the closest, most recognizable 1-word clue related to "${secretWord}" whose spelling starts with "${currentWord}" — either exact English spelling OR close phonetic spelling if the human spelled phonetically.\n2. Output WORD: <that full word starting with "${currentWord}">.\n3. If "${currentWord}" is ALREADY that complete, recognizable clue word (at least 3 letters), output ACTION: STOP. Otherwise output ACTION: LETTER <the single letter immediately after "${currentWord}" in WORD>. Do NOT stop on incomplete fragments.\n4. Output REACTION: JIBBER if you see a clear related word, or JABBLE if the spelling is unexpected.`,
  ];

  const aiResult = await callRuntimeAi({
    operation: "extract",
    input: inputLines.join("\n"),
    instructions,
    maxOutputTokens: 128,
    idempotencyKey: `clue:${session.user.id.slice(0, 24)}:${Date.now()}`,
  });

  if (!aiResult.ok) {
    return NextResponse.json(
      { error: aiResult.message, code: aiResult.code },
      { status: aiResult.status }
    );
  }

  const parsed = parseClueLetterOutput(aiResult.output, currentWord, secretWord, mode);
  const message =
    mode === "start" && parsed.letter
      ? `Jibber! Starting Clue ${existingClues.length + 1} with "${parsed.letter}"!`
      : buildBanter(persona, parsed.reaction, parsed.action);

  return NextResponse.json({
    reaction: parsed.reaction,
    action: parsed.action,
    letter: parsed.letter,
    targetHint: parsed.targetHint,
    message,
    source: "ai",
  });
}
