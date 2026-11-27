import type { Metadata } from "next"
import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Calendar, Clock, User, MapPin, Star, ArrowUpRight } from 'lucide-react'
import { BackLink } from '@/components/ui/back-link'
import { SectionHeader } from '@/components/ui/section-header'
import { CARD_ASPECT, CARD_ASPECT_SOURCE } from '@/lib/design-tokens'
import { cn } from '@/lib/utils'
import { imageUrl } from '@/lib/content/images'
import { getLocalizedValue } from '@/i18n/i18n-helpers'
import { formatNewsDate } from '@/lib/news-utils'
import PortableTextRenderer from '@/components/portable-text-renderer'
import { softBreaksToParagraphs } from '@/lib/content/soft-breaks-to-paragraphs'
import { getNewsPostBySlug, getRelatedNews } from '@/lib/content/news'
import { CommentIsland } from '@/components/comments/comment-island'
import { JsonLd, articleJsonLd } from '@/lib/seo/json-ld'
import { FollowButton } from "@/components/follow/follow-button";
import { absoluteUrl, siteUrl } from "@/lib/seo/site-url"
import { ContentViewed } from "@/components/analytics/content-viewed";
import { contentBackendFor } from "@/lib/content/backend";
import { StaffEditLink } from "@/components/cms/staff-edit-link";
import { SafeCoverImage } from "@/components/content/safe-cover-image";
import { ReadingLayout } from "@/components/reading/reading-layout";
import { extractToc } from "@/lib/portable-text-headings";
import { readingMinutes, tidyExcerpt } from "@/lib/reading/reading-time";
import { textDirection } from "@/lib/reading/text-direction";
import { sortedTags, normalizeTagColor } from "@/lib/tags";

// Generate static params for all news posts
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  const newsPost = await getNewsPostBySlug(slug)
  const t = await getTranslations({ locale, namespace: 'news' })

  if (!newsPost) {
    return {
      title: t('metaNotFound'),
    }
  }

  const supportedLocale = locale as 'en' | 'es' | 'fr' | 'ar'
  const title = getLocalizedValue(newsPost.title, supportedLocale) || t('title')
  const description = getLocalizedValue(newsPost.excerpt, supportedLocale) || ''
  // Crawlers fetch this directly, so it is the 1200x675 derivative made absolute,
  // never the multi-megabyte original.
  const ogImageUrl = absoluteUrl(imageUrl(newsPost.ogImage ?? newsPost.image, { width: 1200, height: 675 }))

  return {
    title: newsPost.meta_title || title,
    description: newsPost.meta_description || description,
    openGraph: {
      title: newsPost.meta_title || title,
      description: newsPost.meta_description || description,
      type: 'article',
      publishedTime: newsPost.publishedAt,
      modifiedTime: newsPost._updatedAt,
      images: [
        `${siteUrl()}/${locale}/news/${slug}/og.png`,
        ...(ogImageUrl ? [ogImageUrl] : []),
      ],
    },
  }
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  const newsPost = await getNewsPostBySlug(slug, locale as 'en' | 'es' | 'fr' | 'ar')

  if (!newsPost) {
    notFound()
  }

  const supportedLocale = locale as 'en' | 'es' | 'fr' | 'ar'
  const t = await getTranslations({ locale, namespace: 'news' })

  // Get localized content
  const title = getLocalizedValue(newsPost.title, supportedLocale) || 'News'
  const subtitle = getLocalizedValue(newsPost.subtitle, supportedLocale)
  const excerpt = tidyExcerpt(getLocalizedValue(newsPost.excerpt, supportedLocale) || '')
  const imageAlt = getLocalizedValue(newsPost.image?.alt, supportedLocale)
  const imageCaption = getLocalizedValue(newsPost.image?.caption, supportedLocale)

  // The body as the page renders it: soft line breaks become paragraphs. The
  // outline and the reading time are read from the same blocks.
  const body = Array.isArray(newsPost.content) ? softBreaksToParagraphs(newsPost.content) : newsPost.content
  const toc = extractToc(body as never)
  const minutes = readingMinutes(body)

  const organizations = (newsPost.organizations ?? []).filter((o) => o?.name)
  const projects = (newsPost.projects ?? []).filter((p) => p?.name)
  // A source is only a link when it points at a web page.
  const sources = (newsPost.sources ?? []).filter((s) => s?.title || s?.url)
  const place = [newsPost.locationDetails?.city, newsPost.locationDetails?.country].filter(Boolean).join(', ')
  const tags = sortedTags(newsPost.tags, supportedLocale)

  // Fetch related news if tags exist
  const tagIds = newsPost.tags?.map((tag: { _id: string }) => tag._id) || []
  const relatedNews = tagIds.length > 0
    ? await getRelatedNews(newsPost._id, tagIds, 3)
    : []

  return (
    <ReadingLayout
      toc={toc}
      after={
        <>
          {relatedNews.length > 0 && (
            <section className="space-y-5">
              <SectionHeader title={t('relatedNews')} />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {relatedNews.map((related: { _id: string; slug: string; title?: Record<string, string> | string; excerpt?: Record<string, string> | string; publishedAt?: string; image?: { asset?: { url?: string } } }) => {
                  const relatedTitle = getLocalizedValue(related.title, supportedLocale)
                  const relatedExcerpt = getLocalizedValue(related.excerpt, supportedLocale)
                  return (
                    <Link
                      key={related._id}
                      href={`/news/${related.slug}`}
                      className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {/* Unified wide card ratio; gradient fallback keeps cards even. */}
                      <div className={cn("relative overflow-hidden bg-gradient-to-br from-ccm-sky/40 to-ccm-water/30", CARD_ASPECT.wide)}>
                        {related.image?.asset?.url && (
                          <Image
                            src={imageUrl(related.image, {
                              width: CARD_ASPECT_SOURCE.wide.w,
                              height: CARD_ASPECT_SOURCE.wide.h,
                            })}
                            alt={relatedTitle || ''}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                            sizes="(min-width: 1024px) 15rem, (min-width: 640px) 50vw, 100vw"
                          />
                        )}
                      </div>
                      <div className="flex flex-1 flex-col p-4">
                        <h3 dir={textDirection(relatedTitle)} className="text-start font-heading text-base font-semibold leading-snug text-balance line-clamp-3 text-ccm-midnight group-hover:text-primary transition-colors">
                          {relatedTitle}
                        </h3>
                        {relatedExcerpt && (
                          <p dir={textDirection(relatedExcerpt)} className="text-start text-sm text-muted-foreground line-clamp-2 mt-2">
                            {relatedExcerpt}
                          </p>
                        )}
                        {related.publishedAt && (
                          <time
                            dateTime={related.publishedAt}
                            className="mt-auto pt-3 text-xs text-muted-foreground"
                          >
                            {formatNewsDate(related.publishedAt, locale)}
                          </time>
                        )}
                      </div>
                    </Link>
                  )
                })}
              </div>
            </section>
          )}
          {/* Discussion — lazy, ISR-safe island */}
          {newsPost._id && (
            <CommentIsland targetType="newsPost" targetId={newsPost._id} />
          )}
        </>
      }
    >
      <StaffEditLink collection="newsPosts" id={String(newsPost._id ?? "")} from={`/${locale}/news/${slug}`} />
      <ContentViewed kind="news" contentId={String(newsPost._id ?? "")} backend={contentBackendFor("news")} />
      <JsonLd
        data={articleJsonLd({
          title,
          description: excerpt || subtitle || undefined,
          url: `${siteUrl()}/${locale}/news/${slug}`,
          // Absolute: Next absolutises `openGraph.images` but not raw JSON-LD,
          // and under Payload this url is a relative `/payload-api/…` path.
          image: absoluteUrl(newsPost.image?.asset?.url),
          datePublished: newsPost.publishedAt ?? null,
          authorName: newsPost.author?.name ?? null,
          inLanguage: locale,
        })}
      />
      {/* Back link */}
      <BackLink href="/news" label={t('backToNews')} />

      {/* Header — kicker chip row · balanced title · quiet meta row */}
      <header className="space-y-4">
        {/* Kicker: featured + region + topic chips in one quiet row */}
        {(newsPost.featured || newsPost.relatedCommunity || tags.length > 0) && (
          <div className="flex flex-wrap items-center gap-2">
            {newsPost.featured && (
              <Badge className="flex items-center gap-1 px-3 py-1">
                <Star className="w-3 h-3 fill-current" />
                {t('featuredBadge')}
              </Badge>
            )}
            {newsPost.relatedCommunity && (
              <>
                <Link href={`/news?communities=${newsPost.relatedCommunity.slug}`}>
                  <Badge variant="secondary" className="px-3 py-1 hover:bg-ccm-sea/10 hover:text-ccm-sea transition-colors">
                    <bdi>{getLocalizedValue(newsPost.relatedCommunity.name, supportedLocale)}</bdi>
                  </Badge>
                </Link>
                {/* Follow the story's region — ISR-safe (self-resolving). */}
                <FollowButton targetType="REGION" targetId={newsPost.relatedCommunity.slug} />
              </>
            )}
            {/* Topic tags in the hub's tag colours, as on case studies. */}
            {tags.map((tag) => {
              const color = normalizeTagColor(tag.color)
              return (
                <Badge key={tag._id} variant="outline" style={{ borderColor: color, color }}>
                  {getLocalizedValue(tag.label, supportedLocale)}
                </Badge>
              )
            })}
          </div>
        )}

        <h1 dir={textDirection(title)} className="text-start font-heading text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-balance text-ccm-midnight">
          {title}
        </h1>

        {subtitle && (
          <p dir={textDirection(subtitle)} className="text-start text-lg sm:text-xl text-muted-foreground text-pretty">{subtitle}</p>
        )}

        {/* Meta row: date · author · location · reading time */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
          {newsPost.publishedAt && (
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4" aria-hidden />
              <time dateTime={newsPost.publishedAt}>
                {formatNewsDate(newsPost.publishedAt, locale)}
              </time>
            </span>
          )}

          {newsPost.author && (
            <span className="inline-flex items-center gap-1.5">
              <User className="w-4 h-4" aria-hidden />
              <span className="font-medium text-foreground/80"><bdi>{newsPost.author.name}</bdi></span>
            </span>
          )}

          {place && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4" aria-hidden />
              <bdi>{place}</bdi>
            </span>
          )}

          {minutes > 0 && (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4" aria-hidden />
              {t('minRead', { minutes })}
            </span>
          )}
        </div>
      </header>

      <Separator />

      {/* Featured image — hides itself if the file is missing. */}
      {newsPost.image?.asset?.url && (
        <figure>
          <SafeCoverImage
            src={imageUrl(newsPost.image, { width: 1200, height: 675 })}
            alt={imageAlt || title}
          />
          {imageCaption && (
            <figcaption dir={textDirection(imageCaption)} className="mt-2 text-center text-sm italic text-muted-foreground">
              {imageCaption}
            </figcaption>
          )}
        </figure>
      )}

      {/* Standfirst — the story in two lines, on the same edge as the text
          below it, marked by the ccm-water start rule (2026-09-30: the
          heading-size version out-shouted the story itself). The quote takes
          the text's direction, so the rule stays at the start of the line. */}
      {excerpt && (
        <blockquote dir={textDirection(excerpt)} className="border-s-4 border-ccm-water ps-5 py-1 text-start">
          <p className="text-lg sm:text-xl leading-relaxed text-ccm-midnight/90">
            {excerpt}
          </p>
        </blockquote>
      )}

      {/* Main Content — the hub's own text renderer (as case studies and
          stories): real paragraph spacing, headings, quotes, images. */}
      {body && (
        <article className="min-w-0 text-base md:text-lg leading-relaxed">
          <PortableTextRenderer
            value={body as never}
            locale={supportedLocale}
            isRTL={supportedLocale === 'ar'}
          />
        </article>
      )}

      {/* Closing notes — who it involves, what it is part of, where it comes
          from: one quiet block, not a stack of cards. */}
      {(organizations.length > 0 || projects.length > 0 || sources.length > 0) && (
        <section className="space-y-4 border-t border-border pt-5 text-start text-sm leading-relaxed text-muted-foreground">
          {organizations.length > 0 && (
            <div>
              <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider">{t('metadata.organizations', { count: organizations.length })}</p>
              <p>
                {organizations.map((org, i) => (
                  <span key={org._id}>
                    {i > 0 && " · "}
                    <bdi className="font-bold text-foreground">{org.name}</bdi>
                  </span>
                ))}
              </p>
            </div>
          )}
          {projects.length > 0 && (
            <div>
              <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider">{t('metadata.projects', { count: projects.length })}</p>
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
          {sources.length > 0 && (
            <div>
              <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider">{t('sources')}</p>
              <ol className="space-y-1.5">
                {sources.map((source, index) => {
                  const href = source.url && /^https?:\/\//i.test(source.url) ? source.url : null
                  const label = source.title || source.url
                  const date = source.date ? new Date(source.date) : null
                  return (
                    <li key={index}>
                      {href ? (
                        <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-baseline gap-1 font-bold text-ccm-sea underline-offset-4 hover:underline">
                          <bdi>{label}</bdi>
                          <ArrowUpRight className="size-3.5 shrink-0 self-center rtl:-scale-x-100" aria-hidden />
                        </a>
                      ) : (
                        <bdi className="font-bold text-foreground">{label}</bdi>
                      )}
                      {(source.publisher || (date && !isNaN(date.getTime()))) && (
                        <span>
                          {" · "}
                          {source.publisher && <bdi>{source.publisher}</bdi>}
                          {source.publisher && date && !isNaN(date.getTime()) && ", "}
                          {date && !isNaN(date.getTime()) && date.toLocaleDateString(locale, { year: 'numeric', month: 'short', day: 'numeric' })}
                        </span>
                      )}
                    </li>
                  )
                })}
              </ol>
            </div>
          )}
        </section>
      )}
    </ReadingLayout>
  )
}
