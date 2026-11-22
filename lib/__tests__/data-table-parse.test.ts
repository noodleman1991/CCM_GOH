import { describe, expect, it } from "vitest";
import { formatCell, highlightIndex, nextHighlight, parseNumber, parseTable } from "@/lib/data/table";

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

  it("treats a column with a word among its numbers as text", () => {
    expect(parseTable("k\tv\nx\t1\ny\tabout ten").numeric).toEqual([false, false]);
  });

  it("reads 'n/a', dashes and other no-data marks as gaps, not as text (2026-11-22)", () => {
    for (const mark of ["n/a", "N/A", "NA", "n.a.", "n/d", "s/d", "—", "–", "-", "..", "…"]) {
      expect(parseTable(`k\tv\nx\t1\ny\t${mark}`).numeric, mark).toEqual([false, true]);
    }
  });

  it("still needs one real number to call a column numeric", () => {
    expect(parseTable("k\tv\nx\tn/a\ny\t—").numeric).toEqual([false, false]);
  });

  it("reads a one-column paste whole, commas and all (2026-11-22)", () => {
    expect(parseTable("People\n1,204\n3,5\n18")).toEqual({ header: ["People"], rows: [["1,204"], ["3,5"], ["18"]], numeric: [true] });
    expect(parseTable("Place\nGazi, Kenya\nVanga").rows).toEqual([["Gazi, Kenya"], ["Vanga"]]);
  });

  it("still reads CSV when the first row has commas", () => {
    expect(parseTable("Place,People\nGazi,1204").header).toEqual(["Place", "People"]);
    expect(parseTable('Place\n"Gazi, Kenya"').rows).toEqual([["Gazi, Kenya"]]);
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

describe("numbers as people type them (review fix 2026-11-21)", () => {
  it("reads a decimal comma as a decimal, never as thousands", () => {
    expect(parseNumber("3,5")).toBe(3.5);
    expect(parseNumber("−12,75")).toBe(-12.75);
    expect(parseNumber("1,204")).toBe(1204);
    expect(parseNumber("1,204.5")).toBe(1204.5);
    expect(parseNumber("1,2,3")).toBeNull();
  });
  it("shows a decimal comma as a decimal in the reader's language", () => {
    expect(formatCell("3,5", true, "fr")).toBe("3,5");
    expect(formatCell("3,5", true, "en")).toBe("3.5");
  });
  it("leaves years and short numbers as typed", () => {
    expect(formatCell("2019", true, "en")).toBe("2019");
    expect(formatCell("1204", true, "en")).toBe("1204");
  });
  it("groups what the editor grouped, and long numbers", () => {
    expect(formatCell("1,204", true, "en")).toBe("1,204");
    expect(formatCell("12045", true, "en")).toBe("12,045");
  });
});

describe("formatCell", () => {
  it("formats numbers for the reader's language, keeping % and currency", () => {
    expect(formatCell("1,204", true, "en")).toBe("1,204");
    expect(formatCell("$1,204.5", true, "en")).toBe("$1,204.5");
    const fr = formatCell("72%", true, "fr");
    expect(fr.startsWith("72")).toBe(true);
    expect(fr.endsWith("%")).toBe(true);
    expect(formatCell("1,204", true, "ar")).toBe(new Intl.NumberFormat("ar").format(1204));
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

describe("a highlight in every language (2026-11-22)", () => {
  const en = parseTable("Region\tShare\nSSA\t72%\nLAC\t64%");
  const fr = parseTable("Région\tPart\nASS\t72%\nALC\t64%");

  it("remembers where the click was, and in what shape of table", () => {
    expect(nextHighlight(en, null, "column", 1)).toBe("column:1/2:Share");
    expect(nextHighlight(en, null, "row", 1)).toBe("row:1/2:LAC");
  });

  it("highlights the same column and row in a translated table", () => {
    expect(highlightIndex(fr, "column:1/2:Share")).toEqual({ column: 1, row: null });
    expect(highlightIndex(fr, "row:1/2:LAC")).toEqual({ column: null, row: 1 });
  });

  it("follows the name when the column has moved", () => {
    const moved = parseTable("Share\tRegion\n72%\tSSA");
    expect(highlightIndex(moved, "column:1/2:Share")).toEqual({ column: 0, row: null });
  });

  it("highlights nothing in a table of another shape whose names don't match", () => {
    const wider = parseTable("Region\tPart\tHouseholds\nASS\t72%\t1204");
    expect(highlightIndex(wider, "column:1/2:Share")).toEqual({ column: null, row: null });
  });

  it("still reads highlights saved before, colons in names included", () => {
    expect(highlightIndex(en, "column:Share")).toEqual({ column: 1, row: null });
    expect(highlightIndex(parseTable("Place\t2023: Q1\nGazi\t4"), "column:2023: Q1")).toEqual({ column: 1, row: null });
  });

  it("clears the highlight when its own column or row is clicked again, however it was saved", () => {
    expect(nextHighlight(en, "column:1/2:Share", "column", 1)).toBeNull();
    expect(nextHighlight(en, "column:Share", "column", 1)).toBeNull();
    expect(nextHighlight(fr, "column:1/2:Share", "column", 1)).toBeNull();
    expect(nextHighlight(en, "column:Share", "row", 0)).toBe("row:0/2:SSA");
  });
});
