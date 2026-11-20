/**
 * The Data table section's data, as editors paste it from a spreadsheet.
 *
 * Pure (no imports): the admin's live preview and the site both use it, so
 * what the editor sees under the paste box is exactly what visitors get.
 */

export interface TableData {
  header: string[];
  rows: string[][];
  /** Per column: every non-empty body cell is a number. */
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

/** Thousands separators out, the true minus sign (U+2212) in, prefix/suffix kept apart. */
const NUMBER = /^([^\d\-−.]*?)([-−]?\d[\d,]*(?:\.\d+)?|[-−]?\.\d+)([^\d]*)$/;

function numberParts(cell: string): { prefix: string; value: number; decimals: number; suffix: string } | null {
  const m = cell.trim().match(NUMBER);
  if (!m) return null;
  const [, prefix, digits, suffix] = m;
  // Only symbols around a table number: "$", "€", "%", "pp" — not words like "2020s".
  if (!/^[^\p{L}]{0,2}$/u.test(prefix) || !/^(%|pp|[^\p{L}\d]{0,2})$/u.test(suffix.trim())) return null;
  const normalized = digits.replace(/−/g, "-").replace(/,/g, "");
  const value = Number.parseFloat(normalized);
  if (!Number.isFinite(value)) return null;
  const decimals = normalized.includes(".") ? normalized.split(".")[1].length : 0;
  return { prefix, value, decimals, suffix };
}

export function parseNumber(cell: string): number | null {
  return numberParts(cell)?.value ?? null;
}

export function parseTable(raw: string): TableData {
  const lines = (raw ?? "").split(/\r?\n/).filter((line) => line.trim().length > 0);
  if (lines.length === 0) return EMPTY;
  const tabbed = lines.some((line) => line.includes("\t"));
  let grid = lines.map((line) => (tabbed ? line.split("\t") : splitCsv(line)).map((cell) => cell.trim()));

  // A spreadsheet copy often ends each line with an empty cell: drop columns empty everywhere at the end.
  let width = Math.max(...grid.map((row) => row.length));
  while (width > 0 && grid.every((row) => !row[width - 1])) width--;
  if (width === 0) return EMPTY;
  grid = grid.map((row) => Array.from({ length: width }, (_, i) => row[i] ?? ""));

  const [header, ...rows] = grid;
  const numeric = header.map((_, c) => {
    const cells = rows.map((row) => row[c]).filter((cell) => cell !== "");
    return cells.length > 0 && cells.every((cell) => parseNumber(cell) !== null);
  });
  return { header, rows, numeric };
}

/** A number cell in the reader's language, keeping its "$" or "%"; anything else as typed. */
export function formatCell(cell: string, numeric: boolean, locale: string): string {
  if (!numeric) return cell;
  const parts = numberParts(cell);
  if (!parts) return cell;
  const formatted = new Intl.NumberFormat(locale, {
    minimumFractionDigits: parts.decimals,
    maximumFractionDigits: parts.decimals,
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
