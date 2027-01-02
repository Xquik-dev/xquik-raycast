import { randomUUID } from "node:crypto";
import { getPreferenceValues } from "@raycast/api";
import { z } from "zod";
import { kindForStatus, XquikError } from "./errors";

export const API_URL = "https://xquik.com/api/v1";
export const SITE_URL = "https://xquik.com";

export type Query = Record<string, string | number | undefined>;

type RequestOptions = {
  query?: Query;
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
  idempotencyKey?: string;
};

const MAX_RETRIES = 2;
const INITIAL_RETRY_DELAY_MS = 200;
const MAX_RETRY_DELAY_MS = 60_000;
const RETRYABLE_STATUSES = new Set([408, 429, 500, 502, 503, 504]);

const errorBodySchema = z.object({ message: z.string() });

function shouldRetryResponse(response: Response): boolean {
  const header = response.headers.get("x-should-retry")?.toLowerCase();
  if (header === "true") return true;
  if (header === "false") return false;
  return RETRYABLE_STATUSES.has(response.status);
}

function retryDelayMs(response: Response | undefined, attempt: number): number {
  const retryAfterMs = response?.headers.get("retry-after-ms");
  if (retryAfterMs !== null && retryAfterMs !== undefined) {
    const parsedMs = Number(retryAfterMs);
    if (Number.isFinite(parsedMs) && parsedMs >= 0) return Math.min(parsedMs, MAX_RETRY_DELAY_MS);
  }
  const retryAfter = response?.headers.get("retry-after");
  if (retryAfter !== null && retryAfter !== undefined) {
    const parsedSeconds = Number(retryAfter);
    if (Number.isFinite(parsedSeconds) && parsedSeconds >= 0) {
      return Math.min(parsedSeconds * 1000, MAX_RETRY_DELAY_MS);
    }
  }
  return INITIAL_RETRY_DELAY_MS * 2 ** attempt;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function send(url: URL | string, init?: RequestInit): Promise<Response> {
  try {
    return await fetch(url, init);
  } catch {
    throw new XquikError("network");
  }
}

async function sendWithRetry(url: URL | string, init: RequestInit): Promise<Response> {
  for (let attempt = 0; ; attempt += 1) {
    let response: Response;
    try {
      response = await send(url, init);
    } catch (error) {
      if (attempt >= MAX_RETRIES) throw error;
      await sleep(retryDelayMs(undefined, attempt));
      continue;
    }
    if (attempt >= MAX_RETRIES || !shouldRetryResponse(response)) return response;
    await response.arrayBuffer().catch(() => undefined);
    await sleep(retryDelayMs(response, attempt));
  }
}

export async function request<T>(
  schema: z.ZodType<T>,
  path: string,
  { query = {}, method = "GET", body, idempotencyKey }: RequestOptions = {},
): Promise<T> {
  if (/\/\.{0,2}(?:\/|$)/.test(path)) throw new XquikError("invalid");
  const { apiKey } = getPreferenceValues<Preferences>();
  const url = new URL(`${API_URL}${path}`);
  for (const [name, value] of Object.entries(query)) {
    if (value !== undefined && value !== "") url.searchParams.set(name, String(value));
  }

  const resolvedIdempotencyKey = method === "GET" ? undefined : (idempotencyKey ?? randomUUID());
  const response = await sendWithRetry(url, {
    method,
    headers: {
      "x-api-key": apiKey,
      ...(body === undefined ? {} : { "content-type": "application/json" }),
      ...(resolvedIdempotencyKey === undefined ? {} : { "Idempotency-Key": resolvedIdempotencyKey }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const payload: unknown = await response.json().catch(() => undefined);

  if (!response.ok) {
    throw new XquikError(kindForStatus(response.status), errorBodySchema.safeParse(payload).data?.message);
  }
  const parsed = schema.safeParse(payload);
  if (!parsed.success) throw new XquikError("unexpected");
  return parsed.data;
}

export async function fetchFile(url: string): Promise<NonNullable<Response["body"]>> {
  const response = await send(url);
  if (!response.ok) throw new XquikError(kindForStatus(response.status));
  if (response.body === null) throw new XquikError("unexpected");
  return response.body;
}
