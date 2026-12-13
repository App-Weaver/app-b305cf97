import type { BotPersonaId } from "./word-engine";

export interface BotPersonaMeta {
  id: BotPersonaId;
  name: string;
  tagline: string;
  unlockXp: number;
  scoreBonus: number; // multiplier e.g. 1.0, 1.25
  accent: string;
}

export const BOT_PERSONAS: BotPersonaMeta[] = [
  {
    id: "classic",
    name: "JabbleBot",
    tagline: "Friendly, snappy 3rd player",
    unlockXp: 0,
    scoreBonus: 1.0,
    accent: "#FF5A36",
  },
  {
    id: "detective",
    name: "Sherlock Jabble",
    tagline: "Sharp deductive clue chains",
    unlockXp: 150,
    scoreBonus: 1.1,
    accent: "#0EA5A0",
  },
  {
    id: "poet",
    name: "Bard Bot",
    tagline: "Whimsical & lyrical wordsmith",
    unlockXp: 350,
    scoreBonus: 1.15,
    accent: "#7C3AED",
  },
  {
    id: "chaos",
    name: "Goblin Jabble",
    tagline: "Daring long clues (+25% pts)",
    unlockXp: 600,
    scoreBonus: 1.25,
    accent: "#E63946",
  },
];

export interface TrophyDef {
  id: string;
  name: string;
  description: string;
}

export const TROPHIES: TrophyDef[] = [
  { id: "first_win", name: "First Telepathy", description: "Win your first round" },
  { id: "streak_3", name: "Mind Meld", description: "Hit a 3-round win streak" },
  { id: "clean_sweep", name: "Clean Sweep", description: "Win every round in a game" },
  { id: "zero_jabble", name: "Pure Jibber", description: "Finish a human-guesser round with 0 Jabbles" },
  { id: "tomato_dodge", name: "Tomato Survivor", description: "Bounce back after a tomato splat" },
  { id: "veteran_10", name: "Tabletop Regular", description: "Play 10 cumulative rounds" },
];

export interface MetaProfile {
  totalXp: number;
  totalGames: number;
  totalRoundsWon: number;
  totalRoundsPlayed: number;
  bestStreak: number;
  unlockedPersonas: BotPersonaId[];
  trophies: string[];
}

export interface RoundSummary {
  roundNumber: number;
  guesserSeat: 1 | 2 | 3;
  isAppGuesser: boolean;
  clues: string[];
  botGuess?: string;
  won: boolean;
  jabblesCount: number;
  pointsEarned: number;
}

const STORAGE_KEY = "jibber_jabble_meta_v1";

export const DEFAULT_META: MetaProfile = {
  totalXp: 0,
  totalGames: 0,
  totalRoundsWon: 0,
  totalRoundsPlayed: 0,
  bestStreak: 0,
  unlockedPersonas: ["classic"],
  trophies: [],
};

export function loadLocalMeta(): MetaProfile {
  if (typeof window === "undefined") return DEFAULT_META;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_META;
    const parsed = JSON.parse(raw) as Partial<MetaProfile>;
    return {
      totalXp: Number(parsed.totalXp) || 0,
      totalGames: Number(parsed.totalGames) || 0,
      totalRoundsWon: Number(parsed.totalRoundsWon) || 0,
      totalRoundsPlayed: Number(parsed.totalRoundsPlayed) || 0,
      bestStreak: Number(parsed.bestStreak) || 0,
      unlockedPersonas: Array.isArray(parsed.unlockedPersonas) && parsed.unlockedPersonas.length > 0
        ? (parsed.unlockedPersonas as BotPersonaId[])
        : ["classic"],
      trophies: Array.isArray(parsed.trophies) ? parsed.trophies : [],
    };
  } catch {
    return DEFAULT_META;
  }
}

export function saveLocalMeta(profile: MetaProfile): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore quota errors
  }
}

export function getMasteryRank(xp: number): { title: string; nextTitle: string | null; nextXp: number | null } {
  const tiers = [
    { min: 0, title: "Telepathy Novice" },
    { min: 150, title: "Word Whisperer" },
    { min: 350, title: "Clue Alchemist" },
    { min: 600, title: "Mind Reader" },
    { min: 1000, title: "Jibber Legend" },
  ];
  let current = tiers[0];
  let next: { min: number; title: string } | null = null;
  for (let i = 0; i < tiers.length; i++) {
    if (xp >= tiers[i].min) {
      current = tiers[i];
      next = tiers[i + 1] ?? null;
    }
  }
  return { title: current.title, nextTitle: next?.title ?? null, nextXp: next?.min ?? null };
}

export interface ClosestMilestone {
  label: string;
  detail: string;
  progressPct: number;
  remainingText: string;
  justUnlocked?: boolean;
}

export function getClosestMilestone(
  profile: MetaProfile,
  newlyUnlockedPersonas: BotPersonaId[] = []
): ClosestMilestone {
  if (newlyUnlockedPersonas.length > 0) {
    const p = BOT_PERSONAS.find((b) => b.id === newlyUnlockedPersonas[0]);
    if (p) {
      return {
        label: `Unlocked: ${p.name}!`,
        detail: p.tagline,
        progressPct: 100,
        remainingText: "Ready to try next game",
        justUnlocked: true,
      };
    }
  }

  const nextPersona = BOT_PERSONAS.find((p) => !profile.unlockedPersonas.includes(p.id));
  if (nextPersona) {
    const pct = Math.min(99, Math.round((profile.totalXp / nextPersona.unlockXp) * 100));
    const rem = Math.max(1, nextPersona.unlockXp - profile.totalXp);
    return {
      label: `Next Bot: ${nextPersona.name}`,
      detail: nextPersona.tagline,
      progressPct: pct,
      remainingText: `${rem} XP to unlock`,
    };
  }

  const rank = getMasteryRank(profile.totalXp);
  if (rank.nextTitle && rank.nextXp) {
    const pct = Math.min(99, Math.round((profile.totalXp / rank.nextXp) * 100));
    return {
      label: `Next Rank: ${rank.nextTitle}`,
      detail: "Cumulative Telepathy Mastery",
      progressPct: pct,
      remainingText: `${rank.nextXp - profile.totalXp} XP to rank up`,
    };
  }

  return {
    label: "Jibber Legend",
    detail: `${profile.totalRoundsWon} total rounds won`,
    progressPct: 100,
    remainingText: "Max rank achieved!",
  };
}

export function applyCompletedGameToMeta(
  current: MetaProfile,
  rounds: RoundSummary[],
  score: number,
  bestRunStreak: number
): { next: MetaProfile; newlyUnlockedPersonas: BotPersonaId[]; newlyEarnedTrophies: string[] } {
  const wonCount = rounds.filter((r) => r.won).length;
  const xpGain = Math.max(25, Math.round(score / 4) + wonCount * 20);
  const totalXp = current.totalXp + xpGain;
  const totalGames = current.totalGames + 1;
  const totalRoundsWon = current.totalRoundsWon + wonCount;
  const totalRoundsPlayed = current.totalRoundsPlayed + rounds.length;
  const bestStreak = Math.max(current.bestStreak, bestRunStreak);

  const unlockedSet = new Set<BotPersonaId>(current.unlockedPersonas);
  const newlyUnlockedPersonas: BotPersonaId[] = [];
  for (const persona of BOT_PERSONAS) {
    if (totalXp >= persona.unlockXp && !unlockedSet.has(persona.id)) {
      unlockedSet.add(persona.id);
      newlyUnlockedPersonas.push(persona.id);
    }
  }

  const trophySet = new Set<string>(current.trophies);
  const newlyEarnedTrophies: string[] = [];
  const grant = (id: string) => {
    if (!trophySet.has(id)) {
      trophySet.add(id);
      newlyEarnedTrophies.push(id);
    }
  };

  if (wonCount >= 1) grant("first_win");
  if (bestRunStreak >= 3) grant("streak_3");
  if (rounds.length > 0 && wonCount === rounds.length) grant("clean_sweep");
  if (rounds.some((r) => !r.isAppGuesser && r.won && r.jabblesCount === 0)) grant("zero_jabble");
  if (rounds.some((r, idx) => idx > 0 && !rounds[idx - 1].won && r.won)) grant("tomato_dodge");
  if (totalRoundsPlayed >= 10) grant("veteran_10");

  const next: MetaProfile = {
    totalXp,
    totalGames,
    totalRoundsWon,
    totalRoundsPlayed,
    bestStreak,
    unlockedPersonas: Array.from(unlockedSet),
    trophies: Array.from(trophySet),
  };

  return { next, newlyUnlockedPersonas, newlyEarnedTrophies };
}

export function buildShareableGrid(
  rounds: RoundSummary[],
  score: number,
  personaName: string
): string {
  const wins = rounds.filter((r) => r.won).length;
  const tiles = rounds
    .map((r) => {
      if (r.won) return r.isAppGuesser ? "🤖" : "🎉";
      return "🍅";
    })
    .join("");
  return `Jibber Jabble • ${personaName}\n${wins}/${rounds.length} Rounds • ${score} pts\n${tiles}`;
}
