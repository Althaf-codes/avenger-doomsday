import Image from "next/image";
import { site } from "@/data/site";
import { slots, sponsors, tierInfo, type Sponsor, type SponsorTier } from "@/data/sponsors";

const order: SponsorTier[] = ["sovereign", "ally"];

function Monogram({ name }: { name: string }) {
  const letters = name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return <span className="font-display text-3xl font-black gold-text">{letters}</span>;
}

function SponsorCard({ s, big }: { s: Sponsor; big: boolean }) {
  return (
    <a
      href={s.url}
      target="_blank"
      rel="sponsored noopener noreferrer"
      className="plate-frame block transition-[filter] hover:brightness-125"
    >
      <div className={`plate flex items-center gap-5 ${big ? "p-6 sm:p-8" : "p-5"}`}>
        <div className={`relative flex shrink-0 items-center justify-center bg-panel-3 ${big ? "h-20 w-20" : "h-14 w-14"}`}>
          {s.logo ? <Image src={s.logo} alt="" fill className="object-contain p-2" sizes="80px" /> : <Monogram name={s.name} />}
        </div>
        <div className="min-w-0">
          <div className="label text-[0.58rem] text-gold">{tierInfo[s.tier].label}</div>
          <div className={`mt-1 font-display font-bold text-ink ${big ? "text-2xl" : "text-lg"}`}>{s.name}</div>
          {s.tagline && <div className="mt-1 truncate text-sm text-muted">{s.tagline}</div>}
        </div>
        <span className="ml-auto text-faint" aria-hidden="true">↗</span>
      </div>
    </a>
  );
}

function OpenSlot({ tier, big }: { tier: SponsorTier; big: boolean }) {
  const subject = encodeURIComponent(`Sponsorship: ${tierInfo[tier].label} slot on ${site.name}`);
  return (
    <a
      href={`mailto:${site.contactEmail}?subject=${subject}`}
      className="group block border border-dashed border-line-2 transition-colors hover:border-gold/70 hover:bg-gold/[0.03]"
    >
      <div className={`flex items-center gap-5 ${big ? "p-6 sm:p-8" : "p-5"}`}>
        <div
          className={`flex shrink-0 items-center justify-center border border-dashed border-line-2 text-2xl text-faint transition-colors group-hover:border-gold/60 group-hover:text-gold ${
            big ? "h-20 w-20" : "h-14 w-14"
          }`}
          aria-hidden="true"
        >
          +
        </div>
        <div>
          <div className="label text-[0.58rem] text-faint group-hover:text-gold">{tierInfo[tier].label} · open</div>
          <div className={`mt-1 font-display font-bold text-ink/80 group-hover:text-ink ${big ? "text-2xl" : "text-lg"}`}>
            Your banner here
          </div>
          <div className="mt-1 text-sm text-faint">{tierInfo[tier].blurb}</div>
        </div>
      </div>
    </a>
  );
}

export function Allies() {
  return (
    <section id="allies" aria-labelledby="allies-title" className="mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="label text-gold">Allies of the realm</div>
          <h2 id="allies-title" className="mt-3 font-display text-3xl font-bold tracking-wide sm:text-4xl">
            The ones who <span className="metal-text">keep the lights on</span>
          </h2>
        </div>
        <p className="max-w-md text-sm text-muted">
          This chronicle is free and has no intrusive ads. Sponsors keep it that way. Want your name in front of the people counting down to Doomsday?{" "}
          <a href={`mailto:${site.contactEmail}`} className="text-emerald underline-offset-4 hover:underline">
            Get in touch
          </a>
          .
        </p>
      </div>

      <div className="mt-8 space-y-3">
        {order.map((tier) => {
          const list = sponsors.filter((s) => s.tier === tier);
          const open = Math.max(0, slots[tier] - list.length);
          const big = tier === "sovereign";
          return (
            <div key={tier} className={`grid gap-3 ${big ? "" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
              {list.map((s) => (
                <SponsorCard key={s.name} s={s} big={big} />
              ))}
              {Array.from({ length: open }, (_, i) => (
                <OpenSlot key={i} tier={tier} big={big} />
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}
