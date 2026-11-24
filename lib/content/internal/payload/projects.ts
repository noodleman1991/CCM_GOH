import "server-only";
import { query, queryPreviewable } from "@/lib/content/internal/payload-source";
import { collapseLocales } from "@/lib/content/internal/localize";
import { pageBlocks } from "@/lib/content/internal/payload/blocks";
import { imageGroup } from "@/lib/content/internal/image-shape";
import type { Locale } from "@/lib/content/types";

/**
 * Projects as pages (2026-11-20): a project's own page at /projects/<slug>
 * and its sub-pages at /projects/<slug>/<page>. Payload only.
 *
 * Read at `locale: "all"` and collapsed here (English fallback per field),
 * like `pages.ts`, so a sub-page with a section translated only in English
 * still shows it. Both read through `queryPreviewable`, so live preview shows
 * drafts; outside preview the source layer narrows to published rows.
 */

type Row = Record<string, unknown>;

export interface ProjectSummary {
  id: string;
  slug: string;
  name: string;
  summary: string | null;
  stage: string | null;
  startDate: string | null;
  endDate: string | null;
  logo: unknown;
  cover: unknown;
}

/** One entry of the project's menu; `slug: null` is the project's own page, `label: null` means "Overview". */
export interface ProjectMenuItem {
  slug: string | null;
  label: string | null;
}

export interface ProjectOrganization {
  name: string;
  /** Only when the organisation has a public page. */
  slug: string | null;
  logo: unknown;
}

export interface ProjectView extends ProjectSummary {
  leadOrganization: ProjectOrganization | null;
  partners: ProjectOrganization[];
  website: string | null;
  regions: string[];
  menu: ProjectMenuItem[];
  meta_title: string | null;
  meta_description: string | null;
  noindex: boolean;
  ogImage: unknown;
}

export interface ProjectPageView {
  id: string;
  slug: string;
  title: string;
  sections: unknown[];
  meta_title: string | null;
  meta_description: string | null;
  noindex: boolean;
  ogImage: unknown;
}

const isRow = (v: unknown): v is Row => typeof v === "object" && v !== null && !Array.isArray(v);
const text = (v: unknown): string | null => (typeof v === "string" && v.trim().length > 0 ? v : null);
const inLocale = (v: unknown, locale: Locale): string | null => text(collapseLocales(v, locale));
const idOf = (v: unknown): string | null => (isRow(v) ? (v.id != null ? String(v.id) : null) : v != null ? String(v) : null);
const image = (group: unknown, locale: Locale) =>
  imageGroup(collapseLocales(group, locale), { asset: ["_id", "url", "dimensions"], keys: ["alt"] }) ?? null;

/** The shared Sections list, or this language's own when the project keeps one per language. */
function sectionList(record: Row, locale: Locale): unknown[] {
  let list: unknown = record.sections;
  if (record.layoutPerLanguage === true && isRow(record.sectionsByLanguage)) {
    const own = record.sectionsByLanguage[locale];
    list = Array.isArray(own) && own.length > 0 ? own : record.sectionsByLanguage.en;
  }
  return Array.isArray(list) ? list : [];
}

const sectionsOf = (record: Row, locale: Locale): unknown[] => pageBlocks(collapseLocales(sectionList(record, locale), locale)) ?? [];

function organization(value: unknown, locale: Locale): ProjectOrganization | null {
  if (!isRow(value)) return null;
  const name = inLocale(value.name, locale);
  if (!name) return null;
  return { name, slug: value.showOnSite === false ? null : text(value.slug), logo: image(value.logo, locale) };
}

function summary(record: Row, locale: Locale): ProjectSummary {
  return {
    id: String(record.id),
    slug: String(record.slug ?? ""),
    name: inLocale(record.name, locale) ?? "",
    summary: inLocale(record.description, locale),
    stage: text(record.stage),
    startDate: text(record.startDate),
    endDate: text(record.endDate),
    logo: image(record.logo, locale),
    cover: image(record.coverImage, locale),
  };
}

const meta = (record: Row, locale: Locale) => ({
  meta_title: inLocale(record.meta_title, locale),
  meta_description: inLocale(record.meta_description, locale),
  noindex: record.noindex === true,
  ogImage: image(record.ogImage, locale),
});

const PROJECT_SELECT = {
  slug: true,
  name: true,
  description: true,
  stage: true,
  startDate: true,
  endDate: true,
  logo: true,
  coverImage: true,
  regions: true,
  website: true,
  leadOrganization: true,
  partnerOrganizations: true,
  layoutPerLanguage: true,
  sections: true,
  sectionsByLanguage: true,
  meta_title: true,
  meta_description: true,
  noindex: true,
  ogImage: true,
} as const;

async function projectRecord(slug: string): Promise<Row | null> {
  const result = await queryPreviewable<{ docs?: Row[] }>({
    type: "find",
    collection: "projects",
    where: { slug: { equals: slug } },
    locale: "all",
    // Sections reach referenced documents and their pictures (same depth as site pages).
    depth: 3,
    select: PROJECT_SELECT,
    limit: 1,
    pagination: false,
  });
  return result?.docs?.[0] ?? null;
}

/** The project's menu: its own page, then its pages in the editor's order, without hidden ones. */
async function menuOf(projectId: string, locale: Locale): Promise<ProjectMenuItem[]> {
  const result = await queryPreviewable<{ docs?: Row[] }>({
    type: "find",
    collection: "projectPages",
    where: { project: { equals: projectId } },
    // The order the editor drags in the project's "Pages in this project" tab.
    sort: "_projectPages_pages_order",
    locale: "all",
    depth: 0,
    select: { slug: true, title: true, menuLabel: true, showInMenu: true },
    limit: 50,
    pagination: false,
  });
  const pages = (result?.docs ?? []).flatMap((doc): ProjectMenuItem[] => {
    const slug = text(doc.slug);
    if (!slug || doc.showInMenu === false) return [];
    const label = inLocale(doc.menuLabel, locale) ?? inLocale(doc.title, locale);
    return label ? [{ slug, label }] : [];
  });
  return [{ slug: null, label: null }, ...pages];
}

async function view(record: Row, locale: Locale): Promise<ProjectView> {
  return {
    ...summary(record, locale),
    leadOrganization: organization(record.leadOrganization, locale),
    partners: (Array.isArray(record.partnerOrganizations) ? record.partnerOrganizations : [])
      .map((org) => organization(org, locale))
      .filter((org): org is ProjectOrganization => org !== null),
    website: text(record.website),
    regions: (Array.isArray(record.regions) ? record.regions : []).filter((r): r is string => typeof r === "string"),
    menu: await menuOf(String(record.id), locale),
    ...meta(record, locale),
  };
}

/** A project's own page, or null when it doesn't exist or isn't published. */
export async function findProject(slug: string, locale: Locale): Promise<(ProjectView & { sections: unknown[] }) | null> {
  const record = await projectRecord(slug);
  if (!record) return null;
  return { ...(await view(record, locale)), sections: sectionsOf(record, locale) };
}

/** A page inside a project, with its project (for the menu and breadcrumbs); null when either is missing or unpublished. */
export async function findProjectPage(
  projectSlug: string,
  pageSlug: string,
  locale: Locale,
): Promise<{ project: ProjectView; page: ProjectPageView } | null> {
  const record = await projectRecord(projectSlug);
  if (!record) return null;
  const result = await queryPreviewable<{ docs?: Row[] }>({
    type: "find",
    collection: "projectPages",
    where: { and: [{ project: { equals: String(record.id) } }, { slug: { equals: pageSlug } }] },
    locale: "all",
    depth: 3,
    limit: 1,
    pagination: false,
  });
  const page = result?.docs?.[0];
  if (!page) return null;
  return {
    project: await view(record, locale),
    page: {
      id: String(page.id),
      slug: String(page.slug ?? pageSlug),
      title: inLocale(page.title, locale) ?? "",
      sections: sectionsOf(page, locale),
      ...meta(page, locale),
    },
  };
}

/** Published projects, by name — for the projects list. */
export async function listProjects(locale: Locale): Promise<ProjectSummary[]> {
  const result = await query<{ docs?: Row[] }>({
    type: "find",
    collection: "projects",
    sort: "name",
    locale,
    depth: 1,
    select: { slug: true, name: true, description: true, stage: true, startDate: true, endDate: true, logo: true, coverImage: true },
    limit: 200,
    pagination: false,
  });
  return (result?.docs ?? []).map((doc) => summary(doc, locale)).filter((p) => p.slug && p.name);
}

/** A project an organisation takes part in, and whether it leads it. */
export interface OrganizationProject extends ProjectSummary {
  leads: boolean;
}

/** Published projects an organisation leads or partners on — the ones it leads first, then by name. */
export async function listProjectsOfOrganization(organizationId: string, locale: Locale): Promise<OrganizationProject[]> {
  const result = await query<{ docs?: Row[] }>({
    type: "find",
    collection: "projects",
    where: { or: [{ leadOrganization: { equals: organizationId } }, { partnerOrganizations: { in: [organizationId] } }] },
    sort: "name",
    locale,
    depth: 1,
    select: { slug: true, name: true, description: true, stage: true, startDate: true, endDate: true, logo: true, coverImage: true, leadOrganization: true },
    limit: 50,
    pagination: false,
  });
  return (result?.docs ?? [])
    .map((doc) => ({ ...summary(doc, locale), leads: idOf(doc.leadOrganization) === organizationId }))
    .filter((p) => p.slug && p.name)
    .sort((a, b) => Number(b.leads) - Number(a.leads));
}

/** Every published project's address and its published pages' addresses — for the sitemap. */
export async function projectPaths(): Promise<{ slug: string; pages: string[] }[]> {
  const [projects, pages] = await Promise.all([
    query<{ docs?: Row[] }>({ type: "find", collection: "projects", depth: 0, select: { slug: true }, limit: 500, pagination: false }),
    query<{ docs?: Row[] }>({ type: "find", collection: "projectPages", depth: 0, select: { slug: true, project: true }, limit: 2000, pagination: false }),
  ]);
  return (projects?.docs ?? []).flatMap((project) => {
    const slug = text(project.slug);
    if (!slug) return [];
    const id = String(project.id);
    return [{ slug, pages: (pages?.docs ?? []).filter((p) => idOf(p.project) === id).flatMap((p) => (text(p.slug) ? [String(p.slug)] : [])) }];
  });
}
