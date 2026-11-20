import { MetadataRoute } from "next";
import { getSitemapEntries } from "@/lib/content/system";
import { getProjectPaths } from "@/lib/content/projects";

const LOCALES = ["en", "es", "fr", "ar"] as const;
const BASE = process.env.NEXT_PUBLIC_SITE_URL || "https://connectingclimateminds.org";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [cmsEntries, projects] = await Promise.all([getSitemapEntries(), getProjectPaths()]);

  // Static top-level public routes per locale. Weekly-changing index/landing
  // pages; legal pages change rarely (monthly, lower priority).
  const WEEKLY_PATHS = [
    "",
    "/news",
    "/events",
    "/lived-experiences",
    "/collaborate",
    "/reader",
    "/projects",
    "/research-and-action/case-studies",
    "/research-and-action/global-agenda",
    "/research-and-action/regional-agendas",
    "/research-and-action/community-agendas",
    "/research-and-action/toolkits",
    "/research-and-action/impact-reports",
  ];
  const MONTHLY_PATHS = ["/legal/terms", "/legal/privacy"];

  const staticRoutes: MetadataRoute.Sitemap = LOCALES.flatMap((locale) => [
    ...WEEKLY_PATHS.map((p) => ({
      url: `${BASE}/${locale}${p}`,
      changeFrequency: "weekly" as const,
      priority: p === "" ? 1 : 0.6,
    })),
    ...MONTHLY_PATHS.map((p) => ({
      url: `${BASE}/${locale}${p}`,
      changeFrequency: "monthly" as const,
      priority: 0.3,
    })),
  ]);

  // Each project's page and its pages (2026-11-20).
  const projectRoutes: MetadataRoute.Sitemap = LOCALES.flatMap((locale) =>
    projects.flatMap((project) => [
      { url: `${BASE}/${locale}/projects/${project.slug}`, changeFrequency: "weekly" as const, priority: 0.6 },
      ...project.pages.map((page) => ({
        url: `${BASE}/${locale}/projects/${project.slug}/${page}`,
        changeFrequency: "weekly" as const,
        priority: 0.5,
      })),
    ]),
  );

  return [...staticRoutes, ...projectRoutes, ...(cmsEntries as unknown as MetadataRoute.Sitemap)];
  // NOTE: gated regional news/blog sections (Track 6) are intentionally excluded.
}
