import { describe, expect, it } from "vitest";
import { formatCell, highlightIndex, parseNumber, parseTable } from "@/lib/data/table";

describe("parseTable — what editors paste from a spreadsheet", () => {
  it("reads a spreadsheet range (tabs) with a header row", () => {
    expect(parseTable("Region\tShare\nSSA\t72%\nLAC\t64%")).toEqual({
      header: ["Region", "Share"],
      rows: [
        ["SSA", "72%"],
        ["LAC", "64%"],
      ],
      numeric: [false, true],
    });
  });

  it("reads CSV with quoted commas and ignores blank lines", () => {
    expect(parseTable('a,b\n"x, y",2\n\n')).toEqual({ header: ["a", "b"], rows: [["x, y", "2"]], numeric: [false, true] });
  });

  it("pads ragged rows to the widest row", () => {
    expect(parseTable("a\tb\tc\n1\t2").rows).toEqual([["1", "2", ""]]);
  });

  it("drops trailing empty columns left by a spreadsheet copy", () => {
    expect(parseTable("a\tb\t\n1\t2\t").header).toEqual(["a", "b"]);
  });

  it("accepts a header with no rows", () => {
    expect(parseTable("a\tb")).toEqual({ header: ["a", "b"], rows: [], numeric: [false, false] });
  });

  it("gives an empty table for nothing", () => {
    expect(parseTable("")).toEqual({ header: [], rows: [], numeric: [] });
    expect(parseTable("  \n \n")).toEqual({ header: [], rows: [], numeric: [] });
  });

  it("treats a column of numbers with gaps and 'n/a' as text when any cell is not a number", () => {
    const t = parseTable("k\tv\nx\t1\ny\tn/a");
    expect(t.numeric).toEqual([false, false]);
  });

  it("treats a column with empty cells but otherwise numbers as numeric", () => {
    expect(parseTable("k\tv\nx\t1\ny\t").numeric).toEqual([false, true]);
  });
});

describe("parseNumber", () => {
  it("reads thousands separators, percentages, currency and the true minus sign", () => {
    expect(parseNumber("1,204")).toBe(1204);
    expect(parseNumber("72%")).toBe(72);
    expect(parseNumber("$1.2")).toBe(1.2);
    expect(parseNumber("−3.5")).toBe(-3.5);
    expect(parseNumber("-3.5")).toBe(-3.5);
  });
  it("refuses words and dashes", () => {
    expect(parseNumber("n/a")).toBeNull();
    expect(parseNumber("—")).toBeNull();
    expect(parseNumber("")).toBeNull();
    expect(parseNumber("2020s")).toBeNull();
  });
});

describe("formatCell", () => {
  it("formats numbers for the reader's language, keeping % and currency", () => {
    expect(formatCell("1204", true, "en")).toBe("1,204");
    expect(formatCell("$1204.5", true, "en")).toBe("$1,204.5");
    const fr = formatCell("72%", true, "fr");
    expect(fr.startsWith("72")).toBe(true);
    expect(fr.endsWith("%")).toBe(true);
    expect(formatCell("1204", true, "ar")).toBe(new Intl.NumberFormat("ar").format(1204));
  });
  it("leaves text and non-numeric columns alone", () => {
    expect(formatCell("1204", false, "en")).toBe("1204");
    expect(formatCell("n/a", true, "en")).toBe("n/a");
  });
});

describe("highlightIndex — the column or row an editor clicked", () => {
  const t = parseTable("Region\tShare\nSSA\t72%\nLAC\t64%");
  it("finds a column by its header", () => expect(highlightIndex(t, "column:Share")).toEqual({ column: 1, row: null }));
  it("finds a row by its first cell", () => expect(highlightIndex(t, "row:LAC")).toEqual({ column: null, row: 1 }));
  it("ignores a highlight whose column is gone", () => expect(highlightIndex(t, "column:Gone")).toEqual({ column: null, row: null }));
  it("ignores nothing and nonsense", () => {
    expect(highlightIndex(t, null)).toEqual({ column: null, row: null });
    expect(highlightIndex(t, "Share")).toEqual({ column: null, row: null });
  });
});
