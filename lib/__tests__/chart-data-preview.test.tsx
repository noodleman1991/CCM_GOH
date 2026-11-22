import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

const fields: Record<string, unknown> = {};
vi.mock("@payloadcms/ui", () => ({
  useField: ({ path }: { path: string }) => ({ value: fields[path.split(".").pop() ?? ""] }),
}));

import { ChartDataPreview } from "@/payload/components/chart-data-preview";

const preview = (data: string, highlight: string | null = null) => {
  Object.assign(fields, { data, highlight });
  return renderToStaticMarkup(<ChartDataPreview path="layout.0.readBack" />);
};

describe("under a Chart section's paste box (2026-11-22)", () => {
  it("says what the chart will show", () => {
    const out = preview("Place\t2022\t2023\nGazi\t72\t64\nVanga\t64\t58");
    expect(out).toContain("2 names: Gazi, Vanga");
    expect(out).toContain("2 series: 2022, 2023");
    expect(out).not.toContain("column names, not data");
  });

  it("warns when the first row looks like data", () => {
    expect(preview("Gazi\t72\t64\nVanga\t64\t58")).toContain("The first row is read as column names, not data");
  });

  it("warns when the series to highlight isn't there", () => {
    expect(preview("Place\t2022\t2023\nGazi\t72\t64", "2024")).toContain("No series is called “2024”");
  });

  it("says what to paste when nothing reads as a chart", () => {
    expect(preview("")).toContain("Paste data above");
    expect(preview("just words")).toContain("can’t be drawn yet");
  });
});
