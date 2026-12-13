import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import { callRuntimeAi } from "@/lib/ai-runtime";
import type { BotPersonaId } from "@/lib/word-engine";

export const dynamic = "force-dynamic";

const VALID_PERSONAS = new Set<BotPersonaId>(["classic", "detective", "poet", "chaos"]);

function sanitizeClue(raw: unknown): string {
  if (typeof raw !== "string") return "";
  return raw
    .toUpperCase()
    .replace(/[^A-Z0-9 -]/g, "")
    .trim()
    .slice(0, 32);
}

function buildGuessBanter(persona: BotPersonaId, word: string): string {
  if (persona === "detective") return `By deduction... Is it ${word}?`;
  if (persona === "poet") return `A whisper in the wind... Is it ${word}?`;
  if (persona === "chaos") return `Betting all my bolts: Is it ${word}?`;
  return `My circuits are tingling... Is it ${word}?`;
}

function parseGuessOutput(rawOutput: string): { guess: string; confidence: number } | null {
  const text = rawOutput.toUpperCase();
  const guessMatch = text.match(/GUESS\s*:\s*([A-Z][A-Z0-9 -]{0,28})/);
  const fallbackMatch = text.match(/\b([A-Z]{2,20})\b/);
  const rawGuess = (guessMatch ? guessMatch[1] : fallbackMatch ? fallbackMatch[1] : "")
    .replace(/\s+/g, " ")
    .trim();

  if (!rawGuess) return null;

  const confMatch = text.match(/CONFIDENCE\s*:\s*(\d{1,3})/);
  const rawConf = confMatch ? Number(confMatch[1]) : 82;
  const confidence = Math.max(15, Math.min(99, Number.isFinite(rawConf) ? rawConf : 82));

  return { guess: rawGuess, confidence };
}

export async function POST(request: Request) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json(
      { error: "Sign in to use AI word guessing.", code: "auth_required" },
      { status: 401 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const rawClues = Array.isArray(body.clues) ? body.clues : [];
  const clues = rawClues.map(sanitizeClue).filter(Boolean).slice(0, 3);
  if (clues.length < 3) {
    return NextResponse.json({ error: "All 3 clues are required." }, { status: 400 });
  }

  const rawPersona = typeof body.persona === "string" ? (body.persona as BotPersonaId) : "classic";
  const persona: BotPersonaId = VALID_PERSONAS.has(rawPersona) ? rawPersona : "classic";

  const instructions =
    "You are guessing the secret word in the party game Jibber Jabble from 3 clue words (clues may be exact or phonetically spelled). Identify the single most likely secret word. Reply ONLY with 2 lines:\nGUESS: <SINGLE_WORD>\nCONFIDENCE: <1-99>";

  const input = `Clue 1: ${clues[0]}\nClue 2: ${clues[1]}\nClue 3: ${clues[2]}\nWhat is the single most likely secret word?`;

  const aiResult = await callRuntimeAi({
    operation: "extract",
    input,
    instructions,
    maxOutputTokens: 64,
    idempotencyKey: `guess:${session.user.id.slice(0, 24)}:${Date.now()}`,
  });

  if (!aiResult.ok) {
    return NextResponse.json(
      { error: aiResult.message, code: aiResult.code },
      { status: aiResult.status }
    );
  }

  const parsed = parseGuessOutput(aiResult.output);
  if (!parsed) {
    return NextResponse.json(
      { error: "AI returned an unreadable guess. Try again or use offline mode.", code: "unavailable" },
      { status: 503 }
    );
  }

  return NextResponse.json({
    guess: parsed.guess,
    confidence: parsed.confidence,
    banter: buildGuessBanter(persona, parsed.guess),
    source: "ai",
  });
}
