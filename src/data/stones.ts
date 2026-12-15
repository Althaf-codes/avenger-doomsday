export interface Stone {
  slug: string;
  name: string;
  color: string;
  glow: string;
  domain: string;
  vessel: string;
  power: string;
  holders: { who: string; when: string; title?: string }[];
  fate: string;
}

export const stones: Stone[] = [
  {
    slug: "space", name: "Space", color: "#2f7bff", glow: "#7fb2ff", domain: "Every place at once", vessel: "The Tesseract",
    power: "Opens doorways anywhere in the universe. Whoever holds it is never far from anything.",
    holders: [
      { who: "Odin's vault", when: "Ancient times" },
      { who: "Red Skull", when: "1942", title: "captain-america-the-first-avenger" },
      { who: "Howard Stark and S.H.I.E.L.D.", when: "1945" },
      { who: "Mar-Vell, then Carol Danvers", when: "1989–1995", title: "captain-marvel" },
      { who: "Loki and the Chitauri", when: "2012", title: "the-avengers" },
      { who: "Asgard's vault", when: "2012–2017" },
      { who: "Thanos", when: "2018", title: "avengers-infinity-war" },
    ],
    fate: "Loki stole it as Asgard fell, and Thanos took it from him. It was later returned to its moment in time.",
  },
  {
    slug: "mind", name: "Mind", color: "#ffcc1a", glow: "#ffe27a", domain: "Thought and will", vessel: "Loki's scepter, then Vision",
    power: "Bends minds, unlocks potential and grants consciousness to whatever it touches.",
    holders: [
      { who: "Loki (from Thanos)", when: "2012", title: "the-avengers" },
      { who: "HYDRA", when: "2012–2015", title: "captain-america-the-winter-soldier" },
      { who: "Ultron, then Vision", when: "2015", title: "avengers-age-of-ultron" },
      { who: "Thanos", when: "2018", title: "avengers-infinity-war" },
    ],
    fate: "Torn from Vision's forehead in Wakanda, killing him.",
  },
  {
    slug: "reality", name: "Reality", color: "#e0313f", glow: "#ff7a85", domain: "What is real", vessel: "The Aether",
    power: "Rewrites reality itself. In the wrong hands, the universe goes back to darkness.",
    holders: [
      { who: "Hidden by Bor of Asgard", when: "Ancient times" },
      { who: "Jane Foster", when: "2013", title: "thor-the-dark-world" },
      { who: "The Collector", when: "2013–2018", title: "guardians-of-the-galaxy" },
      { who: "Thanos", when: "2018", title: "avengers-infinity-war" },
    ],
    fate: "Taken from Knowhere by Thanos, who used it to make an illusion of his own victory.",
  },
  {
    slug: "power", name: "Power", color: "#a13bff", glow: "#c98bff", domain: "Raw force", vessel: "The Orb",
    power: "Pure destructive energy. Mortals who touch it burn from the inside out.",
    holders: [
      { who: "A temple on Morag", when: "Ancient times" },
      { who: "Peter Quill, then Ronan", when: "2014", title: "guardians-of-the-galaxy" },
      { who: "The Nova Corps on Xandar", when: "2014–2018" },
      { who: "Thanos", when: "2018", title: "avengers-infinity-war" },
    ],
    fate: "Thanos destroyed Xandar to take it, before the film even starts.",
  },
  {
    slug: "time", name: "Time", color: "#35e08d", glow: "#8ff2c0", domain: "Past and future", vessel: "The Eye of Agamotto",
    power: "Rewinds, freezes and loops time. Strange used it to see fourteen million futures.",
    holders: [
      { who: "The Masters of Kamar-Taj", when: "Ancient times" },
      { who: "Doctor Strange", when: "2016", title: "doctor-strange" },
      { who: "Thanos (a deliberate gift)", when: "2018", title: "avengers-infinity-war" },
    ],
    fate: "Strange handed it over to save Tony's life, because it was the only way to win.",
  },
  {
    slug: "soul", name: "Soul", color: "#ff7a1a", glow: "#ffb070", domain: "Life itself", vessel: "Vormir",
    power: "The most mysterious stone. It can only be won by losing what you love.",
    holders: [
      { who: "Guarded by Red Skull on Vormir", when: "Since 1945" },
      { who: "Thanos (who sacrificed Gamora)", when: "2018", title: "avengers-infinity-war" },
      { who: "Clint Barton (after Natasha's sacrifice)", when: "2023", title: "avengers-endgame" },
    ],
    fate: "Returned to Vormir by Steve Rogers. Natasha did not come back with it.",
  },
];
