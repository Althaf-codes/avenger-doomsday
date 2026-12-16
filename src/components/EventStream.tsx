"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { events } from "@/data/events";
import { getTitle } from "@/data/titles";
import { posterOf } from "@/lib/media";

export function EventStream() {
  const [reveal, setReveal] = useState(false);
  const [opened, setOpened] = useState<Record<number, boolean>>({});

  return (
    <section aria-label="Events" className="mx-auto max-w-[1280px] px-4 pt-12 sm:px-6 lg:px-10">
      <div className="flex justify-end">
        <label className="flex cursor-pointer select-none items-center gap-3 text-sm text-muted">
          <span>Show all spoilers</span>
          <input type="checkbox" checked={reveal} onChange={(e) => setReveal(e.target.checked)} className="peer sr-only" />
          <span className="relative h-6 w-11 rounded-full border border-line-2 bg-void transition-colors peer-checked:border-blood peer-checked:bg-blood/30 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-emerald">
            <span className={`absolute top-0.5 h-4 w-4 rounded-full transition-all ${reveal ? "left-6 bg-blood" : "left-0.5 bg-muted"}`} />
          </span>
        </label>
      </div>

      <ol className="relative mt-10">
        <span aria-hidden="true" className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-emerald via-gold to-blood md:left-1/2" />
        {events.map((e, i) => {
          const t = getTitle(e.title);
          const p = posterOf(e.title);
          const hidden = e.spoiler && !reveal && !opened[i];
          const left = i % 2 === 0;
          return (
            <li key={e.name} className="relative grid grid-cols-[minmax(0,1fr)] gap-6 pb-16 pl-12 md:grid-cols-2 md:gap-16 md:pl-0">
              <span aria-hidden="true" className="absolute left-4 top-3 z-10 h-4 w-4 -translate-x-1/2 rotate-45 border border-gold bg-void shadow-[0_0_14px_rgb(207_169_94/0.6)] md:left-1/2" />
              <div className={`md:pt-0 ${left ? "md:text-right" : "md:col-start-2"}`}>
                <div
                  className={`display leading-[0.85] text-transparent [-webkit-text-stroke:1px_rgb(207_169_94/0.55)] ${
                    e.year.length > 6 ? "text-[clamp(2.6rem,7vw,5rem)] [overflow-wrap:anywhere]" : "text-[clamp(4rem,9vw,7rem)]"
                  }`}
                >
                  {e.year}
                </div>
                <div className="label mt-2 text-[0.58rem] text-emerald">{e.where}</div>
              </div>
              <article className={`group frame cut ${left ? "md:col-start-2 md:row-start-1" : "md:col-start-1 md:row-start-1"}`}>
                <div className="inner cut relative overflow-hidden">
                  {p && !p.isLogo && (
                    <div aria-hidden="true" className="absolute inset-0">
                      <Image src={p.src} alt="" fill sizes="600px" className={`object-cover opacity-25 transition-all duration-700 group-hover:scale-105 group-hover:opacity-35 ${hidden ? "blur-md" : ""}`} />
                      <div className="absolute inset-0 bg-gradient-to-r from-[#08100c] via-[#08100c]/85 to-[#08100c]/40" />
                    </div>
                  )}
                  <div className="relative p-6">
                    <h2 className="display text-3xl text-ink sm:text-4xl">{hidden ? "Sealed event" : e.name}</h2>
                    {hidden ? (
                      <div className="mt-3">
                        <p className="select-none text-muted blur-[6px]" aria-hidden="true">{e.body}</p>
                        <button type="button" onClick={() => setOpened((o) => ({ ...o, [i]: true }))} className="btn btn-ghost btn-sm mt-4">
                          Break the seal
                        </button>
                      </div>
                    ) : (
                      <p className="mt-3 leading-relaxed text-ink/80">{e.body}</p>
                    )}
                    {t && (
                      <Link href={`/title/${t.slug}`} className="label mt-5 inline-flex items-center gap-2 text-[0.58rem] text-gold hover:text-gold-bright">
                        Seen in {t.title} →
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
