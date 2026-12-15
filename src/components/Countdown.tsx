"use client";

import Link from "next/link";
import { pad, useCountdown } from "@/lib/countdown";

export function CountdownTiles({ size = "lg" }: { size?: "lg" | "xl" }) {
  const r = useCountdown();
  if (r?.released) {
    return (
      <div className="plate-frame is-doom">
        <div className="plate px-6 py-5 text-center">
          <div className="label text-gold">The wait is over</div>
          <div className="mt-2 font-display text-2xl font-bold gold-text sm:text-3xl">Doomsday is in cinemas</div>
        </div>
      </div>
    );
  }
  const units: [string, number | undefined][] = [
    ["Days", r?.days],
    ["Hours", r?.hours],
    ["Minutes", r?.minutes],
    ["Seconds", r?.seconds],
  ];
  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-3" role="timer" aria-label="Time until Avengers: Doomsday">
      {units.map(([label, v]) => (
        <div key={label} className="plate-frame">
          <div className={`plate flex flex-col items-center justify-center ${size === "xl" ? "py-5 sm:py-7" : "py-3 sm:py-4"}`}>
            <span
              className={`font-mono font-semibold tabular-nums text-emerald emerald-glow ${
                size === "xl" ? "text-4xl sm:text-6xl" : "text-3xl sm:text-4xl"
              }`}
              suppressHydrationWarning
            >
              {v === undefined ? "--" : pad(v)}
            </span>
            <span className="label mt-1 text-[0.6rem] text-muted">{label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function CountdownPill() {
  const r = useCountdown();
  return (
    <Link
      href="/doom"
      className="group hidden items-center gap-2 border border-line-2 bg-panel/70 px-3 py-1.5 transition-colors hover:border-emerald/60 sm:flex"
      aria-label="Countdown to Avengers: Doomsday. Open the Doom dossier"
    >
      <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-blood shadow-[0_0_8px_#e0313f]" />
      <span className="label text-[0.625rem] text-muted group-hover:text-ink">
        {r?.released ? "In cinemas now" : "Doomsday in"}
      </span>
      {!r?.released && (
        <span className="font-mono text-xs font-semibold tabular-nums text-emerald" suppressHydrationWarning>
          {r ? `${r.days}d ${pad(r.hours)}h ${pad(r.minutes)}m` : "--d --h --m"}
        </span>
      )}
    </Link>
  );
}
