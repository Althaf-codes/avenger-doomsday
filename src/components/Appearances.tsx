"use client";

import Link from "next/link";
import { getTitle, titles } from "@/data/titles";
import { useHydrated, useSeen } from "@/lib/seen";
import { Poster } from "./Media";

/** Poster strip of a character's stories, with watched state. */
export function Appearances({ slugs }: { slugs: string[] }) {
  const { seen } = useSeen();
  const hydrated = useHydrated();
  const list = slugs.map((s) => getTitle(s)).filter((t): t is NonNullable<typeof t> => !!t);
  const watched = hydrated ? list.filter((t) => seen[t.slug]).length : 0;
  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <h2 className="engrave text-[0.66rem] text-gold">Appears in · story order</h2>
        <span className="font-mono text-xs text-muted">
          <span className="text-emerald">{watched}</span> / {list.length} watched
        </span>
      </div>
      <ol className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 xl:grid-cols-8">
        {list.map((t) => {
          const on = hydrated && !!seen[t.slug];
          return (
            <li key={t.slug}>
              <Link href={`/title/${t.slug}`} className="group block">
                <div className={`relative aspect-[2/3] overflow-hidden ring-1 transition-all ${on ? "ring-emerald/70" : "ring-white/10"}`}>
                  <Poster title={t} sizes="140px" imgClassName={`transition-transform duration-700 group-hover:scale-110 ${on ? "" : "grayscale-[0.3]"}`} />
                  <span className="poster-shine" />
                  <span className="display absolute left-0 top-0 z-[3] bg-void/80 px-1.5 py-0.5 text-sm text-ink">
                    {String(titles.indexOf(t) + 1).padStart(2, "0")}
                  </span>
                  {on && (
                    <span className="absolute bottom-1.5 right-1.5 z-[3] flex h-6 w-6 items-center justify-center rounded-full bg-emerald text-void shadow-[0_0_12px_#35e08d]">
                      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-label="Watched">
                        <path d="M3 8.5l3.2 3.2L13 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  )}
                </div>
                <span className="mt-1.5 block truncate text-[0.7rem] font-semibold text-muted group-hover:text-ink">{t.title}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
