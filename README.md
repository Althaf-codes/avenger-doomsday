# Road to Doomsday

A fan-made chronicle of the Marvel Cinematic Universe in story order, themed around *Avengers: Doomsday*.
Built with Next.js (App Router), Tailwind CSS v4 and TypeScript.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## What's where

| Path | What it is |
|---|---|
| `src/data/titles.ts` | All 55 titles, chapters, release date of Doomsday. Edit wording here. |
| `src/data/sponsors.ts` | Sponsors and how many open slots each tier shows. |
| `src/data/site.ts` | Site name and the contact / sponsorship email (`clickybee@gmail.com`). |
| `src/data/characters.ts` | 75 characters (incl. Fantastic Four and X-Men): actor, teams, powers, bio, spoiler fate and appearances. |
| `src/data/guides.ts`, `stones.ts`, `events.ts`, `quiz.ts` | Watch guides, Infinity Stones, major events and the quiz. |
| `src/data/images.json` | Which poster / portrait file belongs to each title and character. |
| `src/app/page.tsx` | Home: poster-wall hero, the time-stream stepper, "catch up in N minutes". |
| `src/lib/release.ts` | Opening date per country (16 Dec UK/EU, 17 Dec India/AU, 18 Dec US…). The countdown detects the visitor's country from their time zone and counts to local midnight. |
| `src/data/stories.ts` | Extra story paragraph shown on every title dossier. |
| `src/components/TimeStream.tsx` | The stepper: scroll-drawn stream, seals, sticky year, cast rail, sponsor column. |
| `src/app/title/[slug]` | A page per title (statically generated). |
| `src/app/characters`, `guides`, `infinity-stones`, `events`, `quiz` | The archive pages. |
| `src/app/doom` | The Doom dossier. |
| `src/app/api/visitors` | Visitor counter (Redis). |
| `src/app/globals.css` | Theme tokens, textures, duotone image grade, buttons and scroll-driven card reveals. |

Watched progress is stored in the browser under `localStorage["rtd.seen.v1"]`. There are no accounts.

## Visitor counter (Redis)

1. Create a free database at https://redis.io/try-free/.
2. Copy its public endpoint and password into `REDIS_URL`, e.g.
   `REDIS_URL=redis://default:PASSWORD@redis-12345.c1.us-east-1-2.ec2.redns.redis-cloud.com:12345`
3. Restart the server. Each browser is counted once (`POST /api/visitors`). Later visits read the total (`GET`).

Without `REDIS_URL` the counter hides itself and the rest of the site works normally.

## Adding a sponsor

Add an entry to `src/data/sponsors.ts`:

```ts
{ name: "Acme Studio", url: "https://acme.example", logo: "/sponsors/acme.svg", tagline: "Prints for fans", tier: "ally" }
```

Put the logo in `public/sponsors/`. Open slots fill in automatically up to `slots[tier]`.

## Images

Posters and character portraits live in `public/images/` and are listed in `src/data/images.json`. They come from the Marvel Cinematic Universe wiki (official posters and character promos), resized to at most 900px wide. The Doom mask and poster are in `public/images/doom/`.

```bash
python scripts/fetch-hd.py                         # fetch everything (needs Pillow)
python scripts/fetch-hd.py --only=thor,loki        # refetch specific slugs
python scripts/fetch-hd.py --kind=characters       # only portraits
```

These are studio promotional images, used here for identification. Characters without a portrait get an engraved team emblem.

## Deploy

Push to GitHub and import the repo on Vercel. Set `NEXT_PUBLIC_SITE_URL` and `REDIS_URL` as environment variables.
