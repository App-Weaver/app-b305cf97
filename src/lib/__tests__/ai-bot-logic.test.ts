import test from "node:test";
import assert from "node:assert/strict";
import {
  runAiClueLetter,
  runAiGuessWord,
  sharesRootWithSecret,
  type CallAiFn,
} from "../ai-bot-logic.ts";
import type { RuntimeAiRequest } from "../ai-runtime.ts";

test("substring trap: RABBIT + CAR returns R (CARROT), not STOP, and injects hyphenated snapshot", async () => {
  const seenRequests: RuntimeAiRequest[] = [];
  const mockAi: CallAiFn = async (req) => {
    seenRequests.push(req);
    assert.ok((req.instructions?.length ?? 0) <= 400, "instructions must be <= 400 chars");
    return {
      ok: true,
      output: [
        "CANDIDATES: CARROT, CARTON, CARE",
        "INTENDED_WORD: CARROT",
        "ALREADY_STRONG_CLUE: NO",
        "UNRECOVERABLE: NO",
        "ACTION: CONTINUE",
      ].join("\n"),
    };
  };

  const res = await runAiClueLetter(
    {
      secretWord: "RABBIT",
      currentWord: "CAR",
      existingClues: ["EARS"],
      mode: "respond",
      persona: "classic",
      userId: "user-1",
    },
    mockAi
  );

  assert.equal(res.ok, true);
  if (!res.ok) return;
  assert.equal(res.action, "letter");
  assert.equal(res.letter, "R");
  assert.equal(res.targetHint, "CARROT");
  assert.equal(seenRequests.length, 1);
  assert.match(seenRequests[0].input, /SECRET_WORD: RABBIT/);
  assert.match(seenRequests[0].input, /COMPLETED_CLUES: EARS/);
  assert.match(seenRequests[0].input, /CURRENT_CLUE: CAR \(C-A-R\)/);
  assert.match(seenRequests[0].input, /CLUES_REMAINING: 2/);
});

test("< 3 length STOP lock: DOG + BA blocks STOP even if AI requests STOP", async () => {
  let calls = 0;
  const mockAi: CallAiFn = async () => {
    calls += 1;
    return {
      ok: true,
      output: [
        "CANDIDATES: BARK, BALL, BONE",
        "INTENDED_WORD: BARK",
        "ALREADY_STRONG_CLUE: YES",
        "UNRECOVERABLE: NO",
        "ACTION: STOP",
      ].join("\n"),
    };
  };

  const res = await runAiClueLetter(
    {
      secretWord: "DOG",
      currentWord: "BA",
      existingClues: [],
      mode: "respond",
      persona: "classic",
    },
    mockAi
  );

  assert.equal(res.ok, true);
  if (!res.ok) return;
  assert.equal(res.action, "letter");
  assert.equal(res.letter, "R");
  assert.equal(res.targetHint, "BARK");
  assert.equal(calls, 1);
});

test("valid stop: DOG + BARK returns STOP when ALREADY_STRONG_CLUE is YES", async () => {
  const mockAi: CallAiFn = async () => ({
    ok: true,
    output: [
      "CANDIDATES: BARK, BARKING, BARKER",
      "INTENDED_WORD: BARK",
      "ALREADY_STRONG_CLUE: YES",
      "UNRECOVERABLE: NO",
      "ACTION: STOP",
    ].join("\n"),
  });

  const res = await runAiClueLetter(
    {
      secretWord: "DOG",
      currentWord: "BARK",
      existingClues: [],
      mode: "respond",
      persona: "classic",
    },
    mockAi
  );

  assert.equal(res.ok, true);
  if (!res.ok) return;
  assert.equal(res.action, "stop");
  assert.equal(res.reaction, "jibber");
});

test("UNRECOVERABLE abort is blocked at length 3 and allowed at length >= 4", async () => {
  let calls = 0;
  const mockAi: CallAiFn = async () => {
    calls += 1;
    if (calls === 1) {
      return {
        ok: true,
        output: [
          "CANDIDATES: NONE",
          "INTENDED_WORD: ZQX",
          "ALREADY_STRONG_CLUE: NO",
          "UNRECOVERABLE: YES",
          "ACTION: STOP",
        ].join("\n"),
      };
    }
    return { ok: true, output: "INTENDED_WORD: ZQXA" };
  };

  const shortRes = await runAiClueLetter(
    {
      secretWord: "DOG",
      currentWord: "ZQX",
      existingClues: [],
      mode: "respond",
      persona: "classic",
    },
    mockAi
  );
  assert.equal(shortRes.ok, true);
  if (shortRes.ok) {
    assert.equal(shortRes.action, "letter");
  }

  const longRes = await runAiClueLetter(
    {
      secretWord: "DOG",
      currentWord: "ZQXJ",
      existingClues: [],
      mode: "respond",
      persona: "classic",
    },
    async () => ({
      ok: true,
      output: [
        "CANDIDATES: NONE",
        "INTENDED_WORD: ZQXJ",
        "ALREADY_STRONG_CLUE: NO",
        "UNRECOVERABLE: YES",
        "ACTION: STOP",
      ].join("\n"),
    })
  );
  assert.equal(longRes.ok, true);
  if (longRes.ok) {
    assert.equal(longRes.action, "stop");
    assert.equal(longRes.reaction, "jabble");
  }
});

test("avoiding COMPLETED_CLUES and SECRET_WORD root on start clue triggers retry", async () => {
  const requests: RuntimeAiRequest[] = [];
  let calls = 0;
  const mockAi: CallAiFn = async (req) => {
    requests.push(req);
    assert.ok((req.instructions?.length ?? 0) <= 400);
    calls += 1;
    if (calls === 1) {
      // Duplicate of COMPLETED_CLUES -> must be rejected and retried
      return { ok: true, output: "INTENDED_WORD: BARK" };
    }
    return { ok: true, output: "INTENDED_WORD: FETCH" };
  };

  const res = await runAiClueLetter(
    {
      secretWord: "DOG",
      currentWord: "",
      existingClues: ["BARK", "PAWS"],
      mode: "start",
      persona: "classic",
    },
    mockAi
  );

  assert.equal(res.ok, true);
  if (!res.ok) return;
  assert.equal(calls, 2);
  assert.equal(res.action, "letter");
  assert.equal(res.letter, "F");
  assert.equal(res.targetHint, "FETCH");
  assert.match(requests[0].input, /COMPLETED_CLUES: BARK, PAWS/);
  assert.match(requests[0].input, /CLUES_REMAINING: 1/);
  assert.equal(sharesRootWithSecret("DOGGY", "DOG"), true);
  assert.equal(sharesRootWithSecret("RABBITS", "RABBIT"), true);
  assert.equal(sharesRootWithSecret("CARROT", "RABBIT"), false);
});

test("noisy guess: BARK / TAL / PAWZ decodes typos and returns DOG", async () => {
  const mockAi: CallAiFn = async (req) => {
    assert.ok((req.instructions?.length ?? 0) <= 400);
    return {
      ok: true,
      output: [
        "DECODED_CLUES: BARK, TAIL, PAWS",
        "CANDIDATES: DOG, PUPPY, WOLF, PET",
        "FINAL_GUESS: DOG",
      ].join("\n"),
    };
  };

  const res = await runAiGuessWord(
    {
      clues: ["BARK", "TAL", "PAWZ"],
      persona: "classic",
    },
    mockAi
  );

  assert.equal(res.ok, true);
  if (!res.ok) return;
  assert.equal(res.guess, "DOG");
  assert.equal(res.source, "ai");
});

test("vocab calibration & guardrails: SAND / WAVE / SUN -> BEACH and retries if multi-word or clue repeat", async () => {
  let calls = 0;
  const mockAi: CallAiFn = async () => {
    calls += 1;
    if (calls === 1) {
      // Multi-word invalid guess -> must trigger retry
      return {
        ok: true,
        output: [
          "DECODED_CLUES: SAND, WAVE, SUN",
          "CANDIDATES: BEACH, OCEAN, SUMMER, COAST",
          "FINAL_GUESS: TROPICAL BEACH",
        ].join("\n"),
      };
    }
    return { ok: true, output: 'FINAL_GUESS: "BEACH!"' };
  };

  const res = await runAiGuessWord(
    {
      clues: ["SAND", "WAVE", "SUN"],
      persona: "detective",
    },
    mockAi
  );

  assert.equal(res.ok, true);
  if (!res.ok) return;
  assert.equal(calls, 2);
  assert.equal(res.guess, "BEACH");
  assert.equal(res.source, "ai");
});

test("malformed AI output retries once and recovers or falls back cleanly", async () => {
  // Case 1: Malformed first response, valid minimal retry
  let calls = 0;
  const recoveringAi: CallAiFn = async () => {
    calls += 1;
    if (calls === 1) {
      return { ok: true, output: "### totally garbled output without fields ###" };
    }
    return { ok: true, output: "INTENDED_WORD: CHEESE" };
  };

  const recovered = await runAiClueLetter(
    {
      secretWord: "PIZZA",
      currentWord: "CH",
      existingClues: [],
      mode: "respond",
      persona: "classic",
    },
    recoveringAi
  );
  assert.equal(recovered.ok, true);
  if (recovered.ok) {
    assert.equal(calls, 2);
    assert.equal(recovered.action, "letter");
    assert.equal(recovered.letter, "E");
    assert.equal(recovered.targetHint, "CHEESE");
  }

  // Case 2: Both primary and retry malformed -> clean fallback without throwing
  const alwaysGarbledAi: CallAiFn = async () => ({
    ok: true,
    output: "!!! ??? 12345 !!!",
  });

  const fallbackClue = await runAiClueLetter(
    {
      secretWord: "PIZZA",
      currentWord: "SL",
      existingClues: [],
      mode: "respond",
      persona: "classic",
    },
    alwaysGarbledAi
  );
  assert.equal(fallbackClue.ok, true);
  if (fallbackClue.ok) {
    assert.equal(fallbackClue.action, "letter");
    assert.match(fallbackClue.letter ?? "", /^[A-Z]$/);
    assert.equal(fallbackClue.source, "fallback");
  }

  const fallbackGuess = await runAiGuessWord(
    {
      clues: ["CHEESE", "SLICE", "OVEN"],
      persona: "classic",
    },
    alwaysGarbledAi
  );
  assert.equal(fallbackGuess.ok, true);
  if (fallbackGuess.ok) {
    assert.ok(fallbackGuess.guess.length >= 2);
    assert.equal(fallbackGuess.source, "fallback");
  }
});
