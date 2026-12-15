import type { MetadataRoute } from "next";
import { titles } from "@/data/titles";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, changeFrequency: "daily", priority: 1 },
    { url: `${site.url}/doom`, changeFrequency: "daily", priority: 0.9 },
    ...titles.map((t) => ({
      url: `${site.url}/title/${t.slug}`,
      changeFrequency: "monthly" as const,
      priority: t.upcoming ? 0.8 : 0.6,
    })),
  ];
}
