"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "pcmedicalist-motion";
const EVENT = "pcmedicalist-motion";

function readStoredCalm(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "calm";
  } catch {
    return false;
  }
}

function applyCalmClass(calm: boolean): void {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("calm-mode", calm);
}

function storeCalm(calm: boolean): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, calm ? "calm" : "standard");
  } catch {
    // Storage can be unavailable; the in-memory/class state still works.
  }
}

export function setCalmMotion(calm: boolean): void {
  applyCalmClass(calm);
  storeCalm(calm);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(EVENT, { detail: { calm } }));
  }
}

export function useCalmMotion() {
  const [calm, setCalmState] = useState(false);
  const [systemReduced, setSystemReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      const next = mq.matches || readStoredCalm();
      setSystemReduced(mq.matches);
      setCalmState(next);
      applyCalmClass(next);
    };

    sync();
    mq.addEventListener("change", sync);
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);

    return () => {
      mq.removeEventListener("change", sync);
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const setCalm = useCallback(
    (next: boolean) => {
      if (systemReduced) return;
      setCalmState(next);
      setCalmMotion(next);
    },
    [systemReduced],
  );

  return { calm, systemReduced, setCalm };
}