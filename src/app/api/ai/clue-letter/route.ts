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
    if (persona === "detective") return "Jibber. STOP — sufficient clue evidence!";
    if (persona === "poet") return "Jibber! STOP — a finished stanza!";
    if (persona === "chaos") return "STOP!! Mic drop on that clue!";
    return reaction === "jabble"
      ? "Jabble! STOP — let's lock this wild clue!"
      : "Jibber! STOP — that's a great clue!";
  }
  if (reaction === "jabble") {
    if (persona === "detective") return "Jabble... intriguing phonetic twist! Trying:";
    if (persona === "poet") return "Jabble?! A surrealist turn! Weaving:";
    if (persona === "chaos") return "JABBLE?! Chaotic spelling, I love it!";
    return "Jabble?! A little confused, steering with:";
  }
  if (persona === "detective") return "Jibber. I see the word taking shape.";
  if (persona === "poet") return "Jibber! Our minds rhyme together.";
  if (persona === "chaos") return "JIBBER!! Big brain energy!";
  return "Jibber! I see where you're going!";
}

function parseClueLetterOutput(
  rawOutput: string,
  currentWord: string,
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
  const targetHint = wordMatch ? wordMatch[1] : undefined;

  const stopMatch = text.match(/ACTION\s*:\s*STOP\b/);
  if (mode === "respond" && stopMatch && currentWord.length >= 2) {
    return { reaction, action: "stop", targetHint };
  }

  const letterMatch = text.match(/ACTION\s*:\s*(?:LETTER\s+)?([A-Z])\b/);
  if (letterMatch) {
    return { reaction, action: "letter", letter: letterMatch[1], targetHint };
  }

  // Fallback: derive next letter from targetHint if it extends currentWord
  if (targetHint && targetHint.startsWith(currentWord) && targetHint.length > currentWord.length) {
    return {
      reaction,
      action: "letter",
      letter: targetHint[currentWord.length],
      targetHint,
    };
  }

  // If targetHint equals currentWord and length >= 2, STOP
  if (mode === "respond" && targetHint && targetHint === currentWord && currentWord.length >= 2) {
    return { reaction, action: "stop", targetHint };
  }

  // Last-resort safe vowel/consonant
  const lastChar = currentWord[currentWord.length - 1] || "";
  const fallbackLetter = "AEIOU".includes(lastChar) ? "R" : "E";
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
  const existingClues = Array.isArray(body.existingClues)
    ? body.existingClues
        .map((c) => sanitizeAlpha(c, 24))
        .filter(Boolean)
        .slice(0, 3)
    : [];
  const mode: "start" | "respond" = body.mode === "start" ? "start" : "respond";
  const rawPersona = typeof body.persona === "string" ? (body.persona as BotPersonaId) : "classic";
  const persona: BotPersonaId = VALID_PERSONAS.has(rawPersona) ? rawPersona : "classic";

  const instructions =
    "You are a Jibber Jabble clue partner. Pick a single clue word related to the secret word (NEVER the secret word itself). Recognize BOTH exact English spellings AND phonetic spellings (e.g. FONE, KOOL, KAT, SKOOL, BREEZ). Reply ONLY with 3 lines:\nREACTION: JIBBER or JABBLE\nACTION: LETTER <A-Z> or STOP\nWORD: <target_word>";

  const inputLines = [
    `Secret word: ${secretWord}`,
    `Completed clues so far: ${existingClues.length > 0 ? existingClues.join(", ") : "NONE"}`,
    mode === "start"
      ? "Task: Choose the FIRST letter of a new clue word related to the secret word. Output ACTION: LETTER <A-Z>."
      : `Current clue letters so far: ${currentWord}\nTask: Figure out a related word (correctly spelled OR phonetically spelled) starting with "${currentWord}". If "${currentWord}" is already a complete, clear related clue (exact or phonetic), output ACTION: STOP. Otherwise output the next single letter. Say JIBBER if you understand the direction, or JABBLE if confused.`,
  ];

  const aiResult = await callRuntimeAi({
    operation: "extract",
    input: inputLines.join("\n"),
    instructions,
    maxOutputTokens: 96,
    idempotencyKey: `clue:${session.user.id.slice(0, 24)}:${Date.now()}`,
  });

  if (!aiResult.ok) {
    return NextResponse.json(
      { error: aiResult.message, code: aiResult.code },
      { status: aiResult.status }
    );
  }

  const parsed = parseClueLetterOutput(aiResult.output, currentWord, mode);
  const message =
    mode === "start" && parsed.letter
      ? `Jibber! I'll kick off this clue with "${parsed.letter}"!`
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
