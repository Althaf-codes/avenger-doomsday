import Link from "next/link";
import { Sigil } from "./Sigil";
import { site } from "@/data/site";

const cols = [
  {
    head: "Chronicle",
    links: [
      ["/", "The timeline"],
      ["/guides/doomsday-fast-track", "Doomsday fast track"],
      ["/guides", "Watch guides"],
      ["/events", "Major events"],
    ],
  },
  {
    head: "Archive",
    links: [
      ["/characters", "Characters"],
      ["/infinity-stones", "Infinity Stones"],
      ["/quiz", "Which hero are you?"],
      ["/doom", "Doom dossier"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden border-t border-line">
      <div className="rule absolute inset-x-0 top-0" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -bottom-[3vw] select-none text-center">
        <span className="display block text-[22vw] leading-none text-transparent [-webkit-text-stroke:1px_rgb(207_169_94/0.12)]">
          Doomsday
        </span>
      </div>
      <div className="relative mx-auto grid max-w-[1440px] gap-12 px-4 pb-40 pt-16 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr_1fr] lg:px-10">
        <div>
          <div className="flex items-center gap-3">
            <Sigil className="h-14 w-12" />
            <div className="leading-none">
              <div className="engrave text-[0.62rem] text-gold">The road to</div>
              <div className="display mt-1 text-3xl">Doomsday</div>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
            A fan-made chronicle of the Marvel Cinematic Universe in story order. No accounts: your progress lives in your browser.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.head}>
            <div className="engrave text-[0.62rem] text-gold">{c.head}</div>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              {c.links.map(([href, label]) => (
                <li key={href}>
                  <Link className="transition-colors hover:text-emerald" href={href}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <div className="engrave text-[0.62rem] text-gold">Council</div>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            <li>
              <a className="hover:text-emerald" href={`mailto:${site.contactEmail}?subject=Sponsorship`}>Become an ally</a>
            </li>
            <li>
              <a className="hover:text-emerald" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-line/70">
        <p className="mx-auto max-w-[1440px] px-4 py-6 text-xs leading-relaxed text-faint sm:px-6 lg:px-10">
          Unofficial fan project. Not affiliated with, endorsed by or sponsored by Marvel Studios or The Walt Disney Company. Posters and character images are the property of their owners, sourced via Wikipedia, and used here for identification.
        </p>
      </div>
    </footer>
  );
}
