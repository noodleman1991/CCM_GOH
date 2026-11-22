/** Letters of right-to-left scripts: Hebrew, Arabic (with its extensions and presentation forms), Syriac, Thaana. */
const RTL_LETTER = /[֐-ࣿיִ-﷿ﹰ-﻿]/g;
/** Letters of left-to-right scripts: Latin (with accents), Greek, Cyrillic. */
const LTR_LETTER = /[A-Za-zÀ-ɏͰ-ϿЀ-ӿ]/g;

/**
 * Which way a paragraph reads, from the script most of its letters are in.
 * An English paragraph on an Arabic page (a chapter not yet translated)
 * reads left to right with its full stop where it belongs; an Arabic
 * paragraph that opens with "ASRI" or "COVID-19" still reads right to left,
 * which the browser's own guess (`dir="auto"`, first letter wins) gets wrong.
 * No letters at all (a number, a dash): undefined, so it follows the page.
 */
export function textDirection(text: string | null | undefined): "rtl" | "ltr" | undefined {
  if (!text) return undefined;
  const rtl = text.match(RTL_LETTER)?.length ?? 0;
  const ltr = text.match(LTR_LETTER)?.length ?? 0;
  if (rtl === 0 && ltr === 0) return undefined;
  return rtl >= ltr ? "rtl" : "ltr";
}
