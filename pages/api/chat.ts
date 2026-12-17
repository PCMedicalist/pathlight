import type { NextApiRequest, NextApiResponse } from "next";
import { randomUUID } from "crypto";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const sessions = new Map<string, ChatMessage[]>();

const SYSTEM_PROMPT =
  "You are a supportive, non-judgmental AI assistant for people struggling with substance use. " +
  "Provide practical coping strategies, de-escalation guidance, and encourage professional help. " +
  "Do not give medical advice. Encourage the user to contact emergency services or local resources when appropriate. " +
  "Do not ask for or store personal information. " +
  "Keep responses concise, warm, and grounded in harm reduction and safety.";

const MAX_HISTORY = 20;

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

    return res.status(200).json({ reply, sessionId: sid });
  } catch (error) {
    console.error("Chat API error", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
