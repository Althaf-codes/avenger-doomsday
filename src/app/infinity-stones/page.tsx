import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/PageHead";
import { Poster } from "@/components/Media";
import { stones } from "@/data/stones";
import { getTitle } from "@/data/titles";

export const metadata: Metadata = {
  title: "The Infinity Stones: who held each one, and when",
  description: "All six Infinity Stones, what they do, and every hand they passed through on the way to the gauntlet.",
  alternates: { canonical: "/infinity-stones" },
};

function Gem({ color, glow, size = 120 }: { color: string; glow: string; size?: number }) {
  const id = color.slice(1);
  return (
    <svg viewBox="0 0 100 120" width={size} height={size * 1.2} aria-hidden="true" className="overflow-visible">
      <defs>
        <radialGradient id={`g-${id}`} cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="0.25" stopColor={glow} />
          <stop offset="0.7" stopColor={color} />
          <stop offset="1" stopColor="#000" stopOpacity="0.9" />
        </radialGradient>
        <filter id={`f-${id}`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <polygon points="50,6 88,36 76,104 24,104 12,36" fill={glow} opacity="0.65" filter={`url(#f-${id})`} className="animate-pulse-glow" />
      <polygon points="50,6 88,36 76,104 24,104 12,36" fill={`url(#g-${id})`} stroke="#fff" strokeOpacity="0.35" strokeWidth="0.8" />
      <polyline points="12,36 50,48 88,36" fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="0.8" />
      <polyline points="50,48 50,6" fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="0.8" />
      <polyline points="24,104 50,48 76,104" fill="none" stroke="#000" strokeOpacity="0.25" strokeWidth="0.8" />
      <ellipse cx="36" cy="30" rx="8" ry="4" fill="#fff" opacity="0.6" transform="rotate(-30 36 30)" />
    </svg>
  );
}

export default function StonesPage() {
  return (
    <>
      <PageHead kicker="Six singularities" title="The Infinity" accent="Stones" ghost="Infinity" where="Infinity Stones">
        Before the universe there were six singularities. Then the universe exploded into existence, and what remained was forged into stones. This is where each one went.
      </PageHead>

      {/* The gauntlet row */}
      <div className="mx-auto mt-16 flex max-w-[1100px] flex-wrap items-end justify-center gap-x-6 gap-y-10 px-4 sm:gap-x-10">
        {stones.map((s, i) => (
          <a key={s.slug} href={`#${s.slug}`} className="group flex flex-col items-center animate-rise" style={{ animationDelay: `${i * 80}ms` }}>
            <span className="transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-110">
              <Gem color={s.color} glow={s.glow} size={i % 2 ? 64 : 76} />
            </span>
            <span className="display mt-3 text-xl" style={{ color: s.glow }}>{s.name}</span>
          </a>
        ))}
      </div>

      <div className="mx-auto mt-24 max-w-[1280px] space-y-28 px-4 sm:px-6 lg:px-10">
        {stones.map((s, i) => (
          <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-h`} className="relative scroll-mt-24">
            <div aria-hidden="true" className="pointer-events-none absolute -inset-x-4 -top-20 bottom-0 -z-10 sm:-inset-x-6 lg:-inset-x-20" style={{ background: `radial-gradient(40% 50% at ${i % 2 ? "85%" : "15%"} 20%, ${s.color}22, transparent 70%)` }} />
            <div className={`grid items-start gap-10 lg:gap-16 ${i % 2 ? "lg:grid-cols-[minmax(0,1fr)_320px]" : "lg:grid-cols-[320px_minmax(0,1fr)]"}`}>
              <div className={`flex flex-col items-center text-center ${i % 2 ? "lg:col-start-2 lg:row-start-1" : ""}`}>
                <Gem color={s.color} glow={s.glow} size={150} />
                <div className="label mt-6 text-[0.6rem] text-faint">Vessel</div>
                <div className="display mt-1 text-2xl text-ink">{s.vessel}</div>
              </div>
              <div className={`min-w-0 ${i % 2 ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                <div className="engrave text-[0.66rem]" style={{ color: s.glow }}>{s.domain}</div>
                <h2 id={`${s.slug}-h`} className="display mt-3 text-[clamp(3rem,7vw,6rem)] text-ink">
                  The {s.name} Stone
                </h2>
                <p className="mt-4 max-w-2xl text-xl leading-relaxed text-ink/85">{s.power}</p>

                <h3 className="engrave mt-10 text-[0.62rem] text-gold">Chain of custody</h3>
                <ol className="relative mt-5 space-y-1 border-l pl-6" style={{ borderColor: `${s.color}66` }}>
                  {s.holders.map((h) => {
                    const t = h.title ? getTitle(h.title) : undefined;
                    return (
                      <li key={h.who + h.when} className="relative flex items-center gap-4 py-2">
                        <span aria-hidden="true" className="absolute -left-[31px] h-2.5 w-2.5 rotate-45" style={{ background: s.glow, boxShadow: `0 0 10px ${s.glow}` }} />
                        <span className="w-28 shrink-0 font-mono text-xs text-faint">{h.when}</span>
                        <span className="min-w-0 flex-1 text-ink">{h.who}</span>
                        {t && (
                          <Link href={`/title/${t.slug}`} className="group flex shrink-0 items-center gap-2 text-xs text-muted hover:text-ink" title={t.title}>
                            <span className="hidden max-w-[12rem] truncate sm:inline">{t.title}</span>
                            <span className="relative block h-10 w-7 overflow-hidden ring-1 ring-white/10">
                              <Poster title={t} sizes="28px" />
                            </span>
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ol>

                <details className="group mt-8 max-w-2xl border-t border-line pt-4">
                  <summary className="label flex cursor-pointer items-center gap-2 text-[0.6rem] text-blood">
                    <span className="transition-transform group-open:rotate-90">▸</span> Spoiler · Its fate
                  </summary>
                  <p className="mt-3 leading-relaxed text-muted">{s.fate}</p>
                </details>
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
