import { blockPlainText } from "@/lib/portable-text-headings";

/** Unhurried reading pace for long-form text, words per minute. */
const WORDS_PER_MINUTE = 220;

/**
 * Minutes to read a rich-text body (its text blocks; pictures and embeds
 * don't count). At least one, so a short piece still says "1 min read".
 */
export function readingMinutes(body: unknown): number {
  if (!Array.isArray(body)) return 0;
  let words = 0;
  for (const block of body as { _type?: string }[]) {
    if (block?._type !== "block") continue;
    words += blockPlainText(block).split(/\s+/).filter(Boolean).length;
  }
  return words === 0 ? 0 : Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

/**
 * A summary that was cut off mid-word ("…including climate change, w") ends
 * on its last whole word with an ellipsis instead. Summaries that end
 * properly are left alone.
 */
export function tidyExcerpt(text: string): string {
  const t = text.trim();
  if (!t || /[.!?…"”'’)\]؟。]$/.test(t)) return t;
  const cut = t.lastIndexOf(" ");
  if (cut < t.length * 0.6) return t; // one long word: leave it
  return `${t.slice(0, cut).replace(/[\s,;:–—-]+$/, "")}…`;
}
