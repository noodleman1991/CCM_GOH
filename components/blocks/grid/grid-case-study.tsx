"use client";

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import {
    Calendar,
    Building,
    Users,
    MapPin,
    Lock,
    AlertCircle,
    Star,
    BookMarked,
} from 'lucide-react';
import { imageUrl as getImageUrl } from '@/lib/content/images';
import { caseStudyMapSrc, slugText } from '@/lib/maps/case-study-map';
import { normalizeTagColor, sortedTags } from '@/lib/tags';
import {
    getLocalizedText,
    getPrimaryAuthor,
    getStudyLocationText,
    formatCaseStudyDate,
    isRTL,
} from '@/lib/case-study-utils';
import { cn } from '@/lib/utils';
import { CaseStudyModal, type CaseStudyModalData } from '@/components/blocks/case-study-modal';
import { mainTheme } from '@/lib/case-studies/main-theme';
import type { CaseStudy, LocalizedString } from '@/types/case-study';

interface GridCaseStudyComponentProps {
    _type: 'grid-case-study';
    _key: string;
    caseStudy: CaseStudyModalData; // Loosely-projected Sanity data (see case-study-modal)
    showTags?: boolean;
    showAuthors?: boolean;
    showMetadata?: boolean;
    showStudyPeriod?: boolean;
    showLocation?: boolean;
    customExcerpt?: LocalizedString | string;
    customLayout?: string;
    locale: string;
    userId?: string;
    className?: string;
    color?: string;
    /** "classic" (default vertical card) · "wide" (horizontal image+text split) ·
     *  "feature" (large image-led, meant to span 2 columns in a masonry gallery). */
    cardVariant?: string;
    disableModal?: boolean;
    imageSizes?: string;
}

export default function GridCaseStudyComponent({
                                                   caseStudy,
                                                   showTags = true,
                                                   showAuthors = true,
                                                   showMetadata = true,
                                                   showStudyPeriod = false,
                                                   showLocation = false,
                                                   customExcerpt,
                                                   locale,
                                                   className,
                                                   cardVariant = "classic",
                                                   disableModal = false,
                                                   imageSizes,
                                               }: GridCaseStudyComponentProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const t = useTranslations('regional');
    const tCommon = useTranslations('common');

    if (!caseStudy) return null;

    const variant = cardVariant === "feature" || cardVariant === "wide" ? cardVariant : "classic";
    const supportedLocale = locale as 'en' | 'es' | 'fr' | 'ar';
    const isRTLLocale = isRTL(locale);

    // Localized content (handles both object and string formats)
    const title = typeof caseStudy.title === 'string'
        ? caseStudy.title
        : getLocalizedText(caseStudy.title, supportedLocale);
    const rawExcerpt = customExcerpt
        ? (typeof customExcerpt === 'string' ? customExcerpt : getLocalizedText(customExcerpt, supportedLocale))
        : (typeof caseStudy.excerpt === 'string' ? caseStudy.excerpt : getLocalizedText(caseStudy.excerpt, supportedLocale));
    // Don't repeat the title as the excerpt (some records duplicate them).
    const excerpt =
        rawExcerpt && rawExcerpt.trim() && rawExcerpt.trim() !== title?.trim()
            ? rawExcerpt
            : '';

    // The shared utils are typed against the fuller CaseStudy interface but only
    // read fields present on CaseStudyModalData — bridge the type gap here.
    const primaryAuthor = getPrimaryAuthor(caseStudy as unknown as CaseStudy);
    const publishDate = caseStudy.publishedAt ? new Date(caseStudy.publishedAt) : null;
    const locationText = getStudyLocationText(caseStudy as unknown as CaseStudy);
    const canAccess = true; // all approved case studies are public

    const getMoreText = (count: number) => tCommon('moreCount', { count });

    // The badge reflects the study's main theme (the first `topic`-category
    // tag) when set; otherwise the generic label.
    const theme = mainTheme((caseStudy.tags ?? []).filter((tag): tag is NonNullable<typeof tag> => tag != null));
    const typeLabel = (theme && getLocalizedText(theme.label, supportedLocale)) || t('caseStudy');

    // ---- Shared building blocks (reused across variants) -------------------

    const imageUrl = caseStudy.image?.asset?.url;
    const imageW = variant === "feature" ? 1200 : variant === "wide" ? 800 : 800;
    const imageH = variant === "feature" ? 675 : variant === "wide" ? 600 : 450;

    // Cover always renders so cards never have an empty top: the editor's
    // picture, else the study's place on the map. Badges overlay either way.
    const slug = slugText(caseStudy.slug);
    const mapSrc = slug ? caseStudyMapSrc(locale, slug) : null;
    // Plain render helper (not a component) so the react-compiler doesn't see a
    // component created during render — output is identical.
    const renderCoverImage = (imgWrapClass?: string) => (
        <div className={cn("relative overflow-hidden bg-gradient-to-br from-ccm-sky/40 to-ccm-water/30", imgWrapClass)}>
            {imageUrl && caseStudy.image ? (
                <Image
                    src={getImageUrl(caseStudy.image, { width: imageW, height: imageH, crop: true })}
                    alt={caseStudy.image.alt || title}
                    fill
                    className="object-cover transition-transform duration-200 group-hover:scale-105"
                    sizes={imageSizes || "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                />
            ) : mapSrc ? (
                <Image
                    src={mapSrc}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-200 group-hover:scale-105"
                    sizes={imageSizes || "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                />
            ) : (
                // Decorative placeholder so an image-less study still looks intentional.
                <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                    <BookMarked className="size-10 text-ccm-sea/30" />
                </span>
            )}
            <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
                <Badge variant="secondary" className="truncate bg-white/90 text-ccm-midnight">
                    {typeLabel}
                </Badge>
                {caseStudy.featured && (
                    <Badge className="shrink-0 gap-1 bg-ccm-amber text-ccm-midnight">
                        <Star className="size-3 fill-current" />
                        {t('featured')}
                    </Badge>
                )}
            </div>
        </div>
    );

    const renderMeta = () => {
        if (!showMetadata) return null;
        const authorName = showAuthors && primaryAuthor ? primaryAuthor.name : null;
        const extraAuthors =
            authorName && caseStudy.authors && caseStudy.authors.length > 1
                ? getMoreText(caseStudy.authors.length - 1)
                : null;
        const orgs = caseStudy.organizations?.length
            ? caseStudy.organizations.map((org) => org.name).join(', ')
            : null;
        // Only render rows that actually have content (no dangling icons).
        const hasDateOrAuthor = publishDate || authorName;
        if (!hasDateOrAuthor && !orgs && !(showLocation && locationText)) return null;
        return (
            <div className="space-y-1.5 text-xs text-muted-foreground">
                {/* Date · author on one line — the editorial byline. */}
                {hasDateOrAuthor && (
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        {publishDate && (
                            <span className="inline-flex items-center gap-1">
                                <Calendar className="size-3 shrink-0" />
                                {formatCaseStudyDate(publishDate, supportedLocale)}
                            </span>
                        )}
                        {publishDate && authorName && <span aria-hidden="true">·</span>}
                        {authorName && (
                            <span className="inline-flex min-w-0 items-center gap-1">
                                <Users className="size-3 shrink-0" />
                                <span className="truncate">
                                    {authorName}
                                    {extraAuthors && ` ${extraAuthors}`}
                                </span>
                            </span>
                        )}
                    </div>
                )}
                {orgs && (
                    <div className="flex items-center gap-1">
                        <Building className="size-3 shrink-0" />
                        <span className="line-clamp-1">{orgs}</span>
                    </div>
                )}
                {showLocation && locationText && (
                    <div className="flex items-center gap-1">
                        <MapPin className="size-3 shrink-0" />
                        <span className="line-clamp-1">{locationText}</span>
                    </div>
                )}
            </div>
        );
    };

    const renderTags = () => {
        if (!showTags || !caseStudy.tags?.length) return null;
        const tags = sortedTags(caseStudy.tags, supportedLocale);
        if (tags.length === 0) return null;
        return (
            <div className="flex flex-wrap gap-1">
                {tags.slice(0, 3).map((tag) => {
                    const color = normalizeTagColor(tag.color);
                    return (
                        <Badge key={tag._id} variant="outline" className="text-xs" style={{ borderColor: color, color }}>
                            {getLocalizedText(tag.label, supportedLocale)}
                        </Badge>
                    );
                })}
                {tags.length > 3 && (
                    <Badge variant="outline" className="text-xs">{getMoreText(tags.length - 3)}</Badge>
                )}
            </div>
        );
    };

    const cardBase = cn(
        "group flex w-full overflow-hidden rounded-3xl border bg-card p-0 transition hover:border-primary",
        !disableModal && "cursor-pointer",
        isRTLLocale && "rtl",
        className
    );

    const onCardClick = () => { if (!disableModal) setIsModalOpen(true); };

    // ---- Variant layouts --------------------------------------------------

    let card: React.ReactNode;

    if (variant === "wide") {
        // Horizontal split: image on the lead side, text on the trailing side.
        card = (
            <Card className={cn(cardBase, "h-full flex-col @content-sm/page:flex-row")} onClick={onCardClick}>
                {renderCoverImage("aspect-video w-full shrink-0 @content-sm/page:aspect-auto @content-sm/page:w-2/5")}
                <div className="flex flex-1 flex-col gap-3 p-6">
                    <h3 dir="auto" className="font-heading text-base @content-lg/page:text-lg font-semibold leading-snug text-ccm-midnight text-balance transition-colors group-hover:text-primary line-clamp-3 min-h-[3lh]">
                        {title}
                    </h3>
                    {excerpt && <p className="text-sm text-foreground line-clamp-3">{excerpt}</p>}
                    {renderMeta()}
                    {renderTags()}
                </div>
            </Card>
        );
    } else if (variant === "feature") {
        // Large image-led hero card (meant to span 2 columns).
        card = (
            <Card className={cn(cardBase, "h-full flex-col")} onClick={onCardClick}>
                {renderCoverImage("aspect-[16/9] w-full @content-md/page:aspect-[21/8]")}
                <div className="flex flex-1 flex-col gap-3 p-6 @content-md/page:p-8">
                    <h3 dir="auto" className="font-heading text-xl @content-lg/page:text-2xl font-semibold leading-tight text-ccm-midnight transition-colors group-hover:text-primary text-balance line-clamp-3">
                        {title}
                    </h3>
                    {excerpt && <p className="text-base text-foreground line-clamp-3 max-w-prose">{excerpt}</p>}
                    <div className="mt-auto space-y-3">
                        {renderMeta()}
                        {renderTags()}
                    </div>
                </div>
            </Card>
        );
    } else {
        // Classic vertical card (the default / Standard layout).
        card = (
            <Card className={cn(cardBase, "h-full flex-col justify-between p-6")} onClick={onCardClick}>
                {!canAccess && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-black/50 backdrop-blur-sm">
                        <div className="p-4 text-center text-white">
                            <Lock className="mx-auto mb-2 size-8" />
                            <p className="text-sm font-medium">{t('membersOnly')}</p>
                        </div>
                    </div>
                )}
                {renderCoverImage("mb-4 aspect-video w-full rounded-2xl")}
                <CardHeader className="px-0 pb-3">
                    <h3 dir="auto" className="font-heading text-base @content-lg/page:text-lg font-semibold leading-snug text-ccm-midnight text-balance transition-colors group-hover:text-primary line-clamp-3 min-h-[3lh]">
                        {title}
                    </h3>
                </CardHeader>
                <CardContent className="flex-1 px-0 pb-3">
                    {excerpt && <p className="mb-4 text-sm text-foreground line-clamp-3">{excerpt}</p>}
                    {renderMeta()}
                    <div className="mt-3">{renderTags()}</div>
                </CardContent>
                <CardFooter className="px-0 pt-0">
                    {caseStudy.status && caseStudy.status !== 'approved' && (
                        <div className="w-full text-center text-sm text-muted-foreground">
                            <AlertCircle className="mx-auto mb-1 size-4" />
                            <Badge variant="secondary" className="text-xs">{caseStudy.status}</Badge>
                        </div>
                    )}
                </CardFooter>
            </Card>
        );
    }

    return (
        <>
            {card}
            {!disableModal && (
                <CaseStudyModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    caseStudy={caseStudy}
                    locale={locale}
                />
            )}
        </>
    );
}
