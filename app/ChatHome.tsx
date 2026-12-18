"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  getEnglishFemaleVoice,
  getSpeechRecognition,
  isSpeechRecognitionSupported,
  isSpeechSynthesisSupported,
  speakText,
  stopSpeech,
} from "@/lib/voice";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const QUICK_ACTIONS = [
  "I need a coping strategy right now",
  "Help me de-escalate a situation",
  "Find local support resources",
];

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi. I'm here to listen and help with practical coping strategies. I can't replace professional care, and I won't ask for personal information. If you are in immediate danger, call 911 or go to the nearest emergency room. For crisis support, call or text 988.",
    },
  ]);
  const [input, setInput] = useState("");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState(true);
  const endRef = useRef<HTMLDivElement | null>(null);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [voiceSupport, setVoiceSupport] = useState(false);
  const [voiceName, setVoiceName] = useState("");
  const [listening, setListening] = useState(false);
  const listeningRef = useRef(false);
  const [voiceStatus, setVoiceStatus] = useState("");
  const recognitionRef = useRef<ReturnType<typeof getSpeechRecognition>>(null);
  const recognitionErrorRef = useRef("");
  const spokenCountRef = useRef(1);

  useEffect(() => {
    // Synchronize with the browser speech API after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVoiceSupport(isSpeechSynthesisSupported());
    if (!isSpeechSynthesisSupported()) return;

    const refreshVoice = () => {
      setVoiceName(getEnglishFemaleVoice()?.name ?? "");
    };
    refreshVoice();
    window.speechSynthesis.addEventListener("voiceschanged", refreshVoice);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", refreshVoice);
    };
  }, []);

  useEffect(() => {
    if (messages.length <= spokenCountRef.current) return;
    if (voiceEnabled) {
      const last = messages[messages.length - 1];
      if (last?.role === "assistant") {
        speakText(last.content);
      }
    }
    spokenCountRef.current = messages.length;
  }, [messages, voiceEnabled]);

  useEffect(
    () => () => {
      recognitionRef.current?.abort();
      stopSpeech();
    },
    [],
  );

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setLoading(true);
    const userMessage: Message = { role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, sessionId }),
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        throw new Error(errorBody.error || "The chat service is unavailable.");
      }

      const data = (await response.json()) as { reply: string; sessionId: string };
      setSessionId(data.sessionId);
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.";
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `I'm sorry, I couldn't reach the support service right now. ${message}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function toggleVoice() {
    const next = !voiceEnabled;
    setVoiceEnabled(next);
    if (!next) {
      stopSpeech();
      setVoiceStatus("Voice responses off.");
    } else {
      setVoiceStatus(
        "Voice responses on. A female English voice will be used when available.",
      );
    }
  }

  function toggleListening() {
    if (listening) {
      recognitionRef.current?.stop();
      return;
    }

    if (!isSpeechRecognitionSupported()) {
      setVoiceStatus(
        "Voice input is not supported in this browser. You can still type.",
      );
      return;
    }

    const recognition = getSpeechRecognition();
    if (!recognition) {
      setVoiceStatus(
        "Voice input is not supported in this browser. You can still type.",
      );
      return;
    }

    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.continuous = false;
    recognitionErrorRef.current = "";

    recognition.onstart = () => {
      listeningRef.current = true;
      setListening(true);
      setVoiceStatus("Listening… speak clearly.");
    };

    recognition.onresult = (event) => {
      let transcript = "";
      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        transcript += event.results[index][0]?.transcript ?? "";
      }
      if (transcript.trim()) {
        setInput((current) => `${current} ${transcript}`.trim());
      }
    };

    recognition.onerror = (event) => {
      recognitionErrorRef.current = event.error;
      listeningRef.current = false;
      setListening(false);
      if (event.error === "not-allowed") {
        setVoiceStatus(
          "Microphone access was denied. You can still type.",
        );
      } else if (event.error === "no-speech") {
        setVoiceStatus("Didn't catch that. Please try again or type.");
      } else {
        setVoiceStatus("Voice input stopped. You can still type.");
      }
    };

    recognition.onend = () => {
      listeningRef.current = false;
      setListening(false);
      if (!recognitionErrorRef.current) {
        setVoiceStatus("Voice input ready.");
      }
      recognitionErrorRef.current = "";
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      listeningRef.current = false;
      setListening(false);
      setVoiceStatus("Could not start voice input. You can still type.");
    }
  }

  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-4 p-4 sm:p-6"
    >
      {noticeOpen && (
        <div className="notice-enter rounded-2xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-100">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-200">
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 11v5" />
                <path d="M12 8h.01" />
              </svg>
            </span>
            <div className="flex-1">
              <p className="font-semibold">Support is available now.</p>
              <p className="mt-1">
                If you or someone else is in immediate danger, call 911 or go
                to the nearest emergency room. For 24/7 crisis support in the
                U.S., call or text{" "}
                <span className="font-semibold">988</span>. Pathlight does not
                store your messages or personal information.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setNoticeOpen(false)}
              aria-label="Dismiss notice"
              className="rounded-lg p-1.5 text-blue-700 hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-blue-200 dark:hover:bg-blue-900/60"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
        </div>
      )}

      <header className="fade-up rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          Substance use support
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-gray-900 dark:text-gray-100">
          Pathlight
        </h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Coping strategies and de-escalation guidance in a private space. We do
          not store your messages or personal information.
        </p>
        <div className="mt-4 flex flex-wrap gap-4">
          <Link
            href="/resources"
            className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            Find local support resources →
          </Link>
          <Link
            href="/safety-plan"
            className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            Create a safety plan →
          </Link>
          <Link
            href="/coping"
            className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            Coping toolkit →
          </Link>
        </div>
      </header>

      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-gray-200 bg-white p-3 text-sm shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <button
          type="button"
          onClick={toggleVoice}
          aria-pressed={voiceEnabled}
          className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
            voiceEnabled
              ? "bg-blue-600 text-white hover:bg-blue-700"
              : "border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
          }`}
        >
          {voiceEnabled ? "Voice responses: on" : "Voice responses: off"}
        </button>
        <span className="text-xs text-gray-600 dark:text-gray-400">
          {voiceSupport
            ? `Female English voice: ${voiceName || "system default"}`
            : "Voice output is not supported in this browser."}
        </span>
        {voiceEnabled && voiceSupport && (
          <button
            type="button"
            onClick={stopSpeech}
            className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            Stop voice
          </button>
        )}
      </div>

      {voiceStatus && (
        <p
          role="status"
          aria-live="polite"
          className="text-sm text-gray-700 dark:text-gray-300"
        >
          {voiceStatus}
        </p>
      )}

      <section
        aria-label="Chat messages"
        className="flex-1 overflow-y-auto rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900"
      >
        <div className="flex flex-col gap-3">
          {messages.map((message, index) => (
            <div
              key={`${message.role}-${index}`}
              className={`message-enter ${
                message.role === "user"
                  ? "ml-auto max-w-[85%] rounded-xl rounded-br-none bg-blue-600 px-4 py-3 text-sm text-white"
                  : "mr-auto max-w-[85%] rounded-xl rounded-bl-none bg-gray-100 px-4 py-3 text-sm text-gray-800 dark:bg-gray-800 dark:text-gray-100"
              }`}
            >
              {message.content}
              {message.role === "assistant" && (
                <button
                  type="button"
                  onClick={() => {
                    if (!speakText(message.content)) {
                      setVoiceStatus(
                        "Voice output is not supported in this browser.",
                      );
                    }
                  }}
                  className="mt-2 inline-block text-xs font-medium text-blue-700 hover:underline dark:text-blue-300"
                  aria-label="Listen: Read this response aloud"
                >
                  Listen
                </button>
              )}
            </div>
          ))}
          {loading && (
            <div
              role="status"
              aria-live="polite"
              className="mr-auto flex max-w-[85%] items-center gap-1.5 rounded-xl rounded-bl-none bg-gray-100 px-4 py-3 text-sm text-gray-500 dark:bg-gray-800 dark:text-gray-400"
            >
              <span>Thinking</span>
              <span className="dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </div>
          )}
          <div ref={endRef} />
        </div>
      </section>

      <div className="flex flex-wrap gap-2">
        {QUICK_ACTIONS.map((action) => (
          <button
            key={action}
            type="button"
            onClick={() => void sendMessage(action)}
            disabled={loading}
            className="rounded-full border border-gray-300 px-3 py-1.5 text-sm text-gray-700 transition hover:-translate-y-px hover:bg-gray-50 disabled:opacity-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            {action}
          </button>
        ))}
      </div>

      <form
        className="flex gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          void sendMessage(input);
        }}
      >
        <button
          type="button"
          onClick={toggleListening}
          disabled={loading}
          aria-label={listening ? "Stop listening" : "Mic: Talk to Pathlight"}
          className="rounded-lg border border-gray-300 px-3 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          {listening ? "Stop" : "Mic"}
        </button>
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Type a message…"
          className="min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          aria-label="Message"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-blue-700 active:scale-[0.99] disabled:opacity-50"
        >
          Send
        </button>
      </form>

      <footer className="text-center text-xs text-gray-500 dark:text-gray-400">
        If you or someone else is in immediate danger, call 911. For 24/7 crisis
        support, call or text 988 in the U.S.
        <br />
        <Link
          href="/privacy"
          className="underline"
        >
          Privacy
        </Link>
      </footer>
    </main>
  );
}
