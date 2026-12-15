import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { CountdownTiles } from "@/components/Countdown";
import { Reveal } from "@/components/Reveal";
import { Runes } from "@/components/Runes";
import { Poster, Portrait } from "@/components/Media";
import { characters } from "@/data/characters";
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
    date: "16–18 Dec 2026",
    title: "Doomsday",
    body: "Avengers: Doomsday reaches cinemas: 16 December in the UK and much of Europe, 17 December in India and Australia, 18 December in the US. It is the first half of the two-part finale that closes out the Multiverse Saga. Avengers: Secret Wars follows.",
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

function findChar(name: string) {
  const n = name.toLowerCase();
  return characters.find((c) => c.name.toLowerCase() === n || c.realName.toLowerCase() === n || c.realName.toLowerCase().includes(n));
}

function Heading({ kicker, id, children }: { kicker: string; id: string; children: ReactNode }) {
  return (
    <div>
      <div className="engrave text-[0.66rem] text-gold">{kicker}</div>
      <h2 id={id} className="display mt-3 text-[clamp(2.6rem,6vw,5rem)] text-ink">{children}</h2>
    </div>
  );
}

export default function DoomPage() {
  return (
    <div className="pb-8">
      {/* HERO */}
      <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 -z-20">
          <Image src="/images/doom/poster.jpg" alt="" fill priority sizes="100vw" className="object-cover object-top opacity-30" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(3_5_4/0.55),rgb(3_5_4/0.75)_60%,#030504)]" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(50rem_30rem_at_50%_45%,rgb(53_224_141/0.16),transparent_70%),radial-gradient(40rem_20rem_at_50%_110%,rgb(227_40_58/0.18),transparent_70%)]" />
        <div aria-hidden="true" data-anim-zone="" className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[min(140vw,1000px)] -translate-x-1/2 -translate-y-1/2 opacity-70">
          <Runes className="h-full w-full" />
        </div>
        <div className="relative mx-auto max-w-5xl px-4 pb-20 pt-28 text-center sm:px-6">
          <div className="relative mx-auto aspect-square w-44 animate-rise sm:w-56">
            <div className="absolute inset-[-18%] rounded-full bg-emerald/25 blur-3xl animate-pulse-glow" />
            <div className="relative h-full w-full overflow-hidden rounded-full shadow-[0_30px_70px_-10px_rgb(0_0_0/0.95),0_0_0_1px_rgb(207_169_94/0.6),0_0_0_6px_rgb(3_5_4/0.9),0_0_0_7px_rgb(207_169_94/0.25)]">
              <Image src="/images/doom/mask.jpg" alt="Doctor Doom's mask" fill priority sizes="224px" className="object-cover" />
            </div>
          </div>
          <div className="label mt-10 text-blood animate-rise [animation-delay:100ms]">Classified · Latverian file · 1962</div>
          <h1 className="mt-5 animate-rise [animation-delay:180ms]">
            <span className="display sheen metal block text-[clamp(4rem,14vw,11rem)]" data-text="The mask">The mask</span>
            <span className="display gilded block text-[clamp(4rem,14vw,11rem)]">comes down</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-ink/80 animate-rise [animation-delay:260ms]">
            Everything you need to know about Victor von Doom before he arrives in cinemas: who he is, what he can do, and who will stand in his way.
          </p>
          <div className="mt-10 flex justify-center animate-rise [animation-delay:340ms]">
            <CountdownTiles size="lg" />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] space-y-32 px-4 sm:px-6 lg:px-10">
        {/* FILE */}
        <Reveal>
          <section aria-labelledby="who" className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <Heading kicker="The file" id="who">Who is Victor von Doom?</Heading>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink/80">
                <p>
                  A scientist, a sorcerer and the absolute ruler of Latveria, a small European nation that answers to nobody. Victor von Doom is brilliant, proud and certain that the world would be better if he ran it.
                </p>
                <p>
                  In the comics he&apos;s the Fantastic Four&apos;s greatest enemy and, for many readers, the greatest villain Marvel ever made. He isn&apos;t cruel for fun. He believes he is the only one capable of saving everyone, and he will burn anything that gets in the way.
                </p>
              </div>
            </div>
            <div className="frame doom cut self-start">
              <dl className="inner cut grid sm:grid-cols-2">
                {file.map(([k, v], i) => (
                  <div key={k} className={`p-5 ${i < file.length - 2 ? "border-b border-line" : ""} ${i % 2 === 0 ? "sm:border-r sm:border-line" : ""}`}>
                    <dt className="label text-[0.56rem] text-faint">{k}</dt>
                    <dd className="display mt-2 text-2xl text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        </Reveal>

        {/* ARSENAL */}
        <section aria-labelledby="arsenal">
          <Reveal>
            <Heading kicker="Arsenal" id="arsenal">What makes him dangerous</Heading>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {arsenal.map((a, i) => (
              <Reveal key={a.name} delay={i * 90}>
                <div className="frame cut group h-full transition-transform duration-500 hover:-translate-y-1">
                  <div className="inner cut relative h-full overflow-hidden p-7">
                    <span aria-hidden="true" className="display absolute -right-2 -top-4 text-[8rem] leading-none text-transparent [-webkit-text-stroke:1px_rgb(207_169_94/0.2)] transition-colors group-hover:[-webkit-text-stroke:1px_rgb(53_224_141/0.5)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="display relative mt-16 text-3xl text-ink">{a.name}</h3>
                    <p className="relative mt-3 leading-relaxed text-muted">{a.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ROAD */}
        <section aria-labelledby="road">
          <Reveal>
            <Heading kicker="The road" id="road">How we got here</Heading>
          </Reveal>
          <ol className="relative mt-12 grid gap-10 md:grid-cols-4 md:gap-6">
            <div aria-hidden="true" className="absolute left-0 right-0 top-[7px] hidden h-px bg-gradient-to-r from-emerald via-gold to-blood md:block" />
            {road.map((r, i) => (
              <Reveal key={r.title} delay={i * 110}>
                <li className="relative pl-8 md:pl-0 md:pt-10">
                  <span aria-hidden="true" className={`absolute left-0 top-1 h-4 w-4 rotate-45 border md:top-0 ${i === road.length - 1 ? "border-blood bg-blood shadow-[0_0_20px_#e3283a]" : "border-gold bg-void"}`} />
                  <div className="label text-[0.6rem] text-emerald">{r.date}</div>
                  <h3 className="display mt-2 text-3xl text-ink">{r.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{r.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* ROSTER */}
        <section aria-labelledby="roster">
          <Reveal>
            <Heading kicker="Confirmed cast, March 2025" id="roster">The council against Doom</Heading>
          </Reveal>
          <div className="mt-12 space-y-12">
            {roster.map((g) => (
              <div key={g.group}>
                <div className="flex items-center gap-4">
                  <h3 className="engrave text-[0.7rem] text-gold">{g.group}</h3>
                  <span className="rule flex-1" />
                </div>
                <ul className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-7 xl:grid-cols-10">
                  {g.names.map(([who, actor]) => {
                    const c = findChar(who);
                    const inner = (
                      <>
                        {c ? (
                          <Portrait character={c} sizes="130px" className="aspect-[3/4] cut [--cut:10px]" />
                        ) : (
                          <div className="cut flex aspect-[3/4] items-center justify-center bg-[radial-gradient(circle_at_50%_35%,#1d3a2a,#050a07_70%)] [--cut:10px]">
                            <span className="display text-3xl gilded">{who[0]}</span>
                          </div>
                        )}
                        <span className="mt-2 block truncate text-xs font-semibold text-ink group-hover:text-emerald">{who}</span>
                        <span className="block truncate text-[0.68rem] text-faint">{actor}</span>
                      </>
                    );
                    return (
                      <li key={who}>
                        {c ? (
                          <Link href={`/characters/${c.slug}`} className="duo-hover group block">{inner}</Link>
                        ) : (
                          <div className="group">{inner}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* QUESTIONS */}
        <section aria-labelledby="questions" className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <Heading kicker="Open questions" id="questions">What we don&apos;t know yet</Heading>
          </Reveal>
          <div className="space-y-3">
            {questions.map((q) => (
              <details key={q.q} className="group frame cut">
                <summary className="inner cut flex cursor-pointer items-center justify-between gap-4 px-6 py-5">
                  <span className="display text-2xl text-ink">{q.q}</span>
                  <span aria-hidden="true" className="text-2xl text-gold transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <div className="inner -mt-px px-6 pb-6 leading-relaxed text-muted">{q.a}</div>
              </details>
            ))}
          </div>
        </section>

        {/* HOMEWORK */}
        <section aria-labelledby="homework" className="frame doom cut">
          <div className="inner cut relative overflow-hidden p-6 sm:p-12">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_80%_at_100%_0%,rgb(227_40_58/0.18),transparent_60%)]" />
            <div className="relative">
              <Heading kicker="Homework" id="homework">{homework.length} stories before Doom</Heading>
              <p className="mt-4 max-w-2xl text-lg text-muted">Short on time? These are the ones that set up Doomsday, in story order.</p>
              <ul className="no-scrollbar -mx-2 mt-10 flex gap-3 overflow-x-auto px-2 pb-4">
                {homework.map((t) => (
                  <li key={t.slug} className="w-32 shrink-0 sm:w-36">
                    <Link href={`/title/${t.slug}`} className="group block">
                      <div className="relative aspect-[2/3] overflow-hidden ring-1 ring-white/10">
                        <Poster title={t} sizes="144px" imgClassName="transition-transform duration-700 group-hover:scale-110" />
                        <span className="poster-shine" />
                      </div>
                      <span className="mt-2 block truncate text-xs font-semibold text-muted group-hover:text-ink">{t.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/guides/doomsday-fast-track" className="btn btn-gold mt-8">Follow the fast track</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
