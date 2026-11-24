import "server-only";
import { activeBackend } from "@/lib/content/internal/backend";
import { safe } from "@/lib/content/internal/safe";
import {
  findProject,
  findProjectPage,
  listProjects,
  listProjectsOfOrganization,
  projectPaths,
  type OrganizationProject,
  type ProjectMenuItem,
  type ProjectOrganization,
  type ProjectPageView,
  type ProjectSummary,
  type ProjectView,
} from "@/lib/content/internal/payload/projects";
import type { Locale } from "@/lib/content/types";

export type { OrganizationProject, ProjectMenuItem, ProjectOrganization, ProjectPageView, ProjectSummary, ProjectView };

/** A project's own page (/projects/<slug>). Payload only — there is no Sanity version. */
export async function getProject(slug: string, locale: Locale): Promise<(ProjectView & { sections: unknown[] }) | null> {
  if (activeBackend() !== "payload") return null;
  return safe("project", null, () => findProject(slug, locale));
}

/** A page inside a project (/projects/<slug>/<page>), with its project. */
export async function getProjectPage(
  projectSlug: string,
  pageSlug: string,
  locale: Locale,
): Promise<{ project: ProjectView; page: ProjectPageView } | null> {
  if (activeBackend() !== "payload") return null;
  return safe("project-page", null, () => findProjectPage(projectSlug, pageSlug, locale));
}

/** Published projects by name, for the projects list; [] when none or on Sanity. */
export async function getProjects(locale: Locale): Promise<ProjectSummary[]> {
  if (activeBackend() !== "payload") return [];
  return safe("projects", [], () => listProjects(locale));
}

/** Published projects an organisation leads or partners on, the ones it leads first; [] when none or on Sanity. */
export async function getProjectsOfOrganization(organizationId: string, locale: Locale): Promise<OrganizationProject[]> {
  if (activeBackend() !== "payload") return [];
  return safe("organization-projects", [], () => listProjectsOfOrganization(organizationId, locale));
}

/** Every published project and page address, for the sitemap. */
export async function getProjectPaths(): Promise<{ slug: string; pages: string[] }[]> {
  if (activeBackend() !== "payload") return [];
  return safe("project-paths", [], () => projectPaths());
}
