/**
 * A key figure as editors type it ("72%", "$1.25bn", "Over 300", "Most"),
 * split so the number can count up while its words stay put. Pure.
 */
import { DIGITS, readNumber } from "./number-text";

export interface Figure {
  prefix: string;
  number: number | null;
  decimals: number;
  /** Thousands separators: as the editor typed them, or for long numbers (number-text). */
  grouping: boolean;
  suffix: string;
}

const FIGURE = new RegExp(String.raw`^([\s\S]*?)(${DIGITS})([\s\S]*)$`);

export function parseFigure(value: string): Figure {
  const text = value ?? "";
  const m = text.match(FIGURE);
  const words = { prefix: "", number: null, decimals: 0, grouping: false, suffix: text };
  if (!m) return words;
  const [, prefix, digits, suffix] = m;
  const read = readNumber(digits);
  if (!read) return words;
  return { prefix, number: read.value, decimals: read.decimals, grouping: read.grouping, suffix };
}

/** The figure showing `n` (the count-up's current value) in the reader's language. */
export function formatFigure(figure: Figure, n: number, locale: string): string {
  if (figure.number === null) return figure.suffix;
  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: figure.decimals,
    maximumFractionDigits: figure.decimals,
    useGrouping: figure.grouping,
  }).format(n);
  return `${figure.prefix}${formatted}${figure.suffix}`;
}
