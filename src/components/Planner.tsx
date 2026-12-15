"use client";

import { useState } from "react";
import { DOOMSDAY_RELEASE, formatMinutes, minutesFor, titles } from "@/data/titles";
import { useHydrated, useSeen } from "@/lib/seen";

const plans = [
  { id: "all", label: "The full chronicle" },
  { id: "fast", label: "Fast track" },
] as const;

const fmt = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "long", year: "numeric" });

export function Planner() {
  const { seen } = useSeen();
  const hydrated = useHydrated();
  const [plan, setPlan] = useState<(typeof plans)[number]["id"]>("fast");
  const [hours, setHours] = useState(3);

  const pool = titles.filter((t) => !t.upcoming && (plan === "all" || t.fastTrack));
  const left = pool.filter((t) => !(hydrated && seen[t.slug]));
  const minutes = left.reduce((s, t) => s + minutesFor(t), 0);
  const days = Math.ceil(minutes / (hours * 60));

  const release = new Date(DOOMSDAY_RELEASE);
  // Computed only after hydration so the server and client agree
  const now = hydrated ? new Date() : null;
  const finish = now ? new Date(now.getTime() + Math.max(0, days - 1) * 86_400_000) : null;
  const daysToRelease = now ? Math.max(0, Math.ceil((release.getTime() - now.getTime()) / 86_400_000)) : null;
  const released = now ? now >= release : false;
  const onTime = finish && !released ? finish <= release : null;
  const neededPerDay = daysToRelease ? Math.ceil(minutes / daysToRelease / 6) / 10 : null;

  return (
    <section id="planner" aria-labelledby="planner-title" className="mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6">
      <div className="plate-frame">
        <div className="plate brackets grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          <div>
            <div className="label text-gold">The planner</div>
            <h2 id="planner-title" className="mt-3 font-display text-3xl font-bold tracking-wide sm:text-4xl">
              Can you make it <span className="metal-text">before the mask drops?</span>
            </h2>
            <p className="mt-4 max-w-lg text-muted">
              Choose a route and how many hours a night you can give. We count only what you haven&apos;t sealed yet and tell you when you&apos;ll be ready.
            </p>

            <fieldset className="mt-8">
              <legend className="label text-[0.62rem] text-muted">Route</legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {plans.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={plan === p.id}
                    onClick={() => setPlan(p.id)}
                    className={`btn ${plan === p.id ? "btn-primary" : "btn-ghost"}`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mt-7">
              <div className="flex items-baseline justify-between">
                <label htmlFor="hours" className="label text-[0.62rem] text-muted">Hours per day</label>
                <span className="font-mono text-2xl font-semibold text-emerald tabular-nums">{hours}h</span>
              </div>
              <input
                id="hours"
                type="range"
                min={1}
                max={12}
                step={1}
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                className="mt-3 w-full accent-emerald"
              />
              <div className="mt-1 flex justify-between font-mono text-[0.65rem] text-faint">
                <span>1h, casual</span>
                <span>12h, unwell</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <dl className="grid grid-cols-2 gap-6">
              <div>
                <dt className="label text-[0.62rem] text-muted">Left to watch</dt>
                <dd className="mt-1 font-mono text-3xl font-semibold tabular-nums">{left.length}</dd>
              </div>
              <div>
                <dt className="label text-[0.62rem] text-muted">Screen time</dt>
                <dd className="mt-1 font-mono text-3xl font-semibold tabular-nums">{formatMinutes(minutes)}</dd>
              </div>
              <div>
                <dt className="label text-[0.62rem] text-muted">Days at {hours}h</dt>
                <dd className="mt-1 font-mono text-3xl font-semibold tabular-nums">{minutes ? days : 0}</dd>
              </div>
              <div>
                <dt className="label text-[0.62rem] text-muted">Ready by</dt>
                <dd className="mt-1 font-mono text-lg font-semibold leading-9" suppressHydrationWarning>
                  {!minutes ? "Now" : finish ? fmt.format(finish).replace(/ \d{4}$/, "") : "--"}
                </dd>
              </div>
            </dl>

            <div
              className={`border-l-2 px-4 py-3 text-sm leading-relaxed ${
                !minutes || onTime ? "border-emerald bg-emerald/8 text-ink" : "border-blood bg-blood/10 text-ink"
              }`}
              aria-live="polite"
            >
              {!hydrated ? (
                "Working out your route…"
              ) : !minutes ? (
                <>You&apos;re ready. Every title on this route is sealed. Doom is the only thing left.</>
              ) : released ? (
                <>Doomsday is already in cinemas. Finish this route in <strong>{days} days</strong> and avoid spoilers until then.</>
              ) : onTime ? (
                <>You make it with <strong>{Math.max(0, (daysToRelease ?? 0) - days)} days</strong> to spare. Book your seats.</>
              ) : (
                <>
                  At {hours}h a day you finish after release. You&apos;d need about{" "}
                  <strong>{neededPerDay}h a day</strong> to be ready in time, or switch to the fast track.
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
