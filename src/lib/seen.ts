"use client";

import { useSyncExternalStore } from "react";

const KEY = "rtd.seen.v1";
const EMPTY: Readonly<Record<string, true>> = Object.freeze({});

let cacheRaw: string | null | undefined;
let cache: Readonly<Record<string, true>> = EMPTY;
const listeners = new Set<() => void>();

function read(): Readonly<Record<string, true>> {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return cache;
  }
  if (raw === cacheRaw) return cache;
  cacheRaw = raw;
  try {
    const parsed = raw ? JSON.parse(raw) : null;
    const next: Record<string, true> = {};
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      for (const [k, v] of Object.entries(parsed)) if (v === true) next[k] = true;
    }
    cache = next;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(next: Record<string, true>) {
  cache = next;
  try {
    const raw = JSON.stringify(next);
    window.localStorage.setItem(KEY, raw);
    cacheRaw = raw;
  } catch {
    /* storage full or blocked: keep in memory */
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === KEY) cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useSeen() {
  const seen = useSyncExternalStore(subscribe, read, () => EMPTY);
  return {
    seen,
    isSeen: (slug: string) => seen[slug] === true,
    toggle: (slug: string) => {
      const next = { ...read() };
      if (next[slug]) delete next[slug];
      else next[slug] = true;
      write(next);
    },
    setMany: (slugs: string[], value: boolean) => {
      const next = { ...read() };
      for (const s of slugs) {
        if (value) next[s] = true;
        else delete next[s];
      }
      write(next);
    },
  };
}

/** True after hydration; lets server HTML stay neutral. */
export function useHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}
