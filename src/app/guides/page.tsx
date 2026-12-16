import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/PageHead";
import { Poster, Portrait } from "@/components/Media";
import { guides } from "@/data/guides";
import { getCharacter } from "@/data/characters";
import { formatMinutes, getTitle, minutesFor } from "@/data/titles";

export const metadata: Metadata = {
  title: "Watch guides: the best routes through the MCU",
  description: "Curated MCU watch orders: the Doomsday fast track, first-timer picks, full sagas and every hero's personal arc.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  const [feature, ...rest] = guides;
  return (
    <>
      <PageHead kicker="Routes through time" title="Watch" accent="guides" ghost="Routes" where="Guides">
        Not every journey needs all fifty-five stops. Pick a route built for your time and your favourite hero.
      </PageHead>
      <div className="mx-auto max-w-[1440px] px-4 pt-12 sm:px-6 lg:px-10">
        <GuideCard slug={feature.slug} big />
        <ul className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {rest.map((g, i) => (
            <li key={g.slug} className="animate-rise" style={{ animationDelay: `${i * 50}ms` }}>
              <GuideCard slug={g.slug} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

function GuideCard({ slug, big = false }: { slug: string; big?: boolean }) {
  const g = guides.find((x) => x.slug === slug)!;
  const items = g.items.map(getTitle).filter((t): t is NonNullable<typeof t> => !!t);
  const minutes = items.filter((t) => !t.upcoming).reduce((s, t) => s + minutesFor(t), 0);
  const face = getCharacter(g.face);
  const strip = items.slice(0, big ? 9 : 5);
  return (
    <Link href={`/guides/${g.slug}`} className={`duo-hover group frame cut block h-full ${big ? "doom" : ""}`}>
      <div className={`inner cut relative h-full overflow-hidden ${big ? "grid md:grid-cols-[1fr_340px]" : ""}`}>
        {face && (
          <div className={`absolute inset-y-0 right-0 opacity-50 transition-opacity duration-700 group-hover:opacity-90 ${big ? "w-1/2 md:static md:w-auto md:opacity-100" : "w-[45%]"}`}>
            <Portrait character={face} sizes="340px" className="h-full w-full" />
            <span aria-hidden="true" className="absolute inset-0 z-[2] bg-gradient-to-r from-[#08100c] via-[#08100c]/50 to-transparent" />
          </div>
        )}
        <div className={`relative flex h-full flex-col p-6 ${big ? "sm:p-10 md:order-first" : ""}`}>
          <div className="engrave text-[0.6rem] text-gold">{g.kicker}</div>
          <h2 className={`display mt-3 text-ink transition-colors group-hover:text-emerald ${big ? "text-[clamp(2.1rem,9vw,4.5rem)] [overflow-wrap:anywhere]" : "text-4xl"}`}>{g.name}</h2>
          <p className={`mt-3 max-w-md leading-relaxed text-muted ${big ? "text-lg" : "text-sm"}`}>{g.blurb}</p>
          <div className="mt-6 flex items-center">
            {strip.map((t, k) => (
              <div
                key={t.slug}
                className={`relative -ml-3 overflow-hidden shadow-[0_10px_20px_-6px_rgb(0_0_0/0.9)] ring-1 ring-white/15 transition-transform duration-500 first:ml-0 group-hover:-translate-y-1 ${big ? "h-24 w-16" : "h-16 w-11"}`}
                style={{ zIndex: 20 - k, transitionDelay: `${k * 30}ms` }}
              >
                <Poster title={t} sizes="64px" />
              </div>
            ))}
            {items.length > strip.length && <span className="label ml-3 text-[0.56rem] text-faint">+{items.length - strip.length}</span>}
          </div>
          <div className="mt-auto flex items-center justify-between gap-4 pt-6 font-mono text-[0.68rem] text-faint">
            <span>
              {items.length} stories · {formatMinutes(minutes)}
            </span>
            <span className="text-emerald opacity-0 transition-opacity group-hover:opacity-100">Start →</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
