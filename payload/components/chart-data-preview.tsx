"use client";

/**
 * Under a Chart section's paste box (2026-11-22): what the chart will draw,
 * said back in words: the names down the first column and the series
 * across the first row. It warns when that first row looks like data,
 * since it is always read as column names and would quietly go missing,
 * and when "Series to highlight" names none of the series.
 *
 * Imports only React, @payloadcms/ui and the pure chart parser (see the
 * admin client-import gotcha).
 */
import { useField } from "@payloadcms/ui";
import { chartReadBack } from "@/lib/data/chart-data";

const sibling = (path: string, name: string) => [...path.split(".").slice(0, -1), name].join(".");

const SHOWN = 6;
const listed = (items: string[]) => (items.length > SHOWN ? `${items.slice(0, SHOWN).join(", ")} and ${items.length - SHOWN} more` : items.join(", "));

const box: React.CSSProperties = { margin: "0.25rem 0 1.25rem", font: "400 13px/1.45 var(--font-body)" };
const quiet: React.CSSProperties = { margin: 0, color: "var(--theme-elevation-600)" };
const warning: React.CSSProperties = {
  margin: "0.5rem 0 0",
  padding: "0.5rem 0.75rem",
  borderInlineStart: "3px solid #F59E0B",
  background: "#FEF3C7",
  color: "#78350F",
  borderRadius: 4,
};

export function ChartDataPreview({ path = "" }: { path?: string }) {
  const { value: data } = useField<string>({ path: sibling(path, "data") });
  const { value: highlight } = useField<string | null>({ path: sibling(path, "highlight") });
  const raw = typeof data === "string" ? data : "";

  if (!raw.trim()) return <p style={{ ...box, ...quiet }}>Paste data above to see what the chart will show.</p>;

  const read = chartReadBack(raw, typeof highlight === "string" ? highlight : null);
  if (!read) {
    return (
      <p style={{ ...box, ...warning }}>
        This can’t be drawn yet: put names in the first column and numbers beside them, or type pairs like Gazi 72, Vanga 64.
      </p>
    );
  }

  return (
    <div style={box}>
      <p style={quiet}>
        The chart will show {read.names.length} {read.names.length === 1 ? "name" : "names"}: {listed(read.names)} — as {read.series.length} series:{" "}
        {listed(read.series)}.
      </p>
      {read.firstRowLooksLikeData && (
        <p style={warning}>
          The first row is read as column names, not data, so its numbers won’t be drawn. If it holds data, add a row of names above it,
          for example: Place, 2022, 2023.
        </p>
      )}
      {read.highlightMissing && (
        <p style={warning}>
          No series is called “{String(highlight).trim()}”, so nothing will be highlighted. The series are: {listed(read.series)}.
        </p>
      )}
    </div>
  );
}
