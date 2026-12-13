import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import { ensureSchema, getSql, isDatabaseConfigured } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database is not configured.", setupRequired: true },
      { status: 503 }
    );
  }

  try {
    await ensureSchema();
    const sql = getSql();
    const games = await sql`
      SELECT id, app_seat, total_rounds, rounds_won, score, best_streak,
             persona, rounds_json, created_at
      FROM game_sessions
      WHERE user_id = ${session.user.id}
      ORDER BY created_at DESC
      LIMIT 30
    `;
    return NextResponse.json({ games });
  } catch (error) {
    console.error("Failed to list games:", error);
    return NextResponse.json({ error: "Failed to load games" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database is not configured.", setupRequired: true },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const appSeat = Math.max(1, Math.min(3, Math.trunc(Number(body.appSeat) || 3)));
    const totalRounds = Math.max(1, Math.min(30, Math.trunc(Number(body.totalRounds) || 6)));
    const roundsWon = Math.max(0, Math.min(totalRounds, Math.trunc(Number(body.roundsWon) || 0)));
    const score = Math.max(0, Math.min(100_000, Math.trunc(Number(body.score) || 0)));
    const bestStreak = Math.max(0, Math.min(totalRounds, Math.trunc(Number(body.bestStreak) || 0)));
    const persona =
      typeof body.persona === "string" && body.persona.length <= 32 ? body.persona : "classic";
    const rounds = Array.isArray(body.rounds) ? body.rounds.slice(0, 30) : [];

    await ensureSchema();
    const sql = getSql();
    const inserted = await sql`
      INSERT INTO game_sessions (
        user_id, app_seat, total_rounds, rounds_won, score, best_streak, persona, rounds_json
      )
      VALUES (
        ${session.user.id},
        ${appSeat},
        ${totalRounds},
        ${roundsWon},
        ${score},
        ${bestStreak},
        ${persona},
        ${JSON.stringify(rounds)}::jsonb
      )
      RETURNING id, app_seat, total_rounds, rounds_won, score, best_streak, persona, created_at
    `;

    return NextResponse.json({ game: inserted[0] }, { status: 201 });
  } catch (error) {
    console.error("Failed to save game session:", error);
    return NextResponse.json({ error: "Failed to save game" }, { status: 500 });
  }
}
