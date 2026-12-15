"use client";

import Link from "next/link";
import { pad, useCountdown } from "@/lib/countdown";
import { formatRelease, useRelease } from "@/lib/release";

/** Big countdown plates. */
export function CountdownTiles({ size = "lg", className = "" }: { size?: "md" | "lg" | "xl"; className?: string }) {
  const r = useCountdown();
  if (r?.released) {
    return (
      <div className={`frame doom cut ${className}`}>
        <div className="inner cut px-6 py-5 text-center">
          <div className="label text-gold">The wait is over</div>
          <div className="display mt-2 text-4xl gilded">Doomsday is in cinemas</div>
        </div>
      </div>
    );
  }
  const units: [string, number | undefined][] = [
    ["Days", r?.days],
    ["Hours", r?.hours],
    ["Mins", r?.minutes],
    ["Secs", r?.seconds],
  ];
  const num = size === "xl" ? "text-6xl sm:text-8xl" : size === "lg" ? "text-5xl sm:text-6xl" : "text-3xl sm:text-4xl";
  return (
    <div className={`flex items-stretch ${className}`} role="timer" aria-label="Time until Avengers: Doomsday">
      {units.map(([label, v], i) => (
        <div key={label} className="flex items-stretch">
          {i > 0 && (
            <span className={`display self-start px-1 text-emerald/40 sm:px-2 ${num}`} aria-hidden="true">
              :
            </span>
          )}
          <div className="flex flex-col items-center">
            <span className={`display tabular-nums text-emerald glow-emerald ${num}`} suppressHydrationWarning>
              {v === undefined ? "--" : pad(v)}
            </span>
            <span className="label mt-2 text-[0.58rem] text-muted">{label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function CountdownPill() {
  const r = useCountdown();
  if (r?.released) return null;
  return (
    <Link
      href="/doom"
      className="hidden items-center gap-2 border border-line-2 bg-void/50 px-3 py-1.5 transition-colors hover:border-blood/60 xl:flex"
      aria-label="Countdown to Avengers: Doomsday"
    >
      <span className="label text-[0.58rem] text-muted">Doomsday</span>
      <span className="font-mono text-xs font-semibold tabular-nums text-emerald" suppressHydrationWarning>
        {r ? `${r.days}d ${pad(r.hours)}:${pad(r.minutes)}:${pad(r.seconds)}` : "--d --:--:--"}
      </span>
    </Link>
  );
}

/** "In cinemas 17 December in India", localised to the visitor. */
export function ReleaseLine({ prefix = "In cinemas" }: { prefix?: string }) {
  const r = useRelease();
  if (!r) return <span>{prefix} 16–18 December</span>;
  return (
    <span title={r.fallback ? "We couldn't tell where you are, so this shows the US date." : undefined}>
      {prefix} {formatRelease(r.date)} {r.fallback ? "(US)" : `in ${r.where}`}
    </span>
  );
}
