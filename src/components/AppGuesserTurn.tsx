"use client";

import { useState } from "react";
import { Bot, Check, Sparkles, X } from "lucide-react";
import { guessWordFromClues, type BotGuessResult, type BotPersonaId } from "@/lib/word-engine";
import { playJibberChime, playTapPop, triggerHaptic } from "@/lib/sound-engine";

interface AppGuesserTurnProps {
  roundNumber: number;
  persona: BotPersonaId;
  personaName: string;
  onRoundVerdict: (won: boolean, clues: string[], botGuess: string) => void;
}

export function AppGuesserTurn({
  roundNumber,
  persona,
  personaName,
  onRoundVerdict,
}: AppGuesserTurnProps) {
  const [clue1, setClue1] = useState("");
  const [clue2, setClue2] = useState("");
  const [clue3, setClue3] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [guessResult, setGuessResult] = useState<BotGuessResult | null>(null);

  const canSubmit =
    clue1.trim().length > 0 && clue2.trim().length > 0 && clue3.trim().length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit || isThinking) return;

    const clues: [string, string, string] = [
      clue1.trim().toUpperCase(),
      clue2.trim().toUpperCase(),
      clue3.trim().toUpperCase(),
    ];

    playTapPop(2);
    triggerHaptic("medium");
    setIsThinking(true);

    window.setTimeout(() => {
      const result = guessWordFromClues(clues, persona);
      setGuessResult(result);
      setIsThinking(false);
      playJibberChime(4);
      triggerHaptic("light");
    }, 420);
  };

  const submittedClues = [
    clue1.trim().toUpperCase(),
    clue2.trim().toUpperCase(),
    clue3.trim().toUpperCase(),
  ];

  return (
    <div className="flex flex-1 flex-col justify-between gap-4">
      {/* Top Context Card */}
      <div className="rounded-3xl border border-[#1C1528]/10 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-[#FF5A36]/12 px-2.5 py-0.5 text-xs font-extrabold text-[#FF5A36]">
            Round {roundNumber} • App Guesses!
          </span>
          <span className="flex items-center gap-1 text-xs font-bold text-[#0EA5A0]">
            <Bot className="h-4 w-4" />
            {personaName}
          </span>
        </div>

        <h2 className="mt-2 font-display text-xl font-bold text-[#1C1528]">
          {guessResult ? `${personaName} has a guess!` : "Enter your 3 clues"}
        </h2>
        <p className="text-sm text-[#645876]">
          {guessResult
            ? "Check your secret word and tell the bot if it nailed it."
            : "Both humans collaborate on 3 clue words, then enter them below."}
        </p>
      </div>

      {/* Main Interactive Area */}
      {!guessResult ? (
        <form onSubmit={handleSubmit} className="flex flex-1 flex-col justify-between gap-4">
          <div className="space-y-3 rounded-3xl border border-[#1C1528]/10 bg-white/95 p-4 shadow-sm">
            {[
              { label: "Clue 1", val: clue1, set: setClue1, placeholder: "e.g. YELLOW" },
              { label: "Clue 2", val: clue2, set: setClue2, placeholder: "e.g. CURVED" },
              { label: "Clue 3", val: clue3, set: setClue3, placeholder: "e.g. MONKEY" },
            ].map((item, idx) => (
              <div key={item.label} className="space-y-1">
                <label
                  htmlFor={`clue-input-${idx + 1}`}
                  className="block text-xs font-extrabold uppercase tracking-wider text-[#645876]"
                >
                  {item.label}
                </label>
                <input
                  id={`clue-input-${idx + 1}`}
                  type="text"
                  autoComplete="off"
                  value={item.val}
                  onChange={(e) => item.set(e.target.value.toUpperCase())}
                  placeholder={item.placeholder}
                  className="min-h-[50px] w-full rounded-2xl border-2 border-[#1C1528]/12 bg-[#FFF8F0] px-4 font-display text-lg font-bold uppercase tracking-wide text-[#1C1528] placeholder:font-sans placeholder:text-sm placeholder:font-medium placeholder:normal-case placeholder:text-[#645876]/55 focus:border-[#FF5A36] focus:outline-none"
                />
              </div>
            ))}
          </div>

          {/* Bottom Thumb Zone Submit */}
          <div className="rounded-3xl border border-[#1C1528]/10 bg-white p-3 shadow-md">
            <button
              type="submit"
              disabled={!canSubmit || isThinking}
              className="btn-tactile flex w-full min-h-[56px] items-center justify-center gap-2 rounded-2xl bg-[#FF5A36] px-6 py-3 font-display text-lg font-bold text-white shadow-md shadow-[#FF5A36]/30 disabled:opacity-40 cursor-pointer"
            >
              <Sparkles className="h-5 w-5" />
              <span>{isThinking ? `${personaName} is thinking...` : "Submit 3 Clues"}</span>
            </button>
          </div>
        </form>
      ) : (
        <div className="flex flex-1 flex-col justify-between gap-4">
          {/* Fun "Is it [word]?" Prompt Card */}
          <div className="animate-pop-in flex flex-1 flex-col items-center justify-center rounded-3xl border-3 border-[#FF5A36] bg-white p-6 text-center shadow-lg">
            <div className="animate-float mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FF5A36] text-white shadow-md shadow-[#FF5A36]/30">
              <Bot className="h-9 w-9" />
            </div>

            <div className="mb-2 flex flex-wrap justify-center gap-1.5">
              {submittedClues.map((c, i) => (
                <span
                  key={i}
                  className="rounded-full bg-[#FFF8F0] px-2.5 py-0.5 text-xs font-bold text-[#645876] border border-[#1C1528]/10"
                >
                  {c}
                </span>
              ))}
            </div>

            <p className="text-sm font-semibold text-[#645876]">{guessResult.banter}</p>
            <h3 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1C1528]">
              Is it <span className="text-[#FF5A36]">{guessResult.guess}</span>?
            </h3>
            <span className="mt-2 rounded-full bg-[#0EA5A0]/12 px-3 py-0.5 text-xs font-bold text-[#0A827E]">
              {guessResult.confidence}% confident
            </span>
          </div>

          {/* Bottom Thumb Zone Yes / No Buttons */}
          <div className="grid grid-cols-2 gap-3 rounded-3xl border border-[#1C1528]/10 bg-white p-3 shadow-md">
            <button
              type="button"
              onClick={() => onRoundVerdict(true, submittedClues, guessResult.guess)}
              className="btn-tactile flex min-h-[58px] items-center justify-center gap-2 rounded-2xl bg-[#0EA5A0] px-4 py-3 font-display text-lg font-bold text-white shadow-md shadow-[#0EA5A0]/30 cursor-pointer"
            >
              <Check className="h-5 w-5" />
              <span>Yes!</span>
            </button>
            <button
              type="button"
              onClick={() => onRoundVerdict(false, submittedClues, guessResult.guess)}
              className="btn-tactile flex min-h-[58px] items-center justify-center gap-2 rounded-2xl bg-[#E63946] px-4 py-3 font-display text-lg font-bold text-white shadow-md shadow-[#E63946]/30 cursor-pointer"
            >
              <X className="h-5 w-5" />
              <span>No!</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
