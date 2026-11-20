import "server-only";
import { activeBackend } from "@/lib/content/internal/backend";
import { safe } from "@/lib/content/internal/safe";
import {
  countAudienceCaseStudies,
  findSpecialCommunity,
  listSpecialCommunities,
  type SpecialCommunityLink,
  type SpecialCommunityPage,
} from "@/lib/content/internal/payload/special-community";
import type { Locale } from "@/lib/content/types";

export type { SpecialCommunityLink, SpecialCommunityPage };

/** A special community's page (Indigenous communities, Youth, Small farmers &
 *  fisher peoples). Payload only — there is no Sanity version. */
export async function getSpecialCommunity(slug: string, locale: Locale): Promise<SpecialCommunityPage | null> {
  if (activeBackend() !== "payload") return null;
  return safe("special-community", null, () => findSpecialCommunity(slug, locale));
}

/** The active special communities for menus and lists; [] when none or on Sanity. */
export async function getSpecialCommunities(locale: Locale): Promise<SpecialCommunityLink[]> {
  if (activeBackend() !== "payload") return [];
  return safe("special-communities", [], () => listSpecialCommunities(locale));
}

/** Published case studies tagged with any of the community's audience tags. */
export async function getAudienceCaseStudyCount(audienceTagIds: string[]): Promise<number> {
  if (activeBackend() !== "payload") return 0;
  return safe("audience-case-study-count", 0, () => countAudienceCaseStudies(audienceTagIds));
}
