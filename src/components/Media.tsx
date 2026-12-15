import Image from "next/image";
import type { Title } from "@/data/titles";
import type { Character } from "@/data/characters";
import { phaseHex, portraitOf, posterOf } from "@/lib/media";

/**
 * A title's poster. Series whose only artwork is a wide logo are shown as a
 * designed title card with the logo inset.
 */
export function Poster({
  title,
  sizes = "200px",
  priority = false,
  className = "",
  imgClassName = "",
}: {
  title: Title;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}) {
  const p = posterOf(title.slug);
  const accent = phaseHex[title.phase] ?? "#35e08d";
  if (!p || p.isLogo) {
    return (
      <div
        className={`relative h-full w-full overflow-hidden ${className}`}
        style={{ background: `radial-gradient(120% 70% at 50% 0%, ${accent}40, transparent 60%), linear-gradient(180deg,#0d1712,#040806)` }}
      >
        <svg className="absolute inset-0 h-full w-full opacity-30" viewBox="0 0 200 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          {[120, 96, 72, 48].map((r, i) => (
            <circle key={r} cx="100" cy="120" r={r} fill="none" stroke={i % 2 ? "#cfa95e" : accent} strokeWidth="0.6" strokeDasharray={i % 2 ? "2 5" : undefined} />
          ))}
          <path d="M100 0V300" stroke="#ffffff" strokeOpacity="0.15" strokeWidth="0.5" />
        </svg>
        {p ? (
          <div className="absolute inset-x-[10%] top-[34%] h-[22%]">
            <Image src={p.src} alt={`${title.title}`} fill sizes={sizes} className={`object-contain ${imgClassName}`} priority={priority} />
          </div>
        ) : (
          <div className="absolute inset-x-3 top-1/3 text-center display text-2xl text-white/90">{title.title}</div>
        )}
        <div className="absolute inset-x-0 bottom-[12%] text-center">
          <div className="label text-[0.5rem] text-white/50">{title.kind === "series" ? "A Disney+ series" : "A Marvel Studios special"}</div>
          <div className="mx-auto mt-2 h-px w-1/2" style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }} />
        </div>
      </div>
    );
  }
  return (
    <div className={`relative h-full w-full overflow-hidden bg-panel ${className}`}>
      <Image
        src={p.src}
        alt={`${title.title} poster`}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${imgClassName}`}
      />
    </div>
  );
}

const teamGlyph: Record<string, string> = {
  Avengers: "A",
  Guardians: "G",
  Wakanda: "W",
  "Thunderbolts*": "T",
  "Fantastic Four": "4",
  "Mystic Arts": "M",
  "Street Level": "S",
  Cosmic: "C",
  Asgard: "Ä",
  "X-Men": "X",
  Allies: "+",
  "S.H.I.E.L.D.": "S",
  "Young Avengers": "Y",
  TVA: "T",
  Villains: "V",
};

/** A character portrait with the house duotone grade. Falls back to an engraved emblem. */
export function Portrait({
  character,
  sizes = "120px",
  className = "",
  color = false,
  position = "50% 20%",
  priority = false,
}: {
  character: Character;
  sizes?: string;
  className?: string;
  color?: boolean;
  position?: string;
  priority?: boolean;
}) {
  const p = portraitOf(character.slug);
  return (
    <div className={`duo ${color ? "is-color" : ""} ${className}`}>
      {p ? (
        <Image
          src={p.src}
          alt={`${character.name} (${character.realName})`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
          style={{ objectPosition: position }}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_50%_35%,#1d3a2a,#050a07_70%)]">
          <span className="engrave gilded text-[2rem] font-bold tracking-normal">
            {teamGlyph[character.teams[0]] ?? character.name[0]}
          </span>
          <span className="absolute inset-[10%] rounded-full border border-gold/25" />
        </div>
      )}
    </div>
  );
}
