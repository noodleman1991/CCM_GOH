/**
 * A number as an editor typed it, read the way they meant it (2026-11-21).
 * Pure, so the admin preview and the site agree.
 *
 * - A comma in strict groups of three is a thousands separator: "1,204".
 * - Any other single comma is a decimal comma, as French and Spanish
 *   spreadsheets copy decimals: "3,5" is 3.5, never 35.
 * - Grouping is kept only where the editor typed it, or the number is long
 *   (five digits or more): "2019" stays a year, not "2,019".
 */
export interface NumberText {
  value: number;
  decimals: number;
  /** Show thousands separators. */
  grouping: boolean;
}

/** The digits part of a cell or figure: commas only between digits, so a trailing comma stays outside. */
export const DIGITS = String.raw`[-−]?\d+(?:,\d+)*(?:\.\d+)?`;

const GROUPED = /^\d{1,3}(?:,\d{3})+(?:\.\d+)?$/;
const DECIMAL_COMMA = /^\d+,\d+$/;

export function readNumber(digits: string): NumberText | null {
  const negative = /^[-−]/.test(digits);
  const body = digits.replace(/^[-−]/, "");
  let normalized: string;
  let grouped = false;
  if (!body.includes(",")) normalized = body;
  else if (GROUPED.test(body)) {
    normalized = body.replace(/,/g, "");
    grouped = true;
  } else if (DECIMAL_COMMA.test(body)) normalized = body.replace(",", ".");
  else return null;
  const magnitude = Number.parseFloat(normalized);
  if (!Number.isFinite(magnitude)) return null;
  const [whole, fraction = ""] = normalized.split(".");
  return {
    value: negative ? -magnitude : magnitude,
    decimals: fraction.length,
    grouping: grouped || whole.replace(/^0+/, "").length >= 5,
  };
}
