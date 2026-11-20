import { getTranslations } from "next-intl/server";
import { auth } from "@clerk/nextjs/server";
import { RegionHero } from "@/components/regions/region-hero";
import { CommunityHero, heroLinks } from "@/components/regions/community-hero";
import type { SanityLinkData } from "@/components/ui/sanity-button";
import { getCommunity } from "@/lib/content/communities";
import { getAudienceCaseStudyCount, getSpecialCommunity } from "@/lib/content/special-communities";
import { imageUrl } from "@/lib/content/images";
import { slugToShortCode } from "@/lib/maps/region-codes";
import type { Locale } from "@/lib/content/types";

type CmsImage = { asset?: unknown; alt?: string | null } | null;

const LOCALES: readonly Locale[] = ["en", "es", "fr", "ar"];

/**
 * The community's header section (CMS project 3; every word editable since
 * 2026-11-20). A regional community gets the region hero — its map, its
 * members and stories counted live. A special community (Indigenous
 * communities, Youth, Small farmers & fisher peoples) gets the same band with
 * its own picture, colour and words. Whatever the section leaves empty falls
 * back to the community's name and tagline. Nothing outside a community page.
 */
export default async function CommunityHeader({
  communitySlug,
  locale,
  kicker = null,
  title = null,
  intro = null,
  links = null,
  image = null,
  accent = null,
  showNumbers = true,
}: {
  communitySlug?: string;
  locale: string;
  kicker?: string | null;
  title?: string | null;
  intro?: string | null;
  links?: SanityLinkData[] | null;
  image?: CmsImage;
  accent?: string | null;
  showNumbers?: boolean;
}) {
  if (!communitySlug) return null;
  const pageLocale: Locale = (LOCALES as readonly string[]).includes(locale) ? (locale as Locale) : "en";
  const picture = image?.asset ? { src: imageUrl(image, { width: 1100 }), alt: image.alt ?? "" } : null;
  const cmsLinks = heroLinks(links);

  if (slugToShortCode(communitySlug)) {
    const community = await getCommunity(communitySlug, pageLocale);
    return (
      <RegionHero
        slug={communitySlug}
        locale={locale}
        tagline={community?.tagline ?? null}
        overrides={{ kicker, title, intro, links: cmsLinks, image: picture?.src ? picture : null, accent, showNumbers }}
      />
    );
  }

  const community = await getSpecialCommunity(communitySlug, pageLocale);
  if (!community) return null;
  const [t, { userId }, caseStudies] = await Promise.all([
    getTranslations({ locale: pageLocale, namespace: "specialCommunity" }),
    auth(),
    showNumbers ? getAudienceCaseStudyCount(community.audienceTagIds) : Promise.resolve(0),
  ]);
  const stats = [{ value: caseStudies, label: t("statCaseStudies") }].filter((s) => s.value > 0);

  return (
    <CommunityHero
      kicker={kicker || t("kicker")}
      title={title || community.name}
      intro={intro || community.tagline}
      links={cmsLinks.length ? cmsLinks : [{ title: t("getInvolved"), href: userId ? "/collaborate" : "/sign-up" }]}
      image={picture?.src ? picture : null}
      accent={accent}
      stats={stats}
    />
  );
}
