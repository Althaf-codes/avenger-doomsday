"use client";

import Link from "next/link";
import { useState } from "react";
import { formatMinutes, minutesFor, titles } from "@/data/titles";
import { stories } from "@/data/stories";
import { events } from "@/data/events";
import { stones } from "@/data/stones";
import { useHydrated, useSeen } from "@/lib/seen";

/** Average adult reading speed, words per minute. */
const WPM = 230;
/** Words on the Doom dossier page (measured from its copy). */
const DOOM_WORDS = 450;

const words = (s: string) => (s.match(/[A-Za-z0-9']+/g) ?? []).length;
const read = (n: number) => Math.max(1, Math.round(n / WPM));

const routes = {
  fast: { label: "Doomsday essentials", list: titles.filter((t) => t.fastTrack && !t.upcoming) },
  all: { label: "The whole saga", list: titles.filter((t) => !t.upcoming) },
} as const;

export function CatchUp() {
  const [route, setRoute] = useState<keyof typeof routes>("fast");
  const { seen } = useSeen();
  const hydrated = useHydrated();
  const list = routes[route].list;

  const dossierWords = list.reduce((s, t) => s + words(`${t.logline} ${t.synopsis} ${stories[t.slug] ?? ""} ${route === "fast" ? (t.fastTrack ?? "") : ""}`), 0);
  const eventWords = events.reduce((s, e) => s + words(`${e.name} ${e.body}`), 0);
  const stoneWords = stones.reduce((s, x) => s + words(`${x.power} ${x.holders.map((h) => h.who).join(" ")}`), 0);

  const steps = [
    { n: "01", name: `${list.length} story dossiers`, desc: "Every title in story order: what happens and why it matters.", min: read(dossierWords), href: `/title/${list[0].slug}`, cta: "Start with No. 1" },
    ...(route === "all"
      ? [
          { n: "02", name: "Major events", desc: "The turning points that changed the world, in one scroll.", min: read(eventWords), href: "/events", cta: "Open events" },
          { n: "03", name: "The Infinity Stones", desc: "Six stones and every hand they passed through.", min: read(stoneWords), href: "/infinity-stones", cta: "Open the stones" },
        ]
      : []),
    { n: route === "all" ? "04" : "02", name: "The Doom dossier", desc: "Who Victor von Doom is and who stands against him.", min: read(DOOM_WORDS), href: "/doom", cta: "Open the dossier" },
  ];
  const total = steps.reduce((s, x) => s + x.min, 0);
  const watchMinutes = list.reduce((s, t) => s + minutesFor(t), 0);
  const unwatched = hydrated ? list.filter((t) => !seen[t.slug]).length : list.length;

  return (
    <section id="catch-up" aria-labelledby="catch-up-title" className="mx-auto max-w-[1440px] scroll-mt-24 px-4 sm:px-6 lg:px-10">
      <div className="frame cut">
        <div className="inner cut relative overflow-hidden">
          <div aria-hidden="true" className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-emerald/10 blur-3xl" />
          <div className="relative grid gap-12 p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:p-14">
            <div>
              <div className="engrave text-[0.66rem] text-gold">No time to watch?</div>
              <h2 id="catch-up-title" className="display mt-4 text-[clamp(2.6rem,5vw,4.5rem)]">
                <span className="metal">Understand it all in</span>
                <br />
                <span className="gilded">{total} minutes</span>
              </h2>
              <p className="mt-5 max-w-lg text-muted">
                Watching this route takes <strong className="text-ink">{formatMinutes(watchMinutes)}</strong>. Reading it here takes about{" "}
                <strong className="text-emerald">{total} minutes</strong>, and you&apos;ll walk into Doomsday knowing who everyone is and why it matters.
              </p>

              <div className="mt-8 inline-flex border border-line-2 p-1" role="group" aria-label="Route">
                {(Object.keys(routes) as (keyof typeof routes)[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={route === id}
                    onClick={() => setRoute(id)}
                    className={`label px-4 py-2.5 text-[0.6rem] transition-colors ${route === id ? "bg-emerald text-void" : "text-muted hover:text-ink"}`}
                  >
                    {routes[id].label}
                  </button>
                ))}
              </div>

              <dl className="mt-8 grid max-w-md grid-cols-2 gap-px bg-line">
                <div className="bg-[#09110d] p-5">
                  <dt className="label text-[0.56rem] text-faint">To watch</dt>
                  <dd className="display mt-2 text-4xl text-ink/60 line-through decoration-blood/70 decoration-2">{formatMinutes(watchMinutes).replace(/ \d+m$/, "")}</dd>
                </div>
                <div className="bg-[#09110d] p-5">
                  <dt className="label text-[0.56rem] text-faint">To read here</dt>
                  <dd className="display mt-2 text-4xl text-emerald">{total} min</dd>
                </div>
              </dl>
              {hydrated && unwatched < list.length && (
                <p className="mt-4 text-sm text-muted">You&apos;ve already watched {list.length - unwatched} of these. Skip their dossiers and it&apos;s even quicker.</p>
              )}
            </div>

            <ol className="relative self-center">
              <span aria-hidden="true" className="absolute bottom-8 left-[22px] top-8 w-px bg-gradient-to-b from-emerald via-gold/60 to-blood/70" />
              {steps.map((s) => (
                <li key={s.name} className="relative flex gap-5 py-4">
                  <span className="display relative z-10 flex h-11 w-11 shrink-0 items-center justify-center border border-gold/60 bg-void text-lg text-gold">{s.n}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <h3 className="display text-2xl text-ink sm:text-3xl">{s.name}</h3>
                      <span className="font-mono text-sm text-emerald">~{s.min} min</span>
                    </div>
                    <p className="mt-1 text-sm text-muted">{s.desc}</p>
                    <Link href={s.href} className="label mt-2 inline-block text-[0.58rem] text-gold hover:text-gold-bright">
                      {s.cta} →
                    </Link>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
