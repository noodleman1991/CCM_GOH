import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
const query = vi.fn();
vi.mock("@/lib/content/internal/payload-source", async (orig) => ({
  ...(await orig<Record<string, unknown>>()),
  query: (...a: unknown[]) => query(...a),
}));

import { getResearchOutputBySlug } from "@/lib/content/internal/payload/outputs";

const answer = (by: Record<string, unknown[]>) =>
  query.mockImplementation(async (descriptor?: { collection?: string }) => ({ docs: by[descriptor?.collection ?? ""] ?? [] }));

beforeEach(() => query.mockReset());

const output = {
  id: "o1",
  slug: "coastal-report",
  title: { en: "Coastal report" },
  moderationStatus: "approved",
  projects: [
    { id: "p1", slug: "coastal-livelihoods-study", name: { en: "Coastal Livelihoods Study" }, _status: "published" },
    { id: "p2", slug: "secret-plan", name: { en: "Secret plan" }, _status: "draft" },
    "p-unresolved",
  ],
};

describe("a report's page knows its projects and its online version (2026-11-20)", () => {
  it("lists the projects it's part of — published ones only, so a draft project's name never shows (review fix 2026-11-21)", async () => {
    answer({ researchOutputs: [output] });
    expect((await getResearchOutputBySlug("coastal-report"))?.projects).toEqual([
      { _id: "p1", name: { en: "Coastal Livelihoods Study" }, slug: "coastal-livelihoods-study" },
    ]);
  });

  it("knows the reader document that is its online version", async () => {
    answer({ researchOutputs: [output], readerDocuments: [{ slug: "coastal-online" }] });
    const ro = await getResearchOutputBySlug("coastal-report");
    expect(ro?.readerSlug).toBe("coastal-online");
    const readerCall = query.mock.calls.find(([d]) => (d as { collection: string }).collection === "readerDocuments")?.[0];
    expect(readerCall).toMatchObject({ where: { researchOutput: { equals: "o1" } } });
  });

  it("has no online version when no published document points at it", async () => {
    answer({ researchOutputs: [output] });
    expect((await getResearchOutputBySlug("coastal-report"))?.readerSlug).toBeNull();
  });
});
