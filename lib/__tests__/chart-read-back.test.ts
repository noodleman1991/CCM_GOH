import { describe, expect, it } from "vitest";
import { chartReadBack } from "@/lib/data/chart-data";

describe("what the Chart section reads from a paste, said back to the editor (2026-11-22)", () => {
  it("names the rows and the series, years as column names included", () => {
    expect(chartReadBack("Place\t2022\t2023\nGazi\t72\t64\nVanga\t64\t58")).toEqual({
      names: ["Gazi", "Vanga"],
      series: ["2022", "2023"],
      firstRowLooksLikeData: false,
      highlightMissing: false,
    });
  });

  it("notices a paste whose first row is data, not column names", () => {
    const read = chartReadBack("Gazi\t72\t64\nVanga\t64\t58");
    expect(read?.names).toEqual(["Vanga"]);
    expect(read?.firstRowLooksLikeData).toBe(true);
  });

  it("reads typed pairs as one series", () => {
    expect(chartReadBack("Gazi 72, Vanga 64")).toMatchObject({ names: ["Gazi", "Vanga"], series: ["Value"], firstRowLooksLikeData: false });
  });

  it("says when the series to highlight isn't in the data", () => {
    const data = "Place\t2022\t2023\nGazi\t72\t64";
    expect(chartReadBack(data, "2024")?.highlightMissing).toBe(true);
    expect(chartReadBack(data, "2023")?.highlightMissing).toBe(false);
    expect(chartReadBack(data, "  ")?.highlightMissing).toBe(false);
  });

  it("gives nothing for nothing", () => {
    expect(chartReadBack("")).toBeNull();
    expect(chartReadBack("just words")).toBeNull();
  });
});
