import Link from "next/link";
import { Sigil } from "@/components/Sigil";
import { CountdownTiles } from "@/components/Countdown";
import { Chronicle } from "@/components/Chronicle";
import { Planner } from "@/components/Planner";
import { Allies } from "@/components/Allies";
import { VisitorCount } from "@/components/VisitorCount";
import { Reveal } from "@/components/Reveal";
import { formatMinutes, minutesFor, titles } from "@/data/titles";
import { site } from "@/data/site";

const released = titles.filter((t) => !t.upcoming);
const stats = [
  { value: titles.filter((t) => t.kind === "film").length, label: "Films" },
  { value: titles.filter((t) => t.kind === "series").length, label: "Series" },
  { value: titles.filter((t) => t.kind === "special").length, label: "Specials" },
  { value: formatMinutes(released.reduce((s, t) => s + minutesFor(t), 0)).replace(/ \d+m$/, ""), label: "Of screen time" },
];
const fastCount = titles.filter((t) => t.fastTrack && !t.upcoming).length;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "MCU films and series in story order",
  numberOfItems: titles.length,
  itemListElement: titles.map((t, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: t.title,
    url: `${site.url}/title/${t.slug}`,
  })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[42rem] bg-[radial-gradient(40rem_26rem_at_72%_38%,rgb(53_224_141/0.13),transparent_70%)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 md:pt-20 lg:grid-cols-[1.15fr_1fr] lg:gap-8">
          <div className="animate-rise">
            <div className="label flex items-center gap-3 text-gold">
              <span className="h-px w-8 bg-gold" />
              The Multiverse Saga · Chronicle
            </div>
            <h1 className="mt-6 font-display font-black leading-[0.92] tracking-[0.02em]">
              <span className="block text-[clamp(2.75rem,8vw,6.25rem)] metal-text">ROAD TO</span>
              <span className="block text-[clamp(3.25rem,10vw,8rem)] gold-text">DOOMSDAY</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink/85">
              Every Marvel Studios film and series, in the order the story actually happened. Seal what you&apos;ve seen, take the fast track if time is short, and walk in ready on 18 December.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="#chronicle" className="btn btn-primary">Begin the chronicle</Link>
              <Link href="/#fast-track" className="btn btn-ghost">Fast track · {fastCount} titles</Link>
            </div>
            <VisitorCount className="mt-8" />
          </div>

          <div className="relative animate-rise [animation-delay:150ms]">
            <div className="relative mx-auto max-w-md">
              <div aria-hidden="true" className="absolute left-1/2 top-[38%] h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald/20 blur-3xl animate-pulse-glow" />
              <Sigil className="relative mx-auto h-56 w-52 drop-shadow-[0_20px_50px_rgb(0_0_0/0.7)] sm:h-64 sm:w-60" />
              <div className="relative mt-8">
                <div className="label mb-3 text-center text-[0.62rem] text-muted">Until Avengers: Doomsday</div>
                <CountdownTiles />
              </div>
            </div>
          </div>
        </div>

        {/* stat strip */}
        <div className="border-y border-line/80 bg-abyss/60">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 divide-line/80 px-4 sm:px-6 md:grid-cols-4 md:divide-x">
            {stats.map((s) => (
              <div key={s.label} className="px-2 py-6 text-center md:py-8">
                <dd className="font-display text-3xl font-bold text-ink sm:text-4xl">{s.value}</dd>
                <dt className="label mt-1 text-[0.6rem] text-muted">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="space-y-24 pt-20 sm:space-y-28">
        <Reveal>
          <Planner />
        </Reveal>
        <Reveal>
          <Allies />
        </Reveal>
        <Chronicle />
      </div>
    </>
  );
}
