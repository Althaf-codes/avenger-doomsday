"use client";

import { useEffect, useState } from "react";
import { DOOMSDAY_RELEASE } from "@/data/titles";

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

/** Returns null on the server and on the first client render, to avoid hydration mismatch. */
export function useCountdown(target = DOOMSDAY_RELEASE): Remaining | null {
  const [state, setState] = useState<Remaining | null>(null);
  useEffect(() => {
    const t = new Date(target).getTime();
    const tick = () => setState(compute(t));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [target]);
  return state;
}

export const pad = (n: number) => n.toString().padStart(2, "0");
