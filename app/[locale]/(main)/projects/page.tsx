import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getProjects } from "@/lib/content/projects";
import { ProjectCard } from "@/components/projects/project-card";
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb";
import type { Locale } from "@/lib/content/types";
import { stageLabel, yearsLabel } from "./labels";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "projects" });
  return { title: t("title"), description: t("intro") };
}

/** Every published project, by name (2026-11-20). */
export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const [projects, t] = await Promise.all([getProjects(locale as Locale), getTranslations({ locale, namespace: "projects" })]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 @content-sm/page:px-6 @content-lg/page:px-8 @content-lg/page:py-12">
      <PageBreadcrumb items={[{ label: t("title") }]} className="mb-6" />
      <header className="max-w-3xl">
        <h1 className="font-heading text-3xl font-bold text-balance text-ccm-midnight @content-md/page:text-4xl">{t("title")}</h1>
        <p className="mt-3 text-base leading-relaxed text-pretty text-muted-foreground @content-md/page:text-lg">{t("intro")}</p>
      </header>
      {projects.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-dashed border-border p-8 text-center text-muted-foreground">{t("empty")}</p>
      ) : (
        <ul className="mt-8 grid gap-5 @content-md/page:grid-cols-2 @content-xl/page:grid-cols-3">
          {projects.map((project) => (
            <li key={project.id} className="flex">
              <ProjectCard project={project} stage={stageLabel(t, project.stage)} years={yearsLabel(t, project.startDate, project.endDate)} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
