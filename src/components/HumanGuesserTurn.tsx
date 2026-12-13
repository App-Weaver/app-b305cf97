"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, Check, EyeOff, OctagonX, Send, Sparkles, User, HelpCircle } from "lucide-react";
import {
  respondToHumanLetter,
  startBotClueLetter,
  type BotPersonaId,
} from "@/lib/word-engine";
import {
  playJabbleWobble,
  playJibberChime,
  playStopLock,
  playTapPop,
  triggerHaptic,
} from "@/lib/sound-engine";

export interface ChatMessage {
  id: string;
  sender: "human" | "bot" | "system";
  kind: "letter" | "jibber" | "jabble" | "stop" | "info";
  text: string;
  letter?: string;
}

interface HumanGuesserTurnProps {
  roundNumber: number;
  guesserName: string;
  clueGiverName: string;
  persona: BotPersonaId;
  personaName: string;
  onRoundVerdict: (won: boolean, clues: string[], jabblesCount: number) => void;
}

export function HumanGuesserTurn({
  roundNumber,
  guesserName,
  clueGiverName,
  persona,
  personaName,
  onRoundVerdict,
}: HumanGuesserTurnProps) {
  const [secretWord, setSecretWord] = useState("");
  const [showSecretInput, setShowSecretInput] = useState(false);

  const [completedClues, setCompletedClues] = useState<string[]>([]);
  const [currentWord, setCurrentWord] = useState("");
  const [letterInput, setLetterInput] = useState("");
  const [isBotThinking, setIsBotThinking] = useState(false);
  const [jabblesCount, setJabblesCount] = useState(0);
  const [comboStep, setComboStep] = useState(0);

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "welcome",
      sender: "bot",
      kind: "info",
      text: `Let's spell 3 clues for ${guesserName}! Send the first letter for Clue 1, or tap "Bot Starts".`,
    },
  ]);

  const [showVerdictModal, setShowVerdictModal] = useState(false);

  const feedEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const allCluesDone = completedClues.length >= 3;
  const activeClueNum = Math.min(3, completedClues.length + 1);

  useEffect(() => {
    feedEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isBotThinking]);

  const appendMessage = (msg: Omit<ChatMessage, "id">) => {
    setMessages((prev) => [
      ...prev,
      { ...msg, id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}` },
    ]);
  };

  const lockCurrentClue = (caller: "human" | "bot", customBotText?: string) => {
    const wordToLock = currentWord.trim().toUpperCase();
    if (!wordToLock) return;

    const nextClues = [...completedClues, wordToLock];
    playStopLock(nextClues.length - 1);
    triggerHaptic("medium");

    appendMessage({
      sender: caller,
      kind: "stop",
      text:
        customBotText ||
        (caller === "human"
          ? `STOP! Clue ${nextClues.length} locked: "${wordToLock}"`
          : `STOP! Clue ${nextClues.length} locked: "${wordToLock}"`),
    });

    setCompletedClues(nextClues);
    setCurrentWord("");
    setComboStep((c) => c + 1);

    if (nextClues.length < 3) {
      appendMessage({
        sender: "system",
        kind: "info",
        text: `Now building Clue ${nextClues.length + 1} of 3 — send a letter or let ${personaName} open!`,
      });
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
    setIsBotThinking(true);
    window.setTimeout(() => {
      const resp = startBotClueLetter(completedClues, secretWord || undefined, persona);
      const letter = resp.letter || "S";
      setCurrentWord(letter);
      playJibberChime(comboStep);
      triggerHaptic("light");
      appendMessage({
        sender: "bot",
        kind: "letter",
        letter,
        text: resp.message,
      });
      setIsBotThinking(false);
      inputRef.current?.focus();
    }, 320);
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

    setIsBotThinking(true);
    window.setTimeout(() => {
      const resp = respondToHumanLetter(
        updatedWord,
        completedClues,
        secretWord || undefined,
        persona
      );

      if (resp.reaction === "jabble") {
        setJabblesCount((j) => j + 1);
        playJabbleWobble();
        triggerHaptic("medium");
      } else {
        playJibberChime(comboStep + 1);
        triggerHaptic("light");
      }

      if (resp.action === "stop") {
        // Bot decides to STOP and lock the clue word
        setIsBotThinking(false);
        const nextClues = [...completedClues, updatedWord];
        playStopLock(nextClues.length - 1);
        appendMessage({
          sender: "bot",
          kind: "stop",
          text: `${resp.message} (${updatedWord})`,
        });
        setCompletedClues(nextClues);
        setCurrentWord("");
        setComboStep((c) => c + 1);
        if (nextClues.length < 3) {
          appendMessage({
            sender: "system",
            kind: "info",
            text: `Clue ${nextClues.length + 1} of 3 ready — send the first letter!`,
          });
        }
      } else if (resp.letter) {
        const nextWord = updatedWord + resp.letter;
        setCurrentWord(nextWord);
        setComboStep((c) => c + 1);
        appendMessage({
          sender: "bot",
          kind: resp.reaction,
          letter: resp.letter,
          text: `${resp.message} → "${resp.letter}"`,
        });
        setIsBotThinking(false);
        inputRef.current?.focus();
      } else {
        setIsBotThinking(false);
      }
    }, 360);
  };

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
          <button
            type="button"
            onClick={() => setShowSecretInput((v) => !v)}
            className="btn-tactile flex items-center gap-1 rounded-full border border-[#1C1528]/12 bg-[#FFF8F0] px-2.5 py-1 text-[11px] font-bold text-[#645876] cursor-pointer"
          >
            <EyeOff className="h-3 w-3" />
            {secretWord ? "Secret Set" : "Secret Word"}
          </button>
        </div>

        {showSecretInput && (
          <div className="animate-slide-up mb-2.5 flex items-center gap-2 rounded-2xl bg-[#FFF8F0] p-2 border border-[#FF5A36]/20">
            <input
              type="password"
              value={secretWord}
              onChange={(e) => setSecretWord(e.target.value.toUpperCase().replace(/[^A-Z]/g, ""))}
              placeholder="Optional secret card word..."
              className="w-full bg-transparent px-2 text-sm font-bold text-[#1C1528] placeholder:font-normal placeholder:text-[#645876]/60 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowSecretInput(false)}
              className="btn-tactile rounded-xl bg-[#1C1528] px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
            >
              Hide
            </button>
          </div>
        )}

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

      {/* Messages-style Chat Interface */}
      <div className="mt-2 flex-1 overflow-y-auto rounded-3xl border border-[#1C1528]/8 bg-white/75 p-3 space-y-2.5 min-h-[190px] max-h-[340px]">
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

      {/* Bottom Thumb Zone Controls */}
      <div className="mt-3 rounded-3xl border border-[#1C1528]/10 bg-white p-3 shadow-md">
        {!allCluesDone ? (
          <div className="space-y-2.5">
            <form onSubmit={handleSendLetter} className="flex items-center gap-2">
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
                className="min-h-[52px] flex-1 rounded-2xl border-2 border-[#1C1528]/12 bg-[#FFF8F0] px-4 text-center font-display text-2xl font-bold uppercase tracking-widest text-[#1C1528] placeholder:font-sans placeholder:text-sm placeholder:font-semibold placeholder:tracking-normal placeholder:text-[#645876]/60 focus:border-[#FF5A36] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!letterInput || isBotThinking}
                className="btn-tactile flex min-h-[52px] min-w-[56px] items-center justify-center rounded-2xl bg-[#FF5A36] px-4 font-bold text-white shadow-sm shadow-[#FF5A36]/30 disabled:opacity-40 cursor-pointer"
                aria-label="Send letter"
              >
                <Send className="h-5 w-5" />
              </button>
              <button
                type="button"
                disabled={currentWord.length === 0 || isBotThinking}
                onClick={() => lockCurrentClue("human")}
                className="btn-tactile flex min-h-[52px] items-center justify-center gap-1.5 rounded-2xl bg-[#1C1528] px-4 text-sm font-extrabold text-white shadow-sm disabled:opacity-35 cursor-pointer"
              >
                <OctagonX className="h-4 w-4 text-[#FF5A36]" />
                <span>STOP</span>
              </button>
            </form>

            {currentWord.length === 0 && (
              <button
                type="button"
                disabled={isBotThinking}
                onClick={handleBotStartClue}
                className="btn-tactile w-full min-h-[44px] rounded-2xl border border-[#FF5A36]/30 bg-[#FFF8F0] px-3 py-2 text-xs font-extrabold text-[#FF5A36] cursor-pointer"
              >
                Let {personaName} pick the first letter for Clue {activeClueNum}
              </button>
            )}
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
