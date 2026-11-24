import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { ExternalLink, MapPin } from "lucide-react";
import { Link } from "@/i18n/navigation";
import ContentFeed from "@/components/blocks/content-feed";
import { getOrganization } from "@/lib/content/organizations";
import { getProjectsOfOrganization } from "@/lib/content/projects";
import { ProjectCard } from "@/components/projects/project-card";
import { stageLabel, yearsLabel } from "@/app/[locale]/(main)/projects/labels";
import { textDirection } from "@/lib/reading/text-direction";
import { imageUrl } from "@/lib/content/images";
import type { Locale } from "@/lib/content/types";
import { CONTAINER_WIDTH, SECTION_SPACING_Y } from "@/lib/design-tokens";

type Params = Promise<{ locale: string; slug: string }>;

const host = (url: string) => {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
};
const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 3)
    .map((w) => w[0])
    .join("") || name.slice(0, 2).toUpperCase();

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const org = await getOrganization(slug, locale as Locale);
  if (!org) return { title: "Not found", robots: { index: false } };
  const logo = org.logo ? imageUrl(org.logo, { width: 600 }) : null;
  return {
    title: org.name,
    description: org.description?.slice(0, 160) ?? undefined,
    openGraph: logo ? { images: [{ url: logo }] } : undefined,
  };
}

/**
 * An organisation on the hub (CMS project 2): who they are, the projects they
 * lead or partner on, and everything else on the hub linked to them. Partner
 * logos link here. With nothing linked yet the page says so in one line
 * instead of ending under the name.
 */
export default async function OrganizationPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  const org = await getOrganization(slug, locale as Locale);
  if (!org) notFound();
  const [t, tp, projects] = await Promise.all([
    getTranslations({ locale, namespace: "organization" }),
    getTranslations({ locale, namespace: "projects" }),
    getProjectsOfOrganization(org.id, locale as Locale),
  ]);
  const logo = org.logo ? imageUrl(org.logo, { width: 320 }) : null;
  // "Other" is what an organisation named in a submission starts as: it says nothing, so it isn't shown.
  const kind = org.type && org.type !== "other" ? t(`type.${org.type}`) : null;
  const meta = [org.acronym, kind].filter(Boolean).join(" · ");
  const section = `mx-auto px-4 @content-sm/page:px-6 @content-lg/page:px-8 ${CONTAINER_WIDTH.default} ${SECTION_SPACING_Y.md}`;

  return (
    <div>
      <section className={section}>
        <div className="flex flex-col gap-6 @content-sm/page:flex-row @content-sm/page:items-center">
          {logo ? (
            <Image src={logo} alt={org.name} width={160} height={96} className="h-24 w-auto max-w-40 object-contain" />
          ) : (
            <span className="flex size-24 flex-none items-center justify-center rounded-2xl bg-ccm-sky/15 font-heading text-3xl font-bold text-ccm-midnight" aria-hidden>
              {initials(org.name)}
            </span>
          )}
          <div className="min-w-0 space-y-2">
            <h1 className="font-heading text-3xl font-bold text-ccm-midnight @content-md/page:text-4xl">
              <bdi>{org.name}</bdi>
            </h1>
            {meta && <p className="text-sm font-semibold uppercase tracking-wider text-ccm-water">{meta}</p>}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ccm-midnight/80">
              {org.place && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="size-4" aria-hidden />
                  <bdi>{org.place}</bdi>
                </span>
              )}
              {org.community && (
                <Link href={`/communities/${org.community.slug}`} className="inline-flex min-h-11 items-center font-bold text-ccm-sea underline-offset-2 hover:underline">
                  {org.community.name}
                </Link>
              )}
              {org.website && (
                <a href={org.website} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 font-bold text-ccm-sea underline-offset-2 hover:underline">
                  {host(org.website)}
                  <ExternalLink className="size-4" aria-hidden />
                  <span className="sr-only">{t("opensNewTab")}</span>
                </a>
              )}
            </div>
          </div>
        </div>
        {org.description && (
          <p dir={textDirection(org.description)} className="mt-6 max-w-prose text-start text-lg text-ccm-midnight/85">
            {org.description}
          </p>
        )}
      </section>

      {projects.length > 0 && (
        <section className={section}>
          <h2 className="mb-4 font-heading text-xl font-bold text-ccm-midnight @content-sm/page:text-2xl">{t("projects")}</h2>
          <ul className="grid gap-5 @content-md/page:grid-cols-2 @content-xl/page:grid-cols-3">
            {projects.map((project) => (
              <li key={project.id} className="flex">
                <ProjectCard
                  project={project}
                  stage={[project.leads ? t("leads") : t("partner"), stageLabel(tp, project.stage)].filter(Boolean).join(" · ")}
                  years={yearsLabel(tp, project.startDate, project.endDate)}
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      <ContentFeed
        locale={locale}
        settings={{
          heading: t("onTheHub"),
          kinds: ["caseStudies", "newsPosts", "researchOutputs", "livedExperiences", "agendas"],
          filters: { organizationIds: [org.id] },
          count: 12,
          layout: "grid",
          viewAll: { show: false },
        }}
        whenEmpty={
          projects.length === 0 ? (
            <section className={section}>
              <p className="rounded-2xl border border-dashed border-border p-8 text-center text-muted-foreground">
                {t("nothingYet", { name: org.name })}
              </p>
            </section>
          ) : null
        }
      />
    </div>
  );
}
