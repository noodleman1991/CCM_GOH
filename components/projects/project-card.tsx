import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { imageUrl } from "@/lib/content/images";
import { CCM } from "@/lib/ccm-colors";
import type { ProjectSummary } from "@/lib/content/projects";

/**
 * A project in the projects list — the feed cards' look: picture, a stage
 * line, the name and two or three lines of summary.
 */
export function ProjectCard({ project, stage, years }: { project: ProjectSummary; stage: string | null; years: string | null }) {
  const cover = project.cover ? imageUrl(project.cover, { width: 640 }) : "";
  const logo = !cover && project.logo ? imageUrl(project.logo, { width: 240 }) : "";
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex w-full flex-col overflow-hidden rounded-2xl bg-card shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-ccm-water)]"
    >
      <span className="relative block aspect-[16/10] overflow-hidden bg-gradient-to-br from-ccm-midnight to-ccm-sea">
        {cover ? (
          <Image src={cover} alt="" fill sizes="(max-width: 640px) 100vw, 360px" className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none" />
        ) : logo ? (
          <span className="absolute inset-0 m-auto block size-24 rounded-xl bg-white p-3">
            <span className="relative block size-full">
              <Image src={logo} alt="" fill sizes="96px" className="object-contain" />
            </span>
          </span>
        ) : null}
      </span>
      <span className="flex flex-1 flex-col gap-1.5 p-5">
        {(stage || years) && (
          <span className="flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-ccm-sea">
            <span className="size-2 rounded-full" style={{ background: CCM.gold }} aria-hidden />
            {[stage, years].filter(Boolean).join(" · ")}
          </span>
        )}
        <span className="font-heading text-lg font-semibold leading-snug text-balance text-ccm-midnight">
          <bdi>{project.name}</bdi>
        </span>
        {/* <bdi>: an English summary on an Arabic page keeps its full stop at its end. */}
        {project.summary && (
          <span className="text-[13.5px] leading-relaxed text-muted-foreground line-clamp-3">
            <bdi>{project.summary}</bdi>
          </span>
        )}
      </span>
    </Link>
  );
}
