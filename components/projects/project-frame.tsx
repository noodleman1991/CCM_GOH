import Image from "next/image";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { Blob } from "@/components/ui/blob";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { ProjectMenu } from "@/components/projects/project-menu";
import { imageUrl } from "@/lib/content/images";
import { CCM } from "@/lib/ccm-colors";
import { cn } from "@/lib/utils";
import type { ProjectOrganization, ProjectView } from "@/lib/content/projects";

export interface ProjectFrameLabels {
  home: string;
  projects: string;
  kicker: string;
  overview: string;
  menu: string;
  /** The project's stage in the reader's language, or null to show none. */
  stage: string | null;
  /** "2023–2025", "Since 2024"… or null. */
  years: string | null;
  lead: string;
  partners: string;
  website: string;
}

/** The years a project ran, from its dates (the route words them). */
export function yearsOf(startDate: string | null, endDate: string | null): { start: number | null; end: number | null } {
  const year = (d: string | null) => {
    if (!d) return null;
    const y = new Date(d).getUTCFullYear();
    return Number.isFinite(y) ? y : null;
  };
  return { start: year(startDate), end: year(endDate) };
}

type ImageLike = { alt?: string | null } | null;

function OrgName({ org }: { org: ProjectOrganization }) {
  return org.slug ? (
    <Link href={`/organizations/${org.slug}`} className="font-semibold text-white underline-offset-4 hover:underline">
      <bdi>{org.name}</bdi>
    </Link>
  ) : (
    <bdi className="font-semibold text-white">{org.name}</bdi>
  );
}

/**
 * Everything around a project's sections: breadcrumbs, the project's header
 * and its menu of pages. On the project's own page the header also carries
 * its summary and cover picture; on its other pages it stays compact, with
 * the project's name leading back.
 */
export function ProjectFrame({
  project,
  page,
  labels,
  children,
}: {
  project: ProjectView;
  /** The sub-page being read, or null on the project's own page. */
  page: { slug: string; title: string } | null;
  labels: ProjectFrameLabels;
  children: ReactNode;
}) {
  const overview = page === null;
  const coverSrc = overview && project.cover ? imageUrl(project.cover, { width: 1100 }) : "";
  const logoSrc = project.logo ? imageUrl(project.logo, { width: 160 }) : "";
  const projectHref = `/projects/${project.slug}`;

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-ccm-midnight via-ccm-midnight to-ccm-sea text-white">
        <Blob className="pointer-events-none absolute -top-16 -end-16 w-72 opacity-15" />
        <Blob className="pointer-events-none absolute -bottom-24 -start-10 w-80 opacity-10" />
        <div className={cn("relative z-10 mx-auto max-w-6xl px-4 @content-sm/page:px-6 @content-lg/page:px-8", overview ? "py-8 @content-lg/page:py-12" : "py-6 @content-lg/page:py-8")}>
          <Breadcrumb className="mb-5 [&_a]:text-ccm-sky [&_a:hover]:text-white [&_li]:text-ccm-sky/80 [&_[aria-current=page]]:text-white">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/">{labels.home}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/projects">{labels.projects}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                {overview ? (
                  <BreadcrumbPage>
                    <bdi>{project.name}</bdi>
                  </BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link href={projectHref}>
                      <bdi>{project.name}</bdi>
                    </Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {page && (
                <>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>
                      <bdi>{page.title}</bdi>
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                </>
              )}
            </BreadcrumbList>
          </Breadcrumb>

          <div className={cn("grid gap-8", coverSrc && "@content-lg/page:grid-cols-[1.25fr_1fr] @content-lg/page:items-center")}>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                {logoSrc && (
                  <span className="relative block size-10 shrink-0 overflow-hidden rounded-lg bg-white p-1">
                    <Image src={logoSrc} alt="" fill sizes="40px" className="object-contain" />
                  </span>
                )}
                {overview ? (
                  <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: CCM.gold }}>
                    <span className="h-0.5 w-6 rounded-full" style={{ background: CCM.gold }} aria-hidden />
                    {labels.kicker}
                  </p>
                ) : (
                  <Link href={projectHref} className="text-sm font-bold text-ccm-sky underline-offset-4 hover:text-white hover:underline">
                    <bdi>{project.name}</bdi>
                  </Link>
                )}
                {labels.stage && (
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-bold text-white">{labels.stage}</span>
                )}
              </div>

              <h1
                className={cn(
                  "mt-3 max-w-3xl font-heading font-bold text-balance text-white",
                  overview ? "text-3xl @content-md/page:text-4xl @content-xl/page:text-5xl" : "text-2xl @content-md/page:text-3xl @content-xl/page:text-4xl",
                )}
              >
                <bdi>{page ? page.title : project.name}</bdi>
              </h1>

              {overview && project.summary && (
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-pretty text-ccm-sky @content-md/page:text-lg">
                  <bdi>{project.summary}</bdi>
                </p>
              )}

              {overview && (labels.years || project.leadOrganization || project.partners.length > 0 || project.website) && (
                <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
                  {labels.years && (
                    <div className="border-s-2 ps-3" style={{ borderColor: CCM.gold }}>
                      <dd className="font-heading text-lg font-bold tabular-nums text-white">{labels.years}</dd>
                    </div>
                  )}
                  {project.leadOrganization && (
                    <div className="border-s-2 ps-3" style={{ borderColor: CCM.gold }}>
                      <dt className="text-xs font-bold uppercase tracking-wider text-ccm-sky/80">{labels.lead}</dt>
                      <dd className="mt-0.5">
                        <OrgName org={project.leadOrganization} />
                      </dd>
                    </div>
                  )}
                  {project.partners.length > 0 && (
                    <div className="border-s-2 ps-3" style={{ borderColor: CCM.gold }}>
                      <dt className="text-xs font-bold uppercase tracking-wider text-ccm-sky/80">{labels.partners}</dt>
                      <dd className="mt-0.5 flex flex-wrap gap-x-2">
                        {project.partners.map((org, i) => (
                          <span key={`${org.name}-${i}`}>
                            <OrgName org={org} />
                            {i < project.partners.length - 1 && <span className="text-ccm-sky/80">,</span>}
                          </span>
                        ))}
                      </dd>
                    </div>
                  )}
                  {project.website && (
                    <div className="flex items-end">
                      <a
                        href={project.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center rounded-full border border-white/40 px-5 text-sm font-bold text-white transition-colors hover:bg-white/10"
                      >
                        {labels.website}
                      </a>
                    </div>
                  )}
                </dl>
              )}
            </div>

            {coverSrc && (
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white/10 shadow-xl">
                <Image
                  src={coverSrc}
                  alt={(project.cover as ImageLike)?.alt ?? ""}
                  fill
                  sizes="(max-width: 960px) 90vw, 440px"
                  className="object-cover"
                  priority
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <ProjectMenu projectSlug={project.slug} items={project.menu} current={page?.slug ?? null} overviewLabel={labels.overview} label={labels.menu} />

      {children}
    </div>
  );
}
