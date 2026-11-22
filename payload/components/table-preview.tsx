"use client";

/**
 * Under a Data table's paste box: the table as visitors will see it, live.
 * Clicking a column heading — or a row's name — highlights it (amber on the
 * site); clicking it again clears it. That click is the section's one
 * "story gesture": no field to fill, no names to retype.
 *
 * Imports only React, @payloadcms/ui and the pure table parser (see the
 * admin client-import gotcha).
 */
import { useField } from "@payloadcms/ui";
import { formatCell, highlightIndex, isNumberColumn, nextHighlight, parseTable } from "@/lib/data/table";

const sibling = (path: string, name: string) => [...path.split(".").slice(0, -1), name].join(".");

const AMBER = "#FEF3C7";
const AMBER_RULE = "#F59E0B";

const cell: React.CSSProperties = { padding: "0.4rem 0.6rem", borderBottom: "1px solid var(--theme-elevation-100)", whiteSpace: "nowrap" };

export function TablePreview({ path = "" }: { path?: string }) {
  const { value: data } = useField<string>({ path: sibling(path, "data") });
  const { value: firstColumnLabels } = useField<boolean>({ path: sibling(path, "firstColumnLabels") });
  const { value: highlight, setValue: setHighlight } = useField<string | null>({ path: sibling(path, "highlight") });

  const table = parseTable(typeof data === "string" ? data : "");
  const { column, row } = highlightIndex(table, highlight);
  const labels = firstColumnLabels !== false;
  // Lined up and formatted as on the site (the admin reads in English).
  const isNumber = (c: number) => isNumberColumn(table, c, labels);

  const toggle = (kind: "column" | "row", index: number) => setHighlight(nextHighlight(table, highlight, kind, index));

  if (table.header.length === 0) {
    return <p style={{ margin: "0.25rem 0 1.25rem", color: "var(--theme-elevation-500)" }}>Paste data above to see the table here.</p>;
  }

  const button: React.CSSProperties = {
    all: "unset",
    cursor: "pointer",
    fontWeight: 600,
    borderRadius: 4,
    padding: "0 0.15rem",
  };

  return (
    <div style={{ margin: "0.25rem 0 1.5rem" }}>
      <p style={{ margin: "0 0 0.5rem", color: "var(--theme-elevation-600)" }}>
        Preview — click a column heading{labels ? " or a row's name" : ""} to highlight it. Click it again to clear.
        {column === null && row === null && highlight ? " (The highlighted column or row is no longer in the table.)" : ""}
      </p>
      <div style={{ overflowX: "auto", border: "1px solid var(--theme-elevation-150)", borderRadius: 6, maxHeight: 340 }}>
        <table style={{ borderCollapse: "collapse", width: "100%", fontSize: 13 }}>
          <thead>
            <tr>
              {table.header.map((name, c) => (
                <th
                  key={c}
                  style={{
                    ...cell,
                    textAlign: isNumber(c) ? "end" : "start",
                    background: c === column ? AMBER : "var(--theme-elevation-50)",
                    borderTop: c === column ? `3px solid ${AMBER_RULE}` : undefined,
                  }}
                >
                  <button type="button" style={button} aria-pressed={c === column} onClick={() => toggle("column", c)}>
                    {name || "—"}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.slice(0, 50).map((cells, r) => (
              <tr key={r} style={r === row ? { background: AMBER } : undefined}>
                {cells.map((value, c) => (
                  <td
                    key={c}
                    style={{
                      ...cell,
                      textAlign: isNumber(c) ? "end" : "start",
                      fontVariantNumeric: "tabular-nums",
                      background: c === column ? AMBER : undefined,
                    }}
                  >
                    {c === 0 && labels ? (
                      <button type="button" style={button} aria-pressed={r === row} onClick={() => toggle("row", r)}>
                        {value || "—"}
                      </button>
                    ) : (
                      formatCell(value, isNumber(c), "en")
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ margin: "0.4rem 0 0", color: "var(--theme-elevation-500)", fontSize: 12 }}>
        {table.rows.length} {table.rows.length === 1 ? "row" : "rows"} · {table.header.length} columns
        {table.rows.length > 50 ? " · the preview shows the first 50 rows; the page shows them all" : ""}
      </p>
    </div>
  );
}
