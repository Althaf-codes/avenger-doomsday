import { titles } from "./titles";

export interface Guide {
  slug: string;
  name: string;
  kicker: string;
  blurb: string;
  /** Title slugs in watch order */
  items: string[];
  /** Character slug whose portrait fronts the guide */
  face: string;
  note?: string;
}

const byRelease = [...titles].sort((a, b) => a.released.localeCompare(b.released)).map((t) => t.slug);

export const guides: Guide[] = [
  {
    slug: "doomsday-fast-track",
    name: "The Doomsday Fast Track",
    kicker: "Short on time",
    blurb: "The stories that set up the heroes, the stakes and the multiverse Doomsday walks into, in story order. No filler.",
    items: titles.filter((t) => t.fastTrack).map((t) => t.slug),
    face: "doctor-doom",
  },
  {
    slug: "fantastic-four-and-x-men",
    name: "The First Family & the X-Men",
    kicker: "New arrivals",
    blurb: "Doomsday brings in Earth-828's Fantastic Four and Fox's original X-Men. These are the stories that put them on the board.",
    items: ["doctor-strange-in-the-multiverse-of-madness", "ms-marvel", "the-marvels", "deadpool-and-wolverine", "the-fantastic-four-first-steps", "avengers-doomsday"],
    face: "reed-richards",
  },
  {
    slug: "first-timers",
    name: "First Time in the MCU",
    kicker: "New here",
    blurb: "Ten films in release order that give you the main story without a homework list. Start here if you've never watched one.",
    items: [
      "iron-man", "the-avengers", "captain-america-the-winter-soldier", "guardians-of-the-galaxy", "captain-america-civil-war",
      "black-panther", "thor-ragnarok", "avengers-infinity-war", "avengers-endgame", "spider-man-no-way-home",
    ],
    face: "tony-stark",
  },
  {
    slug: "release-order",
    name: "Release Order",
    kicker: "As audiences saw it",
    blurb: "Every title in the order it premiered, with the twists landing the way they were meant to.",
    items: byRelease,
    face: "nick-fury",
  },
  {
    slug: "infinity-saga",
    name: "The Infinity Saga",
    kicker: "Phases 1 to 3",
    blurb: "Six stones and one Titan. The complete arc from Iron Man's cave to the Snap and back.",
    items: titles.filter((t) => t.saga === "infinity").map((t) => t.slug),
    face: "thanos",
  },
  {
    slug: "multiverse-saga",
    name: "The Multiverse Saga",
    kicker: "Phases 4 to 6",
    blurb: "From the TVA to Doom's arrival: variants, incursions and a new generation of heroes.",
    items: titles.filter((t) => t.saga === "multiverse").map((t) => t.slug),
    face: "loki",
  },
  {
    slug: "iron-man",
    name: "The Iron Man Path",
    kicker: "Follow Tony",
    blurb: "From a cave in Afghanistan to a snap of the fingers. Watch this before you meet the man wearing his face.",
    items: ["iron-man", "iron-man-2", "the-avengers", "iron-man-3", "avengers-age-of-ultron", "captain-america-civil-war", "spider-man-homecoming", "avengers-infinity-war", "avengers-endgame"],
    face: "tony-stark",
  },
  {
    slug: "captain-america",
    name: "The Shield Path",
    kicker: "Steve, then Sam",
    blurb: "Two men, one shield. Steve's war, his fall-outs and his goodbye, then Sam's road to carrying it.",
    items: ["captain-america-the-first-avenger", "the-avengers", "captain-america-the-winter-soldier", "captain-america-civil-war", "avengers-infinity-war", "avengers-endgame", "the-falcon-and-the-winter-soldier", "captain-america-brave-new-world", "thunderbolts"],
    face: "sam-wilson",
  },
  {
    slug: "thor",
    name: "The Thunder Path",
    kicker: "Follow Thor",
    blurb: "An arrogant prince becomes a king who'd rather not be. Includes the Loki chapters that matter.",
    items: ["thor", "the-avengers", "thor-the-dark-world", "avengers-age-of-ultron", "thor-ragnarok", "avengers-infinity-war", "avengers-endgame", "thor-love-and-thunder"],
    face: "thor",
  },
  {
    slug: "guardians",
    name: "The Guardians Path",
    kicker: "A-holes of the galaxy",
    blurb: "A complete space opera about found family, with a great soundtrack.",
    items: ["guardians-of-the-galaxy", "guardians-of-the-galaxy-vol-2", "avengers-infinity-war", "avengers-endgame", "thor-love-and-thunder", "guardians-holiday-special", "guardians-of-the-galaxy-vol-3"],
    face: "rocket",
  },
  {
    slug: "spider-man",
    name: "The Spider Path",
    kicker: "Follow Peter",
    blurb: "A kid in a borrowed suit learns what great responsibility actually costs.",
    items: ["captain-america-civil-war", "spider-man-homecoming", "avengers-infinity-war", "avengers-endgame", "spider-man-far-from-home", "spider-man-no-way-home", "spider-man-brand-new-day"],
    face: "peter-parker",
  },
  {
    slug: "loki",
    name: "The Mischief Path",
    kicker: "Follow Loki",
    blurb: "A villain, a brother, then a god holding the multiverse together. The best arc in the franchise.",
    items: ["thor", "the-avengers", "thor-the-dark-world", "thor-ragnarok", "avengers-infinity-war", "avengers-endgame", "loki-season-1", "loki-season-2"],
    face: "loki",
  },
  {
    slug: "wakanda",
    name: "The Wakanda Path",
    kicker: "Wakanda forever",
    blurb: "A hidden kingdom opens its gates, loses its king and finds a new Panther.",
    items: ["captain-america-civil-war", "black-panther", "avengers-infinity-war", "avengers-endgame", "black-panther-wakanda-forever"],
    face: "shuri",
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
