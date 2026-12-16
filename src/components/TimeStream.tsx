"use client";

import Link from "next/link";
import { memo, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { chapters, formatMinutes, kindLabel, minutesFor, titles, type Title } from "@/data/titles";
import { castOf } from "@/data/characters";
import { readLabel } from "@/lib/reading";
import { useHydrated, useSeen } from "@/lib/seen";
import { phaseHex, phaseRgb } from "@/lib/media";
import { Poster, Portrait } from "./Media";
import { SealGlyph } from "./Seal";
import { Allies } from "./Allies";
import { CountdownTiles } from "./Countdown";

type Track = "all" | "fast" | "film" | "episodic";
const tracks: { id: Track; label: string }[] = [
  { id: "all", label: "All 55" },
  { id: "fast", label: "Fast track" },
  { id: "film", label: "Films" },
  { id: "episodic", label: "Series & specials" },
];

const chapterAt = new Map(chapters.map((c) => [c.startsAt, c]));
const chapterOfIndex: number[] = [];
{
  let c = -1;
  titles.forEach((t, i) => {
    if (chapterAt.has(t.slug)) c = chapters.indexOf(chapterAt.get(t.slug)!);
    chapterOfIndex[i] = c;
  });
}
const released = titles.filter((t) => !t.upcoming);
const CAST_PER_PAGE = 3;
const CAST_PAGES = 3;

export function yearLabel(setIn: string) {
  if (/earth-828/i.test(setIn)) return "1960s";
  if (/outside|other|across/i.test(setIn)) return "∞";
  if (/after/i.test(setIn)) return "20XX";
  const m = setIn.match(/\d{4}/g);
  return m ? m[m.length - 1] : setIn;
}

function disney(t: Title) {
  return `https://www.disneyplus.com/search?q=${encodeURIComponent(t.title)}`;
}

export function TimeStream() {
  const { seen, toggle } = useSeen();
  const hydrated = useHydrated();
  const [track, setTrack] = useState<Track>("all");
  const [hideSeen, setHideSeen] = useState(false);
  const [active, setActive] = useState(0);
  const [castPage, setCastPage] = useState(0);
  const activeRef = useRef(0);
  useEffect(() => {
    activeRef.current = active;
  }, [active]);
  const streamRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const yearRef = useRef<HTMLDivElement>(null);
  const cometRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef(toggle);
  useEffect(() => {
    toggleRef.current = toggle;
  });
  const onToggle = useCallback((slug: string) => toggleRef.current(slug), []);
  const itemRefs = useRef(new Map<number, HTMLElement>());

  const visible = useMemo(
    () =>
      titles
        .map((t, i) => ({ t, i }))
        .filter(({ t }) => {
          if (track === "fast" && !t.fastTrack) return false;
          if (track === "film" && t.kind !== "film" && !t.upcoming) return false;
          if (track === "episodic" && t.kind === "film" && !t.upcoming) return false;
          if (hideSeen && hydrated && seen[t.slug] && !t.upcoming) return false;
          return true;
        }),
    [track, hideSeen, seen, hydrated],
  );

  // Active card = the one crossing the middle of the viewport
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    itemRefs.current.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [visible]);

  // Stream fill follows scroll. Reads first, then compositor-only writes
  // (transforms on two small elements), so no style/layout work per frame.
  useEffect(() => {
    let raf = 0;
    let lastPage = -1;
    const update = () => {
      raf = 0;
      const el = streamRef.current;
      if (!el) return;
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      const i = activeRef.current;
      const item = itemRefs.current.get(i);
      const n = castOf(titles[i].slug).length;
      const pages = Math.min(CAST_PAGES, Math.ceil(n / CAST_PER_PAGE));
      const ir = item && pages > 1 ? item.getBoundingClientRect() : null;

      const p = Math.min(1, Math.max(0, (vh * 0.5 - r.top) / r.height));
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${p.toFixed(4)})`;
      if (cometRef.current) cometRef.current.style.transform = `translate3d(-50%, calc(${(p * r.height).toFixed(1)}px - 50%), 0)`;

      // Page through the active title's cast as its card scrolls past
      const page = ir ? Math.floor(Math.min(0.999, Math.max(0, (vh * 0.62 - ir.top) / ir.height)) * pages) : 0;
      if (page !== lastPage) {
        lastPage = page;
        setCastPage(page);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [visible, active]);

  // Ambient light follows the active phase
  const activeTitle = titles[active];
  useEffect(() => {
    // Scoped to the two elements that use it, so a phase change restyles only them
    const targets = [document.querySelector<HTMLElement>(".atmosphere"), yearRef.current];
    targets.forEach((el) => el?.style.setProperty("--ambient", phaseRgb[activeTitle.phase]));
    return () => targets.forEach((el) => el?.style.removeProperty("--ambient"));
  }, [activeTitle.phase]);

  const seenCount = hydrated ? released.filter((t) => seen[t.slug]).length : 0;
  const minutesLeft = released.filter((t) => !(hydrated && seen[t.slug])).reduce((s, t) => s + minutesFor(t), 0);
  const chapter = chapters[chapterOfIndex[active]] ?? chapters[0];
  const year = yearLabel(activeTitle.setIn);
  const fullCast = castOf(activeTitle.slug);
  const castPages = Math.min(CAST_PAGES, Math.ceil(fullCast.length / CAST_PER_PAGE));
  const page = Math.min(castPage, Math.max(0, castPages - 1));
  const cast = fullCast.slice(page * CAST_PER_PAGE, page * CAST_PER_PAGE + CAST_PER_PAGE);
  const castHidden = Math.max(0, fullCast.length - CAST_PAGES * CAST_PER_PAGE);

  const jump = (i: number) => {
    const el = itemRefs.current.get(i);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    else {
      setTrack("all");
      setHideSeen(false);
      requestAnimationFrame(() => itemRefs.current.get(i)?.scrollIntoView({ behavior: "smooth", block: "center" }));
    }
  };

  return (
    <section id="timeline" aria-labelledby="timeline-title" className="relative scroll-mt-16 pt-28">
      {/* Heading */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <div className="engrave text-[0.66rem] text-gold">The chronicle · Chronological order</div>
            <h2 id="timeline-title" className="display mt-4 text-[clamp(3.4rem,9vw,8.5rem)]">
              <span className="metal">The time</span> <span className="gilded">stream</span>
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              Not the order they were released, but the order they happened. Tap a seal to mark a story as watched. The stream lights up as you go.
            </p>
          </div>
          <dl className="flex gap-8 lg:gap-12">
            {[
              [String(seenCount).padStart(2, "0"), "Watched"],
              [String(released.length - seenCount).padStart(2, "0"), "To go"],
              [formatMinutes(minutesLeft).replace(/ \d+m$/, ""), "Left"],
            ].map(([v, l]) => (
              <div key={l}>
                <dd className="display text-5xl tabular-nums text-ink">{v}</dd>
                <dt className="label mt-1 text-[0.58rem] text-muted">{l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Command bar */}
      <div className="timeline-bar glass sticky top-16 z-30 mt-10 border-y border-line/80">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-6 gap-y-2 px-4 py-2.5 sm:px-6 lg:px-10">
          <div className="flex min-w-0 items-baseline gap-3 lg:hidden">
            <span className="display text-2xl tabular-nums text-emerald">{year}</span>
            <span className="truncate text-xs text-muted">
              {chapter.numeral} · {chapter.name}
            </span>
          </div>
          <div className="no-scrollbar -mx-1 flex items-center gap-1 overflow-x-auto px-1" role="group" aria-label="Filter the timeline">
            {tracks.map((tr) => (
              <button
                key={tr.id}
                type="button"
                aria-pressed={track === tr.id}
                onClick={() => setTrack(tr.id)}
                className={`label whitespace-nowrap px-3 py-2 text-[0.6rem] transition-colors ${
                  track === tr.id ? "bg-emerald text-void" : "text-muted hover:text-ink"
                }`}
              >
                {tr.label}
              </button>
            ))}
          </div>
          <label className="ml-auto flex cursor-pointer select-none items-center gap-2 text-xs text-muted">
            <input type="checkbox" checked={hideSeen} onChange={(e) => setHideSeen(e.target.checked)} className="h-3.5 w-3.5 accent-emerald" />
            Hide watched
          </label>
        </div>
        <div className="h-[2px] bg-line/60">
          <div
            className="h-full bg-gradient-to-r from-emerald-deep via-emerald to-gold-bright shadow-[0_0_12px_rgb(53_224_141/0.8)] transition-[width] duration-700"
            style={{ width: `${(seenCount / released.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="mx-auto grid max-w-[1440px] gap-6 px-4 pt-14 sm:px-6 lg:grid-cols-[minmax(0,1fr)_112px] lg:px-10 xl:grid-cols-[124px_minmax(0,1fr)_112px] xl:gap-10">
        {/* Sponsors, left */}
        <div className="hidden xl:block">
          <div className="sticky top-[max(8rem,calc(50vh-15rem))]">
            <Allies layout="column" where="Timeline" />
          </div>
        </div>

        {/* Stream */}
        <div className="relative min-w-0">
          {/* Giant story year behind the cards */}
          <div ref={yearRef} aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
            <div className="sticky top-[22vh] h-0">
              <div key={year} className="absolute right-0 top-0 text-right animate-rise">
                <div className="display text-[clamp(9rem,16vw,15rem)] leading-[0.8] text-transparent [-webkit-text-stroke:1px_rgb(var(--ambient)/0.28)]">
                  {year}
                </div>
                <div className="engrave mt-4 text-[0.62rem] text-[rgb(var(--ambient)/0.7)]">
                  Chapter {chapter.numeral} · {chapter.name}
                </div>
              </div>
            </div>
          </div>

          <div ref={streamRef} className="relative mx-auto max-w-[880px] xl:mx-0 xl:max-w-[820px]">
            {/* track + fill + comet */}
            <div aria-hidden="true" className="absolute bottom-0 left-[19px] top-0 w-px bg-line-2 sm:left-[21px]" />
            <div
              ref={fillRef}
              aria-hidden="true"
              className="absolute left-[18px] top-0 h-full w-[3px] origin-top bg-gradient-to-b from-emerald via-emerald to-gold-bright shadow-[0_0_14px_rgb(53_224_141/0.9)] will-change-transform sm:left-[20px]"
              style={{ transform: "scaleY(0)" }}
            />
            <div
              ref={cometRef}
              aria-hidden="true"
              className="absolute left-[19.5px] top-0 z-10 h-3 w-3 rounded-full bg-white shadow-[0_0_10px_4px_rgb(53_224_141/0.9),0_0_40px_12px_rgb(53_224_141/0.5)] will-change-transform sm:left-[21.5px]"
              style={{ transform: "translate3d(-50%, -50%, 0)" }}
            />

            <ol className="relative">
              {visible.length === 0 && <li className="py-24 pl-16 text-muted">Everything here is watched. Doom is impressed.</li>}
              {visible.map(({ t, i }, k) => {
                const ch = chapterOfIndex[i];
                const showChapter = k === 0 || ch !== chapterOfIndex[visible[k - 1].i];
                return (
                  <li
                    key={t.slug}
                    data-index={i}
                    ref={(el) => {
                      if (el) itemRefs.current.set(i, el);
                      else itemRefs.current.delete(i);
                    }}
                    className="stream-item relative"
                  >
                    {showChapter && <ChapterMark index={ch} />}
                    {t.upcoming ? (
                      <Finale t={t} index={i} />
                    ) : (
                      <TitleCard
                        t={t}
                        index={i}
                        seen={hydrated && !!seen[t.slug]}
                        active={i === active}
                        onToggle={onToggle}
                        showWhy={track === "fast"}
                      />
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Right rail: cast + ladder */}
        <div className="hidden lg:block">
          <div className="sticky top-[8.5rem] flex flex-col items-center gap-6">
            <div className="w-full">
              <div className="engrave mb-3 text-center text-[0.55rem] text-gold">On screen</div>
              <ul key={`${activeTitle.slug}-${page}`} className="grid gap-2">
                {cast.length ? (
                  cast.map((c, k) => (
                    <li key={c.slug} className="animate-rise" style={{ animationDelay: `${k * 70}ms` }}>
                      <Link href={`/characters/${c.slug}`} className="duo-hover group block" title={`${c.name} · ${c.actor}`}>
                        <Portrait character={c} sizes="112px" className="aspect-square w-full cut [--cut:10px]" />
                        <span className="mt-1 block truncate text-center text-[0.62rem] font-semibold text-muted group-hover:text-ink">
                          {c.name}
                        </span>
                      </Link>
                    </li>
                  ))
                ) : (
                  <li className="text-center text-[0.65rem] text-faint">New faces</li>
                )}
              </ul>
              {castPages > 1 && (
                <div className="mt-2 flex items-center justify-center gap-1.5" aria-label={`Cast page ${page + 1} of ${castPages}`}>
                  {Array.from({ length: castPages }, (_, k) => (
                    <span key={k} className={`h-1 rounded-full transition-all duration-300 ${k === page ? "w-4 bg-gold-bright" : "w-1 bg-line-2"}`} />
                  ))}
                </div>
              )}
              {castHidden > 0 && page === castPages - 1 && (
                <Link href={`/title/${activeTitle.slug}`} className="label mt-2 block text-center text-[0.52rem] text-faint hover:text-gold">
                  +{castHidden} more
                </Link>
              )}
            </div>
            <nav aria-label="Jump to a title" className="flex w-full flex-col items-center">
              <div className="label mb-2 text-[0.52rem] text-faint">
                {String(active + 1).padStart(2, "0")} / {titles.length}
              </div>
              <div className="grid w-10 gap-[2px]">
                {titles.map((t, i) => (
                  <button
                    key={t.slug}
                    type="button"
                    onClick={() => jump(i)}
                    title={`${i + 1}. ${t.title}`}
                    aria-label={`Jump to ${t.title}`}
                    className={`h-[2px] transition-all duration-300 hover:bg-ink ${
                      i === active
                        ? "w-full bg-gold-bright shadow-[0_0_8px_#f0d89c]"
                        : hydrated && seen[t.slug]
                          ? "w-3/4 bg-emerald"
                          : chapterAt.has(t.slug)
                            ? "w-3/4 bg-line-2"
                            : "w-1/2 bg-line-2"
                    } justify-self-end`}
                  />
                ))}
              </div>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}

const ChapterMark = memo(function ChapterMark({ index }: { index: number }) {
  const c = chapters[index];
  const start = titles.findIndex((t) => t.slug === c.startsAt);
  const nextStart = chapters[index + 1] ? titles.findIndex((t) => t.slug === chapters[index + 1].startsAt) : titles.length;
  const inChapter = titles.slice(start, nextStart);
  const fan = inChapter.filter((t) => !t.upcoming).slice(0, 3);
  return (
    <div className="relative pb-10 pl-14 pt-16 sm:pl-16">
      <div aria-hidden="true" className="absolute left-[11px] top-[4.6rem] flex h-5 w-5 items-center justify-center sm:left-[12px]">
        <div className="h-3.5 w-3.5 rotate-45 border border-gold bg-void shadow-[0_0_14px_rgb(207_169_94/0.6)]" />
      </div>
      <div className="relative grid items-center gap-6 md:grid-cols-[1fr_200px] lg:grid-cols-1">
        <div className="relative">
          <span aria-hidden="true" className="engrave pointer-events-none absolute -left-2 -top-10 text-[7rem] font-black leading-none tracking-normal text-transparent [-webkit-text-stroke:1px_rgb(207_169_94/0.22)] sm:text-[9rem]">
            {c.numeral}
          </span>
          <div className="relative">
            <div className="flex items-center gap-3">
              <span className="engrave text-[0.66rem] text-gold">Chapter {c.numeral}</span>
              <span className="h-px w-16 bg-gold/40" />
              <span className="label text-[0.55rem] text-faint">{inChapter.length} stories</span>
            </div>
            <h3 className="display mt-2 text-5xl text-ink sm:text-6xl">{c.name}</h3>
            <p className="mt-3 max-w-lg text-muted">{c.tagline}</p>
            <div aria-hidden="true" className="mt-6 hidden max-w-[34rem] flex-wrap gap-1.5 lg:flex">
              {inChapter.map((t, k) => (
                <div
                  key={t.slug}
                  className="relative h-[66px] w-11 overflow-hidden opacity-60 ring-1 ring-white/10 transition-opacity hover:opacity-100"
                  style={{ transform: `rotate(${((k % 3) - 1) * 2}deg)` }}
                >
                  <Poster title={t} sizes="44px" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="relative hidden h-44 md:block lg:hidden">
          {fan.map((t, k) => (
            <div
              key={t.slug}
              className="absolute top-0 h-40 w-[6.6rem] overflow-hidden shadow-[0_20px_40px_-10px_rgb(0_0_0/0.9)] ring-1 ring-white/10"
              style={{ left: `${k * 46}px`, transform: `rotate(${(k - 1) * 8}deg) translateY(${Math.abs(k - 1) * 8}px)`, zIndex: k === 1 ? 2 : 1 }}
            >
              <Poster title={t} sizes="106px" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

const TitleCard = memo(function TitleCard({
  t,
  index,
  seen,
  active,
  onToggle,
  showWhy,
}: {
  t: Title;
  index: number;
  seen: boolean;
  active: boolean;
  onToggle: (slug: string) => void;
  showWhy: boolean;
}) {
  const toggleThis = () => onToggle(t.slug);
  const cast = castOf(t.slug);
  const num = String(index + 1).padStart(2, "0");
  const tint = phaseRgb[t.phase];
  const accent = phaseHex[t.phase];
  const readTime = readLabel(t);

  return (
    <div id={t.slug} className="relative scroll-mt-40 pb-7 pl-14 sm:pl-16">
      {/* Seal node on the stream */}
      <button
        type="button"
        onClick={toggleThis}
        aria-pressed={seen}
        aria-label={seen ? `Unmark ${t.title} as watched` : `Mark ${t.title} as watched`}
        title={seen ? "Watched" : "Mark as watched"}
        className="absolute left-0 top-7 z-10 flex h-10 w-10 items-center justify-center transition-transform hover:scale-110 sm:left-[2px]"
      >
        <SealGlyph on={seen} active={active} size={38} />
      </button>

      <article className="card-in group relative" style={{ "--tint": tint } as CSSProperties}>
        <div
          className={`frame cut transition-[filter,box-shadow] duration-500 ${active || seen ? "lit" : ""}`}
          style={active ? { filter: `drop-shadow(0 0 28px rgb(${tint} / 0.25))` } : undefined}
        >
          <div className="inner cut relative grid grid-cols-[104px_minmax(0,1fr)] overflow-hidden sm:grid-cols-[150px_minmax(0,1fr)] md:grid-cols-[172px_minmax(0,1fr)]">
            {/* Poster */}
            <Link href={`/title/${t.slug}`} tabIndex={-1} aria-hidden="true" className="relative block min-h-[160px] overflow-hidden">
              <div className="absolute inset-0">
                <Poster title={t} sizes="(min-width: 768px) 172px, (min-width: 640px) 150px, 104px" imgClassName="poster-img" />
              </div>
              <span className="poster-shine" />
              <span
                className="display absolute left-0 top-0 z-[3] px-2 py-1 text-lg text-void sm:text-xl"
                style={{ background: accent, clipPath: "polygon(0 0,100% 0,100% 70%,80% 100%,0 100%)" }}
              >
                {num}
              </span>
              {seen && (
                <span className="absolute inset-0 z-[3] flex items-center justify-center bg-emerald-deep/50">
                  <span className="engrave -rotate-12 border border-emerald/80 bg-void/80 px-2 py-1 text-[0.6rem] font-bold text-emerald">Watched</span>
                </span>
              )}
            </Link>

            {/* Body */}
            <div className="relative flex min-w-0 flex-col p-3.5 sm:p-5">
              <span
                aria-hidden="true"
                className="display pointer-events-none absolute -bottom-6 right-2 text-[7rem] leading-none text-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100 sm:text-[9rem]"
                style={{ WebkitTextStroke: `1px rgb(${tint} / 0.18)` }}
              >
                {num}
              </span>

              <div className="relative flex flex-wrap items-center gap-1.5">
                <span className="label flex items-center gap-1.5 border border-line-2 px-1.5 py-0.5 text-[0.55rem] text-ink">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent, boxShadow: `0 0 8px ${accent}` }} />
                  Phase {t.phase}
                </span>
                <span className="label hidden border border-line-2 px-1.5 py-0.5 text-[0.55rem] text-muted sm:inline">{kindLabel[t.kind]}</span>
                <span className="label hidden border border-emerald/30 bg-emerald/[0.06] px-1.5 py-0.5 text-[0.55rem] text-emerald sm:inline">{t.setIn}</span>
                {t.fastTrack && <span className="label border border-gold/50 px-1.5 py-0.5 text-[0.55rem] text-gold">Fast track</span>}
                <span className="label ml-auto hidden text-[0.55rem] text-faint sm:inline">
                  {num}/{titles.length}
                </span>
              </div>

              <h3 className="display relative mt-2.5 text-[1.55rem] leading-[0.95] text-ink sm:text-[2.1rem]">
                <Link href={`/title/${t.slug}`} className="transition-colors hover:text-emerald">
                  {t.title}
                </Link>
              </h3>
              <p className="relative mt-2 line-clamp-3 text-[0.86rem] leading-relaxed text-muted sm:line-clamp-2 sm:text-[0.95rem]">{t.logline}</p>

              {showWhy && t.fastTrack && (
                <p className="relative mt-3 border-l-2 border-gold/70 pl-3 text-sm leading-relaxed text-gold-bright/90">{t.fastTrack}</p>
              )}

              <div className="relative mt-2.5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.68rem] text-faint">
                <Link
                  href={`/title/${t.slug}`}
                  className="inline-flex items-center gap-1.5 text-emerald/90 transition-colors hover:text-emerald"
                  title={`Read the story of ${t.title}`}
                >
                  <svg viewBox="0 0 16 16" className="h-3 w-3" aria-hidden="true">
                    <path d="M2 3.5C4 2.5 6 2.5 8 4c2-1.5 4-1.5 6-.5V13c-2-1-4-1-6 .5C6 12 4 12 2 13z" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
                    <path d="M8 4v9.5" stroke="currentColor" strokeWidth="1.3" />
                  </svg>
                  {readTime}
                </Link>
                <span>{t.released.slice(0, 4)}</span>
                {t.director && <span className="hidden truncate md:inline">dir. {t.director}</span>}
              </div>

              {cast.length > 0 && (
                <div className="relative mt-3.5 hidden items-center sm:flex">
                  {cast.slice(0, 5).map((c, k) => (
                    <Link
                      key={c.slug}
                      href={`/characters/${c.slug}`}
                      title={`${c.name} (${c.actor})`}
                      className="duo-hover relative -ml-2 block transition-transform duration-300 first:ml-0 hover:z-10 hover:-translate-y-1"
                      style={{ zIndex: 5 - k }}
                    >
                      <Portrait character={c} sizes="40px" className="h-10 w-10 rounded-full ring-2 ring-[#0a110d]" />
                      <span className="sr-only">{c.name}</span>
                    </Link>
                  ))}
                  {cast.length > 5 && <span className="label ml-2 text-[0.55rem] text-faint">+{cast.length - 5}</span>}
                </div>
              )}

              <div className="relative mt-auto flex flex-wrap items-center gap-2 pt-4">
                <a href={disney(t)} target="_blank" rel="noopener noreferrer" className="btn btn-gold btn-sm">
                  <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden="true">
                    <path d="M2 1l9 5-9 5z" fill="currentColor" />
                  </svg>
                  Watch · Disney+
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <Link href={`/title/${t.slug}`} className="btn btn-ghost btn-sm hidden sm:inline-flex">
                  Dossier →
                </Link>
                <button
                  type="button"
                  onClick={toggleThis}
                  aria-pressed={seen}
                  className={`label ml-auto hidden items-center gap-1.5 text-[0.56rem] transition-colors sm:inline-flex ${
                    seen ? "text-emerald" : "text-faint hover:text-ink"
                  }`}
                >
                  <SealGlyph on={seen} size={16} />
                  {seen ? "Watched" : "Mark watched"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
});

function Finale({ t, index }: { t: Title; index: number }) {
  return (
    <div id={t.slug} className="relative scroll-mt-32 pb-4 pl-14 pt-16 sm:pl-16">
      <div aria-hidden="true" className="absolute left-[9px] top-24 h-6 w-6 rotate-45 bg-blood shadow-[0_0_24px_6px_rgb(227_40_58/0.6)] sm:left-[10px]" />
      <article className="relative">
        <div className="frame doom cut">
          <div className="inner cut relative overflow-hidden">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_90%_at_100%_0%,rgb(227_40_58/0.22),transparent_60%),radial-gradient(60%_80%_at_0%_100%,rgb(53_224_141/0.16),transparent_60%)]" />
            <div className="relative grid gap-8 p-5 sm:p-8 md:grid-cols-[240px_minmax(0,1fr)]">
              <Link href={`/title/${t.slug}`} className="group relative mx-auto block aspect-[2/3] w-44 overflow-hidden shadow-[0_30px_60px_-10px_rgb(227_40_58/0.4)] md:w-full">
                <Poster title={t} sizes="240px" imgClassName="poster-img transition-transform duration-1000" />
                <span className="poster-shine" />
              </Link>
              <div className="flex flex-col justify-center">
                <div className="label flex flex-wrap gap-x-3 text-[0.6rem] text-blood">
                  <span>No. {index + 1}</span>
                  <span>Phase {t.phase}</span>
                  <span>The destination</span>
                </div>
                <h3 className="display mt-3 text-[clamp(2.8rem,6vw,5rem)] leading-[0.9]">
                  <span className="metal">Avengers:</span>
                  <br />
                  <span className="gilded sheen" data-text="Doomsday">Doomsday</span>
                </h3>
                <p className="mt-4 max-w-xl text-lg text-ink/85">{t.logline}</p>
                <div className="mt-7">
                  <CountdownTiles size="lg" />
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/doom" className="btn btn-gold">Open the Doom dossier</Link>
                  <Link href="/guides/doomsday-fast-track" className="btn btn-ghost">The fast track</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
      <p className="engrave mt-10 text-center text-[0.62rem] text-faint">End of the known timeline</p>
    </div>
  );
}
