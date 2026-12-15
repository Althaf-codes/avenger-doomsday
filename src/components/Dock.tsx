"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { titles } from "@/data/titles";
import { useHydrated, useSeen } from "@/lib/seen";
import { useVisitors } from "./VisitorCount";

const released = titles.filter((t) => !t.upcoming);

/** Floating bottom-left dock: readiness ring and visitor count. */
export function Dock() {
  const { seen } = useSeen();
  const hydrated = useHydrated();
  const visitors = useVisitors();
  const n = hydrated ? released.filter((t) => seen[t.slug]).length : 0;
  const pct = n / released.length;
  const C = 2 * Math.PI * 15;
  const path = usePathname();
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const on = () => setShown(path !== "/" || window.scrollY > window.innerHeight * 0.8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [path]);

  return (
    <div className={`pointer-events-none fixed bottom-4 left-4 z-40 flex items-end gap-2 transition-all duration-500 sm:bottom-6 sm:left-6 ${shown ? "opacity-100" : "translate-y-4 opacity-0 [&_*]:!pointer-events-none"}`}>
      <Link
        href="/#timeline"
        className="glass pointer-events-auto flex items-center gap-3 border border-line-2 py-2 pl-2 pr-4 shadow-[0_20px_40px_-12px_rgb(0_0_0/0.9)] transition-colors hover:border-emerald/60"
        aria-label={`Doomsday readiness: ${n} of ${released.length} watched`}
      >
        <svg viewBox="0 0 36 36" className="h-10 w-10 -rotate-90" aria-hidden="true">
          <circle cx="18" cy="18" r="15" fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="3" />
          <circle
            cx="18"
            cy="18"
            r="15"
            fill="none"
            stroke="url(#dockg)"
            strokeWidth="3"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - pct)}
            strokeLinecap="round"
            className="transition-[stroke-dashoffset] duration-1000"
          />
          <defs>
            <linearGradient id="dockg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#35e08d" />
              <stop offset="1" stopColor="#f0d89c" />
            </linearGradient>
          </defs>
        </svg>
        <span className="leading-tight">
          <span className="block font-mono text-sm font-semibold tabular-nums text-ink">
            {String(n).padStart(2, "0")}
            <span className="text-faint"> / {released.length}</span>
          </span>
          <span className="label block text-[0.55rem] text-emerald">Ready {Math.round(pct * 100)}%</span>
        </span>
      </Link>
      {visitors !== null && (
        <div className="glass pointer-events-auto flex items-center gap-2 border border-line-2 px-3 py-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald/60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
          </span>
          <span className="font-mono text-xs tabular-nums text-ink">{visitors.toLocaleString("en-US")}</span>
          <span className="label hidden text-[0.52rem] text-faint min-[380px]:inline">travelers</span>
        </div>
      )}
    </div>
  );
}
