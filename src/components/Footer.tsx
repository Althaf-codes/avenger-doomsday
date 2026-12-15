import Link from "next/link";
import { Sigil } from "./Sigil";
import { VisitorCount } from "./VisitorCount";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-line">
      <div className="rule absolute inset-x-0 top-0" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Sigil className="h-12 w-11" />
            <div className="font-display text-lg font-bold tracking-[0.12em]">
              ROAD TO <span className="gold-text">DOOMSDAY</span>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            A fan-made chronicle of the Marvel Cinematic Universe in story order. Your progress stays in your browser, so there&apos;s no account and nothing to sign up for.
          </p>
          <VisitorCount className="mt-5" />
        </div>
        <div>
          <div className="label text-gold">Explore</div>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            <li><Link className="hover:text-emerald" href="/#chronicle">The full chronicle</Link></li>
            <li><Link className="hover:text-emerald" href="/#fast-track">Fast track to Doomsday</Link></li>
            <li><Link className="hover:text-emerald" href="/#planner">Can you make it in time?</Link></li>
            <li><Link className="hover:text-emerald" href="/doom">Doom dossier</Link></li>
          </ul>
        </div>
        <div>
          <div className="label text-gold">Council</div>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            <li><Link className="hover:text-emerald" href="/#allies">Become an ally</Link></li>
            <li><a className="hover:text-emerald" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line/70">
        <p className="mx-auto max-w-7xl px-4 py-6 text-xs leading-relaxed text-faint sm:px-6">
          Unofficial fan project. Not affiliated with, endorsed by or sponsored by Marvel Studios or The Walt Disney Company. All film and character names belong to their respective owners.
        </p>
      </div>
    </footer>
  );
}
