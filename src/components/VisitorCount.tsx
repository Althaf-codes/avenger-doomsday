"use client";

import { useEffect, useState } from "react";

const COUNTED_KEY = "rtd.counted.v1";
let memo: number | null = null;
let inflight: Promise<number | null> | null = null;

function load(): Promise<number | null> {
  if (memo !== null) return Promise.resolve(memo);
  if (inflight) return inflight;
  let first = false;
  try {
    first = !window.localStorage.getItem(COUNTED_KEY);
  } catch {
    /* ignore */
  }
  inflight = fetch("/api/visitors", { method: first ? "POST" : "GET", cache: "no-store" })
    .then((r) => (r.ok ? r.json() : null))
    .then((d: { visitors?: number } | null) => {
      if (typeof d?.visitors === "number") {
        memo = d.visitors;
        if (first) {
          try {
            window.localStorage.setItem(COUNTED_KEY, "1");
          } catch {
            /* ignore */
          }
        }
        return memo;
      }
      return null;
    })
    .catch(() => null)
    .finally(() => {
      inflight = null;
    });
  return inflight;
}

export function useVisitors() {
  const [count, setCount] = useState<number | null>(memo);
  useEffect(() => {
    let live = true;
    load().then((n) => live && n !== null && setCount(n));
    return () => {
      live = false;
    };
  }, []);
  return count;
}

export function VisitorCount({ className = "" }: { className?: string }) {
  const count = useVisitors();
  if (count === null) return null;
  return (
    <p className={`flex items-center gap-2 text-sm text-muted ${className}`}>
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald/60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
      </span>
      <span>
        <strong className="font-mono font-semibold text-ink">{count.toLocaleString("en-US")}</strong> travelers on the road
      </span>
    </p>
  );
}
