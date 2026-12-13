import {
  callRuntimeAi,
  type AiErrorCode,
  type RuntimeAiRequest,
  type RuntimeAiResult,
} from "./ai-runtime.ts";
import {
  guessWordFromClues,
  respondToHumanLetter,
  startBotClueLetter,
  type BotPersonaId,
} from "./word-engine.ts";

export type CallAiFn = (req: RuntimeAiRequest) => Promise<RuntimeAiResult>;

/**
 * Target temperature profile per task type.
 * Note: The App Generator runtime AI endpoint schema accepts
 * { operation, input, instructions?, maxOutputTokens?, idempotencyKey? }
 * without a wire `temperature` parameter, so prompts enforce low-variance
 * structured output for continuing clues and guessing.
 */
export const RECOMMENDED_TEMPERATURES = {
  startClue: 0.6,
  continueClue: 0.2,
  guessWord: 0.2,
} as const;

export function sanitizeAlpha(raw: unknown, maxLen: number): string {
  if (typeof raw !== "string") return "";
  return raw.toUpperCase().replace(/[^A-Z]/g, "").slice(0, maxLen);
}

export function sanitizeClueInput(raw: unknown): string {
  if (typeof raw !== "string") return "";
  return raw
    .toUpperCase()
    .replace(/[^A-Z0-9 -]/g, "")
    .trim()
    .slice(0, 32);
}

/**
 * Returns true if `candidate` matches, contains, is contained in,
 * or shares a strong root/stem with `secretWord`.
 */
export function sharesRootWithSecret(candidate: string, secretWord: string): boolean {
  const c = sanitizeAlpha(candidate, 32);
  const s = sanitizeAlpha(secretWord, 32);
  if (!c || !s) return false;
  if (c === s) return true;
  if (c.length >= 3 && s.includes(c)) return true;
  if (s.length >= 3 && c.includes(s)) return true;

  // Strip common English inflections/suffixes to catch root sharing (e.g. RUN/RUNNING, DOG/DOGGY)
  const stem = (w: string) =>
    w.replace(/(ING|ERS|EST|IES|IED|ED|ER|ES|LY|S)$/, "");
  const cs = stem(c);
  const ss = stem(s);
  if (cs.length >= 3 && ss.length >= 3 && (cs === ss || cs.startsWith(ss) || ss.startsWith(cs))) {
    return true;
  }

  // Shared 4+ character prefix on closely related forms
  if (c.length >= 4 && s.length >= 4 && c.slice(0, 4) === s.slice(0, 4)) {
    return true;
  }

  return false;
}

function isDuplicateClue(candidate: string, completedClues: string[]): boolean {
  const c = sanitizeAlpha(candidate, 32);
  return completedClues.some((clue) => sanitizeAlpha(clue, 32) === c);
}

function formatHyphenated(word: string): string {
  if (!word) return "EMPTY";
  return `${word} (${word.split("").join("-")})`;
}

/**
 * Forgiving parser for both JSON and `KEY: value` lines.
 */
function extractStructuredFields(rawOutput: string): Record<string, string> {
  const fields: Record<string, string> = {};
  const trimmed = rawOutput.trim();

  // Attempt JSON extraction if the model responded with JSON
  const jsonMatch = trimmed.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    try {
      const parsed = JSON.parse(jsonMatch[0]) as Record<string, unknown>;
      for (const [k, v] of Object.entries(parsed)) {
        const key = k.toUpperCase().replace(/[^A-Z0-9_]/g, "_");
        if (Array.isArray(v)) {
          fields[key] = v.map((item) => String(item)).join(", ");
        } else if (v !== null && v !== undefined) {
          fields[key] = String(v);
        }
      }
      if (Object.keys(fields).length > 0) return fields;
    } catch {
      // Fall through to KEY: value line parsing
    }
  }

  // Parse KEY: value lines with forgiving regex (handles markdown bolding/bullets)
  const lineRegex = /(?:^|\n)\s*[-*]?\s*\*?\*?([A-Za-z_]+)\*?\*?\s*:\s*([^\n]+)/g;
  let match: RegExpExecArray | null;
  while ((match = lineRegex.exec(trimmed)) !== null) {
    const key = match[1].toUpperCase().trim();
    const val = match[2].replace(/^\*+|\*+$/g, "").trim();
    if (!fields[key]) {
      fields[key] = val;
    }
  }

  return fields;
}

function parseYesNo(val?: string): "YES" | "NO" | null {
  if (!val) return null;
  const upper = val.toUpperCase().trim();
  if (/^YES\b|^TRUE\b/.test(upper)) return "YES";
  if (/^NO\b|^FALSE\b/.test(upper)) return "NO";
  return null;
}

function extractFirstWordToken(val?: string): string {
  if (!val) return "";
  const cleaned = val
    .toUpperCase()
    .replace(/["'`()[\].!,?:;]/g, " ")
    .trim();
  const firstToken = cleaned.split(/\s+/)[0] ?? "";
  return sanitizeAlpha(firstToken, 24);
}

function extractWordList(val?: string): string[] {
  if (!val) return [];
  return val
    .toUpperCase()
    .split(/[,/|;]+/)
    .map((part) => extractFirstWordToken(part))
    .filter((w) => w.length >= 2);
}

export function buildClueBanter(
  persona: BotPersonaId,
  reaction: "jibber" | "jabble",
  action: "letter" | "stop"
): string {
  if (action === "stop") {
    if (persona === "detective") return "Jibber. STOP — solid clue locked!";
    if (persona === "poet") return "Jibber! STOP — a finished stanza!";
    if (persona === "chaos") return "STOP!! Mic drop on that clue!";
    return reaction === "jabble"
      ? "Jabble! STOP — let's lock this clue and move on!"
      : "Jibber! STOP — that's a strong clue!";
  }
  if (reaction === "jabble") {
    if (persona === "detective") return "Jabble... steering carefully with:";
    if (persona === "poet") return "Jabble?! A wild twist! Weaving:";
    if (persona === "chaos") return "JABBLE?! Chaotic spelling, rolling with:";
    return "Jabble?! Steering the clue with:";
  }
  if (persona === "detective") return "Jibber. I see the clue taking shape.";
  if (persona === "poet") return "Jibber! Our minds rhyme together.";
  if (persona === "chaos") return "JIBBER!! Big brain energy!";
  return "Jibber! I see where you're going!";
}

export interface ClueLetterParams {
  secretWord: string;
  currentWord: string;
  existingClues: string[];
  mode: "start" | "respond";
  persona: BotPersonaId;
  userId?: string;
}

export type ClueLetterOutcome =
  | {
      ok: true;
      reaction: "jibber" | "jabble";
      action: "letter" | "stop";
      letter?: string;
      targetHint?: string;
      message: string;
      source: "ai" | "fallback";
    }
  | {
      ok: false;
      status: number;
      code: AiErrorCode;
      message: string;
    };

function isValidStartWord(word: string, secretWord: string, completedClues: string[]): boolean {
  return (
    word.length >= 3 &&
    word.length <= 12 &&
    !sharesRootWithSecret(word, secretWord) &&
    !isDuplicateClue(word, completedClues)
  );
}

function isValidContinuationWord(
  word: string,
  currentWord: string,
  secretWord: string,
  completedClues: string[]
): boolean {
  return (
    word.startsWith(currentWord) &&
    word.length > currentWord.length &&
    !sharesRootWithSecret(word, secretWord) &&
    !isDuplicateClue(word, completedClues)
  );
}

export async function runAiClueLetter(
  params: ClueLetterParams,
  callAi: CallAiFn = callRuntimeAi
): Promise<ClueLetterOutcome> {
  const secretWord = sanitizeAlpha(params.secretWord, 32);
  const currentWord = sanitizeAlpha(params.currentWord, 24);
  const completedClues = params.existingClues
    .map((c) => sanitizeAlpha(c, 24))
    .filter(Boolean)
    .slice(0, 3);
  const cluesRemaining = Math.max(1, 3 - completedClues.length);
  const isStart = params.mode === "start" || currentWord.length === 0;
  const userTag = (params.userId ?? "anon").slice(0, 20);
  const nonce = Date.now();

  const snapshotLines = [
    `SECRET_WORD: ${secretWord}`,
    `COMPLETED_CLUES: ${completedClues.length > 0 ? completedClues.join(", ") : "NONE"}`,
    `CURRENT_CLUE: ${formatHyphenated(currentWord)}`,
    `CLUES_REMAINING: ${cluesRemaining}`,
  ];

  // =========================================================================
  // A. START CLUE (CURRENT_CLUE empty)
  // =========================================================================
  if (isStart) {
    // Strictly <= 400 chars
    const startInstructions =
      "Jibber Jabble clue partner (ages 8+ party game). Pick ONE short (4-7 letters), obvious, concrete, everyday single-word clue for SECRET_WORD. Do NOT use SECRET_WORD, its root/substring, or any word/concept in COMPLETED_CLUES. Reply ONLY with:\nINTENDED_WORD: <WORD>";

    const startInput = [
      ...snapshotLines,
      "Task: Choose one short (4-7 letters), obvious everyday single-word clue for SECRET_WORD avoiding its root and COMPLETED_CLUES.",
    ].join("\n");

    const first = await callAi({
      operation: "extract",
      input: startInput,
      instructions: startInstructions,
      maxOutputTokens: 64,
      idempotencyKey: `clue-start:${userTag}:${nonce}`,
    });

    if (!first.ok) {
      return { ok: false, status: first.status, code: first.code, message: first.message };
    }

    const fields = extractStructuredFields(first.output);
    let chosen = extractFirstWordToken(fields.INTENDED_WORD || fields.WORD);

    // Retry once with minimal prompt if parse or validation failed
    if (!isValidStartWord(chosen, secretWord, completedClues)) {
      const retry = await callAi({
        operation: "extract",
        input: [
          ...snapshotLines,
          `Give ONE simple 4-7 letter English clue word for ${secretWord} (not ${secretWord}, not ${completedClues.join(", ") || "NONE"}).`,
        ].join("\n"),
        instructions: "Reply ONLY with one line:\nINTENDED_WORD: <SINGLE_WORD>",
        maxOutputTokens: 32,
        idempotencyKey: `clue-start-retry:${userTag}:${nonce}`,
      });

      if (retry.ok) {
        const retryFields = extractStructuredFields(retry.output);
        const retryWord = extractFirstWordToken(
          retryFields.INTENDED_WORD || retryFields.WORD || retry.output
        );
        if (isValidStartWord(retryWord, secretWord, completedClues)) {
          chosen = retryWord;
        }
      }
    }

    if (isValidStartWord(chosen, secretWord, completedClues)) {
      const letter = chosen[0];
      return {
        ok: true,
        reaction: "jibber",
        action: "letter",
        letter,
        targetHint: chosen,
        message: `Jibber! Starting Clue ${completedClues.length + 1} with "${letter}"!`,
        source: "ai",
      };
    }

    // Clean deterministic fallback
    const fallback = startBotClueLetter(completedClues, secretWord, params.persona);
    return {
      ok: true,
      reaction: fallback.reaction,
      action: "letter",
      letter: fallback.letter || "S",
      targetHint: fallback.targetHint,
      message: `Jibber! Starting Clue ${completedClues.length + 1} with "${fallback.letter || "S"}"!`,
      source: "fallback",
    };
  }

  // =========================================================================
  // B. CONTINUE CLUE (CURRENT_CLUE has 1+ letters)
  // =========================================================================
  // Strictly <= 400 chars
  const continueInstructions =
    "Jibber Jabble clue partner (ages 8+ everyday words). Infer the full INTENDED_WORD starting with CURRENT_CLUE linked to SECRET_WORD (never SECRET_WORD or its root). NEVER set ALREADY_STRONG_CLUE=YES for unrelated substrings (e.g. CAR while spelling CARROT for RABBIT). Reply ONLY:\nCANDIDATES: w1, w2, w3\nINTENDED_WORD: <WORD>\nALREADY_STRONG_CLUE: YES|NO\nUNRECOVERABLE: YES|NO\nACTION: STOP|CONTINUE";

  const continueInput = [
    ...snapshotLines,
    "Rules:",
    `1. CANDIDATES: List 3 simple everyday words strongly linked to ${secretWord} starting with "${currentWord}" (allow close phonetic/typo salvage if needed).`,
    "2. INTENDED_WORD: Pick the single most obvious word teammates are spelling (must start with CURRENT_CLUE if continuing).",
    `3. ALREADY_STRONG_CLUE: YES ONLY if "${currentWord}" is ALREADY a standalone word (or close spoken phonetic word) strongly cluing ${secretWord}. NOT YES for unrelated valid words like CAR when SECRET_WORD is RABBIT (keep spelling CARROT!).`,
    "4. UNRECOVERABLE: YES ONLY if the letters are gibberish that cannot become any useful clue.",
    "5. ACTION: STOP only if ALREADY_STRONG_CLUE or UNRECOVERABLE is YES; otherwise CONTINUE.",
  ].join("\n");

  const first = await callAi({
    operation: "extract",
    input: continueInput,
    instructions: continueInstructions,
    maxOutputTokens: 160,
    idempotencyKey: `clue-cont:${userTag}:${nonce}`,
  });

  if (!first.ok) {
    return { ok: false, status: first.status, code: first.code, message: first.message };
  }

  const fields = extractStructuredFields(first.output);
  const candidates = extractWordList(fields.CANDIDATES);
  const intendedRaw = extractFirstWordToken(fields.INTENDED_WORD || fields.WORD);
  const alreadyStrong = parseYesNo(fields.ALREADY_STRONG_CLUE);
  const unrecoverable = parseYesNo(fields.UNRECOVERABLE);
  const actionRaw = (fields.ACTION ?? "").toUpperCase().trim();
  const wantsStop = /^STOP\b/.test(actionRaw);

  // App-side STOP guardrails:
  // - Block STOP when currentWord.length < 3
  // - Allow UNRECOVERABLE abort only when currentWord.length >= 4
  // - Prevent substring traps: only STOP when ALREADY_STRONG_CLUE === YES (len >= 3)
  //   OR UNRECOVERABLE === YES (len >= 4).
  const canStopStrong = currentWord.length >= 3 && alreadyStrong === "YES";
  const canStopUnrecoverable = currentWord.length >= 4 && unrecoverable === "YES";

  if ((wantsStop && (canStopStrong || canStopUnrecoverable)) || canStopStrong) {
    const reaction: "jibber" | "jabble" = canStopUnrecoverable && !canStopStrong ? "jabble" : "jibber";
    return {
      ok: true,
      reaction,
      action: "stop",
      targetHint: currentWord,
      message: buildClueBanter(params.persona, reaction, "stop"),
      source: "ai",
    };
  }

  // Validate INTENDED_WORD starts with CURRENT_CLUE, is longer, and doesn't share root with SECRET_WORD
  let validWord = isValidContinuationWord(intendedRaw, currentWord, secretWord, completedClues)
    ? intendedRaw
    : "";

  // Check CANDIDATES if INTENDED_WORD failed validation
  if (!validWord) {
    validWord =
      candidates.find((c) =>
        isValidContinuationWord(c, currentWord, secretWord, completedClues)
      ) ?? "";
  }

  // On parse/prefix/root failure, retry once with a minimal prefix-completion prompt
  if (!validWord) {
    const retry = await callAi({
      operation: "extract",
      input: [
        ...snapshotLines,
        `Complete the prefix "${currentWord}" into ONE common everyday English word longer than "${currentWord}" that clues "${secretWord}" (must start with "${currentWord}", must NOT be or contain "${secretWord}").`,
      ].join("\n"),
      instructions: "Reply ONLY with one line:\nINTENDED_WORD: <WORD_STARTING_WITH_PREFIX>",
      maxOutputTokens: 32,
      idempotencyKey: `clue-cont-retry:${userTag}:${nonce}`,
    });

    if (retry.ok) {
      const retryFields = extractStructuredFields(retry.output);
      const retryWord = extractFirstWordToken(
        retryFields.INTENDED_WORD || retryFields.WORD || retry.output
      );
      if (isValidContinuationWord(retryWord, currentWord, secretWord, completedClues)) {
        validWord = retryWord;
      }
    }
  }

  if (validWord) {
    const nextLetter = validWord[currentWord.length];
    const reaction: "jibber" | "jabble" = unrecoverable === "YES" ? "jabble" : "jibber";
    return {
      ok: true,
      reaction,
      action: "letter",
      letter: nextLetter,
      targetHint: validWord,
      message: buildClueBanter(params.persona, reaction, "letter"),
      source: "ai",
    };
  }

  // Clean fallback if both primary call and retry failed prefix validation
  const fallback = respondToHumanLetter(currentWord, completedClues, secretWord, params.persona);
  if (fallback.action === "stop" && currentWord.length >= 3) {
    return {
      ok: true,
      reaction: fallback.reaction,
      action: "stop",
      targetHint: currentWord,
      message: buildClueBanter(params.persona, fallback.reaction, "stop"),
      source: "fallback",
    };
  }

  const lastChar = currentWord[currentWord.length - 1] || "";
  const safeLetter = fallback.letter || ("AEIOU".includes(lastChar) ? "R" : "E");
  return {
    ok: true,
    reaction: "jabble",
    action: "letter",
    letter: safeLetter,
    targetHint: fallback.targetHint,
    message: buildClueBanter(params.persona, "jabble", "letter"),
    source: "fallback",
  };
}

// =========================================================================
// STEP 3: GUESSING
// =========================================================================

export function buildGuessBanter(persona: BotPersonaId, word: string): string {
  if (persona === "detective") return `By deduction... Is it ${word}?`;
  if (persona === "poet") return `A whisper in the wind... Is it ${word}?`;
  if (persona === "chaos") return `Betting all my bolts: Is it ${word}?`;
  return `My circuits are tingling... Is it ${word}?`;
}

export interface GuessWordParams {
  clues: string[];
  persona: BotPersonaId;
  difficulty?: string;
  userId?: string;
}

export type GuessWordOutcome =
  | {
      ok: true;
      guess: string;
      confidence: number;
      banter: string;
      decodedClues?: string;
      source: "ai" | "fallback";
    }
  | {
      ok: false;
      status: number;
      code: AiErrorCode;
      message: string;
    };

function cleanGuessCandidate(raw?: string): { word: string; isMultiWord: boolean } {
  if (!raw) return { word: "", isMultiWord: false };
  // Strip quotes, punctuation, and trailing parenthetical commentary
  const stripped = raw
    .toUpperCase()
    .replace(/\(.*?\)/g, " ")
    .replace(/[^A-Z\s-]/g, " ")
    .trim();
  const tokens = stripped.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return { word: "", isMultiWord: false };
  const word = sanitizeAlpha(tokens[0], 20);
  return { word, isMultiWord: tokens.length > 1 };
}

function isValidGuessWord(
  word: string,
  isMultiWord: boolean,
  normalizedClues: Set<string>
): boolean {
  if (isMultiWord) return false;
  if (word.length < 2 || word.length > 14) return false;
  if (normalizedClues.has(word)) return false;
  return true;
}

export async function runAiGuessWord(
  params: GuessWordParams,
  callAi: CallAiFn = callRuntimeAi
): Promise<GuessWordOutcome> {
  const clues = params.clues.map(sanitizeClueInput).filter(Boolean).slice(0, 3);
  const normalizedClues = new Set(clues.map((c) => sanitizeAlpha(c, 32)).filter(Boolean));
  const userTag = (params.userId ?? "anon").slice(0, 20);
  const nonce = Date.now();

  // Strictly <= 400 chars
  const guessInstructions =
    "Jibber Jabble guesser (ages 8+ party game like Just One/Codenames). Decode typos/phonetics in 3 clues, list 4 simple everyday single-word guesses (3-10 letters), and pick the simplest common word (BEACH not ARCHIPELAGO, DOG not CANINE, FIRE not COMBUSTION). Never guess a clue word. Reply ONLY:\nDECODED_CLUES: c1, c2, c3\nCANDIDATES: g1, g2, g3, g4\nFINAL_GUESS: <WORD>";

  const guessInput = [
    "Examples:",
    "Clues: BARK, TAL, PAWZ",
    "DECODED_CLUES: BARK, TAIL, PAWS",
    "CANDIDATES: DOG, PUPPY, WOLF, PET",
    "FINAL_GUESS: DOG",
    "",
    "Clues: SAND, WAVE, SUN",
    "DECODED_CLUES: SAND, WAVE, SUN",
    "CANDIDATES: BEACH, OCEAN, SUMMER, ISLAND",
    "FINAL_GUESS: BEACH",
    "",
    "Clues: FLI, WING, FEATH",
    "DECODED_CLUES: FLY, WING, FEATHER",
    "CANDIDATES: BIRD, EAGLE, DUCK, OWL",
    "FINAL_GUESS: BIRD",
    "",
    "Now solve:",
    ...(params.difficulty ? [`Difficulty: ${params.difficulty}`] : []),
    `Clue 1: ${clues[0]}`,
    `Clue 2: ${clues[1]}`,
    `Clue 3: ${clues[2]}`,
  ].join("\n");

  const first = await callAi({
    operation: "extract",
    input: guessInput,
    instructions: guessInstructions,
    maxOutputTokens: 140,
    idempotencyKey: `guess:${userTag}:${nonce}`,
  });

  if (!first.ok) {
    return { ok: false, status: first.status, code: first.code, message: first.message };
  }

  const fields = extractStructuredFields(first.output);
  const finalParsed = cleanGuessCandidate(fields.FINAL_GUESS || fields.GUESS);
  const candidateWords = extractWordList(fields.CANDIDATES);

  let chosen = isValidGuessWord(finalParsed.word, finalParsed.isMultiWord, normalizedClues)
    ? finalParsed.word
    : "";

  // Retry once if multi-word, identical to a clue, or unparseable
  if (!chosen) {
    const retry = await callAi({
      operation: "extract",
      input: [
        `Clues: ${clues.join(", ")}`,
        `Give ONE simple everyday single-word party-game guess (3-10 letters, NOT any of: ${clues.join(", ")}).`,
      ].join("\n"),
      instructions: "Reply ONLY with one line:\nFINAL_GUESS: <SINGLE_COMMON_WORD>",
      maxOutputTokens: 32,
      idempotencyKey: `guess-retry:${userTag}:${nonce}`,
    });

    if (retry.ok) {
      const retryFields = extractStructuredFields(retry.output);
      const retryParsed = cleanGuessCandidate(
        retryFields.FINAL_GUESS || retryFields.GUESS || retry.output
      );
      if (isValidGuessWord(retryParsed.word, retryParsed.isMultiWord, normalizedClues)) {
        chosen = retryParsed.word;
      }
    }
  }

  // If retry still didn't yield a valid single word, check valid candidates from first pass
  if (!chosen) {
    chosen =
      candidateWords.find((w) => isValidGuessWord(w, false, normalizedClues)) ?? "";
  }

  if (chosen) {
    return {
      ok: true,
      guess: chosen,
      confidence: 88,
      banter: buildGuessBanter(params.persona, chosen),
      decodedClues: fields.DECODED_CLUES,
      source: "ai",
    };
  }

  // Clean offline fallback if AI output was completely malformed
  const fallback = guessWordFromClues(
    [clues[0] || "CLUE", clues[1] || "CLUE", clues[2] || "CLUE"],
    params.persona
  );
  return {
    ok: true,
    guess: fallback.guess,
    confidence: fallback.confidence,
    banter: buildGuessBanter(params.persona, fallback.guess),
    source: "fallback",
  };
}
