"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  EMPTY_SAFETY_PLAN,
  SAFETY_PLAN_STORAGE_KEY,
  decryptSafetyPlan,
  encryptSafetyPlan,
  type EncryptedPlan,
  type SafetyPlan,
} from "../../../lib/safety-plan-crypto";

export default function SafetyPlanFormEs() {
  const [plan, setPlan] = useState<SafetyPlan>(EMPTY_SAFETY_PLAN);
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
      setHasStoredPlan(Boolean(localStorage.getItem(SAFETY_PLAN_STORAGE_KEY)));
      if (localStorage.getItem(SAFETY_PLAN_STORAGE_KEY)) {
        setStatus(
          "Este navegador tiene un plan guardado. Escriba su contraseña para desbloquearlo.",
        );
      } else {
        setStatus("Aún no hay un plan guardado en este navegador.");
      }
    } catch {
      setStatus(
        "Este navegador está bloqueando el almacenamiento local. Puede usar el formulario, pero no guardará.",
      );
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
      setStatus("Use una contraseña con al menos 8 caracteres.");
      return;
    }
    setSaving(true);
    try {
      const payload = await encryptSafetyPlan(plan, passphrase);
      localStorage.setItem(SAFETY_PLAN_STORAGE_KEY, JSON.stringify(payload));
      setHasStoredPlan(true);
      setUnlocked(true);
      setStatus(
        "Guardado en este navegador, cifrado con su contraseña.",
      );
    } catch {
      setStatus(
        "No se pudo guardar. Es posible que este navegador esté bloqueando el almacenamiento local.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function unlockPlan() {
    const stored = localStorage.getItem(SAFETY_PLAN_STORAGE_KEY);
    if (!stored) {
      setStatus("No se encontró un plan guardado en este navegador.");
      return;
    }
    setUnlocking(true);
    try {
      const payload = JSON.parse(stored) as EncryptedPlan;
      const decrypted = await decryptSafetyPlan(payload, passphrase);
      setPlan(decrypted);
      setUnlocked(true);
      setStatus("Desbloqueado. Este plan solo se guarda en este navegador.");
    } catch {
      setStatus("No se pudo desbloquear. Revise la contraseña.");
    } finally {
      setUnlocking(false);
    }
  }

  function handleClear() {
    try {
      localStorage.removeItem(SAFETY_PLAN_STORAGE_KEY);
    } catch {
      // Ignore storage removal failures; the in-memory reset still applies.
    }
    setPlan(EMPTY_SAFETY_PLAN);
    setPassphrase("");
    setUnlocked(false);
    setHasStoredPlan(false);
    setStatus("Plan guardado eliminado de este navegador.");
  }

  return (
    <form
      className="space-y-4"
      onSubmit={handleSave}
    >
      <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 text-sm text-blue-950 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-100">
        <p className="font-medium">Privado para este navegador</p>
        <p className="mt-1">
          Este plan se cifra con su contraseña y solo se guarda en este
          navegador. No se envía a Pathlight. Si olvida la contraseña, no se
          puede recuperar el plan guardado.
        </p>
      </div>

      {hasStoredPlan && !unlocked && (
        <div className="rounded-xl border border-gray-300 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
          <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
            Desbloquear plan guardado
          </p>
          <input
            type="password"
            value={passphrase}
            onChange={(event) => setPassphrase(event.target.value)}
            placeholder="Contraseña"
            className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
          />
          <div className="mt-2 flex flex-wrap gap-2">
            <button
              type="button"
              disabled={unlocking || passphrase.length < 8}
              onClick={() => void unlockPlan()}
              className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {unlocking ? "Desbloqueando…" : "Desbloquear"}
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              Eliminar plan guardado
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
            Señales de advertencia
          </span>
          <textarea
            value={plan.warningSigns}
            onChange={updateField("warningSigns")}
            rows={2}
            placeholder="¿Qué nota en su cuerpo, pensamientos o situación antes de un momento más difícil?"
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
            Qué ha ayudado antes
          </span>
          <textarea
            value={plan.coping}
            onChange={updateField("coping")}
            rows={3}
            placeholder="Pasos, personas, lugares o actividades que le han ayudado."
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
            Personas y lugares a los que contactar
          </span>
          <textarea
            value={plan.people}
            onChange={updateField("people")}
            rows={3}
            placeholder="Personas de confianza, líneas de apoyo, clínicas o lugares a los que pueda ir."
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
            Razones para seguir
          </span>
          <textarea
            value={plan.reasons}
            onChange={updateField("reasons")}
            rows={2}
            placeholder="Personas, recuerdos, metas o valores que le importan."
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
            Pasos de emergencia
          </span>
          <textarea
            value={plan.emergencySteps}
            onChange={updateField("emergencySteps")}
            rows={3}
            placeholder="A quién llamar, a dónde ir y qué hacer en una emergencia."
            className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <input
          type="password"
          value={passphrase}
          onChange={(event) => setPassphrase(event.target.value)}
          placeholder="Contraseña (al menos 8 caracteres)"
          className="min-w-[18rem] flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-100"
        />
        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {saving
            ? "Guardando…"
            : unlocked
              ? "Actualizar plan guardado"
              : "Guardar plan cifrado"}
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          Imprimir plan
        </button>
        <button
          type="button"
          onClick={handleClear}
          className="rounded-lg border border-red-300 px-4 py-2 text-sm text-red-700 hover:bg-red-50 dark:border-red-900 dark:text-red-300 dark:hover:bg-red-950/30"
        >
          Eliminar
        </button>
      </div>

      <p
        role="status"
        aria-live="polite"
        className="text-sm text-gray-700 dark:text-gray-300"
      >
        {status}
      </p>
      {unlocked && (
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Está viendo un plan desbloqueado en este navegador. Use un dispositivo
          privado o borre estos datos cuando termine de compartir una computadora.
        </p>
      )}
      <p className="text-xs text-gray-500 dark:text-gray-400">
        <Link
          href="/safety-plan"
          className="underline"
        >
          ← Ver el plan de seguridad en inglés
        </Link>
      </p>
    </form>
  );
}