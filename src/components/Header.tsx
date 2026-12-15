"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Sigil } from "./Sigil";
import { CountdownPill } from "./Countdown";

const nav = [
  { href: "/", label: "Timeline" },
  { href: "/characters", label: "Characters" },
  { href: "/guides", label: "Guides" },
  { href: "/infinity-stones", label: "Stones" },
  { href: "/events", label: "Events" },
  { href: "/quiz", label: "Quiz" },
];

export function Header() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const menu = useRef<HTMLDetailsElement>(null);

  // Solid once scrolled. On small screens (CSS decides) the bar slides away while
  // scrolling down and glides back as soon as the visitor scrolls up.
  useEffect(() => {
    const root = document.documentElement;
    let lastY = window.scrollY;
    let hidden = false;
    let raf = 0;
    const setHidden = (h: boolean) => {
      if (h !== hidden) {
        hidden = h;
        root.classList.toggle("nav-hidden", h);
      }
    };
    const run = () => {
      raf = 0;
      const y = window.scrollY;
      setSolid(y > 24);
      if (y < 120 || menu.current?.open) {
        setHidden(false);
        lastY = y;
        return;
      }
      const dy = y - lastY;
      if (Math.abs(dy) < 8) return; // ignore jitter
      setHidden(dy > 0);
      lastY = y;
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    run();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
      root.classList.remove("nav-hidden");
    };
  }, []);

  useEffect(() => {
    if (menu.current) menu.current.open = false;
  }, [path]);

  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-50 transition-[background,border-color,transform] duration-500 ${
        solid ? "glass border-b border-line/80" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-6 px-4 sm:px-6 lg:px-10">
        <Link href="/" className="group flex shrink-0 items-center gap-3" aria-label="Road to Doomsday, home">
          <Sigil className="h-10 w-9 transition-transform duration-500 group-hover:scale-110" />
          <span className="leading-[0.95]">
            <span className="engrave block text-[0.58rem] text-gold">The road to</span>
            <span className="display block text-[1.35rem] tracking-[0.04em] text-ink">Doomsday</span>
          </span>
        </Link>

        <nav aria-label="Main" className="ml-4 hidden items-center lg:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={active(n.href) ? "page" : undefined}
              className={`label relative px-3 py-2 text-[0.64rem] transition-colors ${
                active(n.href) ? "text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {n.label}
              <span
                className={`absolute inset-x-3 -bottom-0.5 h-px origin-left bg-emerald transition-transform duration-500 ${
                  active(n.href) ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <CountdownPill />
          <Link href="/doom" className={`btn btn-sm hidden sm:inline-flex ${active("/doom") ? "btn-gold" : "btn-ghost"}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-blood shadow-[0_0_10px_#e3283a]" />
            Doom
          </Link>
          <details ref={menu} className="group relative lg:hidden">
            <summary className="label flex h-10 cursor-pointer items-center gap-2 border border-line-2 bg-void/60 px-3 text-[0.62rem] text-ink">
              <span className="flex w-4 flex-col gap-[3px]" aria-hidden="true">
                <span className="h-px bg-current transition-transform group-open:translate-y-[4px] group-open:rotate-45" />
                <span className="h-px bg-current transition-opacity group-open:opacity-0" />
                <span className="h-px bg-current transition-transform group-open:-translate-y-[4px] group-open:-rotate-45" />
              </span>
              Menu
            </summary>
            <nav aria-label="Main menu" className="glass absolute right-0 top-12 w-64 border border-line-2 p-2 shadow-[0_30px_60px_-10px_rgb(0_0_0/0.9)]">
              {[...nav, { href: "/doom", label: "Doom dossier" }].map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  onClick={() => menu.current && (menu.current.open = false)}
                  className={`flex items-center justify-between px-3 py-3 transition-colors hover:bg-emerald/10 ${
                    active(n.href) ? "text-emerald" : "text-ink"
                  }`}
                >
                  <span className="display text-xl tracking-wide">{n.label}</span>
                  <span className="text-faint" aria-hidden="true">→</span>
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
