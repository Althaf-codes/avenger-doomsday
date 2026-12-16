import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GuideList } from "@/components/GuideList";
import { Portrait } from "@/components/Media";
import { Allies } from "@/components/Allies";
import { getGuide, guides } from "@/data/guides";
import { getCharacter } from "@/data/characters";
import { formatMinutes, getTitle, minutesFor } from "@/data/titles";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  return { title: `${g.name}: watch guide`, description: g.blurb, alternates: { canonical: `/guides/${g.slug}` } };
}

export default async function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  const items = g.items.map(getTitle).filter((t): t is NonNullable<typeof t> => !!t);
  const minutes = items.filter((t) => !t.upcoming).reduce((s, t) => s + minutesFor(t), 0);
  const face = getCharacter(g.face);
  const others = guides.filter((x) => x.slug !== g.slug).slice(0, 4);

  return (
    <article>
      <header className="relative overflow-hidden pt-28">
        {face && (
          <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 w-full md:w-[55%]">
            <Portrait character={face} sizes="60vw" className="h-full w-full opacity-60" position="50% 15%" priority />
            <div className="absolute inset-0 z-[2] bg-[linear-gradient(90deg,#030504,rgb(3_5_4/0.6)_40%,rgb(3_5_4/0.2)),linear-gradient(0deg,#030504,transparent_40%)]" />
          </div>
        )}
        <div className="mx-auto max-w-[1280px] px-4 pb-14 sm:px-6 lg:px-10">
          <nav aria-label="Breadcrumb" className="label flex items-center gap-2 text-[0.6rem] text-faint">
            <Link href="/guides" className="hover:text-emerald">Guides</Link>
            <span aria-hidden="true">/</span>
            <span className="text-muted">{g.kicker}</span>
          </nav>
          <h1 className="display metal mt-8 max-w-4xl text-[clamp(3.2rem,8vw,7.5rem)] animate-rise">{g.name}</h1>
          <p className="mt-6 max-w-xl text-xl leading-relaxed text-ink/85 animate-rise [animation-delay:100ms]">{g.blurb}</p>
          <dl className="mt-10 flex flex-wrap gap-10 animate-rise [animation-delay:180ms]">
            {[
              [String(items.length), "Stories"],
              [formatMinutes(minutes), "Screen time"],
            ].map(([v, k]) => (
              <div key={k}>
                <dd className="display text-5xl text-emerald">{v}</dd>
                <dt className="label mt-1 text-[0.58rem] text-muted">{k}</dt>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1280px] grid-cols-[minmax(0,1fr)] gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_260px] lg:px-10">
        <GuideList slugs={items.map((t) => t.slug)} />
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Allies where={`Guide: ${g.name}`} />
          <div className="mt-12">
            <div className="engrave text-[0.6rem] text-gold">Other routes</div>
            <ul className="mt-4 space-y-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/guides/${o.slug}`} className="group flex items-center justify-between border-b border-line py-2.5 text-sm text-muted hover:text-ink">
                    {o.name}
                    <span className="text-faint transition-transform group-hover:translate-x-1 group-hover:text-emerald">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </article>
  );
}
