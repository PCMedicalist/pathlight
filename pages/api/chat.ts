import type { NextApiRequest, NextApiResponse } from "next";
import { randomUUID } from "crypto";
import fs from "fs";
import path from "path";
import { EMERGENCY_REPLY, isEmergency } from "../../lib/emergency";
import { rateLimit } from "../../lib/rate-limit";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

function readAgentFile(fileName: string) {
  return fs.readFileSync(path.join(process.cwd(), "agent", fileName), "utf8");
}

const SYSTEM_PROMPT = [
  readAgentFile("IDENTITY.md"),
  readAgentFile("SOUL.md"),
  readAgentFile("AGENT.md"),
].join("\n\n");

const sessions = new Map<string, ChatMessage[]>();

const MAX_HISTORY = 20;
const MAX_SESSIONS = 500;
const CHAT_RATE_LIMIT = 30;
const CHAT_RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUEST_BYTES = 10_000;

function getClientIp(req: NextApiRequest) {
  const forwarded = req.headers["x-forwarded-for"];
  const forwardedIp = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  return forwardedIp?.split(",")[0]?.trim() || req.socket.remoteAddress || "unknown";
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const contentLength = Number(req.headers["content-length"] ?? 0);
  if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BYTES) {
    return res.status(413).json({ error: "Request is too large." });
  }

  // Uses Upstash Redis when UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN
  // are set, otherwise falls back to a per-instance in-memory bucket.
  const limit = await rateLimit(
    `chat:${getClientIp(req)}`,
    CHAT_RATE_LIMIT,
    CHAT_RATE_WINDOW_MS,
  );
  if (!limit.allowed) {
    res.setHeader(
      "Retry-After",
      String(Math.max(1, Math.ceil((limit.resetAt - Date.now()) / 1000))),
    );
    return res.status(429).json({ error: "Too many requests. Try again later." });
  }

  const { message, sessionId } = (req.body ?? {}) as {
    message?: unknown;
    sessionId?: unknown;
  };

  // Content-Length can be absent with chunked requests, so re-check the
  // actual parsed body size instead of trusting the header alone.
  const bodyBytes = Buffer.byteLength(JSON.stringify(req.body ?? {}), "utf8");
  if (bodyBytes > MAX_REQUEST_BYTES) {
    return res.status(413).json({ error: "Request is too large." });
  }

  if (typeof message !== "string" || !message.trim()) {
    return res.status(400).json({ error: "Message is required" });
  }

  if (isEmergency(message)) {
    return res.status(200).json({
      reply: EMERGENCY_REPLY,
      emergency: true,
      sessionId: randomUUID(),
    });
  }

  const sid =
    typeof sessionId === "string" && sessionId ? sessionId : randomUUID();
  if (!sessions.has(sid) && sessions.size >= MAX_SESSIONS) {
    const oldest = sessions.keys().next().value;
    if (oldest !== undefined) sessions.delete(oldest);
  }
  const history = sessions.get(sid) ?? [];

  const messages: Array<{ role: string; content: string }> = [
    { role: "system", content: SYSTEM_PROMPT },
    ...history,
    { role: "user", content: message.trim() },
  ];

  try {
    const ollamaHost =
      process.env.OLLAMA_HOST || "http://localhost:11434";
    const ollamaResponse = await fetch(`${ollamaHost}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.OLLAMA_MODEL || "qwen3.5:9b",
        messages,
        stream: false,
      }),
      signal: AbortSignal.timeout(120_000),
    });

    if (!ollamaResponse.ok) {
      const detail = await ollamaResponse.text();
      return res.status(502).json({
        error: "Ollama returned an error",
        detail,
      });
    }

    const data = (await ollamaResponse.json()) as {
      message?: { content?: string };
    };

    const reply = data.message?.content ?? "";
    if (!reply.trim()) {
      return res.status(502).json({ error: "Empty response from Ollama" });
    }

    history.push({ role: "user", content: message.trim() });
    history.push({ role: "assistant", content: reply });
    if (history.length > MAX_HISTORY) {
      history.splice(0, history.length - MAX_HISTORY);
    }
    sessions.set(sid, history);

    return res.status(200).json({ reply, sessionId: sid, emergency: false });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      return res.status(504).json({ error: "The support model timed out." });
    }
    console.error("Chat API error", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
