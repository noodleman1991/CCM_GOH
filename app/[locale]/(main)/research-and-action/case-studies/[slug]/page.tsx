import type { Metadata } from "next"
import { notFound } from 'next/navigation'
//import { getTranslations } from 'next-intl/server'
import { SafeCoverImage } from '@/components/content/safe-cover-image'
import { getCaseStudyBySlug } from '@/lib/content/case-studies'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Calendar, Clock, Users, MapPin } from 'lucide-react'
import { BackLink } from '@/components/ui/back-link'
import { Link } from '@/i18n/navigation'
import { imageUrl } from '@/lib/content/images'
import { caseStudyMapSrc } from '@/lib/maps/case-study-map'
import { JsonLd, articleJsonLd } from '@/lib/seo/json-ld'
import { getLocalizedText, formatCaseStudyDate, getPrimaryAuthor, getStudyLocationText } from '@/lib/case-study-utils'
import PortableTextRenderer from '@/components/portable-text-renderer'
import { CommentIsland } from '@/components/comments/comment-island'
import { RelatedContent } from '@/components/content/related-content'
import { getTranslations } from 'next-intl/server'
import { cn } from '@/lib/utils'
import { heading } from '@/lib/design-tokens'
import { sortedTags, normalizeTagColor } from '@/lib/tags'
import { siteUrl } from '@/lib/seo/site-url'
import { OriginalLanguageNote } from '@/components/case-studies/original-language-note'
import { ContentViewed } from "@/components/analytics/content-viewed";
import { contentBackendFor } from "@/lib/content/backend";
import { StaffEditLink } from "@/components/cms/staff-edit-link";
import { ReadingLayout } from "@/components/reading/reading-layout";
import { ReaderToc } from "@/components/reader/reader-toc";
import { extractToc } from "@/lib/portable-text-headings";
import { readingMinutes, tidyExcerpt } from "@/lib/reading/reading-time";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params
  const caseStudy = await getCaseStudyBySlug(slug)
  const t = await getTranslations({ locale, namespace: 'caseStudies' })

  if (!caseStudy) {
    return {
      title: t('metaNotFound')
    }
  }

  const supportedLocale = locale as 'en' | 'es' | 'fr' | 'ar'
  const title = getLocalizedText(caseStudy.title, supportedLocale, t('metaFallbackTitle'))
  const description = getLocalizedText(caseStudy.excerpt, supportedLocale, '')

  return {
    title: caseStudy.seoTitle || title,
    description: caseStudy.seoDescription || description,
    openGraph: {
      title: caseStudy.seoTitle || title,
      description: caseStudy.seoDescription || description,
      type: 'article',
      publishedTime: caseStudy.publishedAt,
      // Branded per-content card first (served by the sibling
      // opengraph-image route handler), the CMS photo as the fallback frame.
      images: [
        `${siteUrl()}/${locale}/research-and-action/case-studies/${slug}/og.png`,
        ...(caseStudy.image?.asset?.url ? [caseStudy.image.asset.url] : []),
      ]
    }
  }
}

export default async function CaseStudyPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params
  const caseStudy = await getCaseStudyBySlug(slug)

  if (!caseStudy) {
    notFound()
  }

  const supportedLocale = locale as 'en' | 'es' | 'fr' | 'ar'
  const t = await getTranslations('caseStudies')
  const title = getLocalizedText(caseStudy.title, supportedLocale, 'Case Study')
  const excerpt = tidyExcerpt(getLocalizedText(caseStudy.excerpt, supportedLocale, ''))
  // getPrimaryAuthor/getStudyLocationText are typed against the legacy
  // @/types/case-study shape (structurally the same data, different nominal
  // type — e.g. required vs optional fields); cast rather than widening
  // either type, matching the lived-experiences precedent.
  const primaryAuthor = getPrimaryAuthor(caseStudy as never)
  const locationText = getStudyLocationText(caseStudy as never)
  const publishDate = caseStudy.publishedAt ? new Date(caseStudy.publishedAt) : null

  // Detail layout archetype (WIREFRAMES §4.12). "story" = the centered reading
  // layout (default); "feature" leads with a bold split header; "report" adds a
  // sticky "At a glance" sidebar. All render the SAME content/blocks.
  const layout = (caseStudy.layout as 'story' | 'feature' | 'report') || 'story'
  // A long piece gets the reader's "On this page" outline and a reading time.
  const toc = extractToc(caseStudy.content as never)
  const minutes = readingMinutes(caseStudy.content)
  const projects = (caseStudy.projects ?? []).filter((p) => p.name)
  const period = caseStudy.studyPeriod
  const periodText = [period?.startDate, period?.endDate]
    .filter(Boolean)
    .map((d) => new Date(d as string).getFullYear())
    .join(' – ')

  return (
    <ReadingLayout
      wide={layout === 'report'}
      toc={toc}
      data-layout={layout}
      after={
        <>
          {/* Related content — content-type-aware strip (lived experiences, news…) */}
          <RelatedContent
            items={caseStudy.relatedContent as never}
            locale={locale}
            heading={t('relatedContent')}
          />
          {/* Discussion — lazy, ISR-safe island */}
          {caseStudy._id && (
            <CommentIsland targetType="caseStudy" targetId={caseStudy._id} />
          )}
        </>
      }
    >
      <StaffEditLink collection="caseStudies" id={String(caseStudy._id ?? "")} from={`/${locale}/research-and-action/case-studies/${slug}`} />
      <ContentViewed kind="case_study" contentId={String(caseStudy._id ?? "")} backend={contentBackendFor("case-studies")} />
      <JsonLd
        data={articleJsonLd({
          title,
          description: excerpt,
          url: `${siteUrl()}/${locale}/research-and-action/case-studies/${slug}`,
          image: caseStudy.image?.asset?.url ?? null,
          datePublished: caseStudy.publishedAt ?? null,
          authorName: primaryAuthor?.name ?? null,
          inLanguage: locale,
        })}
      />
      {/* Back link */}
      <BackLink href="/research-and-action/case-studies" label={t('backToCaseStudies')} />

      {/* Header — Feature archetype renders a bold navy title panel; Story/Report
          use the standard header. */}
      <div className={cn("space-y-4", layout === 'feature' && "rounded-2xl bg-ccm-midnight p-8 text-white md:p-10")}>
        {/* Featured badge */}
        {caseStudy.featured && (
          <Badge className="bg-[var(--color-ccm-sky)]/30 text-[var(--color-ccm-sea)] border-0">
            {t('featuredBadge')}
          </Badge>
        )}

        <h1 dir="auto" className={cn("font-bold tracking-tight text-balance", heading('xl'), layout === 'feature' ? "text-white" : "text-ccm-midnight")}>{title}</h1>

        {excerpt && (
          <p className={cn("text-lg md:text-xl text-pretty", layout === 'feature' ? "text-white/80" : "text-muted-foreground")}>{excerpt}</p>
        )}

        {/* Metadata */}
        <div className={cn("flex flex-wrap gap-4 text-sm", layout === 'feature' ? "text-white/70" : "text-muted-foreground")}>
          {publishDate && (
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>{formatCaseStudyDate(publishDate, supportedLocale)}</span>
            </div>
          )}

          {primaryAuthor && (
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>
                <bdi>{primaryAuthor.name}</bdi>
                {caseStudy.authors && caseStudy.authors.length > 1 && ` ${t('moreAuthors', { count: caseStudy.authors.length - 1 })}`}
              </span>
            </div>
          )}

          {locationText && (
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{locationText}</span>
            </div>
          )}

          {minutes > 0 && (
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{t('minRead', { minutes })}</span>
            </div>
          )}
        </div>

        {/* Tags — sorted + on-brand colours (L2 tag unification) */}
        {caseStudy.tags && caseStudy.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {sortedTags(caseStudy.tags, supportedLocale).map((tag) => {
              const color = normalizeTagColor(tag.color)
              return (
                <Badge key={tag._id} variant="outline" style={{ borderColor: color, color }}>
                  {getLocalizedText(tag.label, supportedLocale)}
                </Badge>
              )
            })}
          </div>
        )}
      </div>

      <Separator />

      {/* Featured Image — resilient to a missing/404 CMS asset. */}
      {caseStudy.image?.asset?.url && (
        <figure>
          <SafeCoverImage
            src={imageUrl(caseStudy.image, { width: 1200, height: 675 })}
            alt={caseStudy.image.alt || title}
          />
          {caseStudy.image.caption && (
            <figcaption className="text-sm text-muted-foreground mt-2 text-center italic">
              {caseStudy.image.caption}
            </figcaption>
          )}
        </figure>
      )}
      {/* No picture of its own: the study's place on the map. */}
      {!caseStudy.image?.asset?.url && <SafeCoverImage src={caseStudyMapSrc(locale, slug)} alt="" />}

      {/* Main Content — clean long-form article. The Report archetype pairs it
          with a sticky "At a glance" sidebar; Story/Feature center the column. */}
      {caseStudy.content && (
        layout === 'report' ? (
          <div className="grid gap-8 lg:grid-cols-[1fr_280px] lg:items-start">
            <article className="min-w-0 text-base md:text-lg leading-relaxed">
              <OriginalLanguageNote contentLanguage={caseStudy.contentLanguage as never} locale={supportedLocale} />
              <div lang={caseStudy.contentLanguage ?? supportedLocale}>
                <PortableTextRenderer value={caseStudy.content as never} locale={supportedLocale} isRTL={(caseStudy.contentLanguage ?? supportedLocale) === 'ar'} />
              </div>
            </article>
            <aside className="rounded-xl border bg-muted/20 p-5 text-sm lg:sticky lg:top-24 lg:max-h-[calc(100dvh-8rem)] lg:overflow-y-auto">
              <h3 className="mb-3 font-heading font-semibold text-ccm-midnight">{t('atAGlance')}</h3>
              <dl className="space-y-2">
                {publishDate && (
                  <div><dt className="text-muted-foreground">{t('published')}</dt><dd>{formatCaseStudyDate(publishDate, supportedLocale)}</dd></div>
                )}
                {primaryAuthor && (
                  <div><dt className="text-muted-foreground">{t('author')}</dt><dd>{primaryAuthor.name}</dd></div>
                )}
                {locationText && (
                  <div><dt className="text-muted-foreground">{t('location')}</dt><dd>{locationText}</dd></div>
                )}
                {caseStudy.organizations && caseStudy.organizations.length > 0 && (
                  <div><dt className="text-muted-foreground">{t('organizations')}</dt><dd>{caseStudy.organizations.map((o) => o.name).join(', ')}</dd></div>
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
            <OriginalLanguageNote contentLanguage={caseStudy.contentLanguage as never} locale={supportedLocale} />
            <div lang={caseStudy.contentLanguage ?? supportedLocale}>
              <PortableTextRenderer value={caseStudy.content as never} locale={supportedLocale} isRTL={(caseStudy.contentLanguage ?? supportedLocale) === 'ar'} />
            </div>
          </article>
        )
      )}

      {/* Closing notes — who wrote it, with whom, what it came out of and
          when the study ran: one quiet block, not a row of card bubbles. */}
      {((caseStudy.authors && caseStudy.authors.length > 0) ||
        (caseStudy.organizations && caseStudy.organizations.length > 0) ||
        projects.length > 0 || periodText) && (
        <section className="space-y-4 border-t border-border pt-5 text-start text-sm leading-relaxed text-muted-foreground">
          {((caseStudy.authors && caseStudy.authors.length > 0) ||
            (caseStudy.organizations && caseStudy.organizations.length > 0)) && (
            <div>
              <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider">{t('writtenBy')}</p>
              {caseStudy.authors && caseStudy.authors.length > 0 && (
                <p>
                  {caseStudy.authors.map((author, index) => (
                    <span key={index}>
                      {index > 0 && " · "}
                      <span className="font-bold text-foreground"><bdi>{author.name}</bdi></span>
                      {author.role && <span> ({author.role})</span>}
                      {author.affiliation?.name && <span>, <bdi>{author.affiliation.name}</bdi></span>}
                    </span>
                  ))}
                </p>
              )}
              {caseStudy.organizations && caseStudy.organizations.length > 0 && (
                <p className="mt-1">
                  {t('withOrgs')}{" "}
                  {caseStudy.organizations.map((org, i) => (
                    <span key={org._id}>
                      {i > 0 && " · "}
                      <bdi>{org.name}</bdi>
                    </span>
                  ))}
                </p>
              )}
            </div>
          )}
          {projects.length > 0 && (
            <div>
              <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider">{t('producedBy')}</p>
              <p>
                {projects.map((project, i) => (
                  <span key={project._id}>
                    {i > 0 && " · "}
                    {project.slug?.current ? (
                      <Link href={`/projects/${project.slug.current}`} className="font-bold text-ccm-sea underline-offset-4 hover:underline">
                        <bdi>{project.name}</bdi>
                      </Link>
                    ) : (
                      <bdi className="font-bold text-foreground">{project.name}</bdi>
                    )}
                  </span>
                ))}
              </p>
            </div>
          )}
          {periodText && (
            <div>
              <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider">{t('studyPeriod')}</p>
              <p className="text-foreground"><bdi>{periodText}</bdi></p>
            </div>
          )}
        </section>
      )}
    </ReadingLayout>
  )
}
