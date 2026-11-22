/**
 * The Data table section's data, as editors paste it from a spreadsheet.
 *
 * Pure (its one import, number-text, is pure too): the admin's live preview
 * and the site both use it, so what the editor sees under the paste box is
 * exactly what visitors get.
 */
import { DIGITS, readNumber } from "./number-text";

export interface TableData {
  header: string[];
  rows: string[][];
  /** Per column: every body cell is a number, or empty, or a no-data mark like "n/a". */
  numeric: boolean[];
}

const EMPTY: TableData = { header: [], rows: [], numeric: [] };

/** One CSV line, honouring "quoted, cells" and "" escapes. */
function splitCsv(line: string): string[] {
  const cells: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") {
      cells.push(cell);
      cell = "";
    } else cell += ch;
  }
  cells.push(cell);
  return cells;
}

/** A whole line that is one "quoted" cell, as CSV writes "Gazi, Kenya". */
const unquote = (line: string) => (/^".*"$/.test(line) ? line.slice(1, -1).replace(/""/g, '"') : line);

/** Prefix ("$"), the number, suffix ("%") kept apart; how the number reads is number-text's job. */
const NUMBER = new RegExp(String.raw`^([^\d\-−.]*?)(${DIGITS}|[-−]?\.\d+)([^\d]*)$`);

function numberParts(cell: string): { prefix: string; value: number; decimals: number; grouping: boolean; suffix: string } | null {
  const m = cell.trim().match(NUMBER);
  if (!m) return null;
  const [, prefix, digits, suffix] = m;
  // Only symbols around a table number: "$", "€", "%", "pp" — not words like "2020s".
  if (!/^[^\p{L}]{0,2}$/u.test(prefix) || !/^(%|pp|[^\p{L}\d]{0,2})$/u.test(suffix.trim())) return null;
  const read = readNumber(digits);
  return read ? { prefix, ...read, suffix } : null;
}

export function parseNumber(cell: string): number | null {
  return numberParts(cell)?.value ?? null;
}

/**
 * What statistics tables put where a number is missing (2026-11-22): "n/a",
 * French "n/d", Spanish "s/d", a dash, "..". A gap like an empty cell, so one
 * of them doesn't turn a column of numbers into text.
 */
const NO_DATA = /^(?:n\/?a|n\.a\.|n\/?d|n\.d\.|s\/?d|s\.d\.|[-–—]|\.{2,3}|…)$/i;
const isGap = (cell: string) => cell === "" || NO_DATA.test(cell);

export function parseTable(raw: string): TableData {
  const lines = (raw ?? "").split(/\r?\n/).filter((line) => line.trim().length > 0);
  if (lines.length === 0) return EMPTY;
  const tabbed = lines.some((line) => line.includes("\t"));
  // One column copied from a spreadsheet has no tabs; its header row has no
  // commas either, so "1,204" and "3,5" below it are numbers, not two cells.
  const oneColumn = !tabbed && splitCsv(lines[0]).length === 1;
  const cellsOf = (line: string) => (tabbed ? line.split("\t") : oneColumn ? [unquote(line.trim())] : splitCsv(line));
  let grid = lines.map((line) => cellsOf(line).map((cell) => cell.trim()));

  // A spreadsheet copy often ends each line with an empty cell: drop columns empty everywhere at the end.
  let width = Math.max(...grid.map((row) => row.length));
  while (width > 0 && grid.every((row) => !row[width - 1])) width--;
  if (width === 0) return EMPTY;
  grid = grid.map((row) => Array.from({ length: width }, (_, i) => row[i] ?? ""));

  const [header, ...rows] = grid;
  const numeric = header.map((_, c) => {
    const cells = rows.map((row) => row[c]).filter((cell) => !isGap(cell));
    return cells.length > 0 && cells.every((cell) => parseNumber(cell) !== null);
  });
  return { header, rows, numeric };
}

/**
 * Whether column `c` lines up and formats as numbers. A first column of row
 * names ("2019", "SSA") never does (review fix 2026-11-21).
 */
export function isNumberColumn(table: TableData, c: number, rowNames: boolean): boolean {
  return table.numeric[c] === true && !(c === 0 && rowNames);
}

/** A number cell in the reader's language, keeping its "$" or "%"; anything else as typed. */
export function formatCell(cell: string, numeric: boolean, locale: string): string {
  if (!numeric) return cell;
  const parts = numberParts(cell);
  if (!parts) return cell;
  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: parts.decimals,
    maximumFractionDigits: parts.decimals,
    useGrouping: parts.grouping,
  }).format(parts.value);
  return `${parts.prefix}${formatted}${parts.suffix}`;
}

/** `"column:<header>"` or `"row:<first cell>"` → the index to highlight. */
export function highlightIndex(table: TableData, highlight: string | null | undefined): { column: number | null; row: number | null } {
  const none = { column: null, row: null };
  if (typeof highlight !== "string") return none;
  const at = highlight.indexOf(":");
  if (at < 0) return none;
  const kind = highlight.slice(0, at);
  const name = highlight.slice(at + 1);
  if (kind === "column") {
    const column = table.header.indexOf(name);
    return column >= 0 ? { column, row: null } : none;
  }
  if (kind === "row") {
    const row = table.rows.findIndex((r) => r[0] === name);
    return row >= 0 ? { column: null, row } : none;
  }
  return none;
}
