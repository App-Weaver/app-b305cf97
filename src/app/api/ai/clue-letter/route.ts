import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import { runAiClueLetter, sanitizeAlpha } from "@/lib/ai-bot-logic";
import type { BotPersonaId } from "@/lib/word-engine";

export const dynamic = "force-dynamic";

const VALID_PERSONAS = new Set<BotPersonaId>(["classic", "detective", "poet", "chaos"]);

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

  const result = await runAiClueLetter({
    secretWord,
    currentWord,
    existingClues,
    mode,
    persona,
    userId: session.user.id,
  });

  if (!result.ok) {
    return NextResponse.json(
      { error: result.message, code: result.code },
      { status: result.status }
    );
  }

  return NextResponse.json({
    reaction: result.reaction,
    action: result.action,
    letter: result.letter,
    targetHint: result.targetHint,
    message: result.message,
    source: result.source,
  });
}
