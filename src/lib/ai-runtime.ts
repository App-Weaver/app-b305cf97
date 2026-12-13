export type AiOperation = "summarize" | "rewrite" | "classify" | "extract";

export type AiErrorCode =
  | "ai_unconfigured"
  | "ai_disabled"
  | "quota_exceeded"
  | "rate_limited"
  | "concurrency_limited"
  | "platform_quota_exceeded"
  | "unavailable";

export interface RuntimeAiRequest {
  operation: AiOperation;
  input: string;
  instructions?: string;
  maxOutputTokens?: number;
  idempotencyKey?: string;
}

export type RuntimeAiResult =
  | { ok: true; output: string }
  | { ok: false; status: number; code: AiErrorCode; message: string };

export function isAiConfigured(): boolean {
  const url = process.env.APP_GENERATOR_AI_URL?.trim() ?? "";
  const token = process.env.APP_GENERATOR_AI_TOKEN?.trim() ?? "";
  return url.length > 0 && token.length > 0;
}

function sanitizeIdempotencyKey(raw?: string): string | undefined {
  if (!raw) return undefined;
  const cleaned = raw.replace(/[^A-Za-z0-9._:-]/g, "").slice(0, 256);
  return cleaned.length > 0 ? cleaned : undefined;
}

function parseErrorCode(body: unknown, status: number): AiErrorCode {
  const rawCode =
    typeof body === "object" && body !== null
      ? String(
          (body as Record<string, unknown>).code ??
            (body as Record<string, unknown>).error ??
            ""
        ).toLowerCase()
      : "";

  if (status === 403) return "ai_disabled";
  if (status === 429) {
    if (rawCode.includes("quota")) return "quota_exceeded";
    if (rawCode.includes("concurrency")) return "concurrency_limited";
    return "rate_limited";
  }
  if (status === 503) {
    if (rawCode.includes("platform_quota") || rawCode.includes("quota")) {
      return "platform_quota_exceeded";
    }
    return "unavailable";
  }
  return "unavailable";
}

function friendlyMessageForCode(code: AiErrorCode): string {
  switch (code) {
    case "ai_unconfigured":
      return "AI is not configured on this server yet.";
    case "ai_disabled":
      return "AI is currently disabled for this app.";
    case "quota_exceeded":
      return "AI quota reached. Try again later or use offline mode.";
    case "rate_limited":
      return "AI is cooling down from too many requests. Wait a moment and retry.";
    case "concurrency_limited":
      return "Too many AI requests at once. Try again in a second.";
    case "platform_quota_exceeded":
      return "Platform AI quota has been reached. Use offline mode for now.";
    case "unavailable":
    default:
      return "AI is temporarily unavailable. You can retry or continue in offline mode.";
  }
}

export async function callRuntimeAi(req: RuntimeAiRequest): Promise<RuntimeAiResult> {
  if (!isAiConfigured()) {
    return {
      ok: false,
      status: 503,
      code: "ai_unconfigured",
      message: friendlyMessageForCode("ai_unconfigured"),
    };
  }

  const endpoint = process.env.APP_GENERATOR_AI_URL!.trim();
  const token = process.env.APP_GENERATOR_AI_TOKEN!.trim();

  const payload: {
    operation: AiOperation;
    input: string;
    instructions?: string;
    maxOutputTokens?: number;
    idempotencyKey?: string;
  } = {
    operation: req.operation,
    input: req.input.slice(0, 8000),
  };

  if (req.instructions && req.instructions.trim().length > 0) {
    payload.instructions = req.instructions.trim().slice(0, 400);
  }

  if (typeof req.maxOutputTokens === "number" && Number.isFinite(req.maxOutputTokens)) {
    payload.maxOutputTokens = Math.max(16, Math.min(512, Math.round(req.maxOutputTokens)));
  }

  const key = sanitizeIdempotencyKey(req.idempotencyKey);
  if (key) {
    payload.idempotencyKey = key;
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    if (!response.ok) {
      let parsedBody: unknown = null;
      try {
        parsedBody = await response.json();
      } catch {
        // Ignore non-JSON error body
      }
      const status =
        response.status === 403 || response.status === 429 || response.status === 503
          ? response.status
          : 503;
      const code = parseErrorCode(parsedBody, status);
      return {
        ok: false,
        status,
        code,
        message: friendlyMessageForCode(code),
      };
    }

    const data = (await response.json()) as { output?: unknown };
    const output = typeof data?.output === "string" ? data.output : "";
    if (!output.trim()) {
      return {
        ok: false,
        status: 503,
        code: "unavailable",
        message: friendlyMessageForCode("unavailable"),
      };
    }

    return { ok: true, output };
  } catch {
    return {
      ok: false,
      status: 503,
      code: "unavailable",
      message: friendlyMessageForCode("unavailable"),
    };
  }
}
