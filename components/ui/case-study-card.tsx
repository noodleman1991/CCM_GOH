import { cn } from "@/lib/utils";
import Image from "next/image";
import { imageUrl } from "@/lib/content/images";
import { caseStudyMapSrc, slugText } from "@/lib/maps/case-study-map";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { getLocalizedValue } from '@/i18n/i18n-helpers';
import { Users, Building2, Calendar, MapPin, Award } from "lucide-react";

/** Minimal Sanity image projection used by cards (imageUrl-compatible). */
interface CardImage {
    asset?: {
        _id?: string;
        url?: string;
        metadata?: { lqip?: string };
    };
    alt?: string;
    hotspot?: unknown;
    crop?: unknown;
}

interface CaseStudyCardProps {
    title: Record<string, string> | string;
    subtitle?: Record<string, string> | string;
    excerpt?: Record<string, string> | string;
    image?: CardImage;
    tags?: Array<{
        title: Record<string, string>;
        color?: string;
    }>;
    authors?: Array<{
        name: string;
        role?: string;
    }>;
    organization?: {
        name: string;
        type?: string;
    };
    location?: {
        city?: string;
        country?: string;
    };
    studyPeriod?: {
        startDate?: string;
        endDate?: string;
    };
    publishedAt?: string;
    featured?: boolean;
    locale?: string;
    /** Shows the study's place on the map when it has no picture. */
    slug?: { current?: string } | string;
}

// Wrapper component for dynamic content usage
export function CaseStudyCard({
  caseStudy,
  locale,
  variant = "default"
}: {
  caseStudy: {
    slug?: { current?: string };
    title: Record<string, string> | string;
    excerpt?: Record<string, string> | string;
    image?: CardImage;
    tags?: Array<{ label: string; color?: string }>;
    authors?: Array<{ name: string; role?: string }>;
    publishedAt?: string;
    featured?: boolean;
  };
  locale: string;
  variant?: "default" | "minimal";
}) {
  if (!caseStudy) return null;

  const href = `/${locale}/research-and-action/case-studies/${caseStudy.slug?.current}`;

  if (variant === "minimal") {
    return (
      <Link href={href} className="group block">
        <article className="space-y-2">
          {(caseStudy.image || slugText(caseStudy.slug)) && (
            <div className="aspect-video bg-muted rounded-md overflow-hidden">
              <Image
                src={caseStudy.image ? imageUrl(caseStudy.image, { width: 400, height: 225 }) : caseStudyMapSrc(locale, slugText(caseStudy.slug)!)}
                alt={caseStudy.image?.alt || ""}
                width={400}
                height={225}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          )}
          <div>
            <h3 dir="auto" className="font-semibold text-sm line-clamp-3 group-hover:text-primary transition-colors" title={getLocalizedValue(caseStudy.title, locale)}>
              {getLocalizedValue(caseStudy.title, locale)}
            </h3>
            {caseStudy.publishedAt && (
              <p className="text-xs text-muted-foreground mt-1">
                {formatDate(caseStudy.publishedAt, locale)}
              </p>
            )}
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link href={href} className="group block h-full">
      <CaseStudyCardComponent
        title={caseStudy.title}
        excerpt={caseStudy.excerpt}
        image={caseStudy.image}
        tags={caseStudy.tags?.map((tag) => ({
          title: { [locale]: tag.label },
          color: tag.color
        }))}
        authors={caseStudy.authors}
        publishedAt={caseStudy.publishedAt}
        locale={locale}
        featured={caseStudy.featured}
        slug={caseStudy.slug}
      />
    </Link>
  );
}

import { Link } from "@/i18n/navigation";
import { useTranslations } from 'next-intl';

export default function CaseStudyCardComponent({
                                          title,
                                          subtitle,
                                          excerpt,
                                          image,
                                          tags,
                                          authors,
                                          organization,
                                          location,
                                          studyPeriod,
                                          publishedAt,
                                          featured = false,
                                          locale = 'en',
                                          slug,
                                      }: CaseStudyCardProps) {
  const tCommon = useTranslations('common');
  const tCS = useTranslations('caseStudy');
    const localizedTitle = getLocalizedValue(title, locale);
    const localizedSubtitle = getLocalizedValue(subtitle, locale);
    const localizedExcerpt = getLocalizedValue(excerpt, locale);
    const localizedImageAlt = image?.alt ? getLocalizedValue(image.alt, locale) : "";

    const leadAuthor = authors?.find(author => author.role === "lead") || authors?.[0];
    const coAuthorsCount = (authors?.length || 0) - 1;

    const formatStudyPeriod = () => {
        if (!studyPeriod?.startDate) return null;
        const start = new Date(studyPeriod.startDate).getFullYear();
        const end = studyPeriod.endDate ? new Date(studyPeriod.endDate).getFullYear() : tCommon('present');
        return start === end ? start : `${start} - ${end}`;
    };

    return (
        <article className={cn(
            "group flex flex-col h-full overflow-hidden transition-all duration-300",
            "border rounded-2xl hover:shadow-xl hover:border-primary/50",
            "bg-gradient-to-br from-card to-card/80",
            featured && "ring-2 ring-primary shadow-lg"
        )}>
            {/* Image */}
            {(image?.asset?._id || slugText(slug)) && (
                <div className="relative h-48 sm:h-56 lg:h-64 overflow-hidden bg-muted">
                    {/* The editor's picture, else the study's place on the map. */}
                    <Image
                        src={image?.asset?._id ? imageUrl(image, { width: 800 }) : caseStudyMapSrc(locale, slugText(slug)!)}
                        alt={image?.asset?._id ? localizedImageAlt || localizedTitle || "" : ""}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        placeholder={image?.asset?.metadata?.lqip ? "blur" : undefined}
                        blurDataURL={image?.asset?.metadata?.lqip || ""}
                    />
                    {featured && (
                        <div className="absolute top-3 end-3 bg-primary text-primary-foreground px-3 py-1.5 rounded-full flex items-center gap-1">
                            <Award className="w-3 h-3" />
                            <span className="text-xs font-medium">{tCommon('featured')}</span>
                        </div>
                    )}
                    {studyPeriod && (
                        <div className="absolute bottom-3 start-3 bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
                            <span className="text-xs font-medium">{formatStudyPeriod()}</span>
                        </div>
                    )}
                </div>
            )}

            {/* Content */}
            <div className="flex flex-col flex-1 p-6">
                {/* Tags */}
                {tags && tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-3">
                        {tags.slice(0, 3).map((tag, index) => {
                            const tagTitle = getLocalizedValue(tag.title, locale);
                            return (
                                <Badge
                                    key={index}
                                    variant="secondary"
                                    style={{
                                        backgroundColor: tag.color ? `${tag.color}20` : undefined,
                                        borderColor: tag.color || undefined,
                                    }}
                                    className="text-xs border"
                                >
                                    {tagTitle}
                                </Badge>
                            );
                        })}
                        {tags.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                                +{tags.length - 3}
                            </Badge>
                        )}
                    </div>
                )}

                {/* Title */}
                <div className="mb-3">
                    <h3 dir="auto" className="text-xl font-bold line-clamp-3 min-h-[3lh] group-hover:text-primary transition-colors" title={localizedTitle}>
                        {localizedTitle}
                    </h3>
                </div>

                {/* Summary: subtitle if present, otherwise excerpt — never both,
                    so cards stay compact and uniform across translations / RTL. */}
                {(localizedSubtitle || localizedExcerpt) && (
                    <p className="text-sm text-muted-foreground line-clamp-3 mb-4 flex-1">
                        {localizedSubtitle || localizedExcerpt}
                    </p>
                )}

                {/* Metadata */}
                <div className="mt-auto space-y-3 text-sm">
                    {/* Authors */}
                    {authors && authors.length > 0 && (
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <Users className="w-4 h-4 shrink-0" />
                            <span>
                {leadAuthor?.name}
                                {coAuthorsCount > 0 && (
                                    <span className="text-xs ms-1">
                    {tCS('coAuthorsCount', { count: coAuthorsCount })}
                  </span>
                                )}
              </span>
                        </div>
                    )}

                    {/* Organization & Location */}
                    <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                        {organization && (
                            <div className="flex items-center gap-1">
                                <Building2 className="w-3 h-3" />
                                <span className="text-xs">{organization.name}</span>
                            </div>
                        )}
                        {location && (location.city || location.country) && (
                            <div className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                <span className="text-xs">
                  {[location.city, location.country].filter(Boolean).join(", ")}
                </span>
                            </div>
                        )}
                    </div>

                    {/* Published Date */}
                    {publishedAt && (
                        <div className="flex items-center gap-1 text-muted-foreground">
                            <Calendar className="w-3 h-3" />
                            <time dateTime={publishedAt} className="text-xs">
                                {tCS('publishedOn', { date: formatDate(publishedAt, locale) })}
                            </time>
                        </div>
                    )}
                </div>
            </div>
        </article>
    );
}


