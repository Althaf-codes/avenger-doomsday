import { Hero, Ticker } from "@/components/Hero";
import { TimeStream } from "@/components/TimeStream";
import { CatchUp } from "@/components/CatchUp";
import { titles } from "@/data/titles";
import { site } from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "MCU films and series in story order",
  numberOfItems: titles.length,
  itemListElement: titles.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.title, url: `${site.url}/title/${t.slug}` })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Ticker />
      <TimeStream />
      <div className="mt-28">
        <CatchUp />
      </div>
    </>
  );
}
