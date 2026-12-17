import test from "node:test";
import assert from "node:assert/strict";
import { clearRateLimits, rateLimit } from "../lib/rate-limit.ts";

test.beforeEach(() => {
  clearRateLimits();
});

test("allows up to the limit and then denies", () => {
  const now = 1_000;
  const results = Array.from({ length: 5 }, () =>
    rateLimit("ip-1", 3, 10_000, now),
  );
  assert.deepEqual(results.map((result) => result.allowed), [
    true,
    true,
    true,
    false,
    false,
  ]);
  assert.equal(results[0]?.remaining, 2);
  assert.equal(results[2]?.remaining, 0);
  assert.equal(results[3]?.remaining, 0);
});

test("resets after the window", () => {
  assert.equal(rateLimit("ip-2", 1, 1_000, 0).allowed, true);
  assert.equal(rateLimit("ip-2", 1, 1_000, 500).allowed, false);
  assert.equal(rateLimit("ip-2", 1, 1_000, 1_500).allowed, true);
});