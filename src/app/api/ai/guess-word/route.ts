import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import { runAiGuessWord, sanitizeClueInput } from "@/lib/ai-bot-logic";
import type { BotPersonaId } from "@/lib/word-engine";

export const dynamic = "force-dynamic";

const VALID_PERSONAS = new Set<BotPersonaId>(["classic", "detective", "poet", "chaos"]);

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
  const clues = rawClues.map(sanitizeClueInput).filter(Boolean).slice(0, 3);
  if (clues.length < 3) {
    return NextResponse.json({ error: "All 3 clues are required." }, { status: 400 });
  }

  const rawPersona = typeof body.persona === "string" ? (body.persona as BotPersonaId) : "classic";
  const persona: BotPersonaId = VALID_PERSONAS.has(rawPersona) ? rawPersona : "classic";
  const difficulty = typeof body.difficulty === "string" ? body.difficulty.slice(0, 24) : undefined;

  const result = await runAiGuessWord({
    clues,
    persona,
    difficulty,
    userId: session.user.id,
  });

  if (!result.ok) {
    return NextResponse.json(
      { error: result.message, code: result.code },
      { status: result.status }
    );
  }

  return NextResponse.json({
    guess: result.guess,
    confidence: result.confidence,
    banter: result.banter,
    source: result.source,
  });
}
