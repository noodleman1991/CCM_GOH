import { getTranslations } from "next-intl/server";
import { auth } from "@clerk/nextjs/server";
import { getRegionStats } from "@/lib/content/pages";
import { prisma, safeQuery } from "@/lib/prisma";
import { slugToShortCode, REGION_I18N_KEY } from "@/lib/maps/region-codes";
import { RegionArtwork } from "@/components/regions/region-artwork";
import { CommunityHero, type CommunityHeroProps } from "@/components/regions/community-hero";

/** What the CMS header section can say instead of the standard words. */
export interface HeroOverrides {
  kicker?: string | null;
  title?: string | null;
  intro?: string | null;
  links?: CommunityHeroProps["links"];
  image?: CommunityHeroProps["image"];
  accent?: string | null;
  showNumbers?: boolean;
}

/**
 * §4.13 regional hero (X8): the community header for a region — its name, its
 * own words, live stats, Get involved and Follow, and the region picked out on
 * the map (unless the CMS sets a picture). Every word can be overridden from
 * the community's header section; empty fields fall back to the tagline and
 * the standard lines.
 */
export async function RegionHero({
  slug,
  locale,
  tagline = null,
  overrides = {},
}: {
  slug: string;
  locale: string;
  /** The community record's tagline — the intro when the header sets none. */
  tagline?: string | null;
  overrides?: HeroOverrides;
}) {
  const code = slugToShortCode(slug);
  if (!code) return null;

  const [t, tRegions, { userId }] = await Promise.all([
    getTranslations({ locale, namespace: "regionalCommunity" }),
    getTranslations({ locale, namespace: "navigation.regions" }),
    auth(),
  ]);
  const regionName = tRegions(REGION_I18N_KEY[code]);

  let stats: CommunityHeroProps["stats"] = [];
  if (overrides.showNumbers !== false) {
    // Live stats — same matching semantics as the atlas (code OR community ref).
    const { caseStudies, livedExperiences } = await getRegionStats(code, slug);
    const membersR = await safeQuery(() =>
      prisma.community.findFirst({
        where: { type: "REGIONAL", regionalName: code },
        select: { _count: { select: { members: true } } },
      }),
    );
    const members = membersR.success ? (membersR.data?._count.members ?? 0) : 0;
    stats = [
      { value: members, label: t("statMembers") },
      { value: caseStudies, label: t("statCaseStudies") },
      { value: livedExperiences, label: t("statLived") },
    ].filter((s) => s.value > 0);
  }

  const links = overrides.links?.length ? overrides.links : [{ title: t("getInvolved"), href: userId ? "/collaborate" : "/sign-up" }];

  return (
    <CommunityHero
      kicker={overrides.kicker || t("kicker")}
      title={overrides.title || regionName}
      intro={overrides.intro || tagline || t("intro")}
      links={links}
      image={overrides.image}
      art={<RegionArtwork region={code} className="absolute inset-0 h-full" />}
      accent={overrides.accent}
      stats={stats}
      follow={userId ? { targetType: "REGION", targetId: slug } : null}
    />
  );
}
