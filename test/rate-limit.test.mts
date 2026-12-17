import test from "node:test";
import assert from "node:assert/strict";
import { clearRateLimits, rateLimit } from "../lib/rate-limit.ts";

test.beforeEach(() => {
  clearRateLimits();
  delete process.env.UPSTASH_REDIS_REST_URL;
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
});

test("allows up to the limit and then denies", async () => {
  const now = 1_000;
  const results = [];
  for (let index = 0; index < 5; index += 1) {
    results.push(await rateLimit("ip-1", 3, 10_000, now));
  }
  assert.deepEqual(
    results.map((result) => result.allowed),
    [true, true, true, false, false],
  );
  assert.equal(results[0]?.remaining, 2);
  assert.equal(results[2]?.remaining, 0);
  assert.equal(results[3]?.remaining, 0);
});

test("resets after the window", async () => {
  assert.equal((await rateLimit("ip-2", 1, 1_000, 0)).allowed, true);
  assert.equal((await rateLimit("ip-2", 1, 1_000, 500)).allowed, false);
  assert.equal((await rateLimit("ip-2", 1, 1_000, 1_500)).allowed, true);
});

test("uses the Upstash pipeline when configured", async () => {
  const originalFetch = globalThis.fetch;
  const calls: Array<{ input: string; body: string }> = [];
  globalThis.fetch = async (input, init) => {
    calls.push({ input: String(input), body: String(init?.body) });
    return new Response(JSON.stringify([null, 1]), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  };
  process.env.UPSTASH_REDIS_REST_URL = "https://example.upstash.io/";
  process.env.UPSTASH_REDIS_REST_TOKEN = "test-token";

  try {
    const result = await rateLimit("ip-upstash", 2, 1_000, 0);
    assert.equal(result.allowed, true);
    assert.equal(result.remaining, 1);
    assert.equal(calls.length, 1);
    assert.match(calls[0]?.input ?? "", /\/pipeline$/);

    const body = JSON.parse(calls[0]?.body ?? "[]");
    assert.deepEqual(body[0], [
      "SET",
      "pathlight:ratelimit:ip-upstash",
      "0",
      "PX",
      "1000",
      "NX",
    ]);
    assert.deepEqual(body[1], ["INCR", "pathlight:ratelimit:ip-upstash"]);
  } finally {
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
    globalThis.fetch = originalFetch;
  }
});

test("denies when the Upstash count exceeds the limit", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () =>
    new Response(JSON.stringify([null, 3]), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  process.env.UPSTASH_REDIS_REST_URL = "https://example.upstash.io";
  process.env.UPSTASH_REDIS_REST_TOKEN = "test-token";

  try {
    const result = await rateLimit("ip-upstash-deny", 2, 1_000, 0);
    assert.equal(result.allowed, false);
    assert.equal(result.remaining, 0);
  } finally {
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
    globalThis.fetch = originalFetch;
  }
});