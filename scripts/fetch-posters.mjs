#!/usr/bin/env node
/**
 * Optional: downloads official posters from TMDB into public/posters/ and writes
 * src/data/posters.json so cards use them instead of the generated plate art.
 *
 *   TMDB_API_KEY=xxxx npm run posters
 *
 * TMDB's terms require the attribution "This product uses the TMDB API but is not
 * endorsed or certified by TMDB." It is shown in the footer when posters.json is not empty.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const key = process.env.TMDB_API_KEY;
if (!key) {
  console.error("Set TMDB_API_KEY first (free at https://www.themoviedb.org/settings/api).");
  process.exit(1);
}

const src = await readFile(path.join(root, "src/data/titles.ts"), "utf8");
const entries = [...src.matchAll(/slug: "([^"]+)",\s*title: "([^"]+)",\s*kind: "(\w+)"[^]*?released: "(\d{4})/g)].map(
  ([, slug, title, kind, year]) => ({ slug, title, kind, year }),
);

const outDir = path.join(root, "public/posters");
await mkdir(outDir, { recursive: true });
const manifestPath = path.join(root, "src/data/posters.json");
const manifest = JSON.parse(await readFile(manifestPath, "utf8").catch(() => "{}"));

function cleanQuery(title) {
  return title.replace(/: Season \d+$/, "").replace(/ Season \d+$/, "").replace(/\*$/, "");
}

for (const e of entries) {
  if (manifest[e.slug]) continue;
  const type = e.kind === "series" ? "tv" : "movie";
  const yearParam = type === "movie" ? `&year=${e.year}` : "";
  const url = `https://api.themoviedb.org/3/search/${type}?api_key=${key}&query=${encodeURIComponent(cleanQuery(e.title))}${yearParam}`;
  try {
    const res = await fetch(url);
    const data = await res.json();
    const hit = data.results?.find((r) => r.poster_path) ?? null;
    if (!hit) {
      console.warn(`no poster: ${e.title}`);
      continue;
    }
    const img = await fetch(`https://image.tmdb.org/t/p/w500${hit.poster_path}`);
    const buf = Buffer.from(await img.arrayBuffer());
    await writeFile(path.join(outDir, `${e.slug}.jpg`), buf);
    manifest[e.slug] = `/posters/${e.slug}.jpg`;
    console.log(`ok: ${e.title}`);
  } catch (err) {
    console.warn(`failed: ${e.title}: ${err.message}`);
  }
}

await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
console.log(`\n${Object.keys(manifest).length} posters in manifest. Check each one before publishing.`);
