import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Portrait } from "@/components/Media";
import { Appearances } from "@/components/Appearances";
import { appearancesOf, characters, getCharacter } from "@/data/characters";
import { getTitle } from "@/data/titles";
import { portraitOf } from "@/lib/media";

export function generateStaticParams() {
  return characters.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/characters/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCharacter(slug);
  if (!c) return {};
  return {
    title: `${c.name} (${c.realName}): powers and every MCU appearance`,
    description: `${c.bio} Played by ${c.actor}. Appears in ${c.appears.length} MCU ${c.appears.length === 1 ? "story" : "stories"}.`,
    alternates: { canonical: `/characters/${c.slug}` },
  };
}

const roleWord = { hero: "Hero", antihero: "Antihero", villain: "Villain" } as const;
const statusWord = { alive: "Active", deceased: "Deceased", unknown: "Unknown" } as const;

export default async function CharacterPage({ params }: PageProps<"/characters/[slug]">) {
  const { slug } = await params;
  const c = getCharacter(slug);
  if (!c) notFound();
  const i = characters.indexOf(c);
  const prev = characters[(i - 1 + characters.length) % characters.length];
  const next = characters[(i + 1) % characters.length];
  const apps = appearancesOf(c);
  const first = getTitle(apps[0]);
  const p = portraitOf(c.slug);
  const allies = characters.filter((o) => o !== c && o.teams[0] === c.teams[0]).slice(0, 6);
  const roleTint = c.role === "villain" ? "#e3283a" : c.role === "antihero" ? "#cfa95e" : "#35e08d";

  return (
    <article className="relative">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[90vh] overflow-hidden">
        {p && <Image src={p.src} alt="" fill sizes="100vw" priority className="scale-110 object-cover object-top opacity-25 blur-2xl grayscale" />}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(3_5_4/0.3),#030504_90%)]" />
        <div className="absolute inset-0" style={{ background: `radial-gradient(50% 50% at 30% 35%, ${roleTint}22, transparent 70%)` }} />
      </div>

      <div className="mx-auto max-w-[1280px] px-4 pt-28 sm:px-6 lg:px-10">
        <nav aria-label="Breadcrumb" className="label flex items-center gap-2 text-[0.6rem] text-faint">
          <Link href="/characters" className="hover:text-emerald">Characters</Link>
          <span aria-hidden="true">/</span>
          <span className="text-muted">{c.teams[0]}</span>
        </nav>

        <div className="mt-8 grid gap-10 md:grid-cols-[minmax(0,380px)_1fr] lg:gap-16">
          <div className="animate-rise">
            <div className="frame lit cut" style={{ ["--tint" as string]: "207 169 94" }}>
              <div className="inner cut relative">
                <Portrait character={c} sizes="(min-width:768px) 380px, 100vw" className="aspect-[3/4]" color priority />
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-void to-transparent" />
                <span className="label absolute bottom-4 left-4 flex items-center gap-2 text-[0.58rem] text-ink">
                  <span className="h-2 w-2 rounded-full" style={{ background: roleTint, boxShadow: `0 0 10px ${roleTint}` }} />
                  {roleWord[c.role]} · {statusWord[c.status]}
                </span>
              </div>
            </div>
          </div>

          <div className="animate-rise [animation-delay:120ms]">
            <ul className="flex flex-wrap gap-2" aria-label="Affiliations">
              {c.teams.map((tm, k) => (
                <li key={tm} className={`engrave px-2 py-1 text-[0.6rem] ${k === 0 ? "bg-gold/15 text-gold-bright" : "border border-line-2 text-muted"}`}>{tm}</li>
              ))}
            </ul>
            <h1 className="display metal mt-3 text-[clamp(3.4rem,8vw,7rem)]">{c.name}</h1>
            <p className="mt-2 text-lg text-muted">
              <span className="text-ink">{c.realName}</span> · played by {c.actor}
            </p>
            <p className="mt-7 max-w-2xl text-xl leading-relaxed text-ink/85">{c.bio}</p>

            <dl className="mt-8 grid grid-cols-3 gap-px bg-line">
              {[
                ["Stories", String(apps.length)],
                ["First seen", first ? first.released.slice(0, 4) : "--"],
                ["Status", statusWord[c.status]],
              ].map(([k, v]) => (
                <div key={k} className="bg-[#08100c] p-4">
                  <dt className="label text-[0.55rem] text-faint">{k}</dt>
                  <dd className="display mt-1.5 text-3xl text-ink">{v}</dd>
                </div>
              ))}
            </dl>

            <section aria-labelledby="powers" className="mt-8">
              <h2 id="powers" className="engrave text-[0.62rem] text-gold">Powers & skills</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {c.powers.map((pw) => (
                  <li key={pw} className="cut border border-line-2 bg-emerald/[0.05] px-3 py-1.5 text-sm text-ink [--cut:6px]">{pw}</li>
                ))}
              </ul>
            </section>

            <details className="group mt-8 frame cut">
              <summary className="inner cut flex cursor-pointer items-center justify-between gap-4 px-5 py-4">
                <span>
                  <span className="label block text-[0.56rem] text-blood">Spoilers</span>
                  <span className="display mt-1 block text-2xl text-ink">Where they stand now</span>
                </span>
                <span className="label text-[0.58rem] text-muted group-open:hidden">Reveal</span>
                <span className="label hidden text-[0.58rem] text-muted group-open:inline">Hide</span>
              </summary>
              <p className="inner -mt-px px-5 pb-5 leading-relaxed text-ink/85">{c.fate}</p>
            </details>
          </div>
        </div>

        <section className="mt-20">
          <Appearances slugs={apps} />
        </section>

        {allies.length > 0 && (
          <section className="mt-20" aria-labelledby="allies">
            <h2 id="allies" className="engrave text-[0.66rem] text-gold">Also in {c.teams[0]}</h2>
            <ul className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-6">
              {allies.map((o) => (
                <li key={o.slug}>
                  <Link href={`/characters/${o.slug}`} className="duo-hover group block">
                    <Portrait character={o} sizes="160px" className="aspect-square cut [--cut:10px]" />
                    <span className="mt-1.5 block truncate text-xs font-semibold text-muted group-hover:text-ink">{o.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <nav aria-label="Previous and next character" className="mt-20 grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2">
          {[prev, next].map((o, k) => (
            <Link key={o.slug} href={`/characters/${o.slug}`} className="duo-hover group frame cut block">
              <div className={`inner cut flex items-center gap-4 p-3 ${k ? "sm:flex-row-reverse sm:text-right" : ""}`}>
                <Portrait character={o} sizes="64px" className="h-16 w-16 shrink-0" />
                <div className="min-w-0">
                  <div className="label text-[0.56rem] text-faint">{k ? "Next →" : "← Previous"}</div>
                  <div className="display mt-1 truncate text-2xl text-ink group-hover:text-emerald">{o.name}</div>
                </div>
              </div>
            </Link>
          ))}
        </nav>
      </div>
    </article>
  );
}
