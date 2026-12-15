import type { MetadataRoute } from "next";
import { titles } from "@/data/titles";
import { characters } from "@/data/characters";
import { guides } from "@/data/guides";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly" = "weekly") => ({
    url: `${site.url}${path}`,
    changeFrequency,
    priority,
  });
  return [
    page("/", 1, "daily"),
    page("/doom", 0.9, "daily"),
    page("/characters", 0.8),
    page("/guides", 0.8),
    page("/infinity-stones", 0.6),
    page("/events", 0.6),
    page("/quiz", 0.5),
    ...titles.map((t) => page(`/title/${t.slug}`, t.upcoming ? 0.8 : 0.6, "monthly")),
    ...characters.map((c) => page(`/characters/${c.slug}`, 0.5, "monthly")),
    ...guides.map((g) => page(`/guides/${g.slug}`, 0.6, "monthly")),
  ];
}
