"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Bot,
  Check,
  Eye,
  EyeOff,
  HelpCircle,
  Lock,
  OctagonX,
  Send,
  Sparkles,
  User,
} from "lucide-react";
import {
  respondToHumanLetter,
  startBotClueLetter,
  type BotLetterResponse,
  type BotPersonaId,
} from "@/lib/word-engine";
import {
  playJabbleWobble,
  playJibberChime,
  playStopLock,
  playTapPop,
  triggerHaptic,
} from "@/lib/sound-engine";
import { loadHumanTurn, saveHumanTurn } from "@/lib/active-game-storage";

export interface ChatMessage {
  id: string;
  sender: "human" | "bot" | "system";
  kind: "letter" | "jibber" | "jabble" | "stop" | "info";
  text: string;
  letter?: string;
}

interface AiNoticeState {
  status: number;
  code: string;
  message: string;
  pendingAction?: {
    mode: "start" | "respond";
    wordForBot: string;
  };
}

interface HumanGuesserTurnProps {
  roundNumber: number;
  guesserName: string;
  clueGiverName: string;
  persona: BotPersonaId;
  personaName: string;
  isSignedIn: boolean;
  onRoundVerdict: (won: boolean, clues: string[], jabblesCount: number) => void;
}

export function HumanGuesserTurn({
  roundNumber,
  guesserName,
  clueGiverName,
  persona,
  personaName,
  isSignedIn,
  onRoundVerdict,
}: HumanGuesserTurnProps) {
  const [secretWordInput, setSecretWordInput] = useState("");
  const [secretWord, setSecretWord] = useState<string | null>(null);
  const [revealSecret, setRevealSecret] = useState(false);

  const [completedClues, setCompletedClues] = useState<string[]>([]);
  const [currentWord, setCurrentWord] = useState("");
  const [letterInput, setLetterInput] = useState("");
  const [isBotThinking, setIsBotThinking] = useState(false);
  const [jabblesCount, setJabblesCount] = useState(0);
  const [comboStep, setComboStep] = useState(0);

  const [useOfflineFallback, setUseOfflineFallback] = useState(false);
  const [aiNotice, setAiNotice] = useState<AiNoticeState | null>(null);
  const [botTargetHint, setBotTargetHint] = useState<string | undefined>(undefined);

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "welcome",
      sender: "bot",
      kind: "info",
      text: `Secret word locked! Let's spell 3 clues for ${guesserName}. Send the first letter for Clue 1, or let ${personaName} open.`,
    },
  ]);

  const [showVerdictModal, setShowVerdictModal] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [resumedPending, setResumedPending] = useState<{
    mode: "start" | "respond";
    wordForBot: string;
  } | null>(null);

  const feedEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const allCluesDone = completedClues.length >= 3;
  const activeClueNum = Math.min(3, completedClues.length + 1);

  useEffect(() => {
    const saved = loadHumanTurn(roundNumber);
    if (saved) {
      setSecretWord(saved.secretWord);
      setCompletedClues(saved.completedClues);
      setCurrentWord(saved.currentWord);
      setJabblesCount(saved.jabblesCount);
      setComboStep(saved.comboStep);
      if (saved.messages.length > 0) {
        setMessages(saved.messages);
      }
      if (saved.pendingAction) {
        setResumedPending(saved.pendingAction);
      }
    }
    setHydrated(true);
  }, [roundNumber]);

  useEffect(() => {
    if (!hydrated) return;
    saveHumanTurn({
      roundNumber,
      secretWord,
      completedClues,
      currentWord,
      jabblesCount,
      comboStep,
      messages,
      pendingAction: aiNotice?.pendingAction ?? resumedPending ?? null,
    });
  }, [
    hydrated,
    roundNumber,
    secretWord,
    completedClues,
    currentWord,
    jabblesCount,
    comboStep,
    messages,
    aiNotice,
    resumedPending,
  ]);

  useEffect(() => {
    if (isSignedIn && aiNotice?.status === 401) {
      setAiNotice(null);
    }
  }, [isSignedIn, aiNotice?.status]);

  useEffect(() => {
    feedEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isBotThinking, aiNotice]);

  const appendMessage = (msg: Omit<ChatMessage, "id">) => {
    setMessages((prev) => [
      ...prev,
      { ...msg, id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}` },
    ]);
  };

  const applyBotResponse = (
    resp: BotLetterResponse,
    baseWord: string,
    mode: "start" | "respond",
    cluesOverride?: string[]
  ): string[] | null => {
    const activeCompleted = cluesOverride ?? completedClues;

    if (resp.reaction === "jabble") {
      setJabblesCount((j) => j + 1);
      playJabbleWobble();
      triggerHaptic("medium");
    } else {
      playJibberChime(comboStep + 1);
      triggerHaptic("light");
    }

    if (mode === "respond" && resp.action === "stop") {
      const nextClues = [...activeCompleted, baseWord];
      playStopLock(nextClues.length - 1);
      appendMessage({
        sender: "bot",
        kind: "stop",
        text: `${resp.message} (${baseWord})`,
      });
      setCompletedClues(nextClues);
      setCurrentWord("");
      setBotTargetHint(undefined);
      setComboStep((c) => c + 1);
      if (nextClues.length < 3) {
        appendMessage({
          sender: "system",
          kind: "info",
          text: `Clue ${nextClues.length} locked! ${personaName} is starting Clue ${nextClues.length + 1} of 3...`,
        });
        return nextClues;
      }
      appendMessage({
        sender: "system",
        kind: "info",
        text: `All 3 clues ready! Read them to ${guesserName}.`,
      });
      return null;
    }

    if (resp.letter) {
      const nextWord = mode === "start" ? resp.letter : baseWord + resp.letter;
      setCurrentWord(nextWord);
      setBotTargetHint(resp.targetHint);
      setComboStep((c) => c + 1);
      appendMessage({
        sender: "bot",
        kind: mode === "start" ? "letter" : resp.reaction,
        letter: resp.letter,
        text: mode === "start" ? resp.message : `${resp.message} → "${resp.letter}"`,
      });
      inputRef.current?.focus();
    }
    return null;
  };

  const requestBotTurn = async (
    mode: "start" | "respond",
    wordForBot: string,
    forceOffline = false,
    cluesOverride?: string[]
  ) => {
    if (!secretWord) return;
    const activeCompleted = cluesOverride ?? completedClues;
    setAiNotice(null);

    if (forceOffline || useOfflineFallback) {
      setIsBotThinking(true);
      window.setTimeout(() => {
        const resp =
          mode === "start"
            ? startBotClueLetter(activeCompleted, secretWord, persona)
            : respondToHumanLetter(wordForBot, activeCompleted, secretWord, persona);
        const nextCluesAfterBotStop = applyBotResponse(resp, wordForBot, mode, activeCompleted);
        if (nextCluesAfterBotStop && nextCluesAfterBotStop.length < 3) {
          window.setTimeout(() => {
            const openResp = startBotClueLetter(nextCluesAfterBotStop, secretWord, persona);
            applyBotResponse(openResp, "", "start", nextCluesAfterBotStop);
            setIsBotThinking(false);
          }, 260);
          return;
        }
        setIsBotThinking(false);
      }, 260);
      return;
    }

    setIsBotThinking(true);
    let chainingNextClue: string[] | null = null;
    try {
      const res = await fetch("/api/ai/clue-letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          secretWord,
          currentWord: wordForBot,
          existingClues: activeCompleted,
          previousTargetHint: mode === "respond" ? botTargetHint : undefined,
          persona,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        code?: string;
        reaction?: "jibber" | "jabble";
        action?: "letter" | "stop";
        letter?: string;
        targetHint?: string;
        message?: string;
      };

      if (!res.ok) {
        setAiNotice({
          status: res.status,
          code: data.code || "unavailable",
          message:
            data.error ||
            (res.status === 403
              ? "AI is currently disabled for this app."
              : res.status === 429
              ? "AI quota or rate limit reached."
              : "AI is temporarily unavailable."),
          pendingAction: { mode, wordForBot },
        });
        setIsBotThinking(false);
        return;
      }

      const resp: BotLetterResponse = {
        reaction: data.reaction === "jabble" ? "jabble" : "jibber",
        action: data.action === "stop" ? "stop" : "letter",
        letter: typeof data.letter === "string" ? data.letter.slice(0, 1).toUpperCase() : undefined,
        targetHint: data.targetHint,
        message: typeof data.message === "string" ? data.message : "Jibber!",
      };
      chainingNextClue = applyBotResponse(resp, wordForBot, mode, activeCompleted);
    } catch {
      setAiNotice({
        status: 503,
        code: "unavailable",
        message: "Could not reach the AI service. Retry or continue with the offline bot.",
        pendingAction: { mode, wordForBot },
      });
    } finally {
      if (!chainingNextClue) {
        setIsBotThinking(false);
      }
    }

    // When the bot says STOP (and it wasn't the 3rd clue), the bot immediately submits
    // the first letter of the next clue.
    if (chainingNextClue && chainingNextClue.length < 3) {
      await requestBotTurn("start", "", forceOffline, chainingNextClue);
    }
  };

  useEffect(() => {
    if (!hydrated || !isSignedIn || !secretWord || !resumedPending || isBotThinking) return;
    const pending = resumedPending;
    setResumedPending(null);
    void requestBotTurn(pending.mode, pending.wordForBot);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, isSignedIn, secretWord, resumedPending, isBotThinking]);

  const handleLockSecretWord = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = secretWordInput.toUpperCase().replace(/[^A-Z]/g, "").trim();
    if (!cleaned) return;
    playTapPop(2);
    triggerHaptic("medium");
    setSecretWord(cleaned);
    setSecretWordInput("");
    setRevealSecret(false);
  };

  const lockCurrentClue = (caller: "human" | "bot", customBotText?: string) => {
    const wordToLock = currentWord.trim().toUpperCase();
    if (!wordToLock) return;

    const nextClues = [...completedClues, wordToLock];
    playStopLock(nextClues.length - 1);
    triggerHaptic("medium");
    setAiNotice(null);

    appendMessage({
      sender: caller,
      kind: "stop",
      text: customBotText || `STOP! Clue ${nextClues.length} locked: "${wordToLock}"`,
    });

    setCompletedClues(nextClues);
    setCurrentWord("");
    setBotTargetHint(undefined);
    setComboStep((c) => c + 1);

    if (nextClues.length < 3) {
      appendMessage({
        sender: "system",
        kind: "info",
        text: `Clue ${nextClues.length + 1} of 3 — your turn! Enter the first letter.`,
      });
      inputRef.current?.focus();
    } else {
      appendMessage({
        sender: "system",
        kind: "info",
        text: `All 3 clues ready! Read them to ${guesserName}.`,
      });
    }
  };

  const handleHumanJibber = () => {
    if (allCluesDone) return;
    playJibberChime(comboStep);
    triggerHaptic("light");
    setComboStep((c) => c + 1);
    appendMessage({
      sender: "human",
      kind: "jibber",
      text: "Jibber! I understand your direction!",
    });
  };

  const handleHumanJabble = () => {
    if (allCluesDone) return;
    playJabbleWobble();
    triggerHaptic("medium");
    setJabblesCount((j) => j + 1);
    appendMessage({
      sender: "human",
      kind: "jabble",
      text: "Jabble! Wait, I'm confused!",
    });
  };

  const handleBotStartClue = () => {
    if (allCluesDone || isBotThinking || currentWord.length > 0) return;
    void requestBotTurn("start", "");
  };

  const handleSendLetter = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (allCluesDone || isBotThinking) return;
    const clean = letterInput.toUpperCase().replace(/[^A-Z]/g, "").slice(-1);
    if (!clean) return;

    const updatedWord = currentWord + clean;
    setCurrentWord(updatedWord);
    setLetterInput("");
    playTapPop(comboStep);
    triggerHaptic("light");

    appendMessage({
      sender: "human",
      kind: "letter",
      letter: clean,
      text: `Added "${clean}" → ${updatedWord}`,
    });

    void requestBotTurn("respond", updatedWord);
  };

  // Required Secret Word Gate before clue spelling begins
  if (!secretWord) {
    return (
      <div className="animate-slide-up flex flex-1 flex-col justify-between gap-4">
        <div className="rounded-3xl border border-[#1C1528]/10 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[#FF5A36]/12 px-2.5 py-0.5 text-xs font-extrabold text-[#FF5A36]">
              Round {roundNumber} • {clueGiverName} + {personaName}
            </span>
            <span className="flex items-center gap-1 text-xs font-bold text-[#645876]">
              <Lock className="h-3.5 w-3.5 text-[#FF5A36]" />
              Required
            </span>
          </div>

          <h2 className="mt-3 font-display text-2xl font-bold text-[#1C1528]">
            Enter the Secret Word
          </h2>
          <p className="mt-1 text-sm text-[#645876]">
            Hide the screen from <strong className="text-[#1C1528]">{guesserName}</strong>!{" "}
            {personaName} needs the secret word to help you spell related clues (exact or phonetic).
          </p>

          <form onSubmit={handleLockSecretWord} className="mt-5 space-y-3">
            <div className="relative">
              <input
                type={revealSecret ? "text" : "password"}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="characters"
                value={secretWordInput}
                onChange={(e) =>
                  setSecretWordInput(e.target.value.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 32))
                }
                placeholder="Type secret card word..."
                aria-label="Required secret word"
                required
                className="min-h-[54px] w-full rounded-2xl border-2 border-[#1C1528]/12 bg-[#FFF8F0] pl-4 pr-12 font-display text-xl font-bold uppercase tracking-widest text-[#1C1528] placeholder:font-sans placeholder:text-sm placeholder:font-medium placeholder:normal-case placeholder:tracking-normal placeholder:text-[#645876]/55 focus:border-[#FF5A36] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setRevealSecret((v) => !v)}
                aria-label={revealSecret ? "Hide secret word" : "Show secret word"}
                className="btn-tactile absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl text-[#645876] hover:bg-[#1C1528]/5 cursor-pointer"
              >
                {revealSecret ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            <button
              type="submit"
              disabled={secretWordInput.trim().length === 0}
              className="btn-tactile flex w-full min-h-[56px] items-center justify-center gap-2 rounded-2xl bg-[#FF5A36] px-6 py-3 font-display text-lg font-bold text-white shadow-md shadow-[#FF5A36]/30 disabled:opacity-40 cursor-pointer"
            >
              <Lock className="h-5 w-5" />
              <span>Lock Secret Word &amp; Start Clues</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col min-h-0">
      {/* Top Jibber / Jabble Controls + Clue Progress */}
      <div className="rounded-3xl border border-[#1C1528]/10 bg-white/95 p-3 shadow-sm">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#645876]">
            <span className="rounded-full bg-[#FF5A36]/12 px-2 py-0.5 text-[#FF5A36]">
              Round {roundNumber}
            </span>
            <span>
              {clueGiverName} + {personaName}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#0EA5A0]/12 px-2.5 py-0.5 text-[11px] font-bold text-[#0A827E]">
            <Lock className="h-3 w-3" />
            {useOfflineFallback ? "Offline Mode" : "AI Active"}
          </span>
        </div>

        {/* Required Top Jibber & Jabble Buttons for the Human */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            disabled={allCluesDone}
            onClick={handleHumanJibber}
            className="btn-tactile flex min-h-[46px] items-center justify-center gap-2 rounded-2xl bg-[#0EA5A0] px-3 py-2 text-sm font-extrabold text-white shadow-sm shadow-[#0EA5A0]/25 disabled:opacity-45 cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            <span>Jibber!</span>
            <span className="hidden sm:inline text-[11px] font-semibold opacity-85">
              (I get it)
            </span>
          </button>
          <button
            type="button"
            disabled={allCluesDone}
            onClick={handleHumanJabble}
            className="btn-tactile flex min-h-[46px] items-center justify-center gap-2 rounded-2xl bg-[#FFB800] px-3 py-2 text-sm font-extrabold text-[#1C1528] shadow-sm shadow-[#FFB800]/25 disabled:opacity-45 cursor-pointer"
          >
            <HelpCircle className="h-4 w-4" />
            <span>Jabble!</span>
            <span className="hidden sm:inline text-[11px] font-semibold opacity-80">
              (Confused)
            </span>
          </button>
        </div>

        {/* 3 Clue Progress Slots */}
        <div className="mt-2.5 grid grid-cols-3 gap-1.5">
          {[0, 1, 2].map((idx) => {
            const locked = completedClues[idx];
            const isCurrent = !allCluesDone && idx === completedClues.length;
            return (
              <div
                key={idx}
                className={`rounded-xl px-2 py-1.5 text-center text-xs font-bold transition-all ${
                  locked
                    ? "bg-[#0EA5A0]/12 text-[#0A827E] border border-[#0EA5A0]/30"
                    : isCurrent
                    ? "bg-[#FF5A36]/10 text-[#FF5A36] border border-[#FF5A36]/40"
                    : "bg-[#1C1528]/5 text-[#645876]/70 border border-transparent"
                }`}
              >
                <div className="text-[10px] uppercase tracking-wider opacity-75">
                  Clue {idx + 1}
                </div>
                <div className="font-display truncate text-sm">
                  {locked ? locked : isCurrent ? currentWord || "..." : "—"}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live Growing Word Banner (when spelling) */}
      {!allCluesDone && currentWord.length > 0 && (
        <div className="mt-2 flex items-center justify-center gap-1.5 py-1">
          {currentWord.split("").map((ch, i) => (
            <span
              key={`${i}-${ch}`}
              className="animate-letter-bounce inline-flex h-10 w-9 items-center justify-center rounded-xl border-2 border-[#1C1528]/15 bg-white font-display text-xl font-bold text-[#1C1528] shadow-sm"
            >
              {ch}
            </span>
          ))}
        </div>
      )}

      {/* AI Error / Disabled / Quota / Auth Banner */}
      {aiNotice && (
        <div className="animate-slide-up mt-2 rounded-2xl border border-[#FFB800]/50 bg-[#FFF4D6] p-3 text-xs text-[#92400E]">
          <div className="flex items-start gap-2">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
            <div className="flex-1">
              <p className="font-bold">{aiNotice.message}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {aiNotice.status === 401 && (
                  <Link
                    href="/auth"
                    className="btn-tactile rounded-xl bg-[#1C1528] px-3 py-1.5 text-[11px] font-extrabold text-white"
                  >
                    Sign In for AI
                  </Link>
                )}
                {aiNotice.pendingAction && aiNotice.status !== 401 && aiNotice.status !== 403 && (
                  <button
                    type="button"
                    onClick={() => {
                      const pending = aiNotice.pendingAction!;
                      void requestBotTurn(pending.mode, pending.wordForBot, false);
                    }}
                    className="btn-tactile rounded-xl bg-[#1C1528] px-3 py-1.5 text-[11px] font-extrabold text-white cursor-pointer"
                  >
                    Retry AI
                  </button>
                )}
                {aiNotice.pendingAction && (
                  <button
                    type="button"
                    onClick={() => {
                      const pending = aiNotice.pendingAction!;
                      setUseOfflineFallback(true);
                      void requestBotTurn(pending.mode, pending.wordForBot, true);
                    }}
                    className="btn-tactile rounded-xl bg-white px-3 py-1.5 text-[11px] font-extrabold text-[#1C1528] border border-[#1C1528]/15 cursor-pointer"
                  >
                    Continue Offline
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Messages-style Chat Interface */}
      <div className="mt-2 flex-1 overflow-y-auto rounded-3xl border border-[#1C1528]/8 bg-white/75 p-3 space-y-2.5 min-h-[175px] max-h-[320px]">
        {messages.map((m) => {
          if (m.sender === "system") {
            return (
              <div key={m.id} className="text-center">
                <span className="inline-block rounded-full bg-[#1C1528]/6 px-3 py-1 text-[11px] font-semibold text-[#645876]">
                  {m.text}
                </span>
              </div>
            );
          }

          const isHuman = m.sender === "human";
          return (
            <div
              key={m.id}
              className={`animate-pop-in flex items-end gap-2 ${
                isHuman ? "justify-end" : "justify-start"
              }`}
            >
              {!isHuman && (
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FF5A36] text-white shadow-sm">
                  <Bot className="h-4 w-4" />
                </div>
              )}
              <div
                className={`max-w-[78%] rounded-2xl px-3.5 py-2 text-sm font-medium shadow-xs ${
                  m.kind === "stop"
                    ? "bg-[#1C1528] text-white font-bold"
                    : m.kind === "jibber"
                    ? isHuman
                      ? "bg-[#0EA5A0] text-white"
                      : "bg-[#E6FAF8] text-[#0A827E] border border-[#0EA5A0]/25"
                    : m.kind === "jabble"
                    ? isHuman
                      ? "bg-[#FFB800] text-[#1C1528]"
                      : "bg-[#FFF4D6] text-[#92400E] border border-[#FFB800]/40"
                    : isHuman
                    ? "bg-[#FF5A36] text-white"
                    : "bg-white text-[#1C1528] border border-[#1C1528]/10"
                }`}
              >
                {m.letter && (
                  <span className="mr-1.5 inline-flex h-6 w-6 items-center justify-center rounded-lg bg-black/15 font-display text-sm font-bold">
                    {m.letter}
                  </span>
                )}
                <span>{m.text}</span>
              </div>
              {isHuman && (
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1C1528] text-white shadow-sm">
                  <User className="h-4 w-4" />
                </div>
              )}
            </div>
          );
        })}

        {isBotThinking && (
          <div className="flex items-center gap-2 text-xs font-semibold text-[#645876]">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF5A36]/15 text-[#FF5A36]">
              <Bot className="h-4 w-4" />
            </div>
            <span>{personaName} is thinking...</span>
          </div>
        )}
        <div ref={feedEndRef} />
      </div>

      {/* Bottom Thumb Zone Controls — STOP button directly below Submit button */}
      <div className="mt-3 rounded-3xl border border-[#1C1528]/10 bg-white p-3 shadow-md">
        {!allCluesDone ? (
          <div className="space-y-2.5">
            <form onSubmit={handleSendLetter} className="flex items-stretch gap-2.5">
              <div className="flex flex-1 flex-col gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  inputMode="text"
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="characters"
                  maxLength={2}
                  value={letterInput}
                  onChange={(e) => {
                    const val = e.target.value.toUpperCase().replace(/[^A-Z]/g, "");
                    setLetterInput(val.slice(-1));
                  }}
                  placeholder={`Clue ${activeClueNum} letter...`}
                  aria-label="Enter next letter"
                  className="min-h-[52px] w-full flex-1 rounded-2xl border-2 border-[#1C1528]/12 bg-[#FFF8F0] px-4 text-center font-display text-2xl font-bold uppercase tracking-widest text-[#1C1528] placeholder:font-sans placeholder:text-sm placeholder:font-semibold placeholder:tracking-normal placeholder:text-[#645876]/60 focus:border-[#FF5A36] focus:outline-none"
                />
                {currentWord.length === 0 && (
                  <button
                    type="button"
                    disabled={isBotThinking}
                    onClick={handleBotStartClue}
                    className="btn-tactile w-full min-h-[44px] rounded-2xl border border-[#FF5A36]/30 bg-[#FFF8F0] px-3 py-2 text-xs font-extrabold text-[#FF5A36] cursor-pointer"
                  >
                    Let {personaName} start Clue {activeClueNum}
                  </button>
                )}
              </div>

              {/* Submit button with STOP button directly below it */}
              <div className="flex w-[112px] shrink-0 flex-col gap-2">
                <button
                  type="submit"
                  disabled={!letterInput || isBotThinking}
                  className="btn-tactile flex min-h-[52px] w-full items-center justify-center gap-1.5 rounded-2xl bg-[#FF5A36] px-3 text-sm font-extrabold text-white shadow-sm shadow-[#FF5A36]/30 disabled:opacity-40 cursor-pointer"
                  aria-label="Submit letter"
                >
                  <Send className="h-4 w-4" />
                  <span>Submit</span>
                </button>
                <button
                  type="button"
                  disabled={currentWord.length === 0 || isBotThinking}
                  onClick={() => lockCurrentClue("human")}
                  className="btn-tactile flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-2xl bg-[#1C1528] px-3 text-sm font-extrabold text-white shadow-sm disabled:opacity-35 cursor-pointer"
                >
                  <OctagonX className="h-4 w-4 text-[#FF5A36]" />
                  <span>STOP</span>
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="rounded-2xl bg-[#FFF8F0] p-3 text-center border border-[#FF5A36]/20">
              <p className="text-xs font-bold uppercase tracking-wider text-[#645876]">
                Read these 3 clues to {guesserName}
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
                {completedClues.map((c, idx) => (
                  <span
                    key={idx}
                    className="rounded-xl bg-white px-3.5 py-1.5 font-display text-lg font-bold text-[#1C1528] shadow-xs border border-[#1C1528]/10"
                  >
                    {idx + 1}. {c}
                  </span>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                playTapPop(3);
                triggerHaptic("light");
                setShowVerdictModal(true);
              }}
              className="btn-tactile flex w-full min-h-[54px] items-center justify-center gap-2 rounded-2xl bg-[#FF5A36] px-5 py-3 font-display text-lg font-bold text-white shadow-md shadow-[#FF5A36]/30 cursor-pointer"
            >
              <Check className="h-5 w-5" />
              <span>{guesserName} Guessed — Score Round</span>
            </button>
          </div>
        )}
      </div>

      {/* End-of-round Human Guesser Verdict Pop-Up */}
      {showVerdictModal && (
        <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-[#1C1528]/55 p-4 backdrop-blur-xs">
          <div className="animate-pop-in w-full max-w-sm rounded-3xl border-2 border-[#1C1528]/10 bg-white p-6 text-center shadow-2xl">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FF5A36]/12 text-3xl">
              🎯
            </div>
            <h3 className="font-display text-2xl font-bold text-[#1C1528]">
              Did {guesserName} get it right?
            </h3>
            <p className="mt-1 text-sm text-[#645876]">
              Clues: {completedClues.join(" • ")}
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowVerdictModal(false);
                  onRoundVerdict(true, completedClues, jabblesCount);
                }}
                className="btn-tactile flex min-h-[56px] flex-col items-center justify-center rounded-2xl bg-[#0EA5A0] px-4 py-3 font-display text-base font-bold text-white shadow-md shadow-[#0EA5A0]/30 cursor-pointer"
              >
                <span>🎉 Yes!</span>
                <span className="text-[11px] font-sans font-semibold opacity-85">Confetti!</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowVerdictModal(false);
                  onRoundVerdict(false, completedClues, jabblesCount);
                }}
                className="btn-tactile flex min-h-[56px] flex-col items-center justify-center rounded-2xl bg-[#E63946] px-4 py-3 font-display text-base font-bold text-white shadow-md shadow-[#E63946]/30 cursor-pointer"
              >
                <span>🍅 No!</span>
                <span className="text-[11px] font-sans font-semibold opacity-85">
                  Throw Tomatoes
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
