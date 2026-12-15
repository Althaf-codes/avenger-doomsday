import Link from "next/link";
import { Sigil } from "./Sigil";
import { CountdownPill } from "./Countdown";

const nav = [
  { href: "/#chronicle", label: "Chronicle" },
  { href: "/#fast-track", label: "Fast track" },
  { href: "/#planner", label: "Planner" },
  { href: "/doom", label: "Doom dossier" },
  { href: "/#allies", label: "Allies" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-void/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Road to Doomsday, home">
          <Sigil className="h-9 w-8" />
          <span className="leading-none">
            <span className="block font-display text-[0.95rem] font-bold tracking-[0.12em] text-ink">ROAD TO</span>
            <span className="block font-display text-[0.95rem] font-black tracking-[0.12em] gold-text">DOOMSDAY</span>
          </span>
        </Link>
        <nav aria-label="Main" className="no-scrollbar ml-auto flex items-center gap-1 overflow-x-auto md:ml-8">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="label whitespace-nowrap px-2.5 py-2 text-[0.66rem] text-muted transition-colors hover:text-emerald"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto hidden lg:block">
          <CountdownPill />
        </div>
      </div>
    </header>
  );
}
