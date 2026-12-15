"""
Fetch high-resolution posters and portraits from the MCU Fandom wiki.

  python scripts/fetch-hd.py                 # everything
  python scripts/fetch-hd.py --only=thor,okoye
  python scripts/fetch-hd.py --kind=characters

Writes public/images/{posters,characters}/<slug>.jpg (resized) and updates
src/data/images.json. Look over the results: wiki lead images are usually,
but not always, the right picture.
"""
import io
import json
import re
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
API = "https://marvelcinematicuniverse.fandom.com/api.php"
UA = {"User-Agent": "Mozilla/5.0 (compatible; fan-timeline-image-fetch/1.0)"}
MAX_W = {"posters": 900, "characters": 900}

# Hand-picked wiki pages where the obvious name is wrong or ambiguous.
TITLE_PAGES = {
    "loki-season-1": ["Loki (TV series)/Season 1", "Loki (TV series)"],
    "loki-season-2": ["Loki (TV series)/Season 2", "Loki (TV series)"],
    "what-if-season-1": ["What If...? (TV series)/Season 1", "What If...? (TV series)"],
    "thor": ["Thor (film)"],
    "hawkeye": ["Hawkeye (TV series)"],
    "echo": ["Echo (TV series)"],
    "ironheart": ["Ironheart (TV series)"],
    "moon-knight": ["Moon Knight (TV series)"],
    "ms-marvel": ["Ms. Marvel (TV series)"],
    "black-widow": ["Black Widow (film)"],
    "captain-marvel": ["Captain Marvel (film)"],
    "iron-man": ["Iron Man (film)"],
    "ant-man": ["Ant-Man (film)"],
    "doctor-strange": ["Doctor Strange (film)"],
    "black-panther": ["Black Panther (film)"],
    "eternals": ["Eternals (film)"],
    "thunderbolts": ["Thunderbolts*"],
    "guardians-holiday-special": ["The Guardians of the Galaxy Holiday Special"],
    "agatha-all-along": ["Agatha All Along"],
    "werewolf-by-night": ["Werewolf by Night (special)", "Werewolf by Night"],
}
CHAR_PAGES = {
    "tony-stark": ["Iron Man"],
    "steve-rogers": ["Steve Rogers"],
    "natasha-romanoff": ["Natasha Romanoff"],
    "clint-barton": ["Hawkeye"],
    "bruce-banner": ["Hulk"],
    "peter-parker": ["Spider-Man"],
    "stephen-strange": ["Doctor Strange"],
    "wanda-maximoff": ["Scarlet Witch"],
    "tchalla": ["T'Challa"],
    "sam-wilson": ["Sam Wilson"],
    "bucky-barnes": ["Winter Soldier", "Bucky Barnes"],
    "peter-quill": ["Star-Lord"],
    "kamala-khan": ["Ms. Marvel"],
    "carol-danvers": ["Captain Marvel"],
    "scott-lang": ["Ant-Man"],
    "hope-van-dyne": ["Wasp"],
    "hank-pym": ["Hank Pym"],
    "matt-murdock": ["Daredevil"],
    "wilson-fisk": ["Kingpin", "Wilson Fisk"],
    "war-machine": ["War Machine", "James Rhodes"],
    "marc-spector": ["Moon Knight"],
    "jennifer-walters": ["She-Hulk"],
    "riri-williams": ["Ironheart"],
    "kang": ["He Who Remains", "Kang the Conqueror"],
    "killmonger": ["Killmonger", "N'Jadaka"],
    "red-guardian": ["Red Guardian", "Alexei Shostakov"],
    "bob": ["Sentry", "Robert Reynolds"],
    "ghost": ["Ghost", "Ava Starr"],
    "john-walker": ["U.S. Agent", "John Walker"],
    "yelena-belova": ["Yelena Belova"],
    "mobius": ["Mobius M. Mobius"],
    "happy-hogan": ["Happy Hogan"],
    "phil-coulson": ["Phil Coulson"],
    "pepper-potts": ["Pepper Potts"],
    "peggy-carter": ["Peggy Carter"],
    "deadpool": ["Deadpool"],
    "wolverine": ["Wolverine"],
    "professor-x": ["Professor X", "Charles Xavier"],
    "magneto": ["Magneto"],
    "reed-richards": ["Mister Fantastic", "Reed Richards"],
    "sue-storm": ["Invisible Woman", "Sue Storm"],
    "johnny-storm": ["Human Torch", "Johnny Storm"],
    "ben-grimm": ["Thing", "Ben Grimm"],
    "doctor-doom": ["Doctor Doom"],
    "silver-surfer": ["Silver Surfer", "Shalla-Bal"],
    "galactus": ["Galactus"],
    "cyclops": ["Cyclops"],
    "mystique": ["Mystique"],
    "nightcrawler": ["Nightcrawler"],
    "beast": ["Beast"],
    "gambit": ["Gambit"],
}


def get(url, tries=4):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40) as r:
                return r.read()
        except Exception as e:  # noqa: BLE001
            if i == tries - 1:
                raise
            time.sleep(2 * (i + 1))


def api(params):
    params = {**params, "format": "json", "formatversion": "2"}
    return json.loads(get(API + "?" + urllib.parse.urlencode(params)))


def lead_images(names):
    """name -> (resolved title, image url, w, h) for names that have a lead image."""
    out = {}
    for i in range(0, len(names), 40):
        chunk = names[i : i + 40]
        data = api({"action": "query", "prop": "pageimages", "piprop": "original", "titles": "|".join(chunk), "redirects": 1})
        q = data.get("query", {})
        alias = {}
        for key in ("normalized", "redirects"):
            for r in q.get(key, []):
                alias[r["from"]] = r["to"]
        pages = {p["title"]: p for p in q.get("pages", [])}
        for n in chunk:
            t = n
            for _ in range(3):
                t = alias.get(t, t)
            p = pages.get(t)
            if p and "original" in p:
                o = p["original"]
                out[n] = (t, o["source"], o["width"], o["height"])
        time.sleep(0.5)
    return out


def search_first(term):
    data = api({"action": "query", "list": "search", "srsearch": term, "srlimit": 3, "srnamespace": 0})
    return [r["title"] for r in data.get("query", {}).get("search", [])]


def save(url, dest, max_w):
    raw = get(url)
    im = Image.open(io.BytesIO(raw))
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA")
        bg = Image.new("RGB", im.size, (6, 10, 8))
        bg.paste(im, mask=im.split()[-1])
        im = bg
    else:
        im = im.convert("RGB")
    if im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.Resampling.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.save(dest, "JPEG", quality=84, optimize=True, progressive=True)
    return im.width, im.height


def parse(ts, pattern):
    return re.findall(pattern, (ROOT / ts).read_text(encoding="utf-8"))


def main():
    args = dict(a.lstrip("-").split("=", 1) if "=" in a else (a.lstrip("-"), "1") for a in sys.argv[1:])
    only = set(args["only"].split(",")) if "only" in args else None
    kinds = [args["kind"]] if "kind" in args else ["posters", "characters"]

    titles = parse("src/data/titles.ts", r'slug: "([^"]+)",\s*title: "([^"]+)"')
    chars = parse("src/data/characters.ts", r'slug: "([^"]+)", name: "([^"]+)", realName: "([^"]+)"')

    jobs = {"posters": {}, "characters": {}}
    for slug, title in titles:
        jobs["posters"][slug] = TITLE_PAGES.get(slug, []) + [title, f"{title} (film)", f"{title} (TV series)"]
    for slug, name, real in chars:
        jobs["characters"][slug] = CHAR_PAGES.get(slug, []) + [real, name]

    manifest_path = ROOT / "src/data/images.json"
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    manifest.setdefault("sizes", {}).setdefault("posters", {})
    manifest["sizes"].setdefault("characters", {})
    report = []

    for kind in kinds:
        todo = {s: c for s, c in jobs[kind].items() if not only or s in only}
        names = sorted({n for c in todo.values() for n in c})
        found = lead_images(names)
        for slug, cands in todo.items():
            hit = next(((n, found[n]) for n in cands if n in found), None)
            if not hit:
                for term in cands[:1]:
                    for t in search_first(term):
                        r = lead_images([t])
                        if t in r:
                            hit = (t, r[t])
                            break
            if not hit:
                report.append(f"MISS  {kind}/{slug}")
                continue
            page, (resolved, url, w, h) = hit[0], hit[1]
            dest = ROOT / "public/images" / kind / f"{slug}.jpg"
            try:
                size = save(url, dest, MAX_W[kind])
            except Exception as e:  # noqa: BLE001
                report.append(f"FAIL  {kind}/{slug}: {e}")
                continue
            # remove other extensions left from earlier fetches
            for old in dest.parent.glob(f"{slug}.*"):
                if old != dest:
                    old.unlink()
            manifest[kind][slug] = f"/images/{kind}/{slug}.jpg"
            manifest["sizes"][kind][slug] = list(size)
            report.append(f"OK    {kind}/{slug} <- {resolved} ({w}x{h})")
            time.sleep(0.3)

    manifest_path.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print("\n".join(report))


if __name__ == "__main__":
    main()
