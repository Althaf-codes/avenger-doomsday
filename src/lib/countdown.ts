"use client";

import { useEffect, useState } from "react";
import { useRelease } from "./release";

export interface Remaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
  released: boolean;
}

function compute(target: number): Remaining {
  const diff = target - Date.now();
  const ms = Math.max(0, diff);
  return {
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor(ms / 3_600_000) % 24,
    minutes: Math.floor(ms / 60_000) % 60,
    seconds: Math.floor(ms / 1000) % 60,
    totalMs: ms,
    released: diff <= 0,
  };
}

/**
 * Counts down to the opening day in the visitor's own country (local midnight).
 * Returns null on the server and on the first client render, to avoid hydration mismatch.
 */
export function useCountdown(): Remaining | null {
  const release = useRelease();
  const target = release?.target;
  const [state, setState] = useState<Remaining | null>(null);
  useEffect(() => {
    if (target === undefined) return;
    const tick = () => setState(compute(target));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [target]);
  return target === undefined ? null : state;
}

export const pad = (n: number) => n.toString().padStart(2, "0");
