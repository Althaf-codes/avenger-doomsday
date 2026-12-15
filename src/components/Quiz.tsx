"use client";

import Link from "next/link";
import { useState } from "react";
import { archetypes, questions, type Trait } from "@/data/quiz";
import { getCharacter } from "@/data/characters";
import { Portrait } from "./Media";

const traits: Trait[] = ["courage", "intellect", "heart", "wit", "ambition", "chaos"];

function match(answers: number[]) {
  const score: Record<Trait, number> = { courage: 0, intellect: 0, heart: 0, wit: 0, ambition: 0, chaos: 0 };
  answers.forEach((a, qi) => {
    const v = questions[qi].answers[a].v;
    for (const k of traits) score[k] += v[k] ?? 0;
  });
  const norm = (r: Record<Trait, number>) => Math.hypot(...traits.map((k) => r[k])) || 1;
  const sn = norm(score);
  const ranked = archetypes
    .map((a) => ({ a, sim: traits.reduce((s, k) => s + score[k] * a.v[k], 0) / (sn * norm(a.v)) }))
    .sort((x, y) => y.sim - x.sim);
  const max = Math.max(...traits.map((k) => score[k]), 1);
  return { best: ranked[0], runner: ranked[1], score, max };
}

export function Quiz() {
  const [step, setStep] = useState(-1);
  const [answers, setAnswers] = useState<number[]>([]);

  const pick = (i: number) => {
    const next = [...answers.slice(0, step), i];
    setAnswers(next);
    setStep(step + 1);
  };

  if (step === -1) {
    return (
      <section className="flex min-h-[70vh] flex-col justify-center">
        <div className="engrave text-[0.66rem] text-gold animate-rise">A variant test</div>
        <h1 className="display mt-5 text-[clamp(3.6rem,10vw,9rem)] animate-rise [animation-delay:100ms]">
          <span className="metal">Which hero</span>
          <br />
          <span className="gilded">are you?</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted animate-rise [animation-delay:180ms]">
          Seven questions. Fourteen possible fates. Answer honestly: the TVA is watching, and so is Doom.
        </p>
        <div className="mt-10 animate-rise [animation-delay:260ms]">
          <button type="button" onClick={() => setStep(0)} className="btn btn-emerald">
            Begin the test →
          </button>
        </div>
      </section>
    );
  }

  if (step >= questions.length) {
    const { best, runner, score, max } = match(answers);
    const c = getCharacter(best.a.slug)!;
    const r = getCharacter(runner.a.slug)!;
    return (
      <section className="animate-rise" aria-live="polite">
        <div className="engrave text-[0.66rem] text-gold">Your variant</div>
        <div className="mt-6 grid gap-10 md:grid-cols-[320px_1fr]">
          <div className="frame doom cut">
            <div className="inner cut relative">
              <Portrait character={c} sizes="320px" className="aspect-[3/4]" color />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-void to-transparent p-4 pt-16">
                <div className="label text-[0.56rem] text-emerald">{Math.round(best.sim * 100)}% match</div>
              </div>
            </div>
          </div>
          <div>
            <h1 className="display text-[clamp(3.4rem,8vw,7rem)]">
              <span className="gilded">{c.name}</span>
            </h1>
            <p className="mt-2 text-muted">{c.realName} · {c.actor}</p>
            <p className="mt-6 max-w-xl text-2xl leading-snug text-ink/90">{best.a.line}</p>

            <dl className="mt-8 grid max-w-md gap-2.5">
              {traits.map((k) => (
                <div key={k} className="grid grid-cols-[90px_1fr] items-center gap-3">
                  <dt className="label text-[0.56rem] text-muted">{k}</dt>
                  <dd className="h-1.5 bg-line">
                    <div className="h-full bg-gradient-to-r from-emerald to-gold-bright" style={{ width: `${(score[k] / max) * 100}%` }} />
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-8 text-sm text-muted">
              Runner-up variant:{" "}
              <Link href={`/characters/${r.slug}`} className="font-semibold text-emerald hover:underline">{r.name}</Link>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/characters/${c.slug}`} className="btn btn-gold">Open {c.name}&apos;s file</Link>
              <button type="button" onClick={() => { setAnswers([]); setStep(0); }} className="btn btn-ghost">
                Take it again
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const q = questions[step];
  return (
    <section className="flex min-h-[70vh] flex-col justify-center">
      <div className="flex items-center gap-4">
        <span className="label text-[0.6rem] text-gold">
          Question {step + 1} / {questions.length}
        </span>
        <div className="flex flex-1 gap-1">
          {questions.map((_, i) => (
            <span key={i} className={`h-0.5 flex-1 transition-colors ${i <= step ? "bg-emerald" : "bg-line-2"}`} />
          ))}
        </div>
      </div>
      <h1 key={step} className="display mt-8 max-w-3xl text-[clamp(2.4rem,5vw,4.2rem)] text-ink animate-rise">{q.q}</h1>
      <ul className="mt-10 grid gap-3 md:grid-cols-2">
        {q.answers.map((a, i) => (
          <li key={`${step}-${i}`} className="animate-rise" style={{ animationDelay: `${80 + i * 60}ms` }}>
            <button
              type="button"
              onClick={() => pick(i)}
              className="group frame cut block h-full w-full text-left transition-transform hover:-translate-y-0.5"
            >
              <span className="inner cut flex h-full items-center gap-4 p-5 transition-colors group-hover:bg-emerald/[0.06]">
                <span className="display text-3xl text-gold/60 group-hover:text-emerald">{"ABCD"[i]}</span>
                <span className="text-lg text-ink">{a.a}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {step > 0 && (
        <button type="button" onClick={() => setStep(step - 1)} className="label mt-8 self-start text-[0.6rem] text-faint hover:text-ink">
          ← Back
        </button>
      )}
    </section>
  );
}
