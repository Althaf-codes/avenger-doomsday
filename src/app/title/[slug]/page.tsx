import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Poster, Portrait } from "@/components/Media";
import { SealButton } from "@/components/Seal";
import { castOf } from "@/data/characters";
import { stories } from "@/data/stories";
import { phaseHex, posterOf } from "@/lib/media";
import { CountdownTiles } from "@/components/Countdown";
import { chapters, formatMinutes, getTitle, kindLabel, sagaLabel, titles } from "@/data/titles";
import { site } from "@/data/site";

export function generateStaticParams() {
  return titles.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/title/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const t = getTitle(slug);
  if (!t) return {};
  const n = titles.indexOf(t) + 1;
  return {
    title: `${t.title} (${t.released.slice(0, 4)}): where it fits in the MCU timeline`,
    description: `${t.logline} No. ${n} of ${titles.length} in story order, set in ${t.setIn}.`,
    alternates: { canonical: `/title/${t.slug}` },
  };
}

const dateFmt = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

function whereSet(setIn: string) {
  const s = setIn.toLowerCase();
  if (s.startsWith("outside")) return "takes place outside time";
  if (s.startsWith("other")) return "takes place in other universes";
  if (s.startsWith("across")) return "takes place across the multiverse";
  if (s.startsWith("after")) return `takes place ${s.replace("no way home", "No Way Home")}`;
  return `is set in ${setIn}`;
}

function chapterFor(index: number) {
  let found = chapters[0];
  for (const c of chapters) {
    const at = titles.findIndex((t) => t.slug === c.startsAt);
    if (at <= index) found = c;
  }
  return found;
}

export default async function TitlePage({ params }: PageProps<"/title/[slug]">) {
  const { slug } = await params;
  const t = getTitle(slug);
  if (!t) notFound();
  const index = titles.indexOf(t);
  const prev = titles[index - 1];
  const next = titles[index + 1];
  const chapter = chapterFor(index);
  const doom = t.slug === "avengers-doomsday";

  const facts: [string, string][] = [
    ["Type", kindLabel[t.kind]],
    ["Phase", String(t.phase)],
    ["Saga", sagaLabel[t.saga]],
    ["Set in", t.setIn],
    [t.upcoming ? "Release" : "US release", dateFmt.format(new Date(t.released + "T00:00:00Z"))],
    t.kind === "series"
      ? ["Length", `${t.episodes} episodes · ~${formatMinutes(t.seriesMinutes ?? 0)}`]
      : ["Runtime", t.runtime ? formatMinutes(t.runtime) : "TBA"],
  ];
  if (t.director) facts.push(["Directed by", t.director]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": t.kind === "series" ? "TVSeries" : "Movie",
    name: t.title,
    description: t.synopsis,
    datePublished: t.released,
    ...(t.director ? { director: { "@type": "Person", name: t.director } } : {}),
    url: `${site.url}/title/${t.slug}`,
  };

  const cast = castOf(t.slug);
  const p = posterOf(t.slug);
  const accent = phaseHex[t.phase];

  return (
    <article className="relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Backdrop */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[88vh] overflow-hidden">
        {p && !p.isLogo && <Image src={p.src} alt="" fill sizes="100vw" priority className="scale-125 object-cover opacity-35 blur-2xl saturate-150" />}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(3_5_4/0.4),#030504_92%)]" />
        <div className="absolute inset-0" style={{ background: `radial-gradient(60% 50% at 25% 30%, ${accent}33, transparent 70%)` }} />
        <span className="display absolute -right-4 top-24 select-none text-[30vw] leading-none text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.06)]">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="mx-auto max-w-[1280px] px-4 pt-28 sm:px-6 lg:px-10">
        <nav aria-label="Breadcrumb" className="label flex flex-wrap items-center gap-2 text-[0.6rem] text-faint">
          <Link href="/#timeline" className="hover:text-emerald">Time stream</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/#${t.slug}`} className="hover:text-emerald">
            Chapter {chapter.numeral}: {chapter.name}
          </Link>
        </nav>

        <div className="mt-8 grid gap-10 md:grid-cols-[300px_1fr] lg:grid-cols-[360px_1fr] lg:gap-16">
          <div className="animate-rise">
            <div className={`frame cut ${doom ? "doom" : "lit"}`} style={{ ["--tint" as string]: "207 169 94" }}>
              <div className="inner cut group relative aspect-[2/3] overflow-hidden">
                <Poster title={t} sizes="360px" priority />
                <span className="poster-shine" />
              </div>
            </div>
          </div>

          <div className="animate-rise [animation-delay:120ms]">
            <div className="flex flex-wrap items-center gap-3">
              <span className="label flex items-center gap-2 text-[0.62rem] text-ink">
                <span className="h-2 w-2 rounded-full" style={{ background: accent, boxShadow: `0 0 10px ${accent}` }} />
                Phase {t.phase}
              </span>
              <span className="engrave text-[0.62rem] text-gold">No. {index + 1} of {titles.length} in story order</span>
            </div>
            <h1 className={`display mt-4 text-[clamp(3rem,7vw,6.5rem)] ${doom ? "gilded" : "metal"}`}>{t.title}</h1>
            <p className="mt-5 max-w-2xl text-xl leading-relaxed text-ink/85">{t.logline}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              {t.upcoming ? (
                <Link href="/doom" className="btn btn-gold">Open the Doom dossier</Link>
              ) : (
                <a href={`https://www.disneyplus.com/search?q=${encodeURIComponent(t.title)}`} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                  <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden="true"><path d="M2 1l9 5-9 5z" fill="currentColor" /></svg>
                  Watch on Disney+
                </a>
              )}
              {!t.upcoming && <SealButton slug={t.slug} title={t.title} />}
            </div>

            {doom && (
              <div className="mt-10">
                <CountdownTiles size="lg" />
              </div>
            )}

            <dl className="mt-10 grid grid-cols-2 gap-px bg-line sm:grid-cols-3">
              {facts.map(([k, v]) => (
                <div key={k} className="bg-[#08100c] px-4 py-4">
                  <dt className="label text-[0.56rem] text-faint">{k}</dt>
                  <dd className="mt-1.5 text-sm font-semibold text-ink">{v}</dd>
                </div>
              ))}
              {facts.length % 3 !== 0 &&
                Array.from({ length: 3 - (facts.length % 3) }, (_, i) => <div key={i} aria-hidden="true" className="hidden bg-[#08100c] sm:block" />)}
            </dl>
          </div>
        </div>

        <div className="mt-20 grid gap-14 lg:grid-cols-[1fr_360px]">
          <div>
            <section aria-labelledby="story">
              <h2 id="story" className="engrave text-[0.66rem] text-gold">The story</h2>
              <p className="mt-4 max-w-3xl text-[1.2rem] leading-[1.75] text-ink/85 first-letter:float-left first-letter:mr-3 first-letter:font-[family-name:var(--font-display)] first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-gold">
                {t.synopsis}
              </p>
              {stories[t.slug] && <p className="mt-5 max-w-3xl text-[1.08rem] leading-[1.8] text-ink/75">{stories[t.slug]}</p>}
            </section>

            {t.fastTrack && !doom && (
              <section className="mt-12" aria-labelledby="why">
                <div className="frame doom cut">
                  <div className="inner cut px-6 py-6">
                    <h2 id="why" className="engrave text-[0.62rem] text-gold">Why it&apos;s on the fast track</h2>
                    <p className="mt-3 text-lg leading-relaxed text-ink/90">{t.fastTrack}</p>
                  </div>
                </div>
              </section>
            )}

            <section className="mt-12 text-muted" aria-labelledby="placement">
              <h2 id="placement" className="engrave text-[0.62rem] text-gold">Where it fits</h2>
              <p className="mt-3 max-w-2xl leading-relaxed">
                {t.title} {whereSet(t.setIn)}.
                {prev && <> In the stream it comes after <Link className="text-emerald hover:underline" href={`/title/${prev.slug}`}>{prev.title}</Link></>}
                {next && <>{prev ? " and" : " It comes"} before <Link className="text-emerald hover:underline" href={`/title/${next.slug}`}>{next.title}</Link></>}
                {(prev || next) && "."}
              </p>
            </section>
          </div>

          <section aria-labelledby="cast">
            <h2 id="cast" className="engrave text-[0.66rem] text-gold">On screen</h2>
            {cast.length ? (
              <ul className="mt-4 grid grid-cols-3 gap-3">
                {cast.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/characters/${c.slug}`} className="duo-hover group block">
                      <Portrait character={c} sizes="120px" className="aspect-[4/5] cut [--cut:10px]" />
                      <span className="mt-1.5 block truncate text-xs font-semibold text-ink group-hover:text-emerald">{c.name}</span>
                      <span className="block truncate text-[0.68rem] text-faint">{c.actor}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="mt-4 flex flex-wrap gap-2">
                {t.heroes.map((h) => (
                  <li key={h} className="border border-line-2 px-3 py-1.5 text-sm text-ink/90">{h}</li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <nav aria-label="Previous and next in the time stream" className="mt-20 grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2">
          {[prev, next].map((x, k) =>
            x ? (
              <Link key={x.slug} href={`/title/${x.slug}`} className={`group frame cut block ${k ? "sm:text-right" : ""}`}>
                <div className={`inner cut flex items-center gap-4 p-3 ${k ? "sm:flex-row-reverse" : ""}`}>
                  <div className="relative h-24 w-16 shrink-0 overflow-hidden">
                    <Poster title={x} sizes="64px" imgClassName="transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="min-w-0">
                    <div className="label text-[0.56rem] text-faint">{k ? `Next · No. ${index + 2} →` : `← Previous · No. ${index}`}</div>
                    <div className="display mt-1 truncate text-2xl text-ink group-hover:text-emerald">{x.title}</div>
                  </div>
                </div>
              </Link>
            ) : (
              <span key={k} />
            ),
          )}
        </nav>
      </div>
    </article>
  );
}
