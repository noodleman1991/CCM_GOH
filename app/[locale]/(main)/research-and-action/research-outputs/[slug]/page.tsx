import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SafeCoverImage } from "@/components/content/safe-cover-image";
import { getTranslations } from "next-intl/server";
import { getResearchOutputBySlug } from "@/lib/content/outputs";
import { outputTypeLabel } from "@/lib/content/output-type";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar, Building, BookOpen, FolderOpen } from "lucide-react";
import type { PortableTextBlock } from "@portabletext/types";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { ReaderToc } from "@/components/reader/reader-toc";
import { ReaderFootnotes } from "@/components/reader/reader-footnotes";
import { extractFootnotes, extractToc } from "@/lib/portable-text-headings";
import { readerHref } from "@/lib/reader/resolve-path";
import { ReadingLayout } from "@/components/reading/reading-layout";
import { tidyExcerpt } from "@/lib/reading/reading-time";
import { BackLink } from "@/components/ui/back-link";
import { imageUrl } from "@/lib/content/images";
import { getLocalizedText } from "@/lib/case-study-utils";
import PortableTextRenderer from "@/components/portable-text-renderer";
import { CommentIsland } from "@/components/comments/comment-island";
import { RelatedContent } from "@/components/content/related-content";
import { ResearchOutputVersions } from "@/components/content/research-output-versions";
import { cn } from "@/lib/utils";
import { heading } from "@/lib/design-tokens";
import { sortedTags, normalizeTagColor } from "@/lib/tags";
import type { LocalizedString } from "@/types/case-study";
import { absoluteUrl } from "@/lib/seo/site-url";
import { ContentViewed } from "@/components/analytics/content-viewed";
import { contentBackendFor } from "@/lib/content/backend";
import { StaffEditLink } from "@/components/cms/staff-edit-link";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const ro = await getResearchOutputBySlug(slug);
  const t = await getTranslations({ locale, namespace: "researchOutputs" });
  if (!ro) return { title: t("metaNotFound") };
  const supportedLocale = locale as "en" | "es" | "fr" | "ar";
  const title = getLocalizedText(ro.title, supportedLocale, t("metaFallbackTitle"));
  const description = getLocalizedText(ro.excerpt, supportedLocale, "");
  return {
    title,
    description,
    openGraph: { title, description, type: "article", images: absoluteUrl(ro.image?.asset?.url) ? [absoluteUrl(ro.image?.asset?.url)!] : [] },
  };
}

export default async function ResearchOutputPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const ro = await getResearchOutputBySlug(slug);
  if (!ro) notFound();

  const supportedLocale = locale as "en" | "es" | "fr" | "ar";
  const t = await getTranslations("researchOutputs");
  const title = getLocalizedText(ro.title, supportedLocale, "Research Output");
  const excerpt = tidyExcerpt(getLocalizedText(ro.excerpt, supportedLocale, ""));
  const publishDate = ro.publishDate ? new Date(ro.publishDate) : null;
  const layout = (ro.layout as "story" | "feature" | "report") || "report";
  // Reads like the reader (2026-11-20): headings make an "On this page" menu,
  // footnotes are numbered and collected after the text.
  const body = (Array.isArray(ro.content) ? ro.content : []) as PortableTextBlock[];
  const toc = extractToc(body);
  const { footnotes, numberByKey } = extractFootnotes(body);
  const tReport = await getTranslations({ locale: supportedLocale, namespace: "reportSection" });
  const tTypes = await getTranslations({ locale: supportedLocale, namespace: "researchOutputSubmission.types" });
  type TypeKey = Parameters<typeof tTypes>[0];
  const typeLabel = ro.outputType ? outputTypeLabel(ro.outputType, (k) => (tTypes.has(k as TypeKey) ? tTypes(k as TypeKey) : null)) : null;
  const projects = ro.projects ?? [];

  return (
    <ReadingLayout
      wide={layout === "report"}
      toc={toc}
      data-layout={layout}
      after={
        <>
          {/* Related content + discussion */}
          <RelatedContent items={ro.relatedContent as never} locale={locale} heading={t("relatedContent")} />
          {ro._id && <CommentIsland targetType="researchOutput" targetId={ro._id} />}
        </>
      }
    >
      <StaffEditLink collection="researchOutputs" id={String(ro._id ?? "")} from={`/${locale}/research-and-action/research-outputs/${slug}`} />
      <ContentViewed kind="research_output" contentId={String(ro._id ?? "")} backend={contentBackendFor("outputs")} />
      <BackLink href="/research-and-action" label={t("backToResearch")} />

      {/* Header — feature archetype renders a bold navy panel. */}
      <div className={cn("space-y-4", layout === "feature" && "rounded-2xl bg-ccm-midnight p-8 text-white md:p-10")}>
        <div className="flex flex-wrap items-center gap-2">
          {typeLabel && (
            <Badge className="bg-ccm-sky/30 text-ccm-sea border-0">{typeLabel}</Badge>
          )}
          {ro.featured && <Badge className="bg-ccm-sky/30 text-ccm-sea border-0">{t("featured")}</Badge>}
        </div>

        <h1 dir="auto" className={cn("font-bold tracking-tight text-balance", heading("xl"), layout === "feature" ? "text-white" : "text-ccm-midnight")}>
          {title}
        </h1>

        {excerpt && (
          <p className={cn("text-lg md:text-xl text-pretty", layout === "feature" ? "text-white/80" : "text-muted-foreground")}>{excerpt}</p>
        )}

        <div className={cn("flex flex-wrap gap-4 text-sm", layout === "feature" ? "text-white/70" : "text-muted-foreground")}>
          {publishDate && (
            <div className="flex items-center gap-1">
              <Calendar className="size-4" />
              <span>{publishDate.toLocaleDateString(supportedLocale, { year: "numeric", month: "long" })}</span>
            </div>
          )}
          {(ro.organizations?.length ?? 0) > 0 && (
            <div className="flex items-center gap-1">
              <Building className="size-4" />
              <span>{ro.organizations!.map((o) => o.name).join(", ")}</span>
            </div>
          )}
        </div>

        {(ro.readerSlug || projects.length > 0) && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            {ro.readerSlug && (
              <Button asChild variant={layout === "feature" ? "secondary" : "default"}>
                <Link href={readerHref(ro.readerSlug)} className="gap-2">
                  <BookOpen className="size-4" aria-hidden />
                  {tReport("readOnline")}
                </Link>
              </Button>
            )}
            {projects.map((project) => (
              <Link
                key={project._id}
                href={`/projects/${project.slug}`}
                className={cn("flex items-center gap-1.5 text-sm underline-offset-4 hover:underline", layout === "feature" ? "text-white/80 hover:text-white" : "text-muted-foreground hover:text-ccm-sea")}
              >
                <FolderOpen className="size-4" aria-hidden />
                <bdi>{tReport("partOf", { project: getLocalizedText(project.name as LocalizedString | undefined, supportedLocale, project.slug) })}</bdi>
              </Link>
            ))}
          </div>
        )}

        {ro.tags && ro.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {sortedTags(ro.tags, supportedLocale).map((tag) => {
              const color = normalizeTagColor(tag.color);
              return (
                <Badge key={tag._id} variant="outline" style={{ borderColor: color, color }}>
                  {getLocalizedText(tag.label as LocalizedString | undefined, supportedLocale)}
                </Badge>
              );
            })}
          </div>
        )}
      </div>

      <Separator />

      {/* Cover image */}
      {ro.image?.asset?.url && (
        <SafeCoverImage src={imageUrl(ro.image, { width: 1200, height: 675 })} alt={ro.image.alt || title} />
      )}

      {/* Documents (version × language switcher) */}
      <ResearchOutputVersions versions={(ro.versions || []) as never} />

      {/* In-hub body, archetype-aware (Report = sticky "At a glance" sidebar). */}
      {ro.content && (
        layout === "report" ? (
          <div className="grid gap-8 lg:grid-cols-[1fr_280px] lg:items-start">
            <article className="min-w-0 text-base md:text-lg leading-relaxed">
              <PortableTextRenderer value={ro.content as never} locale={supportedLocale} isRTL={supportedLocale === "ar"} footnoteNumbers={numberByKey} />
              <ReaderFootnotes footnotes={footnotes} />
            </article>
            <aside className="rounded-xl border bg-muted/20 p-5 text-sm lg:sticky lg:top-24 lg:max-h-[calc(100dvh-8rem)] lg:overflow-y-auto">
              <h3 className="mb-3 font-heading font-semibold text-ccm-midnight">{t("atAGlance")}</h3>
              <dl className="space-y-2">
                {typeLabel && (
                  <div><dt className="text-muted-foreground">{t("type")}</dt><dd>{typeLabel}</dd></div>
                )}
                {publishDate && (
                  <div><dt className="text-muted-foreground">{t("published")}</dt><dd>{publishDate.getFullYear()}</dd></div>
                )}
                {ro.organizations && ro.organizations.length > 0 && (
                  <div><dt className="text-muted-foreground">{t("organizations")}</dt><dd>{ro.organizations.map((o) => o.name).join(", ")}</dd></div>
                )}
              </dl>
              {toc.length > 1 && (
                <div className="mt-5 hidden border-t pt-5 lg:block">
                  <ReaderToc items={toc} embedded />
                </div>
              )}
            </aside>
          </div>
        ) : (
          <article className="text-base md:text-lg leading-relaxed">
            <PortableTextRenderer value={ro.content as never} locale={supportedLocale} isRTL={supportedLocale === "ar"} footnoteNumbers={numberByKey} />
            <ReaderFootnotes footnotes={footnotes} />
          </article>
        )
      )}

    </ReadingLayout>
  );
}
