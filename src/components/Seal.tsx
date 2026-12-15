"use client";

import { useHydrated, useSeen } from "@/lib/seen";

/** Hexagonal watched-seal used as the stepper node and inline toggles. */
export function SealGlyph({ on, active = false, size = 34 }: { on: boolean; active?: boolean; size?: number }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" className="overflow-visible">
      {active && !on && (
        <polygon points="20,1 37,10.5 37,29.5 20,39 3,29.5 3,10.5" fill="none" stroke="#f0d89c" strokeWidth="1" className="animate-pulse-glow" transform="scale(1.18) translate(-3 -3)" />
      )}
      <polygon
        points="20,3 35,11.5 35,28.5 20,37 5,28.5 5,11.5"
        fill={on ? "url(#sealfill)" : "#060a08"}
        stroke={on ? "#8ff2c0" : active ? "#f0d89c" : "#3a5546"}
        strokeWidth="1.5"
        className="transition-all duration-500"
      />
      {on ? (
        <path d="M13 20.5l4.6 4.6L27.5 15" fill="none" stroke="#02140a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <polygon points="20,13 26,16.5 26,23.5 20,27 14,23.5 14,16.5" fill="none" stroke={active ? "#f0d89c" : "#3a5546"} strokeWidth="1" />
      )}
      <defs>
        <linearGradient id="sealfill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8ff2c0" />
          <stop offset="1" stopColor="#1dbb6f" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function SealButton({ slug, title, variant = "button" }: { slug: string; title: string; variant?: "button" | "chip" }) {
  const { isSeen, toggle } = useSeen();
  const hydrated = useHydrated();
  const on = hydrated && isSeen(slug);
  return (
    <button
      type="button"
      onClick={() => toggle(slug)}
      aria-pressed={on}
      aria-label={on ? `Unmark ${title} as watched` : `Mark ${title} as watched`}
      className={variant === "chip" ? "group inline-flex items-center gap-2 text-left" : `btn ${on ? "btn-emerald" : "btn-ghost"}`}
    >
      <SealGlyph on={on} size={variant === "chip" ? 30 : 20} />
      <span className={variant === "chip" ? `label text-[0.58rem] ${on ? "text-emerald" : "text-muted group-hover:text-ink"}` : ""}>
        {on ? "Watched" : "Mark watched"}
      </span>
    </button>
  );
}
