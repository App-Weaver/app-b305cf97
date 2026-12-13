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
    const rows = await sql`
      SELECT user_id, display_name, total_xp, total_games, total_rounds_won,
             total_rounds_played, best_streak, unlocked_personas, trophies, updated_at
      FROM player_profiles
      WHERE user_id = ${session.user.id}
      LIMIT 1
    `;

    if (rows.length === 0) {
      const displayName = session.user.name || session.user.email || "Player";
      const inserted = await sql`
        INSERT INTO player_profiles (user_id, display_name)
        VALUES (${session.user.id}, ${displayName})
        ON CONFLICT (user_id) DO UPDATE SET updated_at = NOW()
        RETURNING user_id, display_name, total_xp, total_games, total_rounds_won,
                  total_rounds_played, best_streak, unlocked_personas, trophies, updated_at
      `;
      return NextResponse.json({ profile: inserted[0], user: session.user });
    }

    return NextResponse.json({ profile: rows[0], user: session.user });
  } catch (error) {
    console.error("Failed to fetch profile:", error);
    return NextResponse.json({ error: "Failed to load profile" }, { status: 500 });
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
    const totalXp = Math.max(0, Math.min(1_000_000, Number(body.totalXp) || 0));
    const totalGames = Math.max(0, Math.min(100_000, Number(body.totalGames) || 0));
    const totalRoundsWon = Math.max(0, Math.min(1_000_000, Number(body.totalRoundsWon) || 0));
    const totalRoundsPlayed = Math.max(0, Math.min(1_000_000, Number(body.totalRoundsPlayed) || 0));
    const bestStreak = Math.max(0, Math.min(1000, Number(body.bestStreak) || 0));
    const unlockedPersonas = Array.isArray(body.unlockedPersonas)
      ? body.unlockedPersonas.filter((p: unknown) => typeof p === "string").slice(0, 10)
      : ["classic"];
    const trophies = Array.isArray(body.trophies)
      ? body.trophies.filter((t: unknown) => typeof t === "string").slice(0, 30)
      : [];

    await ensureSchema();
    const sql = getSql();
    const displayName = session.user.name || session.user.email || "Player";

    const rows = await sql`
      INSERT INTO player_profiles (
        user_id, display_name, total_xp, total_games, total_rounds_won,
        total_rounds_played, best_streak, unlocked_personas, trophies, updated_at
      )
      VALUES (
        ${session.user.id},
        ${displayName},
        ${totalXp},
        ${totalGames},
        ${totalRoundsWon},
        ${totalRoundsPlayed},
        ${bestStreak},
        ${JSON.stringify(unlockedPersonas)}::jsonb,
        ${JSON.stringify(trophies)}::jsonb,
        NOW()
      )
      ON CONFLICT (user_id) DO UPDATE SET
        display_name = EXCLUDED.display_name,
        total_xp = GREATEST(player_profiles.total_xp, EXCLUDED.total_xp),
        total_games = GREATEST(player_profiles.total_games, EXCLUDED.total_games),
        total_rounds_won = GREATEST(player_profiles.total_rounds_won, EXCLUDED.total_rounds_won),
        total_rounds_played = GREATEST(player_profiles.total_rounds_played, EXCLUDED.total_rounds_played),
        best_streak = GREATEST(player_profiles.best_streak, EXCLUDED.best_streak),
        unlocked_personas = EXCLUDED.unlocked_personas,
        trophies = EXCLUDED.trophies,
        updated_at = NOW()
      RETURNING user_id, display_name, total_xp, total_games, total_rounds_won,
                total_rounds_played, best_streak, unlocked_personas, trophies, updated_at
    `;

    return NextResponse.json({ profile: rows[0] });
  } catch (error) {
    console.error("Failed to sync profile:", error);
    return NextResponse.json({ error: "Failed to save profile" }, { status: 500 });
  }
}
