"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import { characters, teams, type Role, type Team } from "@/data/characters";
import { Portrait } from "./Media";

const roles: { id: Role | "all"; label: string }[] = [
  { id: "all", label: "Everyone" },
  { id: "hero", label: "Heroes" },
  { id: "antihero", label: "Antiheroes" },
  { id: "villain", label: "Villains" },
];

const roleColor: Record<Role, string> = { hero: "#35e08d", antihero: "#cfa95e", villain: "#e3283a" };

export function CharacterGrid() {
  const [team, setTeam] = useState<Team | "all">("all");
  const [role, setRole] = useState<Role | "all">("all");
  const [q, setQ] = useState("");
  const query = useDeferredValue(q.trim().toLowerCase());

  const list = useMemo(
    () =>
      characters.filter(
        (c) =>
          (team === "all" || c.teams.includes(team)) &&
          (role === "all" || c.role === role) &&
          (!query || `${c.name} ${c.realName} ${c.actor}`.toLowerCase().includes(query)),
      ),
    [team, role, query],
  );

  return (
    <section aria-label="Characters" className="mx-auto max-w-[1440px] px-4 pt-10 sm:px-6 lg:px-10">
      <div className="glass sticky top-16 z-20 -mx-4 flex flex-col gap-3 border-b border-line/80 px-4 py-3 sm:-mx-6 sm:px-6 lg:-mx-10 lg:flex-row lg:items-center lg:px-10">
        <div className="no-scrollbar flex gap-1 overflow-x-auto" role="group" aria-label="Filter by role">
          {roles.map((r) => (
            <button
              key={r.id}
              type="button"
              aria-pressed={role === r.id}
              onClick={() => setRole(r.id)}
              className={`label whitespace-nowrap px-3 py-2 text-[0.6rem] transition-colors ${role === r.id ? "bg-emerald text-void" : "text-muted hover:text-ink"}`}
            >
              {r.label}
            </button>
          ))}
        </div>
        <div className="flex flex-1 gap-3">
          <label className="relative min-w-0 flex-1 lg:ml-auto lg:max-w-xs">
            <span className="sr-only">Search characters</span>
            <svg viewBox="0 0 20 20" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" aria-hidden="true">
              <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <path d="M13 13l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Name, alias or actor"
              className="h-10 w-full border border-line-2 bg-void/60 pl-9 pr-3 text-sm text-ink placeholder:text-faint focus:border-emerald focus:outline-none"
            />
          </label>
        </div>
      </div>

      <div className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter by team">
        {(["all", ...teams] as const).map((tm) => {
          const n = tm === "all" ? characters.length : characters.filter((c) => c.teams.includes(tm)).length;
          return (
            <button
              key={tm}
              type="button"
              aria-pressed={team === tm}
              onClick={() => setTeam(tm)}
              className={`cut flex shrink-0 items-center gap-2 border px-3 py-1.5 text-sm transition-colors [--cut:6px] ${
                team === tm ? "border-gold bg-gold/15 text-gold-bright" : "border-line-2 text-muted hover:border-gold/50 hover:text-ink"
              }`}
            >
              {tm === "all" ? "All teams" : tm}
              <span className="font-mono text-[0.62rem] text-faint">{n}</span>
            </button>
          );
        })}
      </div>

      <p className="label mt-6 text-[0.6rem] text-faint" aria-live="polite">
        {list.length} {list.length === 1 ? "character" : "characters"}
      </p>

      <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {list.map((c, i) => (
          <li key={c.slug} className="animate-rise" style={{ animationDelay: `${Math.min(i, 18) * 30}ms` }}>
            <Link href={`/characters/${c.slug}`} className="duo-hover group block">
              <div className="relative">
                <Portrait character={c} sizes="(min-width:1280px) 220px, (min-width:768px) 25vw, 50vw" className="aspect-[3/4] cut" />
                <span className="poster-shine" />
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 z-[2] h-1/2 bg-gradient-to-t from-void/95 to-transparent" />
                <span className="label absolute left-2.5 top-2.5 z-[3] flex items-center gap-1.5 bg-void/70 px-1.5 py-0.5 text-[0.5rem] text-ink backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: roleColor[c.role] }} />
                  {c.teams[0]}
                </span>
                <div className="absolute inset-x-3 bottom-3 z-[3]">
                  <div className="display text-2xl leading-none text-ink transition-colors group-hover:text-emerald sm:text-[1.7rem]">{c.name}</div>
                  <div className="mt-1 truncate text-[0.7rem] text-muted">{c.actor}</div>
                </div>
              </div>
              <div className="mt-2 flex items-center justify-between font-mono text-[0.6rem] text-faint">
                <span>{c.appears.length} {c.appears.length === 1 ? "story" : "stories"}</span>
                <span className="opacity-0 transition-opacity group-hover:opacity-100">Open file →</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      {list.length === 0 && <p className="py-24 text-center text-muted">No one matches. Even the Watcher is stumped.</p>}
    </section>
  );
}
