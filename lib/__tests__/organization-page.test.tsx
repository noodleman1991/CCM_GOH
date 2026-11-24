// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
vi.mock("server-only", () => ({}));
vi.mock("next/navigation", () => ({ notFound: () => { throw new Error("NEXT_NOT_FOUND"); } }));
vi.mock("next-intl/server", () => ({ getTranslations: async () => Object.assign((k: string) => `t:${k}`, { has: () => true }) }));
vi.mock("@/i18n/navigation", () => ({ Link: ({ href, children }: { href: string; children: ReactNode }) => <a href={href}>{children}</a> }));
const getOrganization = vi.fn();
vi.mock("@/lib/content/organizations", () => ({ getOrganization: (s: string, l: string) => getOrganization(s, l) }));
const getProjectsOfOrganization = vi.fn();
vi.mock("@/lib/content/projects", () => ({ getProjectsOfOrganization: (id: string, l: string) => getProjectsOfOrganization(id, l) }));
vi.mock("@/components/projects/project-card", () => ({
  ProjectCard: ({ project, stage }: { project: { name: string }; stage: string }) => <div data-testid="project">{`${project.name}|${stage}`}</div>,
}));
// The feed shows what's linked; this stand-in plays an empty one, so the page's own fallback shows.
vi.mock("@/components/blocks/content-feed", () => ({
  default: ({ settings, whenEmpty }: { settings: { filters: { organizationIds: string[] } }; whenEmpty?: ReactNode }) => (
    <>
      <div data-testid="feed">{settings.filters.organizationIds.join(",")}</div>
      {whenEmpty}
    </>
  ),
}));
import OrganizationPage from "@/app/[locale]/(main)/organizations/[slug]/page";

afterEach(cleanup);
const org = { id: "o1", name: "Wellcome", acronym: null, type: "foundation", website: "https://wellcome.org", description: "A charity", logo: null, place: "London", community: null };

const project = { id: "p1", slug: "coast", name: "Coastal study", summary: null, stage: "active", startDate: null, endDate: null, logo: null, cover: null };

describe("organisation page", () => {
  it("shows the organisation and a feed of what's linked to it", async () => {
    getOrganization.mockResolvedValue(org);
    getProjectsOfOrganization.mockResolvedValue([]);
    render(await OrganizationPage({ params: Promise.resolve({ locale: "en", slug: "wellcome" }) }));
    expect(screen.getByRole("heading", { level: 1, name: "Wellcome" })).toBeTruthy();
    expect(screen.getByRole("link", { name: /wellcome\.org/ }).getAttribute("href")).toBe("https://wellcome.org");
    expect(screen.getByTestId("feed").textContent).toBe("o1");
    expect(screen.getByText("A charity")).toBeTruthy();
    expect(screen.getByText(/t:type\.foundation/)).toBeTruthy();
  });
  it("lists the projects it leads or partners on, saying which", async () => {
    getOrganization.mockResolvedValue(org);
    getProjectsOfOrganization.mockResolvedValue([{ ...project, leads: true }, { ...project, id: "p2", name: "Youth agenda", leads: false }]);
    render(await OrganizationPage({ params: Promise.resolve({ locale: "en", slug: "wellcome" }) }));
    expect(getProjectsOfOrganization).toHaveBeenCalledWith("o1", "en");
    expect(screen.getByRole("heading", { level: 2, name: "t:projects" })).toBeTruthy();
    expect(screen.getAllByTestId("project").map((p) => p.textContent)).toEqual(["Coastal study|t:leads · t:stage.active", "Youth agenda|t:partner · t:stage.active"]);
    expect(screen.queryByText("t:nothingYet")).toBeNull();
  });
  it("says so when nothing is linked yet, and doesn't show the empty 'Other' type", async () => {
    getOrganization.mockResolvedValue({ ...org, type: "other" });
    getProjectsOfOrganization.mockResolvedValue([]);
    render(await OrganizationPage({ params: Promise.resolve({ locale: "en", slug: "wellcome" }) }));
    expect(screen.getByText("t:nothingYet")).toBeTruthy();
    expect(screen.queryByText(/t:type\.other/)).toBeNull();
  });
  it("404s when the organisation is hidden or missing", async () => {
    getOrganization.mockResolvedValue(null);
    await expect(OrganizationPage({ params: Promise.resolve({ locale: "en", slug: "x" }) })).rejects.toThrow("NEXT_NOT_FOUND");
  });
});
