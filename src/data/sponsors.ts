export type SponsorTier = "sovereign" | "ally";

export interface Sponsor {
  name: string;
  url: string;
  /** Path under /public, e.g. /sponsors/acme.svg. Optional: falls back to a monogram. */
  logo?: string;
  tagline?: string;
  tier: SponsorTier;
}

/**
 * Add real sponsors here. Empty slots show up automatically
 * until each tier has `slots[tier]` entries.
 */
export const sponsors: Sponsor[] = [];

export const slots: Record<SponsorTier, number> = {
  sovereign: 1,
  ally: 3,
};

export const tierInfo: Record<SponsorTier, { label: string; blurb: string }> = {
  sovereign: { label: "Sovereign", blurb: "Top billing above the chronicle" },
  ally: { label: "Ally", blurb: "Logo and link in the council hall" },
};
