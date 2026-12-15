import images from "@/data/images.json";

type Manifest = {
  posters: Record<string, string>;
  characters: Record<string, string>;
  sizes: { posters: Record<string, [number, number]>; characters: Record<string, [number, number]> };
};
const m = images as unknown as Manifest;

export function posterOf(slug: string) {
  const src = m.posters[slug];
  if (!src) return null;
  const [w, h] = m.sizes?.posters?.[slug] ?? [2, 3];
  return { src, w, h, isLogo: w > h };
}

export function portraitOf(slug: string) {
  const src = m.characters[slug];
  if (!src) return null;
  const [w, h] = m.sizes?.characters?.[slug] ?? [3, 4];
  return { src, w, h };
}

/** Phase accent colors, as "r g b" for use in rgb(var(--tint) / a) */
export const phaseRgb: Record<number, string> = {
  1: "79 140 255",
  2: "53 224 141",
  3: "207 169 94",
  4: "168 99 255",
  5: "255 122 58",
  6: "227 40 58",
};
export const phaseHex: Record<number, string> = {
  1: "#4f8cff",
  2: "#35e08d",
  3: "#cfa95e",
  4: "#a863ff",
  5: "#ff7a3a",
  6: "#e3283a",
};
