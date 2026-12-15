"use client";

import { useHydrated, useSeen } from "@/lib/seen";

export function SealIcon({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path
        d="M12 2l2.4 2.1 3.2-.3.9 3.1 2.8 1.6-1 3 1 3-2.8 1.6-.9 3.1-3.2-.3L12 22l-2.4-2.1-3.2.3-.9-3.1-2.8-1.6 1-3-1-3 2.8-1.6.9-3.1 3.2.3z"
        fill={on ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {on && <path d="M8 12.2l2.6 2.6L16.2 9" fill="none" stroke="#04130b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
}

export function SealButton({ slug, title, compact = false }: { slug: string; title: string; compact?: boolean }) {
  const { isSeen, toggle } = useSeen();
  const hydrated = useHydrated();
  const on = hydrated && isSeen(slug);
  return (
    <button
      type="button"
      onClick={() => toggle(slug)}
      aria-pressed={on}
      aria-label={on ? `Unmark ${title} as watched` : `Mark ${title} as watched`}
      className={`btn ${on ? "btn-primary" : "btn-ghost"} ${compact ? "min-h-10 px-3.5" : ""}`}
    >
      <SealIcon on={on} />
      {on ? "Watched" : "Mark watched"}
    </button>
  );
}
