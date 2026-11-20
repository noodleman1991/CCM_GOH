/**
 * A key figure as editors type it ("72%", "$1.25bn", "Over 300", "Most"),
 * split so the number can count up while its words stay put. Pure.
 */

export interface Figure {
  prefix: string;
  number: number | null;
  decimals: number;
  suffix: string;
}

const FIGURE = /^([\s\S]*?)([-−]?\d[\d,]*(?:\.\d+)?)([\s\S]*)$/;

export function parseFigure(value: string): Figure {
  const text = value ?? "";
  const m = text.match(FIGURE);
  if (!m) return { prefix: "", number: null, decimals: 0, suffix: text };
  const [, prefix, digits, suffix] = m;
  const normalized = digits.replace(/−/g, "-").replace(/,/g, "");
  const number = Number.parseFloat(normalized);
  if (!Number.isFinite(number)) return { prefix: "", number: null, decimals: 0, suffix: text };
  const decimals = normalized.includes(".") ? normalized.split(".")[1].length : 0;
  return { prefix, number, decimals, suffix };
}

/** The figure showing `n` (the count-up's current value) in the reader's language. */
export function formatFigure(figure: Figure, n: number, locale: string): string {
  if (figure.number === null) return figure.suffix;
  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: figure.decimals,
    maximumFractionDigits: figure.decimals,
  }).format(n);
  return `${figure.prefix}${formatted}${figure.suffix}`;
}
