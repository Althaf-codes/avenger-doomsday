"use client";

import Link from "next/link";
import { formatMinutes, getTitle, kindLabel, titles } from "@/data/titles";
import { useHydrated, useSeen } from "@/lib/seen";
import { Poster } from "./Media";
import { SealGlyph } from "./Seal";

export function GuideList({ slugs }: { slugs: string[] }) {
  const { seen, toggle, setMany } = useSeen();
  const hydrated = useHydrated();
  const list = slugs.map(getTitle).filter((t): t is NonNullable<typeof t> => !!t);
  const watchable = list.filter((t) => !t.upcoming);
  const done = hydrated ? watchable.filter((t) => seen[t.slug]).length : 0;
  const pct = watchable.length ? done / watchable.length : 0;
  const nextUp = hydrated ? watchable.find((t) => !seen[t.slug]) : undefined;

  return (
    <div>
      <div className="frame cut">
        <div className="inner cut flex flex-wrap items-center gap-5 p-5">
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between">
              <span className="label text-[0.58rem] text-muted">Route progress</span>
              <span className="font-mono text-sm tabular-nums text-ink">
                {done}/{watchable.length}
              </span>
            </div>
            <div className="mt-2 h-1.5 bg-line">
              <div className="h-full bg-gradient-to-r from-emerald to-gold-bright shadow-[0_0_10px_#35e08d] transition-[width] duration-700" style={{ width: `${pct * 100}%` }} />
            </div>
            {nextUp && (
              <p className="mt-3 text-sm text-muted">
                Up next: <Link href={`/title/${nextUp.slug}`} className="font-semibold text-emerald hover:underline">{nextUp.title}</Link>
              </p>
            )}
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setMany(watchable.map((t) => t.slug), done < watchable.length)}
          >
            {done < watchable.length ? "Mark all watched" : "Clear this route"}
          </button>
        </div>
      </div>

      <ol className="relative mt-8">
        <span aria-hidden="true" className="absolute bottom-6 left-[19px] top-6 w-px bg-gradient-to-b from-emerald/60 via-line-2 to-gold/50" />
        {list.map((t, i) => {
          const on = hydrated && !!seen[t.slug];
          return (
            <li key={t.slug} className="relative flex items-center gap-4 py-2.5 pl-12">
              {!t.upcoming ? (
                <button
                  type="button"
                  onClick={() => toggle(t.slug)}
                  aria-pressed={on}
                  aria-label={on ? `Unmark ${t.title}` : `Mark ${t.title} as watched`}
                  className="absolute left-0 top-1/2 -translate-y-1/2 transition-transform hover:scale-110"
                >
                  <SealGlyph on={on} active={nextUp?.slug === t.slug} size={38} />
                </button>
              ) : (
                <span aria-hidden="true" className="absolute left-[11px] top-1/2 h-4 w-4 -translate-y-1/2 rotate-45 bg-blood shadow-[0_0_16px_#e3283a]" />
              )}
              <Link href={`/title/${t.slug}`} className={`group flex min-w-0 flex-1 items-center gap-4 border border-transparent p-2 transition-colors hover:border-line-2 hover:bg-white/[0.02] ${on ? "opacity-60" : ""}`}>
                <div className="relative h-20 w-14 shrink-0 overflow-hidden ring-1 ring-white/10">
                  <Poster title={t} sizes="56px" imgClassName="transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="min-w-0">
                  <div className="label text-[0.55rem] text-faint">
                    {String(i + 1).padStart(2, "0")} · {kindLabel[t.kind]} · {t.released.slice(0, 4)} · No. {titles.indexOf(t) + 1} in story order
                  </div>
                  <div className="display mt-1 truncate text-2xl text-ink group-hover:text-emerald sm:text-3xl">{t.title}</div>
                  <div className="truncate text-sm text-muted">{t.logline}</div>
                </div>
                <span className="ml-auto hidden shrink-0 font-mono text-xs text-faint sm:block">
                  {t.kind === "series" ? `${t.episodes} eps` : t.runtime ? formatMinutes(t.runtime) : "TBA"}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
