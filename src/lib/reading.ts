import type { Title } from "@/data/titles";
import { stories } from "@/data/stories";

/** Average adult reading speed, words per minute. */
export const WPM = 230;

export const countWords = (s: string) => (s.match(/[A-Za-z0-9']+/g) ?? []).length;

/** Words on a title's dossier: logline, synopsis, extended story and fast-track note. */
export const dossierWords = (t: Title) =>
  countWords(`${t.logline} ${t.synopsis} ${stories[t.slug] ?? ""} ${t.fastTrack ?? ""}`);

/** "30 sec read" / "1 min read": rounded up to the nearest 5 seconds under a minute. */
export function readLabel(t: Title) {
  const seconds = (dossierWords(t) / WPM) * 60;
  if (seconds < 55) return `${Math.max(15, Math.ceil(seconds / 5) * 5)} sec read`;
  return `${Math.max(1, Math.round(seconds / 60))} min read`;
}
