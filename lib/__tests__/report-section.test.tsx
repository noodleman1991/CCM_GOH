import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import type { ReactNode } from "react";

vi.mock("server-only", () => ({}));
vi.mock("next-intl/server", () => ({
  getTranslations: async () => (key: string, values?: Record<string, string>) =>
    ({ eyebrow: "Report", readOnline: "Read online", about: "About the report", download: "Download PDF", downloadIn: `Download PDF (${values?.language})` })[key] ?? key,
}));
vi.mock("@/i18n/navigation", () => ({
  Link: ({ href, children, className }: { href: string; children: ReactNode; className?: string }) => (
    <a href={href} className={className}>
      {children}
    </a>
  ),
}));
vi.mock("next/image", () => ({ default: ({ src, alt }: { src: string; alt: string }) => <img src={src} alt={alt} /> }));
const getReportSpotlight = vi.fn();
vi.mock("@/lib/content/reports", () => ({ getReportSpotlight: (...a: unknown[]) => getReportSpotlight(...a) }));

import { report } from "@/payload/blocks/report";
import { HOMEPAGE_SECTIONS } from "@/payload/globals/homepage";
import { pageBlocks } from "@/lib/content/internal/payload/blocks";
import ReportSpotlight from "@/components/blocks/report-spotlight";

beforeEach(() => getReportSpotlight.mockReset());

describe("the Report section in the CMS (2026-11-20)", () => {
  it("is called Report and sits with the data sections", () => {
    expect(report.slug).toBe("report");
    expect(report.labels?.singular).toBe("Report");
    expect(report.admin?.group).toBe("Data & reports");
  });

  it("features one research output or reader document", () => {
    const item = report.fields.find((f) => "name" in f && f.name === "item");
    expect(item).toMatchObject({ type: "relationship", relationTo: ["researchOutputs", "readerDocuments"], required: true });
  });

  it("can go on any page, right after Key figures", () => {
    const slugs = HOMEPAGE_SECTIONS.map((b) => b.slug);
    expect(slugs.indexOf("report")).toBe(slugs.indexOf("keyFigures") + 1);
  });

  it("reaches the page as which report to show, read when the page renders", () => {
    const [block] = pageBlocks([
      { blockType: "report", id: "r1", item: { relationTo: "readerDocuments", value: { id: "d1", slug: "x" } }, heading: "Our latest report", blurb: null },
    ]) as Array<Record<string, unknown>>;
    expect(block).toMatchObject({ _type: "report-spotlight", kind: "readerDocument", id: "d1", heading: "Our latest report", blurb: null });
    expect(pageBlocks([{ blockType: "report", id: "r2", item: { relationTo: "researchOutputs", value: "o1" } }])).toMatchObject([
      { kind: "researchOutput", id: "o1" },
    ]);
  });

  it("is left out when it has no report", () => {
    expect(pageBlocks([{ blockType: "report", id: "r3", item: null }])).toEqual([]);
  });
});

const spotlight = {
  title: "Coastal Livelihoods Report",
  summary: "What two years of listening taught us.",
  cover: null,
  href: "/research-and-action/research-outputs/coastal-report",
  readOnline: "/reader/coastal-report",
  versions: [{ label: "English", url: "/files/coastal-en.pdf", lang: "en" }],
  project: { name: "Coastal Livelihoods Study", slug: "coastal-livelihoods-study" },
};
const render = async (props: Record<string, unknown>) => {
  const el = await ReportSpotlight({ _type: "report-spotlight", kind: "researchOutput", id: "o1", locale: "en", ...props } as never);
  return el ? renderToStaticMarkup(el) : "";
};

describe("the Report section on the page", () => {
  it("offers the reader when the report can be read online, and its own page", async () => {
    getReportSpotlight.mockResolvedValue(spotlight);
    const html = await render({});
    expect(getReportSpotlight).toHaveBeenCalledWith("researchOutput", "o1", "en");
    expect(html).toContain('href="/reader/coastal-report"');
    expect(html).toContain("Read online");
    expect(html).toContain('href="/research-and-action/research-outputs/coastal-report"');
    expect(html).toContain('href="/files/coastal-en.pdf"');
  });

  it("goes to the report's page when there's no online version", async () => {
    getReportSpotlight.mockResolvedValue({ ...spotlight, readOnline: null });
    const html = await render({});
    expect(html).not.toContain("Read online");
    expect(html).toContain('href="/research-and-action/research-outputs/coastal-report"');
    expect(html).toContain("About the report");
  });

  it("says it in the editor's words when they wrote some", async () => {
    getReportSpotlight.mockResolvedValue(spotlight);
    const html = await render({ heading: "Our latest report", blurb: "Read why fishing families are worried." });
    expect(html).toContain("Our latest report");
    expect(html).toContain("Read why fishing families are worried.");
    expect(html).not.toContain("What two years of listening taught us.");
  });

  it("shows nothing when the report isn't published", async () => {
    getReportSpotlight.mockResolvedValue(null);
    expect(await render({})).toBe("");
  });
});
