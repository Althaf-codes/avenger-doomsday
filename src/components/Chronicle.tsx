"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { chapters, formatMinutes, kindLabel, minutesFor, titles, type Title } from "@/data/titles";
import { useHydrated, useSeen } from "@/lib/seen";
import { SealIcon } from "./SealButton";
import { TitleArt } from "./TitleArt";
import { CountdownTiles } from "./Countdown";

type Track = "all" | "fast" | "film" | "episodic";

const tracks: { id: Track; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "fast", label: "Fast track" },
  { id: "film", label: "Films" },
  { id: "episodic", label: "Series & specials" },
];

const chapterAt = new Map(chapters.map((c) => [c.startsAt, c]));
const indexOf = new Map(titles.map((t, i) => [t.slug, i]));

function disneyUrl(t: Title) {
  return `https://www.disneyplus.com/search?q=${encodeURIComponent(t.title)}`;
}

export function Chronicle() {
  const { seen, toggle, setMany } = useSeen();
  const hydrated = useHydrated();
  const [track, setTrack] = useState<Track>("all");
  const [hideSeen, setHideSeen] = useState(false);
  const [query, setQuery] = useState("");
  const sectionRef = useRef<HTMLElement>(null);

  // "/#fast-track" links switch the filter and jump to the list
  useEffect(() => {
    const apply = () => {
      if (window.location.hash === "#fast-track") {
        setTrack("fast");
        sectionRef.current?.scrollIntoView({ behavior: "smooth" });
      }
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return titles.filter((t) => {
      if (track === "fast" && !t.fastTrack) return false;
      if (track === "film" && t.kind !== "film") return false;
      if (track === "episodic" && t.kind === "film") return false;
      if (hideSeen && hydrated && seen[t.slug] && !t.upcoming) return false;
      if (q && !`${t.title} ${t.heroes.join(" ")} ${t.setIn}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [track, hideSeen, query, seen, hydrated]);

  const pool = track === "fast" ? titles.filter((t) => t.fastTrack) : titles;
  const released = pool.filter((t) => !t.upcoming);
  const seenCount = hydrated ? released.filter((t) => seen[t.slug]).length : 0;
  const pct = released.length ? Math.round((seenCount / released.length) * 100) : 0;
  const minutesLeft = released.filter((t) => !(hydrated && seen[t.slug])).reduce((s, t) => s + minutesFor(t), 0);

  // Insert chapter headers for whichever title is first-visible in each chapter
  let chapterIdx = -1;
  const rows: ({ type: "chapter"; c: (typeof chapters)[number] } | { type: "title"; t: Title })[] = [];
  let lastChapterShown = -1;
  for (const t of titles) {
    const c = chapterAt.get(t.slug);
    if (c) chapterIdx = chapters.indexOf(c);
    if (!visible.includes(t)) continue;
    if (chapterIdx !== lastChapterShown) {
      rows.push({ type: "chapter", c: chapters[chapterIdx] });
      lastChapterShown = chapterIdx;
    }
    rows.push({ type: "title", t });
  }

  return (
    <section ref={sectionRef} id="chronicle" aria-labelledby="chronicle-title" className="relative scroll-mt-16">
      <span id="fast-track" className="absolute -top-16" aria-hidden="true" />
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center">
          <div className="label text-gold">The chronicle</div>
          <h2 id="chronicle-title" className="mt-3 font-display text-3xl font-bold tracking-wide sm:text-5xl">
            Every story, <span className="metal-text">in the order it happened</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            Fifty-five films, series and specials, arranged by when they take place and not by when they came out. Seal each one as you finish it and watch your readiness climb.
          </p>
        </div>
      </div>

      {/* Sticky command bar */}
      <div className="sticky top-16 z-40 mt-10 border-y border-line/80 bg-abyss/85 backdrop-blur-md">
        <div className="mx-auto max-w-5xl px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <div className="flex min-w-[200px] flex-1 items-center gap-3">
              <div className="label shrink-0 text-[0.62rem] text-muted">Readiness</div>
              <div
                className="relative h-2 flex-1 overflow-hidden bg-panel-3"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={pct}
                aria-label="Doomsday readiness"
              >
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-emerald-deep via-emerald to-gold-bright shadow-[0_0_12px_rgb(53_224_141/0.7)] transition-[width] duration-700"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div className="shrink-0 font-mono text-sm tabular-nums">
                <span className="font-semibold text-emerald">{pct}%</span>
                <span className="ml-2 hidden text-faint sm:inline">
                  {seenCount}/{released.length} · {formatMinutes(minutesLeft)} left
                </span>
              </div>
            </div>
            <div className="no-scrollbar -mx-1 flex items-center gap-1 overflow-x-auto px-1" role="group" aria-label="Filter the chronicle">
              {tracks.map((tr) => (
                <button
                  key={tr.id}
                  type="button"
                  onClick={() => setTrack(tr.id)}
                  aria-pressed={track === tr.id}
                  className={`label whitespace-nowrap px-3 py-2 text-[0.62rem] transition-colors ${
                    track === tr.id
                      ? "bg-emerald/12 text-emerald shadow-[inset_0_0_0_1px_rgb(53_224_141/0.5)]"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {tr.label}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <label className="relative flex-1 basis-56">
              <span className="sr-only">Search titles or heroes</span>
              <svg viewBox="0 0 20 20" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" aria-hidden="true">
                <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <path d="M13 13l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a title or a hero, e.g. Bucky"
                className="h-10 w-full border border-line-2 bg-panel/80 pl-9 pr-3 text-sm text-ink placeholder:text-faint focus:border-emerald/70 focus:outline-none"
              />
            </label>
            <label className="flex cursor-pointer select-none items-center gap-2 text-sm text-muted">
              <input
                type="checkbox"
                checked={hideSeen}
                onChange={(e) => setHideSeen(e.target.checked)}
                className="h-4 w-4 accent-emerald"
              />
              Hide watched
            </label>
            {hydrated && seenCount > 0 && (
              <button
                type="button"
                className="label text-[0.6rem] text-faint underline-offset-4 hover:text-blood hover:underline"
                onClick={() => {
                  if (window.confirm("Clear every watched seal in this view? This can't be undone.")) {
                    setMany(pool.map((t) => t.slug), false);
                  }
                }}
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {track === "fast" && (
        <div className="mx-auto mt-8 max-w-5xl px-4 sm:px-6">
          <div className="plate-frame is-doom">
            <div className="plate px-5 py-4 sm:px-6">
              <div className="label text-gold">Fast track · {pool.length - 1} titles + Doomsday</div>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/90">
                Short on time? These are the stories that set up the heroes, the stakes and the multiverse Doomsday walks into. Each card says why it made the cut.
              </p>
            </div>
          </div>
        </div>
      )}

      <ol className="relative mx-auto mt-10 max-w-5xl px-4 sm:px-6" aria-label="Titles in story order">
        {/* the spine */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-[calc(1rem+11px)] top-0 w-px bg-gradient-to-b from-emerald/0 via-line-2 to-gold/40 sm:left-[calc(1.5rem+15px)]"
        />
        {rows.length === 0 && (
          <li className="py-20 text-center text-muted">
            Nothing matches that search. Even Doom can&apos;t find it.
          </li>
        )}
        {rows.map((row, i) =>
          row.type === "chapter" ? (
            <li key={`c-${row.c.numeral}`} className={`relative pb-6 pl-10 sm:pl-14 ${i === 0 ? "pt-0" : "pt-10"}`}>
              <div
                aria-hidden="true"
                className={`absolute left-0 flex h-6 w-6 items-center justify-center bg-void sm:h-8 sm:w-8 ${i === 0 ? "top-0.5" : "top-[2.6rem]"}`}
              >
                <div className="h-3 w-3 rotate-45 border border-gold bg-gold-deep sm:h-3.5 sm:w-3.5" />
              </div>
              <div className="flex items-baseline gap-3">
                <span className="font-display text-sm font-bold text-gold">Chapter {row.c.numeral}</span>
                <span className="rule flex-1 opacity-60" />
              </div>
              <h3 className="mt-1 font-display text-2xl font-bold tracking-wide text-ink sm:text-3xl">{row.c.name}</h3>
              <p className="mt-1 max-w-2xl text-sm text-muted">{row.c.tagline}</p>
            </li>
          ) : (
            <TitleRow
              key={row.t.slug}
              t={row.t}
              index={indexOf.get(row.t.slug)!}
              seen={hydrated && !!seen[row.t.slug]}
              onToggle={() => toggle(row.t.slug)}
              showWhy={track === "fast"}
            />
          ),
        )}
      </ol>
    </section>
  );
}

function TitleRow({
  t,
  index,
  seen,
  onToggle,
  showWhy,
}: {
  t: Title;
  index: number;
  seen: boolean;
  onToggle: () => void;
  showWhy: boolean;
}) {
  const doom = t.slug === "avengers-doomsday";
  const year = t.released.slice(0, 4);
  const length = t.kind === "series" ? `${t.episodes} episodes` : t.runtime ? formatMinutes(t.runtime) : "Runtime TBA";

  if (doom) {
    return (
      <li id={t.slug} className="relative scroll-mt-40 pb-4 pl-10 pt-8 sm:pl-14">
        <div aria-hidden="true" className="absolute left-0 top-10 flex h-6 w-6 items-center justify-center sm:h-8 sm:w-8">
          <div className="h-4 w-4 rotate-45 bg-blood shadow-[0_0_18px_#e0313f] sm:h-5 sm:w-5" />
        </div>
        <div className="plate-frame is-doom">
          <div className="plate brackets overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(80%_100%_at_100%_0%,rgb(224_49_63/0.18),transparent_60%),radial-gradient(60%_80%_at_0%_100%,rgb(53_224_141/0.12),transparent_60%)]" />
            <div className="relative grid gap-6 p-5 sm:p-8 md:grid-cols-[220px_1fr]">
              <div className="aspect-[2/3] w-40 justify-self-center md:w-full">
                <TitleArt title={t} index={index} />
              </div>
              <div>
                <div className="label flex flex-wrap gap-x-3 gap-y-1 text-blood">
                  <span>No. {index + 1}</span>
                  <span>Phase {t.phase}</span>
                  <span>In cinemas 18 Dec 2026</span>
                </div>
                <h3 className="mt-2 font-display text-3xl font-black tracking-wide sm:text-5xl">
                  <span className="gold-text">Avengers: Doomsday</span>
                </h3>
                <p className="mt-3 max-w-xl text-lg text-ink/90">{t.logline}</p>
                <div className="mt-6 max-w-lg">
                  <CountdownTiles />
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/doom" className="btn btn-gold">Open the Doom dossier</Link>
                  <Link href={`/title/${t.slug}`} className="btn btn-ghost">Details</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </li>
    );
  }

  return (
    <li id={t.slug} className="group relative scroll-mt-40 pb-5 pl-10 sm:pl-14">
      {/* node on the spine */}
      <button
        type="button"
        onClick={onToggle}
        tabIndex={-1}
        aria-hidden="true"
        title={seen ? "Watched" : "Mark watched"}
        className={`absolute left-0 top-6 z-10 flex h-6 w-6 items-center justify-center transition-transform hover:scale-110 sm:h-8 sm:w-8 ${
          seen ? "text-emerald drop-shadow-[0_0_8px_rgb(53_224_141/0.8)]" : t.fastTrack ? "text-gold" : "text-steel/70"
        }`}
      >
        <span className="absolute inset-0 bg-void" />
        <span className="relative scale-[1.35] sm:scale-[1.6]">
          <SealIcon on={seen} />
        </span>
      </button>

      <article
        className={`plate-frame transition-[filter] duration-300 ${seen ? "is-lit" : ""} group-hover:brightness-110`}
      >
        <div className="plate grid grid-cols-[92px_1fr] gap-4 p-3 sm:grid-cols-[132px_1fr] sm:gap-5 sm:p-4">
          <Link
            href={`/title/${t.slug}`}
            className="relative aspect-[2/3] self-start overflow-hidden"
            tabIndex={-1}
            aria-hidden="true"
          >
            <TitleArt title={t} index={index} />
            {seen && (
              <div className="absolute inset-0 flex items-center justify-center bg-emerald-deep/45 backdrop-saturate-50">
                <span className="label rotate-[-12deg] border border-emerald/70 bg-void/70 px-2 py-1 text-[0.6rem] text-emerald">Watched</span>
              </div>
            )}
          </Link>

          <div className="min-w-0 py-0.5">
            <div className="label flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.6rem] text-faint">
              <span className="text-gold">No. {String(index + 1).padStart(2, "0")}</span>
              <span>Phase {t.phase}</span>
              <span>{kindLabel[t.kind]}</span>
              <span className="text-emerald/80">Set in {t.setIn}</span>
              {t.fastTrack && (
                <span className="border border-gold/50 px-1.5 py-px text-gold">Fast track</span>
              )}
            </div>
            <h3 className="mt-1.5 font-display text-lg font-bold leading-snug tracking-wide text-ink sm:text-2xl">
              <Link href={`/title/${t.slug}`} className="hover:text-emerald focus-visible:text-emerald">
                {t.title}
              </Link>
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted sm:text-[0.95rem]">{t.logline}</p>

            {showWhy && t.fastTrack && (
              <p className="mt-3 border-l-2 border-gold/70 pl-3 text-sm leading-relaxed text-gold-bright/90">{t.fastTrack}</p>
            )}

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-faint">
              <span>{year}</span>
              <span>{length}</span>
              <span className="hidden truncate sm:inline">{t.heroes.slice(0, 3).join(" · ")}</span>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onToggle}
                aria-pressed={seen}
                className={`btn min-h-9 px-3 text-[0.66rem] ${seen ? "btn-primary" : "btn-ghost"}`}
              >
                <SealIcon on={seen} />
                {seen ? "Watched" : "Mark watched"}
              </button>
              <Link href={`/title/${t.slug}`} className="btn btn-ghost min-h-9 px-3 text-[0.66rem]">
                Details
              </Link>
              <a
                href={disneyUrl(t)}
                target="_blank"
                rel="noopener noreferrer"
                className="label ml-auto hidden px-2 text-[0.6rem] text-faint transition-colors hover:text-emerald sm:inline"
              >
                Find on Disney+ ↗
              </a>
            </div>
          </div>
        </div>
      </article>
    </li>
  );
}
