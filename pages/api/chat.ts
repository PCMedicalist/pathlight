import type { NextApiRequest, NextApiResponse } from "next";
import { randomUUID } from "crypto";
import fs from "fs";
import path from "path";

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

const EMERGENCY_REPLY =
  "This is an emergency. Please call 911 or your local emergency number now. " +
  "If you are in the U.S. or Canada, dial 911. If you can, go to the nearest emergency department; the dispatcher can direct you. " +
  "If someone can be with you, ask them to help you call or go. " +
  "Do not wait for more conversation. " +
  "If someone is unresponsive, having trouble breathing, having a seizure, or cannot be woken, emergency services need to be called immediately. " +
  "Please make that call now.";

const EMERGENCY_PATTERNS = [
  /\b(?:overdose|overdosed|overdosing)\b/i,
  /\b(?:poison(?:ed|ing)?\s+myself|took\s+(?:a\s+)?(?:lot|excessive\s+amount)\s+of|ingested\s+(?:a\s+)?(?:lot|excessive\s+amount))\b/i,
  /\b(?:kill\s+myself|suicid(?:e|al|ity)|end\s+my\s+life|don'?t\s+want\s+to\s+be\s+here|better\s+off\s+dead|self-?harm|hitting\s+myself|cutting\s+myself)\b/i,
  /\b(?:immediate\s+danger|about\s+to\s+die|almost\s+die|seizure|seizing|unresponsive|not\s+breathing|can'?t\s+breath(?:ing)?\s+hard)\b/i,
  /\b(?:threaten(?:ing)?\s+to\s+(?:kill|hurt)\s+(?:someone|somebody|another\s+person)|someone\s+is\s+going\s+to\s+die)\b/i,
  /\b(?:withdrawal\s+seizure|delirium\s+tremens)\b/i,
];

function isEmergency(message: string) {
  return EMERGENCY_PATTERNS.some((pattern) => pattern.test(message));
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { message, sessionId } = (req.body ?? {}) as {
    message?: unknown;
    sessionId?: unknown;
  };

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
    console.error("Chat API error", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
