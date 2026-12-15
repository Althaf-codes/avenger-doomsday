import Image from "next/image";
import Link from "next/link";
import { titles } from "@/data/titles";
import { posterOf } from "@/lib/media";
import { Parallax } from "./Parallax";
import { Runes } from "./Runes";
import { CountdownTiles, ReleaseLine } from "./Countdown";
import { Allies } from "./Allies";
import { VisitorCount } from "./VisitorCount";

const wallPosters = titles.map((t) => ({ t, p: posterOf(t.slug) })).filter((x) => x.p && !x.p.isLogo);

function rows(n: number) {
  const out: (typeof wallPosters)[] = [];
  for (let r = 0; r < n; r++) {
    const shift = (r * 7) % wallPosters.length;
    out.push([...wallPosters.slice(shift), ...wallPosters.slice(0, shift)].slice(0, 16));
  }
  return out;
}

export function Hero() {
  const fast = titles.filter((t) => t.fastTrack && !t.upcoming).length;
  return (
    <Parallax className="relative isolate min-h-[100svh] overflow-hidden" zone>
      {/* Poster wall */}
      <div className="wall" aria-hidden="true">
        <div className="flex flex-col gap-4">
          {rows(5).map((row, r) => (
            <div key={r} className="flex w-max gap-4" style={{ ["--dur" as string]: `${90 + r * 18}s` }}>
              <div className={`flex gap-4 ${r % 2 ? "marquee-rev" : "marquee"}`}>
                {[...row, ...row].map(({ t, p }, i) => (
                  <div key={`${t.slug}-${i}`} className="relative h-[230px] w-[154px] shrink-0 overflow-hidden">
                    <Image src={p!.src} alt="" fill sizes="154px" className="object-cover" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Color grade */}
      <div aria-hidden="true" className="absolute inset-0 -z-0 bg-[linear-gradient(90deg,#030504_0%,rgb(3_5_4/0.92)_32%,rgb(3_5_4/0.35)_65%,rgb(3_5_4/0.6)_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(3_5_4/0.85)_0%,transparent_18%,transparent_70%,#030504_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 mix-blend-color bg-[radial-gradient(60%_60%_at_70%_45%,rgb(53_224_141/0.5),rgb(13_92_56/0.4)_60%,transparent)]" />

      {/* Rings + mask */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-38vw] top-[22%] aspect-square opacity-45 sm:right-[-8vw] sm:opacity-70 lg:top-1/2 lg:opacity-100 w-[min(118vw,780px)] transition-transform duration-700 ease-out lg:right-[2vw] lg:w-[min(52vw,820px)]"
        style={{ transform: "translate3d(calc(var(--px,0) * 22px), calc(-50% + var(--py,0) * 16px), 0)" }}
      >
        <Runes className="absolute inset-0 h-full w-full opacity-60 lg:opacity-100" />
        <div className="absolute left-1/2 top-1/2 aspect-square w-[60%] -translate-x-1/2 -translate-y-1/2">
          <div className="absolute inset-[-12%] rounded-full bg-emerald/25 blur-3xl animate-pulse-glow" />
          <div className="relative h-full w-full overflow-hidden rounded-full shadow-[0_40px_80px_-10px_rgb(0_0_0/0.95),0_0_0_1px_rgb(207_169_94/0.55),0_0_0_7px_rgb(3_5_4/0.9),0_0_0_8px_rgb(207_169_94/0.25)]">
            <Image src="/images/doom/mask.jpg" alt="" fill priority sizes="(min-width:1024px) 32vw, 70vw" className="object-cover" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,transparent_45%,rgb(3_5_4/0.75)_100%)]" />
            <div className="absolute inset-0 mix-blend-color bg-[linear-gradient(160deg,rgb(53_224_141/0.25),transparent_60%)]" />
          </div>
        </div>
      </div>

      {/* Copy */}
      <div className="relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-center px-4 pb-24 pt-28 sm:px-6 lg:px-10">
        <div className="max-w-[50rem]">
          <div className="flex items-center gap-4 animate-rise">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold" />
            <span className="engrave text-[0.66rem] text-gold">A fan chronicle · Story order · 1943 → ∞</span>
          </div>
          <h1 className="mt-6">
            <span className="engrave block text-[clamp(1rem,2.2vw,1.6rem)] font-bold text-gold-bright animate-rise [animation-delay:80ms]">
              The road to
            </span>
            <span
              className="display sheen metal block text-[clamp(4rem,11.5vw,10.5rem)] animate-rise [animation-delay:160ms]"
              data-text="Doomsday"
            >
              Doomsday
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ink/80 animate-rise [animation-delay:240ms] sm:text-lg">
            Fifty-five stories, one unbroken line through time. Follow the MCU the way it actually happened, seal every chapter you&apos;ve seen, and be ready when the mask comes down.
          </p>

          <div className="mt-9 animate-rise [animation-delay:320ms]">
            <div className="label mb-3 flex items-center gap-2 text-[0.6rem] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-blood shadow-[0_0_10px_#e3283a]" />
              Avengers: Doomsday · <ReleaseLine />
            </div>
            <CountdownTiles size="md" />
          </div>

          <div className="mt-10 flex flex-wrap gap-3 animate-rise [animation-delay:400ms]">
            <Link href="#timeline" className="btn btn-emerald">
              Enter the time stream
              <span aria-hidden="true">↓</span>
            </Link>
            <Link href="/guides/doomsday-fast-track" className="btn btn-ghost">
              Fast track · {fast} titles
            </Link>
          </div>

          <VisitorCount className="mt-6 animate-rise [animation-delay:440ms]" />

          <div className="mt-12 animate-rise [animation-delay:480ms]">
            <Allies where="Home hero" />
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div aria-hidden="true" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex">
        <span className="label text-[0.55rem] text-faint">Descend</span>
        <span className="relative h-14 w-px overflow-hidden bg-line-2">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[cue_2.2s_ease-in-out_infinite] bg-gradient-to-b from-transparent to-emerald" />
        </span>
      </div>
      <style>{`@keyframes cue{0%{transform:translateY(-100%)}100%{transform:translateY(220%)}}`}</style>
    </Parallax>
  );
}

export function Ticker() {
  const words = ["55 stories", "6 phases", "2 sagas", "1 timeline", "Infinite variants", "One Doom"];
  const line = [...words, ...words];
  return (
    <div aria-hidden="true" data-anim-zone="" className="relative overflow-hidden border-y border-line/70 bg-abyss/70 py-5">
      <div className="flex w-max" style={{ ["--dur" as string]: "50s" }}>
        <div className="marquee flex items-center gap-10 pr-10">
          {[...line, ...line].map((w, i) => (
            <span key={i} className="flex items-center gap-10">
              <span className={`display whitespace-nowrap text-5xl sm:text-6xl ${i % 2 ? "text-transparent [-webkit-text-stroke:1px_rgb(207_169_94/0.6)]" : "metal"}`}>
                {w}
              </span>
              <span className="text-2xl text-emerald">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
