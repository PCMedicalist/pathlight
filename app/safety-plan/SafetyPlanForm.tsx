"use client";

import { useEffect, useState } from "react";

type SafetyPlan = {
  warningSigns: string;
  coping: string;
  people: string;
  reasons: string;
  emergencySteps: string;
};

type EncryptedPlan = {
  v: number;
  salt: string;
  iv: string;
  ciphertext: string;
};

const STORAGE_KEY = "pathlight-safety-plan-v1";
const EMPTY_PLAN: SafetyPlan = {
  warningSigns: "",
  coping: "",
  people: "",
  reasons: "",
  emergencySteps: "",
};

function bytesToBase64(bytes: Uint8Array) {
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary);
}

function base64ToBytes(value: string) {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return bytes;
}

async function deriveKey(passphrase: string, salt: Uint8Array<ArrayBuffer>) {
  const encoder = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    encoder.encode(passphrase),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  return crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt,
      iterations: 250000,
      hash: "SHA-256",
    },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

async function encryptPlan(plan: SafetyPlan, passphrase: string) {
  const salt = crypto.getRandomValues(new Uint8Array(16)) as Uint8Array<ArrayBuffer>;
  const iv = crypto.getRandomValues(new Uint8Array(12)) as Uint8Array<ArrayBuffer>;
  const key = await deriveKey(passphrase, salt);
  const ciphertext = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    new TextEncoder().encode(JSON.stringify(plan)),
  );
  return {
    v: 1,
    salt: bytesToBase64(salt),
    iv: bytesToBase64(iv),
    ciphertext: bytesToBase64(new Uint8Array(ciphertext)),
  } satisfies EncryptedPlan;
}

async function decryptPlan(payload: EncryptedPlan, passphrase: string) {
  const key = await deriveKey(passphrase, base64ToBytes(payload.salt));
  const plaintext = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: base64ToBytes(payload.iv) },
    key,
    base64ToBytes(payload.ciphertext),
  );
  return JSON.parse(new TextDecoder().decode(plaintext)) as SafetyPlan;
}

export default function SafetyPlanForm() {
  const [plan, setPlan] = useState<SafetyPlan>(EMPTY_PLAN);
  const [passphrase, setPassphrase] = useState("");
  const [hasStoredPlan, setHasStoredPlan] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const [unlocking, setUnlocking] = useState(false);

  useEffect(() => {
    try {
      // One-time client-side read of a browser-only key. This is intentionally
      // synchronous inside the effect because there is no server equivalent.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHasStoredPlan(Boolean(localStorage.getItem(STORAGE_KEY)));
      if (localStorage.getItem(STORAGE_KEY)) {
        setStatus(
          "This browser has a saved plan. Enter your passphrase to unlock it.",
        );
      } else {
        setStatus("No saved plan in this browser yet.");
      }
    } catch {
      setStatus("This browser is blocking local storage. You can still use the form, but it will not save.");
    }
  }, []);

  function updateField(field: keyof SafetyPlan) {
    return (event: React.ChangeEvent<HTMLTextAreaElement>) => {
      setPlan((current) => ({ ...current, [field]: event.target.value }));
    };
  }

  async function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (passphrase.length < 8) {
      setStatus("Use a passphrase with at least 8 characters.");
      return;
    }
    setSaving(true);
    try {
      const payload = await encryptPlan(plan, passphrase);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      setHasStoredPlan(true);
      setUnlocked(true);
      setStatus("Saved in this browser. It is encrypted with your passphrase.");
    } catch {
      setStatus("Could not save. Your browser may be blocking local storage.");
    } finally {
      setSaving(false);
    }
  }

  async function unlockPlan() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      setStatus("No saved plan was found in this browser.");
      return;
    }
    setUnlocking(true);
    try {
      const payload = JSON.parse(stored) as EncryptedPlan;
      const decrypted = await decryptPlan(payload, passphrase);
      setPlan(decrypted);
      setUnlocked(true);
      setStatus("Unlocked. This plan is stored only in this browser.");
    } catch {
      setStatus("Could not unlock. Check the passphrase.");
    } finally {
      setUnlocking(false);
    }
  }

  function handleClear() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage removal failures; the in-memory reset still applies.
    }
    setPlan(EMPTY_PLAN);
    setPassphrase("");
    setUnlocked(false);
    setHasStoredPlan(false);
    setStatus("Saved plan deleted from this browser.");
  }

  return (
    <form
      className="space-y-4"
      onSubmit={handleSave}
      >
      <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 text-sm text-blue-950 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-100">
        <p className="font-medium">Private to this browser</p>
        <p className="mt-1">
          This plan is encrypted with your passphrase and stored only in this
          browser. It is not uploaded to Pathlight. If you forget the
          passphrase, the saved plan cannot be recovered.
        </p>
      </div>

      {hasStoredPlan && !unlocked && (
        <div className="rounded-xl border border-gray-300 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
          <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
            Unlock saved plan
          </p>
          <input
            type="password"
            value={passphrase}
            onChange={(event) => setPassphrase(event.target.value)}
            placeholder="Passphrase"
            className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
          />
          <div className="mt-2 flex flex-wrap gap-2">
            <button
              type="button"
              disabled={unlocking || passphrase.length < 8}
              onClick={() => void unlockPlan()}
              className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {unlocking ? "Unlocking…" : "Unlock"}
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              Delete saved plan
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
            Warning signs
          </span>
          <textarea
            value={plan.warningSigns}
            onChange={updateField("warningSigns")}
            rows={2}
            placeholder="What do you notice in your body, thoughts, or situation before a harder time?"
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
            What has helped before
          </span>
          <textarea
            value={plan.coping}
            onChange={updateField("coping")}
            rows={3}
            placeholder="Coping steps, people, places, or activities that have helped."
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
            People and places to reach
          </span>
          <textarea
            value={plan.people}
            onChange={updateField("people")}
            rows={3}
            placeholder="Trusted people, warm lines, clinics, or places you can go."
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
            Reasons to keep going
          </span>
          <textarea
            value={plan.reasons}
            onChange={updateField("reasons")}
            rows={2}
            placeholder="People, memories, goals, or values that matter to you."
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
            Emergency steps
          </span>
          <textarea
            value={plan.emergencySteps}
            onChange={updateField("emergencySteps")}
            rows={3}
            placeholder="Who to call, where to go, and what to do in an emergency."
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <input
          type="password"
          value={passphrase}
          onChange={(event) => setPassphrase(event.target.value)}
          placeholder="Passphrase (at least 8 characters)"
          className="min-w-[18rem] flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
        />
        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {saving ? "Saving…" : unlocked ? "Update saved plan" : "Save encrypted plan"}
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          Print plan
        </button>
        <button
          type="button"
          onClick={handleClear}
          className="rounded-lg border border-red-300 px-4 py-2 text-sm text-red-700 hover:bg-red-50 dark:border-red-900 dark:text-red-300 dark:hover:bg-red-950/30"
        >
          Delete
        </button>
      </div>

      <p role="status" aria-live="polite" className="text-sm text-gray-700 dark:text-gray-300">
        {status}
      </p>
      {unlocked && (
        <p className="text-xs text-gray-500 dark:text-gray-400">
          You are viewing an unlocked plan in this browser. Use a private device
          or clear this data when you are finished sharing a computer.
        </p>
      )}
    </form>
  );
}