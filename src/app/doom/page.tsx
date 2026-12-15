import type { Metadata } from "next";
import Link from "next/link";
import { Sigil } from "@/components/Sigil";
import { CountdownTiles } from "@/components/Countdown";
import { Reveal } from "@/components/Reveal";
import { titles } from "@/data/titles";

export const metadata: Metadata = {
  title: "Doom dossier: who is Victor von Doom?",
  description:
    "Who Doctor Doom is, what he can do, how Robert Downey Jr. got the mask, and who's assembled against him in Avengers: Doomsday.",
  alternates: { canonical: "/doom" },
};

const file: [string, string][] = [
  ["Name", "Victor von Doom"],
  ["Title", "Monarch of Latveria"],
  ["First appearance", "The Fantastic Four #5 (1962)"],
  ["Created by", "Stan Lee & Jack Kirby"],
  ["Disciplines", "Science and sorcery"],
  ["On screen", "Robert Downey Jr."],
];

const arsenal = [
  {
    name: "The armor",
    body: "Forged by his own hand and improved for decades. It flies, fires energy blasts, projects force fields and keeps him alive in places that would kill anyone else.",
  },
  {
    name: "The mystic arts",
    body: "Doom refused to choose between science and magic, so he mastered both. In the comics he's a sorcerer good enough to trouble Doctor Strange.",
  },
  {
    name: "The mind",
    body: "One of the most brilliant people in the Marvel universe, with time travel among his inventions. His only real rival is Reed Richards, which he never forgives.",
  },
  {
    name: "The crown",
    body: "He rules a nation. That gives him an army, a fortress and diplomatic immunity, so the heroes can't simply arrest him.",
  },
];

const road: { date: string; title: string; body: string }[] = [
  {
    date: "July 2024",
    title: "The mask comes off",
    body: "At San Diego Comic-Con, a hooded figure takes the stage and removes Doom's mask. Underneath is Robert Downey Jr. The Russo brothers return to direct.",
  },
  {
    date: "March 2025",
    title: "The chairs are filled",
    body: "Marvel Studios reveals much of the cast in a livestream, one name per chair, from Thor to the original X-Men.",
  },
  {
    date: "July 2025",
    title: "The first family arrives",
    body: "The Fantastic Four: First Steps introduces Reed, Sue, Johnny and Ben, Doom's oldest enemies in the comics. Stay until the very end.",
  },
  {
    date: "18 Dec 2026",
    title: "Doomsday",
    body: "Avengers: Doomsday reaches cinemas, the first half of the two-part finale that closes out the Multiverse Saga. Avengers: Secret Wars follows.",
  },
];

const roster: { group: string; names: [string, string][] }[] = [
  {
    group: "Avengers & allies",
    names: [
      ["Thor", "Chris Hemsworth"],
      ["Sam Wilson", "Anthony Mackie"],
      ["Bucky Barnes", "Sebastian Stan"],
      ["Shuri", "Letitia Wright"],
      ["Scott Lang", "Paul Rudd"],
      ["Shang-Chi", "Simu Liu"],
      ["Loki", "Tom Hiddleston"],
      ["Namor", "Tenoch Huerta Mejía"],
      ["M'Baku", "Winston Duke"],
      ["Joaquin Torres", "Danny Ramirez"],
    ],
  },
  {
    group: "Thunderbolts*",
    names: [
      ["Yelena Belova", "Florence Pugh"],
      ["Red Guardian", "David Harbour"],
      ["John Walker", "Wyatt Russell"],
      ["Ghost", "Hannah John-Kamen"],
      ["Bob", "Lewis Pullman"],
    ],
  },
  {
    group: "Fantastic Four",
    names: [
      ["Reed Richards", "Pedro Pascal"],
      ["Sue Storm", "Vanessa Kirby"],
      ["Johnny Storm", "Joseph Quinn"],
      ["Ben Grimm", "Ebon Moss-Bachrach"],
    ],
  },
  {
    group: "X-Men",
    names: [
      ["Professor X", "Patrick Stewart"],
      ["Magneto", "Ian McKellen"],
      ["Cyclops", "James Marsden"],
      ["Mystique", "Rebecca Romijn"],
      ["Nightcrawler", "Alan Cumming"],
      ["Beast", "Kelsey Grammer"],
      ["Gambit", "Channing Tatum"],
    ],
  },
];

const questions = [
  {
    q: "Why does Doom have Tony Stark's face?",
    a: "Marvel hasn't said. It might be a variant, a coincidence of casting, or the point of the story. For now the studio says he's Victor von Doom and nobody else.",
  },
  {
    q: "Which Earth is he from?",
    a: "The Fantastic Four live on Earth-828, a separate universe from the main MCU. Doom's link to them, and to everyone else, is one of the film's biggest open questions.",
  },
  {
    q: "Is this the road to Battleworld?",
    a: "In the 2015 Secret Wars comics, Doom takes the pieces of a dying multiverse and rules them as a god. With Secret Wars coming next, fans have drawn their own conclusions.",
  },
];

const homework = titles.filter((t) => t.fastTrack && !t.upcoming);

export default function DoomPage() {
  return (
    <div className="pb-8">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-line/80">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(50rem_30rem_at_50%_20%,rgb(53_224_141/0.14),transparent_70%),radial-gradient(40rem_20rem_at_50%_110%,rgb(224_49_63/0.12),transparent_70%)]" />
        <div className="relative mx-auto max-w-5xl px-4 pb-16 pt-14 text-center sm:px-6 md:pt-20">
          <Sigil className="mx-auto h-28 w-24 animate-rise drop-shadow-[0_10px_40px_rgb(53_224_141/0.35)]" />
          <div className="label mt-8 text-blood animate-flicker">Classified · Latverian file 1962</div>
          <h1 className="mt-4 font-display text-[clamp(2.75rem,9vw,6.5rem)] font-black leading-[0.95] tracking-wide">
            <span className="metal-text">THE MASK</span>
            <br />
            <span className="gold-text">COMES DOWN</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink/85">
            Scientist. Sorcerer. Monarch. The greatest villain in Marvel&apos;s history walks into the MCU on 18 December 2026, wearing a face we all know.
          </p>
          <div className="mx-auto mt-10 max-w-2xl">
            <CountdownTiles size="xl" />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-24 px-4 pt-20 sm:px-6">
        {/* SUBJECT FILE */}
        <Reveal>
          <section aria-labelledby="who" className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <div className="label text-gold">Subject file</div>
              <h2 id="who" className="mt-3 font-display text-3xl font-bold tracking-wide sm:text-4xl">Who is Victor von Doom?</h2>
              <div className="mt-5 space-y-4 leading-relaxed text-ink/85">
                <p>
                  In the comics, Victor grew up poor in the small European nation of Latveria. His mother was a sorceress who died bargaining with dark powers. He swore he would never be powerless again.
                </p>
                <p>
                  A scholarship took him to America, where he met a brilliant student named Reed Richards. An experiment went wrong, Victor blamed Reed, and he left with a scarred face and a grudge that has lasted sixty years.
                </p>
                <p>
                  He came back home, took the throne and sealed himself inside iron. What makes him frightening is that he believes he is the only one who can save humanity, and that the price is ruling it.
                </p>
              </div>
            </div>
            <div className="plate-frame is-doom self-start">
              <dl className="plate brackets grid sm:grid-cols-2">
                {file.map(([k, v]) => (
                  <div key={k} className="border-b border-line/70 px-6 py-5 sm:odd:border-r">
                    <dt className="label text-[0.58rem] text-faint">{k}</dt>
                    <dd className="mt-1.5 font-display text-lg font-bold text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        </Reveal>

        {/* ARSENAL */}
        <Reveal>
          <section aria-labelledby="arsenal">
            <div className="label text-gold">Arsenal</div>
            <h2 id="arsenal" className="mt-3 font-display text-3xl font-bold tracking-wide sm:text-4xl">What makes him dangerous</h2>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {arsenal.map((a, i) => (
                <div key={a.name} className="plate-frame">
                  <div className="plate h-full p-6">
                    <div className="font-mono text-xs text-emerald">0{i + 1}</div>
                    <h3 className="mt-2 font-display text-xl font-bold">{a.name}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{a.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* ROAD */}
        <Reveal>
          <section aria-labelledby="road">
            <div className="label text-gold">The road so far</div>
            <h2 id="road" className="mt-3 font-display text-3xl font-bold tracking-wide sm:text-4xl">How we got here</h2>
            <ol className="relative mt-10 space-y-8 border-l border-line-2 pl-8">
              {road.map((r, i) => (
                <li key={r.date} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[2.35rem] top-1 h-3 w-3 rotate-45 ${i === road.length - 1 ? "bg-blood shadow-[0_0_14px_#e0313f]" : "border border-gold bg-gold-deep"}`}
                  />
                  <div className="label text-emerald">{r.date}</div>
                  <h3 className="mt-1 font-display text-xl font-bold">{r.title}</h3>
                  <p className="mt-1.5 max-w-2xl leading-relaxed text-muted">{r.body}</p>
                </li>
              ))}
            </ol>
          </section>
        </Reveal>

        {/* ROSTER */}
        <Reveal>
          <section aria-labelledby="roster">
            <div className="label text-gold">Who answers the call</div>
            <h2 id="roster" className="mt-3 font-display text-3xl font-bold tracking-wide sm:text-4xl">The council against Doom</h2>
            <p className="mt-3 max-w-2xl text-sm text-muted">
              Names confirmed in Marvel Studios&apos; March 2025 cast announcement. Others have been reported since, and we only list what the studio announced then.
            </p>
            <div className="mt-8 grid gap-3 md:grid-cols-2">
              {roster.map((g) => (
                <div key={g.group} className="plate-frame">
                  <div className="plate h-full p-6">
                    <h3 className="label text-gold">{g.group}</h3>
                    <ul className="mt-4 divide-y divide-line/70">
                      {g.names.map(([role, actor]) => (
                        <li key={role} className="flex items-baseline justify-between gap-4 py-2.5">
                          <span className="font-semibold text-ink">{role}</span>
                          <span className="text-right text-sm text-muted">{actor}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* QUESTIONS */}
        <Reveal>
          <section aria-labelledby="questions">
            <div className="label text-gold">Open questions</div>
            <h2 id="questions" className="mt-3 font-display text-3xl font-bold tracking-wide sm:text-4xl">What we don&apos;t know yet</h2>
            <p className="mt-3 text-sm text-muted">Speculation, clearly labeled. Nothing here is confirmed.</p>
            <div className="mt-8 space-y-3">
              {questions.map((q) => (
                <details key={q.q} className="group plate-frame">
                  <summary className="plate flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 [&::-webkit-details-marker]:hidden">
                    <span className="font-display text-lg font-bold">{q.q}</span>
                    <span className="font-mono text-xl text-emerald transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <div className="plate -mt-px px-6 pb-6 leading-relaxed text-muted">{q.a}</div>
                </details>
              ))}
            </div>
          </section>
        </Reveal>

        {/* HOMEWORK */}
        <Reveal>
          <section aria-labelledby="homework" className="plate-frame is-doom">
            <div className="plate brackets p-6 sm:p-10">
              <div className="label text-gold">Homework</div>
              <h2 id="homework" className="mt-3 font-display text-3xl font-bold tracking-wide sm:text-4xl">
                {homework.length} stories to see before you face him
              </h2>
              <ol className="mt-8 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                {homework.map((t, i) => (
                  <li key={t.slug}>
                    <Link href={`/title/${t.slug}`} className="group flex items-baseline gap-3 py-1.5">
                      <span className="font-mono text-xs text-gold">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-ink group-hover:text-emerald">{t.title}</span>
                    </Link>
                  </li>
                ))}
              </ol>
              <Link href="/#fast-track" className="btn btn-primary mt-8">Track the fast route</Link>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
