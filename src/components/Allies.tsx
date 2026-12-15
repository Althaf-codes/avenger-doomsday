import Image from "next/image";
import { site } from "@/data/site";
import { slots, sponsors } from "@/data/sponsors";

function mailto(where: string, n: number) {
  const subject = encodeURIComponent(`Sponsor ${site.name}: ${where}, slot ${n}`);
  const body = encodeURIComponent("Hi! I'd like to sponsor this slot.\n\nBrand:\nWebsite:\nPreferred dates:\n");
  return `mailto:${site.contactEmail}?subject=${subject}&body=${body}`;
}

/** Sponsor slots. `layout="column"` is the sticky rail beside the timeline; `row` sits under headings. */
export function Allies({ layout = "row", where = "Home" }: { layout?: "row" | "column"; where?: string }) {
  const total = slots.sovereign + slots.ally;
  const list = sponsors.slice(0, total);
  const open = Math.max(0, total - list.length);
  const col = layout === "column";

  return (
    <aside aria-label="Sponsors" className={col ? "w-full" : ""}>
      <div className={`flex items-center gap-2 ${col ? "justify-center" : ""}`}>
        <span className="engrave text-[0.6rem] text-gold">Allies</span>
        {!col && <span className="h-px w-10 bg-gold/40" />}
      </div>
      <ul className={col ? "mt-3 grid gap-3" : "mt-3 flex flex-wrap gap-3"}>
        {list.map((s) => (
          <li key={s.name}>
            <a href={s.url} target="_blank" rel="sponsored noopener noreferrer" title={s.tagline ?? s.name} className="group block">
              <span className={`frame block ${col ? "aspect-square w-full" : "h-20 w-20"}`}>
                <span className="inner relative flex items-center justify-center">
                  {s.logo ? (
                    <Image src={s.logo} alt="" fill sizes="96px" className="object-contain p-3 transition-transform group-hover:scale-105" />
                  ) : (
                    <span className="display text-2xl gilded">{s.name.slice(0, 2)}</span>
                  )}
                </span>
              </span>
              <span className={`mt-1.5 block text-[0.7rem] font-semibold text-muted group-hover:text-ink ${col ? "text-center" : ""}`}>{s.name}</span>
            </a>
          </li>
        ))}
        {Array.from({ length: open }, (_, i) => (
          <li key={`open-${i}`}>
            <a
              href={mailto(where, list.length + i + 1)}
              aria-label={`Put your logo in sponsor slot ${list.length + i + 1}`}
              title="Your logo here"
              className={`group flex items-center justify-center border border-dashed border-line-2 text-faint transition-all hover:border-gold/70 hover:bg-gold/[0.04] hover:text-gold ${
                col ? "aspect-square w-full" : "h-20 w-20"
              }`}
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6 transition-transform duration-500 group-hover:rotate-90" aria-hidden="true">
                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </a>
          </li>
        ))}
      </ul>
      <a
        href={`mailto:${site.contactEmail}`}
        className={`mt-3 block text-[0.7rem] leading-snug text-faint transition-colors hover:text-emerald ${col ? "text-center" : ""}`}
      >
        <span className="font-semibold text-muted underline decoration-gold/40 underline-offset-4">Become an ally</span>
        {!col && <> · {site.contactEmail}</>}
      </a>
    </aside>
  );
}
