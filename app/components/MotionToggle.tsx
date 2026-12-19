"use client";

import { useCalmMotion } from "./motion";

export default function MotionToggle({
  className = "",
}: {
  className?: string;
}) {
  const { calm, systemReduced, setCalm } = useCalmMotion();

  return (
    <button
      type="button"
      onClick={() => setCalm(!calm)}
      disabled={systemReduced}
      aria-pressed={calm}
      title={
        systemReduced
          ? "Your system is set to reduce motion."
          : "Reduce animation and transition effects."
      }
      className={`min-h-11 rounded-lg px-3 py-2 text-left text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60 dark:text-gray-300 dark:hover:bg-gray-900 ${className}`}
    >
      Calm motion: {calm ? "on" : "off"}
      {systemReduced ? " (system)" : ""}
    </button>
  );
}