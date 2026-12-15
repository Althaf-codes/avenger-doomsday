"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Keeps scrolling cheap:
 * - pauses looping animations inside [data-anim-zone] while that zone is off-screen
 * - flags <html> with .is-scrolling during a scroll so ambient loops (film grain) hold still
 * - reveals .card-in elements once, when they first enter the viewport
 */
export function MotionGovernor() {
  const path = usePathname();

  useEffect(() => {
    const zones = document.querySelectorAll<HTMLElement>("[data-anim-zone]");
    const zoneIO = new IntersectionObserver((entries) => {
      for (const e of entries) e.target.toggleAttribute("data-paused", !e.isIntersecting);
    });
    zones.forEach((z) => zoneIO.observe(z));

    // One-shot card reveals. Cards already on screen show at once; the rest
    // animate in the first time they scroll into view.
    const cards = document.querySelectorAll<HTMLElement>(".card-in:not(.is-in)");
    const vh = window.innerHeight;
    const pending: HTMLElement[] = [];
    cards.forEach((c) => {
      const r = c.getBoundingClientRect();
      if (r.top < vh && r.bottom > 0) c.classList.add("is-in");
      else pending.push(c);
    });
    const cardIO = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            cardIO.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    pending.forEach((c) => cardIO.observe(c));
    document.documentElement.classList.add("reveal-armed");

    // New cards (filters, hide watched) get observed too
    const mo = new MutationObserver(() => {
      document.querySelectorAll<HTMLElement>(".card-in:not(.is-in)").forEach((c) => cardIO.observe(c));
    });
    mo.observe(document.querySelector("main") ?? document.body, { childList: true, subtree: true });

    return () => {
      zoneIO.disconnect();
      cardIO.disconnect();
      mo.disconnect();
    };
  }, [path]);

  useEffect(() => {
    const root = document.documentElement;
    let t = 0;
    const onScroll = () => {
      if (!t) root.classList.add("is-scrolling");
      else window.clearTimeout(t);
      t = window.setTimeout(() => {
        root.classList.remove("is-scrolling");
        t = 0;
      }, 180);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(t);
    };
  }, []);

  return null;
}
