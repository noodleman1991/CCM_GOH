import { describe, expect, it } from "vitest";
import { outputTypeLabel } from "@/lib/content/output-type";
import en from "@/messages/en.json";
import es from "@/messages/es.json";
import fr from "@/messages/fr.json";
import ar from "@/messages/ar.json";

/** The types an editor can choose for a research output (payload/collections/research-outputs.ts). */
const TYPES = ["report", "toolkit", "dataset-brief", "guideline"];
const lookup = (names: Record<string, string>) => (key: string) => names[key] ?? null;

describe("a research output's type, in the reader's language (2026-11-22)", () => {
  it.each([
    ["en", en],
    ["es", es],
    ["fr", fr],
    ["ar", ar],
  ])("names every type in %s", (_locale, messages) => {
    const names = messages.researchOutputSubmission.types as Record<string, string>;
    for (const type of TYPES) expect(names[type], type).toBeTruthy();
  });

  it("reads 'report' on an Arabic page in Arabic", () => {
    expect(outputTypeLabel("report", lookup(ar.researchOutputSubmission.types))).toBe("تقرير");
    expect(outputTypeLabel("dataset-brief", lookup(en.researchOutputSubmission.types))).toBe("Dataset brief");
  });

  it("says a type it has no name for in plain words", () => {
    expect(outputTypeLabel("policy-brief", () => null)).toBe("Policy brief");
  });
});
