import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TitleArt } from "@/components/TitleArt";
import { SealButton } from "@/components/SealButton";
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

  return (
    <article className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 md:pt-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="label flex flex-wrap items-center gap-2 text-[0.62rem] text-faint">
        <Link href="/#chronicle" className="hover:text-emerald">Chronicle</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/#${t.slug}`} className="hover:text-emerald">
          Chapter {chapter.numeral}: {chapter.name}
        </Link>
      </nav>

      <div className="mt-8 grid gap-10 md:grid-cols-[300px_1fr] lg:grid-cols-[340px_1fr] lg:gap-14">
        <div className="animate-rise">
          <div className={`plate-frame ${doom ? "is-doom" : ""}`}>
            <div className="plate aspect-[2/3] overflow-hidden">
              <TitleArt title={t} index={index} size="hero" priority />
            </div>
          </div>
        </div>

        <div className="animate-rise [animation-delay:120ms]">
          <div className="label text-gold">
            No. {index + 1} of {titles.length} in story order
          </div>
          <h1 className={`mt-3 font-display text-4xl font-black leading-tight tracking-wide sm:text-5xl ${doom ? "gold-text" : "text-ink"}`}>
            {t.title}
          </h1>
          <p className="mt-4 text-xl leading-relaxed text-ink/85">{t.logline}</p>

          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden bg-line sm:grid-cols-3">
            {facts.map(([k, v]) => (
              <div key={k} className="bg-panel px-4 py-3.5">
                <dt className="label text-[0.58rem] text-faint">{k}</dt>
                <dd className="mt-1 text-sm font-semibold text-ink">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-wrap gap-3">
            {!t.upcoming && <SealButton slug={t.slug} title={t.title} />}
            {t.upcoming ? (
              <Link href="/doom" className="btn btn-gold">Open the Doom dossier</Link>
            ) : (
              <a
                href={`https://www.disneyplus.com/search?q=${encodeURIComponent(t.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                Find on Disney+ ↗
              </a>
            )}
          </div>

          {doom && (
            <div className="mt-8 max-w-lg">
              <CountdownTiles />
            </div>
          )}

          <section className="mt-12" aria-labelledby="story">
            <h2 id="story" className="label text-gold">The story</h2>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink/85">{t.synopsis}</p>
          </section>

          {t.fastTrack && !doom && (
            <section className="mt-10" aria-labelledby="why">
              <div className="plate-frame is-doom">
                <div className="plate px-6 py-5">
                  <h2 id="why" className="label text-gold">Why it&apos;s on the fast track</h2>
                  <p className="mt-2 leading-relaxed text-ink/90">{t.fastTrack}</p>
                </div>
              </div>
            </section>
          )}

          <section className="mt-10" aria-labelledby="heroes">
            <h2 id="heroes" className="label text-gold">Who to watch for</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {t.heroes.map((h) => (
                <li key={h} className="border border-line-2 bg-panel/70 px-3 py-1.5 text-sm text-ink/90">{h}</li>
              ))}
            </ul>
          </section>

          <section className="mt-10 text-sm leading-relaxed text-muted" aria-labelledby="placement">
            <h2 id="placement" className="label text-gold">Where it fits</h2>
            <p className="mt-3 max-w-2xl">
              {t.title} {whereSet(t.setIn)}.
              {prev && <> In the chronicle it comes after <Link className="text-emerald hover:underline" href={`/title/${prev.slug}`}>{prev.title}</Link></>}
              {next && <>{prev ? " and" : " It comes"} before <Link className="text-emerald hover:underline" href={`/title/${next.slug}`}>{next.title}</Link></>}
              {(prev || next) && "."}
            </p>
          </section>
        </div>
      </div>

      <nav aria-label="Previous and next in the chronicle" className="mt-16 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link href={`/title/${prev.slug}`} className="plate-frame block transition-[filter] hover:brightness-125">
            <div className="plate px-5 py-4">
              <div className="label text-[0.58rem] text-faint">← Previous · No. {index}</div>
              <div className="mt-1 font-display text-lg font-bold">{prev.title}</div>
            </div>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/title/${next.slug}`} className="plate-frame block text-right transition-[filter] hover:brightness-125">
            <div className="plate px-5 py-4">
              <div className="label text-[0.58rem] text-faint">Next · No. {index + 2} →</div>
              <div className="mt-1 font-display text-lg font-bold">{next.title}</div>
            </div>
          </Link>
        )}
      </nav>
    </article>
  );
}
