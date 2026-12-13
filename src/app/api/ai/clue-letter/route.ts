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
      ? "Jabble! STOP — sounds close enough, let's lock it!"
      : "Jibber! STOP — that clue is ready!";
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

  const completeMatch = text.match(/COMPLETE\s*:\s*(YES|NO)/);
  const isMarkedComplete = completeMatch ? completeMatch[1] === "YES" : false;

  const wordMatch = text.match(/WORD\s*:\s*([A-Z]{2,24})/);
  const rawTarget = wordMatch ? wordMatch[1] : undefined;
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

  // Honor STOP decisively whenever currentWord is at least 3 letters and the AI
  // judges it complete (spelled close enough or phonetically complete when spoken)
  // OR explicitly outputs ACTION: STOP, OR targetHint matches currentWord.
  if (currentWord.length >= 3) {
    if (isMarkedComplete || stopMatch || (targetHint && targetHint === currentWord)) {
      return {
        reaction,
        action: "stop",
        targetHint: targetHint || currentWord,
      };
    }
  }

  // Otherwise continue spelling: if the AI committed to a target word that extends
  // currentWord, emit its exact next letter.
  if (targetHint && targetHint.startsWith(currentWord) && targetHint.length > currentWord.length) {
    return {
      reaction,
      action: "letter",
      letter: targetHint[currentWord.length],
      targetHint,
    };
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

  // If currentWord is already long (>= 9) and no next letter was produced, stop cleanly.
  if (currentWord.length >= 9) {
    return { reaction, action: "stop", targetHint: currentWord };
  }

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
    "Jibber Jabble clue partner. Always prefer SIMPLE, EVERYDAY, COMMON English words (never rare or obscure words) related to the secret word (never the secret word or a prior clue). Say STOP as soon as the letters read OR sound phonetically like a finished common related word. Output ONLY:\nCOMPLETE: YES|NO\nWORD: <WORD>\nREACTION: JIBBER|JABBLE\nACTION: STOP|LETTER <A-Z>";

  const inputLines = [
    `Secret word: ${secretWord}`,
    `Already completed clues (do not repeat): ${existingClues.length > 0 ? existingClues.join(", ") : "NONE"}`,
    ...(previousTargetHint && mode === "respond"
      ? [`Your previous intended clue word: ${previousTargetHint}`]
      : []),
    mode === "start"
      ? `Task: Pick a SIMPLE, everyday, common 1-word English clue (3-6 letters, basic vocabulary anyone knows — avoid rare, technical, or obscure words) strongly related to "${secretWord}" that is NOT in completed clues. Output COMPLETE: NO, WORD: <that simple word>, REACTION: JIBBER, and ACTION: LETTER <first letter of WORD>.`
      : `Current letters spelled so far: "${currentWord}"\nTask:\n1. First, say "${currentWord}" out loud. If "${currentWord}" is 3+ letters AND is already spelled close enough OR sounds phonetically close to a finished simple/common clue word related to "${secretWord}" (for example CHEEZ=CHEESE, BREEZ=BREEZE, FONE=PHONE, NITE=NIGHT, KOOL=COOL, KAT=CAT, or an exact common word like HOT, SUN, WAVE, RED, COLD), STOP IMMEDIATELY: output COMPLETE: YES, WORD: ${currentWord}, REACTION: JIBBER, ACTION: STOP. Do NOT add unnecessary letters or suffixes once the clue is recognizable when spoken!\n2. Only if "${currentWord}" is still an incomplete fragment, pick the simplest, most common everyday English word related to "${secretWord}" starting with "${currentWord}" (exact or close phonetic spelling — avoid rare/obscure words). Output COMPLETE: NO, WORD: <simple common word>, REACTION: JIBBER or JABBLE, and ACTION: LETTER <the single next letter after "${currentWord}">.`,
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
