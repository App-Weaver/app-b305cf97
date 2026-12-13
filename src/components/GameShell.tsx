"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BarChart3,
  Bot,
  Check,
  Copy,
  Flame,
  Lock,
  LogIn,
  LogOut,
  Minus,
  Play,
  Plus,
  RotateCcw,
  Trophy,
  Volume2,
  VolumeX,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import {
  applyCompletedGameToMeta,
  BOT_PERSONAS,
  buildShareableGrid,
  DEFAULT_META,
  getClosestMilestone,
  getMasteryRank,
  loadLocalMeta,
  saveLocalMeta,
  type MetaProfile,
  type RoundSummary,
} from "@/lib/meta-progression";
import {
  isMuted,
  playConfettiFanfare,
  playTapPop,
  playTomatoSplat,
  setMuted,
  triggerHaptic,
} from "@/lib/sound-engine";
import type { BotPersonaId } from "@/lib/word-engine";
import {
  clearActiveGame,
  clearTurnStorage,
  loadActiveGame,
  saveActiveGame,
} from "@/lib/active-game-storage";
import { ClockwiseCirclePicker, getSeatDisplayName } from "./ClockwiseCirclePicker";
import { HumanGuesserTurn } from "./HumanGuesserTurn";
import { AppGuesserTurn } from "./AppGuesserTurn";
import { EffectsOverlay, type EffectType } from "./EffectsOverlay";

interface InitialUser {
  id: string;
  email?: string | null;
  name?: string | null;
}

interface GameShellProps {
  initialUser: InitialUser | null;
  authConfigured: boolean;
  dbConfigured: boolean;
}

type ScreenState = "setup" | "playing" | "summary";

export function GameShell({ initialUser, authConfigured, dbConfigured }: GameShellProps) {
  const [user, setUser] = useState<InitialUser | null>(initialUser);
  const [muted, setMutedState] = useState(false);

  // Setup state
  const [screen, setScreen] = useState<ScreenState>("setup");
  const [appSeat, setAppSeat] = useState<1 | 2 | 3>(3);
  const [totalRounds, setTotalRounds] = useState<number>(6);
  const [selectedPersona, setSelectedPersona] = useState<BotPersonaId>("classic");

  // Active game state
  const [roundIndex, setRoundIndex] = useState(0); // 0-based
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestRunStreak, setBestRunStreak] = useState(0);
  const [roundsHistory, setRoundsHistory] = useState<RoundSummary[]>([]);

  // Effects & juice state
  const [effect, setEffect] = useState<EffectType>(null);
  const [effectHeadline, setEffectHeadline] = useState("");
  const [effectSubline, setEffectSubline] = useState("");
  const [shakeClass, setShakeClass] = useState("");
  const [hitStop, setHitStop] = useState(false);

  // Meta progression state
  const [meta, setMeta] = useState<MetaProfile>(DEFAULT_META);
  const [newlyUnlockedPersonas, setNewlyUnlockedPersonas] = useState<BotPersonaId[]>([]);
  const [copiedGrid, setCopiedGrid] = useState(false);
  const [syncStatus, setSyncStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

  useEffect(() => {
    setUser(initialUser);
  }, [initialUser]);

  useEffect(() => {
    if (!authConfigured || initialUser) return;
    let active = true;
    authClient
      .getSession()
      .then((res) => {
        if (!active) return;
        const sessionUser = res?.data?.user;
        if (sessionUser?.id) {
          setUser({
            id: sessionUser.id,
            email: sessionUser.email ?? null,
            name: sessionUser.name ?? null,
          });
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [authConfigured, initialUser]);

  useEffect(() => {
    const saved = loadActiveGame();
    if (saved) {
      setAppSeat(saved.appSeat);
      setTotalRounds(saved.totalRounds);
      setSelectedPersona(saved.selectedPersona);
      setRoundIndex(saved.roundIndex);
      setScore(saved.score);
      setStreak(saved.streak);
      setBestRunStreak(saved.bestRunStreak);
      setRoundsHistory(saved.roundsHistory);
      setScreen("playing");
    }
  }, []);

  useEffect(() => {
    if (screen !== "playing") return;
    saveActiveGame({
      screen: "playing",
      appSeat,
      totalRounds,
      selectedPersona,
      roundIndex,
      score,
      streak,
      bestRunStreak,
      roundsHistory,
    });
  }, [
    screen,
    appSeat,
    totalRounds,
    selectedPersona,
    roundIndex,
    score,
    streak,
    bestRunStreak,
    roundsHistory,
  ]);

  useEffect(() => {
    setMutedState(isMuted());
    const local = loadLocalMeta();
    setMeta(local);

    if (user && dbConfigured) {
      fetch("/api/profile")
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data?.profile) {
            const p = data.profile;
            const merged: MetaProfile = {
              totalXp: Math.max(local.totalXp, Number(p.total_xp) || 0),
              totalGames: Math.max(local.totalGames, Number(p.total_games) || 0),
              totalRoundsWon: Math.max(local.totalRoundsWon, Number(p.total_rounds_won) || 0),
              totalRoundsPlayed: Math.max(
                local.totalRoundsPlayed,
                Number(p.total_rounds_played) || 0
              ),
              bestStreak: Math.max(local.bestStreak, Number(p.best_streak) || 0),
              unlockedPersonas: Array.from(
                new Set([
                  ...local.unlockedPersonas,
                  ...(Array.isArray(p.unlocked_personas) ? p.unlocked_personas : ["classic"]),
                ])
              ) as BotPersonaId[],
              trophies: Array.from(
                new Set([...local.trophies, ...(Array.isArray(p.trophies) ? p.trophies : [])])
              ),
            };
            setMeta(merged);
            saveLocalMeta(merged);
          }
        })
        .catch(() => {});
    }
  }, [user, dbConfigured]);

  const activePersonaMeta = useMemo(
    () => BOT_PERSONAS.find((p) => p.id === selectedPersona) ?? BOT_PERSONAS[0],
    [selectedPersona]
  );

  // Clockwise turn order: Round 1 = Seat 1, Round 2 = Seat 2, Round 3 = Seat 3, ...
  const currentGuesserSeat = (((roundIndex % 3) + 1) as 1 | 2 | 3);
  const isAppGuesser = currentGuesserSeat === appSeat;
  const currentGuesserName = getSeatDisplayName(currentGuesserSeat, appSeat);
  const humanClueGiverSeat = ([1, 2, 3] as const).find(
    (s) => s !== appSeat && s !== currentGuesserSeat
  ) as 1 | 2 | 3;
  const humanClueGiverName = getSeatDisplayName(humanClueGiverSeat, appSeat);

  const toggleMute = () => {
    const next = !muted;
    setMutedState(next);
    setMuted(next);
    if (!next) playTapPop(0);
  };

  const handleSignOut = async () => {
    try {
      await authClient.signOut();
      setUser(null);
    } catch {
      // Ignore
    }
  };

  const startNewGame = useCallback(() => {
    playTapPop(3);
    triggerHaptic("medium");
    clearActiveGame();
    setRoundIndex(0);
    setScore(0);
    setStreak(0);
    setBestRunStreak(0);
    setRoundsHistory([]);
    setNewlyUnlockedPersonas([]);
    setCopiedGrid(false);
    setSyncStatus("idle");
    setScreen("playing");
  }, []);

  const triggerImpactJuice = (kind: "confetti" | "tomatoes", nextStreak: number) => {
    if (kind === "confetti") {
      playConfettiFanfare(nextStreak);
      triggerHaptic("success");
      setShakeClass("animate-shake-light");
      window.setTimeout(() => setShakeClass(""), 280);
    } else {
      // Brief 45ms hit-stop + heavy screen-shake on tomato splat
      setHitStop(true);
      playTomatoSplat();
      triggerHaptic("tomato");
      window.setTimeout(() => {
        setHitStop(false);
        setShakeClass("animate-shake-heavy");
        window.setTimeout(() => setShakeClass(""), 400);
      }, 45);
    }
  };

  const finishGame = useCallback(
    (finalRounds: RoundSummary[], finalScore: number, finalBestStreak: number) => {
      const { next, newlyUnlockedPersonas: unlocked } = applyCompletedGameToMeta(
        meta,
        finalRounds,
        finalScore,
        finalBestStreak
      );
      setMeta(next);
      saveLocalMeta(next);
      clearActiveGame();
      setNewlyUnlockedPersonas(unlocked);
      setScreen("summary");

      if (user && dbConfigured) {
        setSyncStatus("saving");
        Promise.all([
          fetch("/api/games", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              appSeat,
              totalRounds,
              roundsWon: finalRounds.filter((r) => r.won).length,
              score: finalScore,
              bestStreak: finalBestStreak,
              persona: selectedPersona,
              rounds: finalRounds,
            }),
          }),
          fetch("/api/profile", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(next),
          }),
        ])
          .then(([gRes, pRes]) => {
            setSyncStatus(gRes.ok && pRes.ok ? "saved" : "error");
          })
          .catch(() => setSyncStatus("error"));
      }
    },
    [appSeat, dbConfigured, meta, selectedPersona, totalRounds, user]
  );

  const handleRoundOutcome = (
    won: boolean,
    clues: string[],
    opts?: { jabblesCount?: number; botGuess?: string }
  ) => {
    const nextStreak = won ? streak + 1 : 0;
    const nextBest = Math.max(bestRunStreak, nextStreak);
    const jabbles = opts?.jabblesCount ?? 0;

    // Risk-reward scoring: streak multiplier + zero-jabble clean bonus + persona bonus
    const basePoints = won ? 100 : 0;
    const streakBonus = won ? (nextStreak - 1) * 25 : 0;
    const cleanBonus = won && !isAppGuesser && jabbles === 0 ? 30 : 0;
    const pointsEarned = Math.round(
      (basePoints + streakBonus + cleanBonus) * activePersonaMeta.scoreBonus
    );

    const entry: RoundSummary = {
      roundNumber: roundIndex + 1,
      guesserSeat: currentGuesserSeat,
      isAppGuesser,
      clues,
      botGuess: opts?.botGuess,
      won,
      jabblesCount: jabbles,
      pointsEarned,
    };

    const nextHistory = [...roundsHistory, entry];
    const nextScore = score + pointsEarned;

    setScore(nextScore);
    setStreak(nextStreak);
    setBestRunStreak(nextBest);
    setRoundsHistory(nextHistory);

    if (won) {
      setEffect("confetti");
      setEffectHeadline(isAppGuesser ? `${activePersonaMeta.name} Nailed It!` : `${currentGuesserName} Got It!`);
      setEffectSubline(
        `+${pointsEarned} pts${nextStreak >= 2 ? ` • ${nextStreak}x Telepathy Streak!` : ""}`
      );
      triggerImpactJuice("confetti", nextStreak);
    } else {
      setEffect("tomatoes");
      setEffectHeadline("SPLAT! Tomatoes!");
      setEffectSubline(
        isAppGuesser
          ? `${activePersonaMeta.name} missed with "${opts?.botGuess}"`
          : jabbles > 0
          ? `${jabbles} Jabble${jabbles > 1 ? "s" : ""} caused clue confusion!`
          : "Better telepathy next round!"
      );
      triggerImpactJuice("tomatoes", 0);
    }
  };

  const handleEffectDone = useCallback(() => {
    setEffect(null);
    clearTurnStorage();
    if (roundIndex + 1 >= totalRounds) {
      finishGame(roundsHistory, score, bestRunStreak);
    } else {
      setRoundIndex((r) => r + 1);
    }
  }, [bestRunStreak, finishGame, roundIndex, roundsHistory, score, totalRounds]);

  const rank = useMemo(() => getMasteryRank(meta.totalXp), [meta.totalXp]);
  const closestMilestone = useMemo(
    () => getClosestMilestone(meta, newlyUnlockedPersonas),
    [meta, newlyUnlockedPersonas]
  );

  const handleCopyShareGrid = async () => {
    const text = buildShareableGrid(roundsHistory, score, activePersonaMeta.name);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedGrid(true);
      playTapPop(4);
      triggerHaptic("light");
      window.setTimeout(() => setCopiedGrid(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div
      className={`mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 py-3 ${shakeClass} ${
        hitStop ? "brightness-110" : ""
      }`}
    >
      {/* Compact Header */}
      <header className="mb-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            if (screen !== "setup") {
              playTapPop(0);
              clearActiveGame();
              setScreen("setup");
            }
          }}
          className="flex items-center gap-2 text-left cursor-pointer"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF5A36] text-white shadow-sm shadow-[#FF5A36]/30">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-display text-lg font-bold leading-none text-[#1C1528]">
              Jibber Jabble
            </h1>
            <p className="text-[11px] font-bold text-[#645876]">{rank.title}</p>
          </div>
        </button>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Unmute sound" : "Mute sound"}
            className="btn-tactile flex h-10 w-10 items-center justify-center rounded-xl border border-[#1C1528]/10 bg-white text-[#1C1528] shadow-xs cursor-pointer"
          >
            {muted ? <VolumeX className="h-4 w-4 text-[#645876]" /> : <Volume2 className="h-4 w-4" />}
          </button>

          {user ? (
            <>
              <Link
                href="/stats"
                className="btn-tactile flex h-10 items-center gap-1 rounded-xl border border-[#1C1528]/10 bg-white px-2.5 text-xs font-bold text-[#1C1528] shadow-xs"
              >
                <BarChart3 className="h-4 w-4 text-[#0EA5A0]" />
                <span>Stats</span>
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                aria-label="Sign out"
                className="btn-tactile flex h-10 w-10 items-center justify-center rounded-xl border border-[#1C1528]/10 bg-white text-[#645876] shadow-xs cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            <Link
              href="/auth"
              className="btn-tactile flex h-10 items-center gap-1.5 rounded-xl border border-[#1C1528]/10 bg-white px-3 text-xs font-bold text-[#1C1528] shadow-xs"
            >
              <LogIn className="h-3.5 w-3.5 text-[#FF5A36]" />
              <span>Sign In</span>
            </Link>
          )}
        </div>
      </header>

      {/* SCREEN 1: 1-Tap Boot-to-Play Setup */}
      {screen === "setup" && (
        <main className="animate-slide-up flex flex-1 flex-col justify-between gap-3">
          {/* Clockwise 3-Seat Circle Picker */}
          <section className="rounded-3xl border border-[#1C1528]/10 bg-white p-4 shadow-sm">
            <div className="mb-1 flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-[#1C1528]">
                Where does {activePersonaMeta.name} sit?
              </h2>
              <span className="rounded-full bg-[#FFF8F0] px-2.5 py-0.5 text-[11px] font-bold text-[#FF5A36] border border-[#FF5A36]/20">
                Seat {appSeat}
              </span>
            </div>
            <p className="mb-2 text-xs text-[#645876]">
              Tap a seat in the clockwise circle for the 3rd player.
            </p>
            <ClockwiseCirclePicker
              appSeat={appSeat}
              onSelectAppSeat={(seat) => {
                playTapPop(seat);
                triggerHaptic("light");
                setAppSeat(seat);
              }}
            />
          </section>

          {/* Rounds + Persona Selectors */}
          <section className="rounded-3xl border border-[#1C1528]/10 bg-white p-4 shadow-sm space-y-3.5">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="font-display text-sm font-bold text-[#1C1528]">
                  Number of Rounds
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Decrease rounds"
                    onClick={() => {
                      playTapPop(0);
                      setTotalRounds((r) => Math.max(1, r - 1));
                    }}
                    className="btn-tactile flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF8F0] border border-[#1C1528]/10 text-[#1C1528] cursor-pointer"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-[2.2rem] text-center font-display text-lg font-bold text-[#FF5A36]">
                    {totalRounds}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase rounds"
                    onClick={() => {
                      playTapPop(2);
                      setTotalRounds((r) => Math.min(20, r + 1));
                    }}
                    className="btn-tactile flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF8F0] border border-[#1C1528]/10 text-[#1C1528] cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[3, 6, 9, 12].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      playTapPop(preset / 3);
                      triggerHaptic("light");
                      setTotalRounds(preset);
                    }}
                    className={`btn-tactile min-h-[40px] rounded-xl text-xs font-extrabold cursor-pointer ${
                      totalRounds === preset
                        ? "bg-[#1C1528] text-white"
                        : "bg-[#FFF8F0] text-[#645876] border border-[#1C1528]/10"
                    }`}
                  >
                    {preset} Rounds
                  </button>
                ))}
              </div>
            </div>

            {/* Bot Persona Modifiers (Meta Loop Unlocks) */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <span className="font-display text-sm font-bold text-[#1C1528]">
                  3rd Player Style
                </span>
                <span className="text-[11px] font-bold text-[#645876]">{meta.totalXp} XP</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {BOT_PERSONAS.map((p) => {
                  const unlocked = meta.unlockedPersonas.includes(p.id);
                  const active = selectedPersona === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      disabled={!unlocked}
                      onClick={() => {
                        if (!unlocked) return;
                        playTapPop(2);
                        triggerHaptic("light");
                        setSelectedPersona(p.id);
                      }}
                      className={`btn-tactile flex min-h-[48px] flex-col items-start justify-center rounded-2xl border-2 px-3 py-2 text-left transition-all ${
                        active
                          ? "border-[#FF5A36] bg-[#FF5A36]/8 text-[#1C1528]"
                          : unlocked
                          ? "border-[#1C1528]/10 bg-[#FFF8F0]/70 text-[#1C1528] cursor-pointer"
                          : "border-dashed border-[#1C1528]/12 bg-[#1C1528]/4 text-[#645876]/70 opacity-75"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-1">
                        <span className="font-display text-xs font-bold truncate">{p.name}</span>
                        {!unlocked && <Lock className="h-3 w-3 shrink-0" />}
                      </div>
                      <span className="text-[10px] font-semibold opacity-75 truncate w-full">
                        {unlocked ? p.tagline : `${p.unlockXp} XP to unlock`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Bottom Thumb Zone: 1-Tap Play Trigger */}
          <div className="pt-1 pb-2">
            <button
              type="button"
              onClick={startNewGame}
              className="btn-tactile flex w-full min-h-[60px] items-center justify-center gap-2.5 rounded-3xl bg-[#FF5A36] px-6 py-4 font-display text-xl font-bold text-white shadow-lg shadow-[#FF5A36]/35 cursor-pointer"
            >
              <Play className="h-6 w-6 fill-current" />
              <span>Start {totalRounds}-Round Game</span>
            </button>
            {!authConfigured && (
              <p className="mt-2 text-center text-[11px] font-medium text-[#645876]">
                Playing locally • Configure Neon Auth &amp; Postgres env vars for cloud sync
              </p>
            )}
          </div>
        </main>
      )}

      {/* SCREEN 2: Active Gameplay */}
      {screen === "playing" && (
        <main className="flex flex-1 flex-col min-h-0">
          {/* Compact Score + Clockwise Turn HUD */}
          <div className="mb-2.5 space-y-2">
            <div className="flex items-center justify-between rounded-2xl bg-[#1C1528] px-3.5 py-2 text-white shadow-sm">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-white/70">
                  Round {roundIndex + 1}/{totalRounds}
                </span>
                {streak >= 2 && (
                  <span className="animate-pop-in flex items-center gap-1 rounded-full bg-[#FFB800] px-2 py-0.5 text-[11px] font-extrabold text-[#1C1528]">
                    <Flame className="h-3 w-3" />
                    {streak}x
                  </span>
                )}
              </div>
              <div className="font-display text-base font-bold text-[#FFB800]">{score} pts</div>
            </div>

            <ClockwiseCirclePicker
              appSeat={appSeat}
              activeGuesserSeat={currentGuesserSeat}
              compact
            />
          </div>

          {/* Turn Flow */}
          {isAppGuesser ? (
            <AppGuesserTurn
              key={`round-${roundIndex}-app`}
              roundNumber={roundIndex + 1}
              persona={selectedPersona}
              personaName={activePersonaMeta.name}
              isSignedIn={Boolean(user)}
              onRoundVerdict={(won, clues, botGuess) =>
                handleRoundOutcome(won, clues, { botGuess })
              }
            />
          ) : (
            <HumanGuesserTurn
              key={`round-${roundIndex}-human`}
              roundNumber={roundIndex + 1}
              guesserName={currentGuesserName}
              clueGiverName={humanClueGiverName}
              persona={selectedPersona}
              personaName={activePersonaMeta.name}
              isSignedIn={Boolean(user)}
              onRoundVerdict={(won, clues, jabblesCount) =>
                handleRoundOutcome(won, clues, { jabblesCount })
              }
            />
          )}
        </main>
      )}

      {/* SCREEN 3: End-of-Run Summary with Unfinished Momentum & 1-Tap Play Again */}
      {screen === "summary" && (
        <main className="animate-slide-up flex flex-1 flex-col justify-between gap-3">
          <section className="rounded-3xl border border-[#1C1528]/10 bg-white p-5 text-center shadow-sm">
            <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFB800]/20 text-[#D97706]">
              <Trophy className="h-8 w-8" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#1C1528]">Game Complete!</h2>
            <p className="text-sm font-semibold text-[#645876]">
              {roundsHistory.filter((r) => r.won).length} of {roundsHistory.length} rounds won
            </p>

            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="rounded-2xl bg-[#FFF8F0] p-2.5">
                <div className="text-[10px] font-bold uppercase text-[#645876]">Score</div>
                <div className="font-display text-xl font-bold text-[#FF5A36]">{score}</div>
              </div>
              <div className="rounded-2xl bg-[#FFF8F0] p-2.5">
                <div className="text-[10px] font-bold uppercase text-[#645876]">Best Streak</div>
                <div className="font-display text-xl font-bold text-[#0EA5A0]">
                  {bestRunStreak}x
                </div>
              </div>
              <div className="rounded-2xl bg-[#FFF8F0] p-2.5">
                <div className="text-[10px] font-bold uppercase text-[#645876]">Total XP</div>
                <div className="font-display text-xl font-bold text-[#7C3AED]">
                  {meta.totalXp}
                </div>
              </div>
            </div>

            {/* Unfinished Momentum: Single Closest Upcoming Milestone */}
            <div className="mt-4 rounded-2xl border border-[#FF5A36]/20 bg-[#FFF8F0] p-3 text-left">
              <div className="flex items-center justify-between text-xs font-extrabold text-[#1C1528]">
                <span>{closestMilestone.label}</span>
                <span className="text-[#FF5A36]">{closestMilestone.remainingText}</span>
              </div>
              <p className="mt-0.5 text-[11px] font-medium text-[#645876]">
                {closestMilestone.detail}
              </p>
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#1C1528]/10">
                <div
                  className="h-full rounded-full bg-[#FF5A36] transition-all duration-500"
                  style={{ width: `${closestMilestone.progressPct}%` }}
                />
              </div>
            </div>

            {/* Round-by-Round Recap (Readable Failure & Win Causes) */}
            <div className="mt-3 max-h-40 overflow-y-auto space-y-1.5 text-left">
              {roundsHistory.map((r) => (
                <div
                  key={r.roundNumber}
                  className="flex items-center justify-between rounded-xl bg-[#1C1528]/[0.03] px-3 py-1.5 text-xs"
                >
                  <div className="min-w-0">
                    <span className="font-bold text-[#1C1528]">
                      R{r.roundNumber} • {r.isAppGuesser ? activePersonaMeta.name : getSeatDisplayName(r.guesserSeat, appSeat)}
                    </span>
                    <div className="truncate text-[11px] text-[#645876]">
                      {r.clues.join(" • ")}
                      {r.botGuess ? ` → "${r.botGuess}"` : ""}
                      {!r.won && r.jabblesCount > 0 ? ` (${r.jabblesCount} Jabble)` : ""}
                    </div>
                  </div>
                  <span className="ml-2 shrink-0 text-base">{r.won ? "🎉" : "🍅"}</span>
                </div>
              ))}
            </div>

            {user && syncStatus === "saved" && (
              <p className="mt-2 text-[11px] font-bold text-[#0EA5A0]">
                ✓ Synced to your cloud profile
              </p>
            )}
          </section>

          {/* Bottom Thumb Zone: Share + 1-Tap Play Again */}
          <div className="space-y-2 pb-2">
            <button
              type="button"
              onClick={handleCopyShareGrid}
              className="btn-tactile flex w-full min-h-[48px] items-center justify-center gap-2 rounded-2xl border-2 border-[#1C1528]/12 bg-white px-4 py-2.5 text-sm font-extrabold text-[#1C1528] cursor-pointer"
            >
              {copiedGrid ? (
                <>
                  <Check className="h-4 w-4 text-[#0EA5A0]" />
                  <span>Copied Spoiler-Free Grid!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#FF5A36]" />
                  <span>Share Result Grid</span>
                </>
              )}
            </button>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => {
                  playTapPop(0);
                  setScreen("setup");
                }}
                className="btn-tactile flex min-h-[56px] items-center justify-center rounded-2xl border border-[#1C1528]/12 bg-white font-display text-sm font-bold text-[#645876] cursor-pointer"
              >
                Setup
              </button>
              <button
                type="button"
                onClick={startNewGame}
                className="btn-tactile col-span-2 flex min-h-[56px] items-center justify-center gap-2 rounded-2xl bg-[#FF5A36] px-5 py-3 font-display text-lg font-bold text-white shadow-lg shadow-[#FF5A36]/30 cursor-pointer"
              >
                <RotateCcw className="h-5 w-5" />
                <span>Play Again</span>
              </button>
            </div>
          </div>
        </main>
      )}

      {/* Confetti & Thrown Tomatoes Overlay */}
      <EffectsOverlay
        effect={effect}
        headline={effectHeadline}
        subline={effectSubline}
        onDone={handleEffectDone}
      />
    </div>
  );
}
