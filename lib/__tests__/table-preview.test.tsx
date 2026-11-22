import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

const fields: Record<string, unknown> = {};
vi.mock("@payloadcms/ui", () => ({
  useField: ({ path }: { path: string }) => ({ value: fields[path.split(".").pop() ?? ""], setValue: () => {} }),
}));

import { TablePreview } from "@/payload/components/table-preview";

const preview = (data: string, firstColumnLabels = true) => {
  Object.assign(fields, { data, firstColumnLabels, highlight: null });
  return renderToStaticMarkup(<TablePreview path="layout.0.preview" />);
};

describe("the admin's table preview shows what visitors get (2026-11-22)", () => {
  it("formats numbers as the page does", () => {
    const out = preview("Place\tShare\tHouseholds\nGazi\t3,5%\t12040");
    expect(out).toContain("3.5%");
    expect(out).toContain("12,040");
    expect(out).not.toContain("3,5%");
  });

  it("keeps a first column of row names as typed, lined up as text", () => {
    const out = preview("Year\tHouseholds\n2019\t1204");
    expect(out).toMatch(/text-align:start[^>]*>(<button[^>]*>)?2019/);
    expect(out).not.toContain("2,019");
  });

  it("formats a first column of numbers when it isn't row names", () => {
    expect(preview("Households\tPeople\n12040\t3", false)).toContain("12,040");
  });
});
