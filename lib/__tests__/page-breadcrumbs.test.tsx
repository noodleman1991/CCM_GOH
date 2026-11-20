import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import type { ReactNode } from "react";

vi.mock("server-only", () => ({}));
vi.mock("next-intl/server", () => ({ getTranslations: async () => (key: string) => ({ home: "Home", dashboard: "Dashboard" })[key] ?? key }));
vi.mock("@/i18n/navigation", () => ({
  Link: ({ href, children }: { href: string; children: ReactNode }) => <a href={href}>{children}</a>,
}));
const getPageTrail = vi.fn();
vi.mock("@/lib/content/pages", () => ({ getPageTrail: (...a: unknown[]) => getPageTrail(...a) }));

import { PageBreadcrumbs } from "@/components/pages/page-breadcrumbs";

const render = async (slug: string) => {
  const el = await PageBreadcrumbs({ slug, locale: "en" });
  return el ? renderToStaticMarkup(await resolveAsync(el)) : "";
};
// PageBreadcrumb is an async server component: render it to an element first.
async function resolveAsync(node: React.ReactElement): Promise<React.ReactElement> {
  const inner = (node.props as { children: React.ReactElement }).children;
  const type = inner.type as (p: unknown) => Promise<React.ReactElement>;
  return { ...node, props: { ...(node.props as object), children: await type(inner.props) } } as React.ReactElement;
}

beforeEach(() => getPageTrail.mockReset());

describe("sub-page breadcrumbs", () => {
  it("lead back through the parent pages to Home", async () => {
    getPageTrail.mockResolvedValue({ ancestors: [{ slug: "about", title: "About us" }], title: "Our team" });
    const out = await render("about/team");
    expect(out).toContain('href="/"');
    expect(out).toContain('href="/about"');
    expect(out).toMatch(/aria-current="page"[^>]*>Our team/);
  });

  it("are not shown on a top-level page", async () => {
    expect(await render("about")).toBe("");
    expect(getPageTrail).not.toHaveBeenCalled();
  });

  it("are not shown when a level above has no page of its own (older pages wrote the / by hand)", async () => {
    getPageTrail.mockResolvedValue({ ancestors: [], title: "Toolkits" });
    expect(await render("research-and-action/toolkits")).toBe("");
  });

  it("are not shown when the page's own title can't be found", async () => {
    getPageTrail.mockResolvedValue({ ancestors: [], title: null });
    expect(await render("about/team")).toBe("");
  });
});
