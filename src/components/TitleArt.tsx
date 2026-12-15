import Image from "next/image";
import type { Title } from "@/data/titles";
import posters from "@/data/posters.json";

const phaseTint: Record<number, [string, string]> = {
  1: ["#2f5f4c", "#0b1a13"],
  2: ["#4e6b35", "#0f1709"],
  3: ["#7c6230", "#191206"],
  4: ["#2a5a66", "#071417"],
  5: ["#5b3d6e", "#120a17"],
  6: ["#8e2531", "#180507"],
};

const posterMap = posters as Record<string, string>;

export function hasPoster(slug: string) {
  return Boolean(posterMap[slug]);
}

/**
 * Generated "relic plate" artwork for a title. If a poster has been fetched
 * into /public/posters (see scripts/fetch-posters.mjs) it is used instead.
 */
export function TitleArt({
  title,
  index,
  size = "card",
  priority = false,
}: {
  title: Title;
  index: number;
  size?: "card" | "hero";
  priority?: boolean;
}) {
  const poster = posterMap[title.slug];
  const [a, b] = phaseTint[title.phase] ?? phaseTint[1];
  const isDoom = title.slug === "avengers-doomsday";
  const num = String(index + 1).padStart(2, "0");

  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{ background: `radial-gradient(120% 80% at 30% 10%, ${a}, ${b} 70%)` }}
    >
      {poster ? (
        <>
          <Image
            src={poster}
            alt={`${title.title} poster`}
            fill
            priority={priority}
            sizes={size === "hero" ? "(min-width: 768px) 360px, 80vw" : "(min-width: 768px) 200px, 40vw"}
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
        </>
      ) : (
        <>
          {/* concentric rings */}
          <svg className="absolute -right-1/4 -top-1/4 h-[150%] w-[150%] opacity-25" viewBox="0 0 200 200" aria-hidden="true">
            {[90, 74, 58, 42, 26].map((r, i) => (
              <circle key={r} cx="100" cy="100" r={r} fill="none" stroke={i % 2 ? "#c9a55c" : "#e7eee9"} strokeWidth={i === 0 ? 0.6 : 0.4} strokeDasharray={i % 2 ? "2 4" : undefined} />
            ))}
            <path d="M100 10V190M10 100H190" stroke="#e7eee9" strokeWidth="0.3" />
          </svg>
          {/* light streak */}
          <div className="absolute -left-1/2 top-0 h-full w-[200%] rotate-[18deg] bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
          <div
            className={`absolute left-3 top-2 font-display font-black leading-none ${isDoom ? "gold-text" : "metal-text"} ${
              size === "hero" ? "text-[7rem]" : "text-[3.75rem] md:text-[4.25rem]"
            }`}
          >
            {num}
          </div>
          <div className="absolute inset-x-3 bottom-3">
            <div className="label text-[0.6rem] text-white/60">{title.kind === "film" ? "Film" : title.kind === "series" ? "Series" : "Special"} · Phase {title.phase}</div>
            <div
              className={`mt-1 font-display font-bold uppercase leading-tight text-white/90 ${
                size === "hero" ? "text-2xl" : "text-[0.8rem]"
              }`}
            >
              {title.title}
            </div>
          </div>
        </>
      )}
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.06),inset_0_-40px_60px_-30px_rgb(0_0_0/0.6)]" />
    </div>
  );
}
