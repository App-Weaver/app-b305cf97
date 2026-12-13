"use client";

import type { RoundSummary } from "./meta-progression";
import type { BotGuessResult, BotPersonaId } from "./word-engine";

const GAME_KEY = "jibber_jabble_active_game_v1";
const HUMAN_TURN_KEY = "jibber_jabble_human_turn_v1";
const APP_TURN_KEY = "jibber_jabble_app_turn_v1";
const TTL_MS = 2 * 60 * 60 * 1000; // 2 hours

export interface PersistedGameState {
  screen: "playing";
  appSeat: 1 | 2 | 3;
  totalRounds: number;
  selectedPersona: BotPersonaId;
  roundIndex: number;
  score: number;
  streak: number;
  bestRunStreak: number;
  roundsHistory: RoundSummary[];
  savedAt: number;
}

export interface PersistedHumanTurnState {
  roundNumber: number;
  secretWord: string | null;
  completedClues: string[];
  currentWord: string;
  jabblesCount: number;
  comboStep: number;
  messages: Array<{
    id: string;
    sender: "human" | "bot" | "system";
    kind: "letter" | "jibber" | "jabble" | "stop" | "info";
    text: string;
    letter?: string;
  }>;
  pendingAction?: {
    mode: "start" | "respond";
    wordForBot: string;
  } | null;
  savedAt: number;
}

export interface PersistedAppTurnState {
  roundNumber: number;
  clue1: string;
  clue2: string;
  clue3: string;
  guessResult: (BotGuessResult & { source: "ai" | "offline" }) | null;
  savedAt: number;
}

function isFresh(savedAt: unknown): boolean {
  return typeof savedAt === "number" && Date.now() - savedAt < TTL_MS;
}

export function loadActiveGame(): PersistedGameState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(GAME_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PersistedGameState>;
    if (parsed.screen !== "playing" || !isFresh(parsed.savedAt)) {
      window.localStorage.removeItem(GAME_KEY);
      return null;
    }
    if (
      (parsed.appSeat !== 1 && parsed.appSeat !== 2 && parsed.appSeat !== 3) ||
      typeof parsed.totalRounds !== "number" ||
      typeof parsed.roundIndex !== "number"
    ) {
      return null;
    }
    return {
      screen: "playing",
      appSeat: parsed.appSeat,
      totalRounds: parsed.totalRounds,
      selectedPersona: (parsed.selectedPersona as BotPersonaId) || "classic",
      roundIndex: parsed.roundIndex,
      score: Number(parsed.score) || 0,
      streak: Number(parsed.streak) || 0,
      bestRunStreak: Number(parsed.bestRunStreak) || 0,
      roundsHistory: Array.isArray(parsed.roundsHistory) ? parsed.roundsHistory : [],
      savedAt: parsed.savedAt!,
    };
  } catch {
    return null;
  }
}

export function saveActiveGame(state: Omit<PersistedGameState, "savedAt">): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      GAME_KEY,
      JSON.stringify({ ...state, savedAt: Date.now() })
    );
  } catch {
    // Ignore storage errors
  }
}

export function clearTurnStorage(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(HUMAN_TURN_KEY);
    window.localStorage.removeItem(APP_TURN_KEY);
  } catch {
    // Ignore
  }
}

export function clearActiveGame(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(GAME_KEY);
    clearTurnStorage();
  } catch {
    // Ignore
  }
}

export function loadHumanTurn(roundNumber: number): PersistedHumanTurnState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(HUMAN_TURN_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PersistedHumanTurnState>;
    if (parsed.roundNumber !== roundNumber || !isFresh(parsed.savedAt)) {
      return null;
    }
    return {
      roundNumber,
      secretWord: typeof parsed.secretWord === "string" ? parsed.secretWord : null,
      completedClues: Array.isArray(parsed.completedClues) ? parsed.completedClues : [],
      currentWord: typeof parsed.currentWord === "string" ? parsed.currentWord : "",
      jabblesCount: Number(parsed.jabblesCount) || 0,
      comboStep: Number(parsed.comboStep) || 0,
      messages: Array.isArray(parsed.messages) ? parsed.messages : [],
      pendingAction: parsed.pendingAction ?? null,
      savedAt: parsed.savedAt!,
    };
  } catch {
    return null;
  }
}

export function saveHumanTurn(state: Omit<PersistedHumanTurnState, "savedAt">): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      HUMAN_TURN_KEY,
      JSON.stringify({ ...state, savedAt: Date.now() })
    );
  } catch {
    // Ignore
  }
}

export function loadAppTurn(roundNumber: number): PersistedAppTurnState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(APP_TURN_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PersistedAppTurnState>;
    if (parsed.roundNumber !== roundNumber || !isFresh(parsed.savedAt)) {
      return null;
    }
    return {
      roundNumber,
      clue1: typeof parsed.clue1 === "string" ? parsed.clue1 : "",
      clue2: typeof parsed.clue2 === "string" ? parsed.clue2 : "",
      clue3: typeof parsed.clue3 === "string" ? parsed.clue3 : "",
      guessResult: parsed.guessResult ?? null,
      savedAt: parsed.savedAt!,
    };
  } catch {
    return null;
  }
}

export function saveAppTurn(state: Omit<PersistedAppTurnState, "savedAt">): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      APP_TURN_KEY,
      JSON.stringify({ ...state, savedAt: Date.now() })
    );
  } catch {
    // Ignore
  }
}
