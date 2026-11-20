import type { Metadata } from "next";
import type { ComponentProps } from "react";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import Blocks from "@/components/blocks";
import { ProjectFrame } from "@/components/projects/project-frame";
import { getProject, getProjectPage, type ProjectPageView, type ProjectView } from "@/lib/content/projects";
import { generatePageMetadata } from "@/lib/content/metadata";
import { getActor, getViewerUserId, isStaff } from "@/lib/authz";
import { pageEditHref, sectionEditHref } from "@/lib/cms/edit-links";
import { isRTL } from "@/i18n/i18n-helpers";
import type { Locale } from "@/lib/content/types";
import { stageLabel, yearsLabel } from "../../labels";

type Params = Promise<{ locale: string; slug: string; page?: string[] }>;

/** The project's own page (no `page`) or one of its pages (one segment); anything deeper is not found. */
async function load(slug: string, page: string[] | undefined, locale: Locale) {
  if (page && page.length > 1) return null;
  if (!page || page.length === 0) {
    const project = await getProject(slug, locale);
    return project ? { project, page: null as ProjectPageView | null, sections: project.sections } : null;
  }
  const found = await getProjectPage(slug, page[0], locale);
  return found ? { project: found.project as ProjectView, page: found.page, sections: found.page.sections } : null;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug, page } = await params;
  const loaded = await load(slug, page, locale as Locale);
  if (!loaded) notFound();
  const { project, page: sub } = loaded;
  const source = sub
    ? { meta_title: sub.meta_title || `${sub.title} · ${project.name}`, meta_description: sub.meta_description || project.summary, noindex: sub.noindex || project.noindex, ogImage: sub.ogImage ?? project.ogImage ?? project.cover }
    : { meta_title: project.meta_title || project.name, meta_description: project.meta_description || project.summary, noindex: project.noindex, ogImage: project.ogImage ?? project.cover };
  return generatePageMetadata({
    page: source as Parameters<typeof generatePageMetadata>[0]["page"],
    slug: sub ? `projects/${project.slug}/${sub.slug}` : `projects/${project.slug}`,
    locale,
  });
}

/** A project (2026-11-20): its header and menu of pages around the sections of the page being read. */
export default async function ProjectRoute({ params }: { params: Params }) {
  const { locale, slug, page } = await params;
  const loaded = await load(slug, page, locale as Locale);
  if (!loaded) notFound();
  const { project, page: sub, sections } = loaded;

  const [t, tNav, userId, actor] = await Promise.all([
    getTranslations({ locale, namespace: "projects" }),
    getTranslations({ locale, namespace: "navigation" }),
    getViewerUserId(),
    getActor(),
  ]);
  const canEdit = isStaff(actor);
  const tBlocks = canEdit ? await getTranslations({ locale, namespace: "blocks" }) : null;
  const adminBase = sub ? `/admin/collections/projectPages/${sub.id}` : `/admin/collections/projects/${project.id}`;
  const here = sub ? `/${locale}/projects/${project.slug}/${sub.slug}` : `/${locale}/projects/${project.slug}`;

  return (
    <div dir={isRTL(locale) ? "rtl" : "ltr"}>
      <ProjectFrame
        project={project}
        page={sub ? { slug: sub.slug, title: sub.title } : null}
        labels={{
          home: tNav("home"),
          projects: t("title"),
          kicker: t("kicker"),
          overview: t("overview"),
          menu: t("menu"),
          stage: stageLabel(t, project.stage),
          years: yearsLabel(t, project.startDate, project.endDate),
          lead: t("lead"),
          partners: t("partners"),
          website: t("website"),
        }}
      >
        <Blocks
          blocks={sections as ComponentProps<typeof Blocks>["blocks"]}
          locale={locale}
          userId={userId}
          context={{ projectId: project.id }}
          editHref={tBlocks ? (i) => sectionEditHref(adminBase, i, here) : undefined}
          editLabel={tBlocks ? tBlocks("editSection") : undefined}
          pageEdit={tBlocks ? { href: pageEditHref(adminBase, here), label: tBlocks("editPage") } : undefined}
        />
      </ProjectFrame>
    </div>
  );
}
