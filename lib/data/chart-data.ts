import { parsePastedData, type ParsedData } from "@/lib/story-blocks/parse-data";
import { parseNumber, parseTable } from "@/lib/data/table";

/**
 * A spreadsheet paste always has its column names in the first row (the help
 * text says so) — even when they look like numbers, as years do. The shared
 * parser guesses the header from whether it is numeric, which reads
 * "Place, 2022, 2023" as data; so tabular pastes go through the table parser
 * and only loose text ("Gazi 72, Vanga 64") through the guessing one.
 */
export function chartData(raw: string): ParsedData {
  const lines = raw.split(/\r?\n/).filter((line) => line.trim());
  const tabular = lines.length > 1 && lines.some((line) => line.includes("\t") || line.includes(","));
  if (!tabular) return parsePastedData(raw);
  const table = parseTable(raw);
  if (table.header.length < 2) return parsePastedData(raw);
  const series = table.header.slice(1).map((name, i) => ({ name: name || `Series ${i + 1}`, values: [] as number[] }));
  const labels: string[] = [];
  for (const row of table.rows) {
    const values = row.slice(1).map(parseNumber);
    if (!row[0] || values.every((v) => v === null)) continue;
    labels.push(row[0]);
    values.forEach((v, i) => series[i].values.push(v ?? 0));
  }
  if (labels.length === 0) return parsePastedData(raw);
  return { labelColumn: table.header[0] || null, labels, series };
}

const YEAR = /^(?:19|20)\d{2}$/;

/**
 * What a Chart section will read from a paste, for the admin to say back
 * (2026-11-22): the names down the first column, the series across the first
 * row, whether that first row looks like data rather than column names (it is
 * always read as names, so a paste without one loses its first row), and
 * whether "Series to highlight" names none of the series. Null when nothing
 * reads as a chart.
 */
export function chartReadBack(
  raw: string,
  highlight?: string | null,
): { names: string[]; series: string[]; firstRowLooksLikeData: boolean; highlightMissing: boolean } | null {
  const parsed = chartData(raw ?? "");
  if (parsed.labels.length === 0 || parsed.series.length === 0) return null;
  const series = parsed.series.map((s) => s.name);
  // Column names that are all numbers, and not all years, are a row of data.
  const firstRowLooksLikeData = series.every((name) => parseNumber(name) !== null) && !series.every((name) => YEAR.test(name.trim()));
  const wanted = (highlight ?? "").trim().toLowerCase();
  return {
    names: parsed.labels,
    series,
    firstRowLooksLikeData,
    highlightMissing: wanted !== "" && !series.some((name) => name.toLowerCase() === wanted),
  };
}
