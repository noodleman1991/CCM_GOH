import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
const query = vi.fn();
vi.mock("@/lib/content/internal/payload-source", () => ({ query: (...a: unknown[]) => query(...a) }));

import { reportSpotlight } from "@/lib/content/internal/payload/reports";

beforeEach(() => query.mockReset());

/** Answers each read by its collection. */
const answer = (by: Record<string, unknown[]>) =>
  query.mockImplementation(async (descriptor?: { collection?: string }) => ({ docs: by[descriptor?.collection ?? ""] ?? [] }));

const file = (url: string) => ({ id: url, url, filename: url.split("/").pop() });
const output = {
  id: "o1",
  slug: "coastal-report",
  title: { en: "Coastal report", fr: "Rapport côtier" },
  excerpt: { en: "What we found." },
  moderationStatus: "approved",
  projects: [{ id: "p1", slug: "coastal-livelihoods-study", name: { en: "Coastal Livelihoods Study" }, _status: "published" }],
  versions: [
    { kind: "summary", lang: "en", file: file("/files/summary-en.pdf") },
    { kind: "full", lang: "en", file: file("/files/full-en.pdf") },
    { kind: "full", lang: "fr", file: file("/files/full-fr.pdf") },
    { kind: "full", lang: "es", body: { root: {} } },
  ],
};

describe("a featured report never shows what isn't public, and reads only what it shows (review fix 2026-11-21)", () => {
  it("names no project that isn't published", async () => {
    answer({ researchOutputs: [{ ...output, projects: [{ id: "p2", slug: "secret-plan", name: { en: "Secret plan" }, _status: "draft" }] }], readerDocuments: [] });
    expect((await reportSpotlight("researchOutput", "o1", "en"))?.project).toBeNull();
  });

  it("reads a reader document without its chapters, and its report trimmed", async () => {
    answer({ readerDocuments: [{ id: "d1", slug: "coastal-online", title: { en: "Coastal report online" }, researchOutput: output }] });
    await reportSpotlight("readerDocument", "d1", "en");
    const call = query.mock.calls.find(([d]) => (d as { collection: string }).collection === "readerDocuments")?.[0] as {
      select?: Record<string, unknown>;
      populate?: Record<string, Record<string, unknown>>;
    };
    expect(call.select).toBeDefined();
    expect(call.select).not.toHaveProperty("chapters");
    expect(call.populate?.researchOutputs).toMatchObject({ slug: true, title: true, moderationStatus: true });
    expect(call.populate?.researchOutputs).not.toHaveProperty("body");
  });
});

describe("a featured report, as the Report section reads it", () => {
  it("is a research output's title, summary, page and files — the full report in the reader's language first", async () => {
    answer({ researchOutputs: [output] });
    const view = await reportSpotlight("researchOutput", "o1", "fr");
    expect(view).toMatchObject({
      title: "Rapport côtier",
      summary: "What we found.",
      href: "/research-and-action/research-outputs/coastal-report",
      readOnline: null,
      project: { name: "Coastal Livelihoods Study", slug: "coastal-livelihoods-study" },
    });
    expect(view?.versions.map((v) => v.url)).toEqual(["/files/full-fr.pdf", "/files/full-en.pdf", "/files/summary-en.pdf"]);
    // Only an approved output.
    expect(query.mock.calls[0][0].where).toEqual({ and: [{ moderationStatus: { equals: "approved" } }, { id: { equals: "o1" } }] });
  });

  it("offers the reader when a document is its online version", async () => {
    answer({ researchOutputs: [output], readerDocuments: [{ slug: "coastal-report-online" }] });
    expect((await reportSpotlight("researchOutput", "o1", "en"))?.readOnline).toBe("/reader/coastal-report-online");
  });

  it("is a reader document read online, with its report's page and files when it has one", async () => {
    answer({
      readerDocuments: [{ id: "d1", slug: "coastal-online", title: { en: "Coastal report online" }, summary: null, researchOutput: output }],
    });
    expect(await reportSpotlight("readerDocument", "d1", "en")).toMatchObject({
      title: "Coastal report online",
      summary: "What we found.",
      readOnline: "/reader/coastal-online",
      href: "/research-and-action/research-outputs/coastal-report",
      project: { slug: "coastal-livelihoods-study" },
    });
  });

  it("is a reader document on its own", async () => {
    answer({ readerDocuments: [{ id: "d1", slug: "notes", title: { en: "Field notes" } }] });
    expect(await reportSpotlight("readerDocument", "d1", "en")).toMatchObject({ readOnline: "/reader/notes", href: null, versions: [] });
  });

  it("is nothing when the report isn't published (or approved)", async () => {
    answer({});
    expect(await reportSpotlight("researchOutput", "o1", "en")).toBeNull();
    expect(await reportSpotlight("readerDocument", "d1", "en")).toBeNull();
  });
});
