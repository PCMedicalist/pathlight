type Bucket = {
  count: number;
  resetAt: number;
};

export type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  resetAt: number;
};

const buckets = new Map<string, Bucket>();
const MAX_BUCKETS = 10_000;

function pruneBuckets(now: number): void {
  if (buckets.size < MAX_BUCKETS) return;

  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key);
    if (buckets.size < MAX_BUCKETS) return;
  }

  const oldest = buckets.keys().next().value;
  if (oldest !== undefined) buckets.delete(oldest);
}

export function rateLimitMemory(
  identifier: string,
  limit: number,
  windowMs: number,
  now = Date.now(),
): RateLimitResult {
  pruneBuckets(now);
  const current = buckets.get(identifier);

  if (!current || current.resetAt <= now) {
    buckets.set(identifier, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1, resetAt: now + windowMs };
  }

  current.count += 1;

  if (current.count > limit) {
    return { allowed: false, remaining: 0, resetAt: current.resetAt };
  }

  return { allowed: true, remaining: limit - current.count, resetAt: current.resetAt };
}

export function clearRateLimits() {
  buckets.clear();
}

async function rateLimitUpstash(
  identifier: string,
  limit: number,
  windowMs: number,
): Promise<RateLimitResult> {
  const url = process.env.UPSTASH_REDIS_REST_URL?.replace(/\/$/, "");
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    return rateLimitMemory(identifier, limit, windowMs);
  }

  const key = `pathlight:ratelimit:${identifier}`;
  const response = await fetch(`${url}/pipeline`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify([
      ["SET", key, "0", "PX", String(windowMs), "NX"],
      ["INCR", key],
    ]),
  });

  if (!response.ok) {
    throw new Error(`Upstash rate-limit request failed: ${response.status}`);
  }

  const results = (await response.json()) as unknown[];
  const count = results[1];

  if (typeof count !== "number") {
    throw new Error("Unexpected Upstash rate-limit response");
  }

  const resetAt = Date.now() + windowMs;
  if (count > limit) {
    return { allowed: false, remaining: 0, resetAt };
  }

  return { allowed: true, remaining: limit - count, resetAt };
}

export async function rateLimit(
  identifier: string,
  limit: number,
  windowMs: number,
  now = Date.now(),
): Promise<RateLimitResult> {
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    try {
      return await rateLimitUpstash(identifier, limit, windowMs);
    } catch (error) {
      console.error("Shared rate-limit store failed; failing closed.", error);
      return {
        allowed: false,
        remaining: 0,
        resetAt: now + windowMs,
      };
    }
  }

  return rateLimitMemory(identifier, limit, windowMs, now);
}