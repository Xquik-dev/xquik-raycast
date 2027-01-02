import { afterEach, describe, expect, test } from "bun:test";
import { z } from "zod";

const { request, fetchFile } = await import("../src/lib/api");
const { describeError, XquikError } = await import("../src/lib/errors");
const { fetchFeedPage } = await import("../src/lib/feeds");
const { fetchProfile } = await import("../src/lib/users");

const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
});

type Sent = { url: string; init?: RequestInit };

function stubFetch(status: number, body: unknown): Sent[] {
  const sent: Sent[] = [];
  globalThis.fetch = (async (url: URL | string, init?: RequestInit) => {
    sent.push({ url: String(url), init });
    return new Response(typeof body === "string" ? body : JSON.stringify(body), { status });
  }) as typeof fetch;
  return sent;
}

const idSchema = z.object({ id: z.string() });

async function failure(promise: Promise<unknown>): Promise<InstanceType<typeof XquikError>> {
  const error = await promise.then(
    () => undefined,
    (reason: unknown) => reason,
  );
  if (!(error instanceof XquikError)) throw new Error(`Expected an XquikError, got ${String(error)}`);
  return error;
}

describe("request", () => {
  test("sends the key from preferences to the API", async () => {
    const sent = stubFetch(200, { id: "1" });
    await request(idSchema, "/x/users/NASA");
    expect(sent).toHaveLength(1);
    expect(sent[0].url).toBe("https://xquik.com/api/v1/x/users/NASA");
    expect((sent[0].init?.headers as Record<string, string>)["x-api-key"]).toBe("xq_test_key");
    expect(sent[0].init?.method).toBe("GET");
  });

  test("drops empty query values and keeps the rest", async () => {
    const sent = stubFetch(200, { id: "1" });
    await request(idSchema, "/x/tweets/search", { query: { q: "a b", limit: 20, cursor: undefined, language: "" } });
    expect(sent[0].url).toBe("https://xquik.com/api/v1/x/tweets/search?q=a+b&limit=20");
  });

  test("checks the IDs in the path before it calls the API", async () => {
    const sent = stubFetch(200, { id: "1" });
    for (const id of ["", ".", ".."]) {
      expect((await failure(fetchProfile(id))).kind).toBe("invalid");
      expect((await failure(fetchFeedPage({ kind: "replies", post: id }))).kind).toBe("invalid");
    }
    expect(sent).toHaveLength(0);
  });

  test("sends a JSON body with the given method and an Idempotency-Key", async () => {
    const sent = stubFetch(200, { id: "1" });
    await request(idSchema, "/monitors/42", { method: "PATCH", body: { isActive: false } });
    expect(sent[0].init?.method).toBe("PATCH");
    expect(sent[0].init?.body).toBe('{"isActive":false}');
    const headers = sent[0].init?.headers as Record<string, string>;
    expect(headers["content-type"]).toBe("application/json");
    expect(headers["Idempotency-Key"]).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
    );
  });

  test("omits Idempotency-Key on GET and generates distinct UUID v4 keys per write", async () => {
    const sent = stubFetch(200, { id: "1" });
    await request(idSchema, "/x/users/NASA");
    await request(idSchema, "/monitors", { method: "POST", body: { username: "NASA" } });
    await request(idSchema, "/monitors/42", { method: "DELETE" });
    const getHeaders = sent[0].init?.headers as Record<string, string>;
    const firstKey = (sent[1].init?.headers as Record<string, string>)["Idempotency-Key"];
    const secondKey = (sent[2].init?.headers as Record<string, string>)["Idempotency-Key"];
    expect(getHeaders["Idempotency-Key"]).toBeUndefined();
    expect(firstKey).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    expect(secondKey).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    expect(firstKey).not.toBe(secondKey);
  });

  test("preserves an explicit caller Idempotency-Key", async () => {
    const sent = stubFetch(200, { id: "1" });
    await request(idSchema, "/monitors", {
      method: "POST",
      body: { username: "NASA" },
      idempotencyKey: "caller-key-1",
    });
    expect((sent[0].init?.headers as Record<string, string>)["Idempotency-Key"]).toBe("caller-key-1");
  });

  test("reuses one Idempotency-Key across transient failures so a write runs once", async () => {
    const seenKeys: string[] = [];
    const committed = new Map<string, { id: string }>();
    let attempt = 0;
    globalThis.fetch = (async (_url: URL | string, init?: RequestInit) => {
      attempt += 1;
      const key = (init?.headers as Record<string, string>)["Idempotency-Key"];
      seenKeys.push(key);
      if (attempt === 1) throw new TypeError("connection reset");
      if (attempt === 2) {
        committed.set(key, { id: `m_${committed.size + 1}` });
        return new Response(JSON.stringify({ message: "try again" }), {
          status: 503,
          headers: { "retry-after": "0" },
        });
      }
      const existing = committed.get(key) ?? { id: `m_${committed.size + 1}` };
      committed.set(key, existing);
      return new Response(JSON.stringify(existing), { status: 200 });
    }) as typeof fetch;

    const result = await request(idSchema, "/monitors", { method: "POST", body: { username: "NASA" } });
    expect(result).toEqual({ id: "m_1" });
    expect(seenKeys).toHaveLength(3);
    expect(new Set(seenKeys).size).toBe(1);
    expect(committed.size).toBe(1);
  });

  test("stops immediately when x-should-retry is false", async () => {
    let attempts = 0;
    globalThis.fetch = (async () => {
      attempts += 1;
      return new Response(JSON.stringify({ error: "idempotency_conflict", message: "Key conflict." }), {
        status: 409,
        headers: { "x-should-retry": "false" },
      });
    }) as typeof fetch;

    const error = await failure(request(idSchema, "/monitors", { method: "POST", body: { username: "NASA" } }));
    expect(error.kind).toBe("upstream");
    expect(attempts).toBe(1);
  });

  test("retries when x-should-retry is true with retry-after-ms", async () => {
    const keys: string[] = [];
    globalThis.fetch = (async (_url: URL | string, init?: RequestInit) => {
      keys.push((init?.headers as Record<string, string>)["Idempotency-Key"]);
      if (keys.length === 1) {
        return new Response(JSON.stringify({ error: "idempotency_in_progress", message: "Still running." }), {
          status: 409,
          headers: { "x-should-retry": "true", "retry-after-ms": "0" },
        });
      }
      return new Response(JSON.stringify({ id: "1" }), { status: 200 });
    }) as typeof fetch;

    expect(await request(idSchema, "/monitors", { method: "POST", body: { username: "NASA" } })).toEqual({ id: "1" });
    expect(keys).toHaveLength(2);
    expect(keys[0]).toBe(keys[1]);
  });

  const statuses = [
    [400, "invalid"],
    [401, "auth"],
    [402, "credits"],
    [403, "paused"],
    [404, "notFound"],
    [409, "upstream"],
    [410, "upstream"],
    [424, "upstream"],
    [429, "rateLimited"],
    [500, "upstream"],
    [502, "upstream"],
    [503, "upstream"],
  ] as const;

  for (const [status, kind] of statuses) {
    test(`maps ${status} to ${kind} and shows the server message`, async () => {
      stubFetch(status, { error: "some_code", message: "From the server." });
      const error = await failure(request(idSchema, "/x"));
      expect(error.kind).toBe(kind);
      expect(describeError(error).hint).toBe("From the server.");
    });
  }

  test("falls back to the table hint when the error body has no message", async () => {
    stubFetch(401, "not json");
    const error = await failure(request(idSchema, "/x"));
    expect(describeError(error)).toEqual({
      title: "Invalid API Key",
      hint: "Check the key in the extension preferences.",
      fix: "preferences",
    });
  });

  test("reports a thrown fetch as network", async () => {
    globalThis.fetch = (async () => {
      throw new TypeError("fetch failed");
    }) as unknown as typeof fetch;
    expect((await failure(request(idSchema, "/x"))).kind).toBe("network");
  });

  test("reports a schema mismatch as unexpected", async () => {
    stubFetch(200, { id: 1 });
    expect((await failure(request(idSchema, "/x"))).kind).toBe("unexpected");
  });

  test("reports a 200 that is not JSON as unexpected", async () => {
    stubFetch(200, "<html>");
    expect((await failure(request(idSchema, "/x"))).kind).toBe("unexpected");
  });
});

describe("fetchFile", () => {
  test("reads the bytes without the API key", async () => {
    const sent = stubFetch(200, "abc");
    expect(await new Response(await fetchFile("https://media.xquik.com/tweet_1/0.jpg")).text()).toBe("abc");
    expect(sent[0].init).toBeUndefined();
  });

  test("maps a failed status", async () => {
    stubFetch(404, "");
    expect((await failure(fetchFile("https://media.xquik.com/tweet_1/0.jpg"))).kind).toBe("notFound");
  });

  test("rejects an answer that holds no file", async () => {
    globalThis.fetch = (async () => new Response(null, { status: 204 })) as unknown as typeof fetch;
    expect((await failure(fetchFile("https://media.xquik.com/tweet_1/0.jpg"))).kind).toBe("unexpected");
  });
});

describe("describeError", () => {
  test("treats a foreign error as unexpected", () => {
    expect(describeError(new Error("boom")).title).toBe("Unexpected Response");
  });
});
