"use client";

import { useSyncExternalStore } from "react";

/**
 * Avengers: Doomsday opening dates by country (local date).
 * Source: studio announcements collected by Wikipedia and avengers.toys, Dec 2026.
 * Countries not listed fall back to the US date.
 */
const RELEASES: Record<string, string> = {
  GB: "2026-12-16", IE: "2026-12-16", DE: "2026-12-16", FR: "2026-12-16", IT: "2026-12-16",
  BR: "2026-12-16", CN: "2026-12-16", HK: "2026-12-16", KR: "2026-12-16",
  IN: "2026-12-17", AU: "2026-12-17", NZ: "2026-12-17", MX: "2026-12-17", AR: "2026-12-17",
  US: "2026-12-18", CA: "2026-12-18", JP: "2026-12-18", ES: "2026-12-18",
};
const FALLBACK = "US";

const NAMES: Record<string, string> = {
  GB: "the UK", IE: "Ireland", DE: "Germany", FR: "France", IT: "Italy", BR: "Brazil", CN: "China", HK: "Hong Kong",
  KR: "South Korea", IN: "India", AU: "Australia", NZ: "New Zealand", MX: "Mexico", AR: "Argentina", US: "the US",
  CA: "Canada", JP: "Japan", ES: "Spain",
};

/** Time zone → country, for the markets above. */
const ZONES: [RegExp, string][] = [
  [/^Asia\/(Kolkata|Calcutta)$/, "IN"],
  [/^Europe\/(London|Belfast)$/, "GB"],
  [/^Europe\/Dublin$/, "IE"],
  [/^Europe\/(Berlin|Busingen)$/, "DE"],
  [/^Europe\/Paris$/, "FR"],
  [/^Europe\/Rome$/, "IT"],
  [/^(Europe\/Madrid|Atlantic\/Canary|Africa\/Ceuta)$/, "ES"],
  [/^America\/(Sao_Paulo|Bahia|Fortaleza|Recife|Belem|Manaus|Cuiaba|Campo_Grande|Porto_Velho|Boa_Vista|Rio_Branco|Maceio|Araguaina|Santarem|Noronha)$/, "BR"],
  [/^Asia\/(Shanghai|Chongqing|Harbin|Urumqi)$/, "CN"],
  [/^Asia\/Hong_Kong$/, "HK"],
  [/^Asia\/Seoul$/, "KR"],
  [/^Asia\/Tokyo$/, "JP"],
  [/^Australia\//, "AU"],
  [/^Pacific\/(Auckland|Chatham)$/, "NZ"],
  [/^America\/(Mexico_City|Cancun|Merida|Monterrey|Matamoros|Chihuahua|Ojinaga|Mazatlan|Bahia_Banderas|Hermosillo|Tijuana)$/, "MX"],
  [/^America\/Argentina\//, "AR"],
  [/^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|St_Johns|Regina|Moncton|Glace_Bay|Goose_Bay|Whitehorse|Dawson|Yellowknife|Iqaluit|Rankin_Inlet|Swift_Current|Cambridge_Bay|Inuvik|Atikokan|Creston|Fort_Nelson|Dawson_Creek)$/, "CA"],
  [/^(America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Boise|Juneau|Sitka|Nome|Adak|Metlakatla|Yakutat|Menominee|Indiana\/.*|Kentucky\/.*|North_Dakota\/.*)|Pacific\/Honolulu|US\/.*)$/, "US"],
];

export interface Release {
  country: string;
  where: string;
  /** "YYYY-MM-DD" in local time */
  date: string;
  /** Local midnight on the opening day, ms since epoch */
  target: number;
  /** True when we guessed (unknown location) */
  fallback: boolean;
}

function detectCountry(): { code: string; fallback: boolean } {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
    for (const [re, code] of ZONES) if (re.test(tz)) return { code, fallback: false };
  } catch {
    /* ignore */
  }
  for (const lang of navigator.languages ?? [navigator.language]) {
    const region = lang.split("-")[1]?.toUpperCase();
    if (region && RELEASES[region]) return { code: region, fallback: false };
  }
  return { code: FALLBACK, fallback: true };
}

let cached: Release | null = null;
function compute(): Release {
  if (cached) return cached;
  const { code, fallback } = detectCountry();
  const date = RELEASES[code] ?? RELEASES[FALLBACK];
  const [y, m, d] = date.split("-").map(Number);
  cached = { country: code, where: NAMES[code] ?? code, date, target: new Date(y, m - 1, d).getTime(), fallback };
  return cached;
}

const noop = () => () => {};

/** The visitor's local opening date. Null on the server and during hydration. */
export function useRelease(): Release | null {
  return useSyncExternalStore(noop, compute, () => null);
}

const fmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });
export function formatRelease(date: string) {
  return fmt.format(new Date(`${date}T00:00:00Z`));
}
