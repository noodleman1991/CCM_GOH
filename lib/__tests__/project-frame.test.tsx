import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import type { ReactNode } from "react";

vi.mock("server-only", () => ({}));
vi.mock("@/i18n/navigation", () => ({
  Link: ({ href, children, ...rest }: { href: string; children: ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));
vi.mock("next/image", () => ({ default: ({ src, alt }: { src: string; alt: string }) => <img src={src} alt={alt} /> }));
vi.mock("@/lib/content/images", () => ({ imageUrl: () => "https://cdn.example.org/x.jpg" }));

import { ProjectFrame, yearsOf, type ProjectFrameLabels } from "@/components/projects/project-frame";
import type { ProjectView } from "@/lib/content/projects";

const labels: ProjectFrameLabels = {
  home: "Home",
  projects: "Projects",
  kicker: "Project",
  overview: "Overview",
  menu: "Project pages",
  stage: "Active",
  years: "2023–2025",
  lead: "Led by",
  partners: "With",
  website: "Project website",
};
const project: ProjectView = {
  id: "p1",
  slug: "fishers",
  name: "Fishers' futures",
  summary: "Working with fisher communities.",
  stage: "active",
  startDate: null,
  endDate: null,
  logo: null,
  cover: { asset: { url: "x" }, alt: "Boats" },
  leadOrganization: { name: "Coast Lab", slug: "coast-lab", logo: null },
  partners: [{ name: "Hidden Org", slug: null, logo: null }],
  website: "https://example.org",
  regions: [],
  menu: [
    { slug: null, label: null },
    { slug: "method", label: "Method" },
  ],
  meta_title: null,
  meta_description: null,
  noindex: false,
  ogImage: null,
};
const render = (page: { slug: string; title: string } | null, p: ProjectView = project) =>
  renderToStaticMarkup(
    <ProjectFrame project={p} page={page} labels={labels}>
      <p>sections</p>
    </ProjectFrame>,
  );

describe("the project frame", () => {
  it("leads back through Projects to the project", () => {
    const out = render({ slug: "method", title: "Method" });
    expect(out).toContain('href="/projects"');
    expect(out).toContain('href="/projects/fishers"');
    expect(out).toMatch(/aria-current="page"[^>]*>(<bdi>)?Method/);
  });

  it("marks the page being read in the project's menu", () => {
    const out = render({ slug: "method", title: "Method" });
    expect(out).toMatch(/href="\/projects\/fishers\/method" aria-current="page"/);
    expect(out).not.toMatch(/href="\/projects\/fishers" aria-current="page"/);
    expect(render(null)).toMatch(/href="\/projects\/fishers" aria-current="page"/);
  });

  it("has no menu when the project has only its own page", () => {
    const out = render(null, { ...project, menu: [{ slug: null, label: null }] });
    expect(out).not.toContain('aria-label="Project pages"');
    expect(render(null)).toContain('aria-label="Project pages"');
  });

  it("shows the summary, cover and organisations on the project's own page only", () => {
    const own = render(null);
    expect(own).toContain("Working with fisher communities.");
    expect(own).toContain('alt="Boats"');
    expect(own).toContain('href="/organizations/coast-lab"');
    expect(own).toContain("Hidden Org");
    expect(own).not.toContain('href="/organizations/null"');
    const sub = render({ slug: "method", title: "Method" });
    expect(sub).not.toContain("Working with fisher communities.");
    expect(sub).not.toContain('alt="Boats"');
  });

  it("names the Overview tab in the reader's language", () => {
    expect(render(null)).toContain("Overview");
  });
});

describe("breadcrumb arrows", () => {
  it("turn round in right-to-left languages", () => {
    const out = render({ slug: "method", title: "Method" });
    const separators = out.match(/data-slot="breadcrumb-separator"[^>]*>\s*<svg[^>]*class="[^"]*"/g) ?? [];
    expect(separators.length).toBe(3);
    for (const sep of separators) expect(sep).toContain("rtl:-scale-x-100");
  });
});

describe("yearsOf", () => {
  it("reads the years from the dates", () => {
    expect(yearsOf("2023-03-01T00:00:00.000Z", "2025-06-30T00:00:00.000Z")).toEqual({ start: 2023, end: 2025 });
    expect(yearsOf(null, null)).toEqual({ start: null, end: null });
  });
});
