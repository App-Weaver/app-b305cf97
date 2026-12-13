import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, Award, Bot, Calendar, Flame, Trophy } from "lucide-react";
import { getServerSession, isAuthConfigured } from "@/lib/auth";
import { ensureSchema, getSql, isDatabaseConfigured } from "@/lib/db";
import { getMasteryRank, TROPHIES } from "@/lib/meta-progression";

export const dynamic = "force-dynamic";

export default async function StatsPage() {
  if (!isAuthConfigured()) {
    return (
      <div className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center px-4 text-center">
        <div className="rounded-3xl border border-[#1C1528]/10 bg-white p-6 shadow-sm">
          <h1 className="font-display text-xl font-bold text-[#1C1528]">
            Cloud Stats Require Setup
          </h1>
          <p className="mt-2 text-sm text-[#645876]">
            Set <code className="font-mono">NEON_AUTH_BASE_URL</code>,{" "}
            <code className="font-mono">NEON_AUTH_COOKIE_SECRET</code>, and{" "}
            <code className="font-mono">DATABASE_URL</code> in your environment Variables.
          </p>
          <Link
            href="/"
            className="btn-tactile mt-4 inline-flex items-center gap-1.5 rounded-2xl bg-[#FF5A36] px-5 py-3 font-display text-sm font-bold text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Game</span>
          </Link>
        </div>
      </div>
    );
  }

  const session = await getServerSession();
  if (!session) {
    redirect("/auth");
  }

  let profile: {
    total_xp: number;
    total_games: number;
    total_rounds_won: number;
    total_rounds_played: number;
    best_streak: number;
    trophies: string[];
  } | null = null;

  let games: Array<{
    id: string;
    app_seat: number;
    total_rounds: number;
    rounds_won: number;
    score: number;
    best_streak: number;
    persona: string;
    created_at: string;
  }> = [];

  if (isDatabaseConfigured()) {
    try {
      await ensureSchema();
      const sql = getSql();
      const pRows = await sql`
        SELECT total_xp, total_games, total_rounds_won, total_rounds_played, best_streak, trophies
        FROM player_profiles
        WHERE user_id = ${session.user.id}
        LIMIT 1
      `;
      if (pRows[0]) {
        profile = {
          total_xp: Number(pRows[0].total_xp) || 0,
          total_games: Number(pRows[0].total_games) || 0,
          total_rounds_won: Number(pRows[0].total_rounds_won) || 0,
          total_rounds_played: Number(pRows[0].total_rounds_played) || 0,
          best_streak: Number(pRows[0].best_streak) || 0,
          trophies: Array.isArray(pRows[0].trophies) ? pRows[0].trophies : [],
        };
      }

      const gRows = await sql`
        SELECT id, app_seat, total_rounds, rounds_won, score, best_streak, persona, created_at
        FROM game_sessions
        WHERE user_id = ${session.user.id}
        ORDER BY created_at DESC
        LIMIT 20
      `;
      games = gRows.map((g) => ({
        id: String(g.id),
        app_seat: Number(g.app_seat),
        total_rounds: Number(g.total_rounds),
        rounds_won: Number(g.rounds_won),
        score: Number(g.score),
        best_streak: Number(g.best_streak),
        persona: String(g.persona),
        created_at: String(g.created_at),
      }));
    } catch (err) {
      console.error("Stats query failed:", err);
    }
  }

  const xp = profile?.total_xp ?? 0;
  const rank = getMasteryRank(xp);

  return (
    <div className="mx-auto min-h-dvh w-full max-w-md px-4 py-5 space-y-4">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border border-[#1C1528]/10 bg-white px-3 py-2 text-xs font-bold text-[#1C1528] shadow-xs"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Play</span>
        </Link>
        <span className="text-xs font-bold text-[#645876]">
          {session.user.name || session.user.email}
        </span>
      </div>

      {/* Mastery Summary Card */}
      <section className="rounded-3xl border border-[#1C1528]/10 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF5A36] text-white">
            <Trophy className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold text-[#1C1528]">{rank.title}</h1>
            <p className="text-xs font-semibold text-[#645876]">{xp} Total Telepathy XP</p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-2xl bg-[#FFF8F0] p-2.5">
            <div className="text-[10px] font-bold uppercase text-[#645876]">Games</div>
            <div className="font-display text-lg font-bold text-[#1C1528]">
              {profile?.total_games ?? 0}
            </div>
          </div>
          <div className="rounded-2xl bg-[#FFF8F0] p-2.5">
            <div className="text-[10px] font-bold uppercase text-[#645876]">Rounds Won</div>
            <div className="font-display text-lg font-bold text-[#0EA5A0]">
              {profile?.total_rounds_won ?? 0}/{profile?.total_rounds_played ?? 0}
            </div>
          </div>
          <div className="rounded-2xl bg-[#FFF8F0] p-2.5">
            <div className="text-[10px] font-bold uppercase text-[#645876]">Best Streak</div>
            <div className="font-display text-lg font-bold text-[#FF5A36]">
              {profile?.best_streak ?? 0}x
            </div>
          </div>
        </div>
      </section>

      {/* Trophy Registry */}
      <section className="rounded-3xl border border-[#1C1528]/10 bg-white p-4 shadow-sm">
        <h2 className="mb-2.5 flex items-center gap-1.5 font-display text-base font-bold text-[#1C1528]">
          <Award className="h-4 w-4 text-[#FFB800]" />
          <span>Trophies ({profile?.trophies.length ?? 0}/{TROPHIES.length})</span>
        </h2>
        <div className="grid grid-cols-2 gap-2">
          {TROPHIES.map((t) => {
            const earned = profile?.trophies.includes(t.id) ?? false;
            return (
              <div
                key={t.id}
                className={`rounded-2xl border p-2.5 ${
                  earned
                    ? "border-[#FFB800]/40 bg-[#FFF8F0] text-[#1C1528]"
                    : "border-[#1C1528]/8 bg-[#1C1528]/[0.03] text-[#645876]/70"
                }`}
              >
                <div className="font-display text-xs font-bold">{t.name}</div>
                <div className="mt-0.5 text-[10px] leading-snug">{t.description}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Games */}
      <section className="rounded-3xl border border-[#1C1528]/10 bg-white p-4 shadow-sm">
        <h2 className="mb-2.5 flex items-center gap-1.5 font-display text-base font-bold text-[#1C1528]">
          <Calendar className="h-4 w-4 text-[#0EA5A0]" />
          <span>Recent Games</span>
        </h2>
        {games.length === 0 ? (
          <p className="py-4 text-center text-xs text-[#645876]">
            No synced games yet. Complete a game while signed in to save it here!
          </p>
        ) : (
          <div className="space-y-2">
            {games.map((g) => (
              <div
                key={g.id}
                className="flex items-center justify-between rounded-2xl bg-[#FFF8F0] px-3 py-2.5 text-xs"
              >
                <div>
                  <div className="flex items-center gap-1.5 font-bold text-[#1C1528]">
                    <Bot className="h-3.5 w-3.5 text-[#FF5A36]" />
                    <span>
                      Seat {g.app_seat} • {g.rounds_won}/{g.total_rounds} won
                    </span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-2 text-[11px] text-[#645876]">
                    <span className="capitalize">{g.persona}</span>
                    {g.best_streak >= 2 && (
                      <span className="inline-flex items-center gap-0.5 text-[#D97706] font-bold">
                        <Flame className="h-3 w-3" /> {g.best_streak}x
                      </span>
                    )}
                  </div>
                </div>
                <div className="font-display text-base font-bold text-[#FF5A36]">
                  {g.score} pts
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
