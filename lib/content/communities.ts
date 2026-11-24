import "server-only";
import { activeBackend } from "@/lib/content/internal/backend";
import { findCommunity, listCommunityCards, type CommunityCard, type CommunityPage } from "@/lib/content/internal/payload/community";
import { safe } from "@/lib/content/internal/safe";
import type { Locale } from "@/lib/content/types";

export type { CommunityCard, CommunityPage };

/** Every regional community's CMS name and tagline (empty on the Sanity backend or on error). */
export async function getCommunityCards(locale: Locale): Promise<CommunityCard[]> {
  if (activeBackend() !== "payload") return [];
  return safe("community-cards", [], () => listCommunityCards(locale));
}

/** A regional community's page from its record (CMS project 3). Payload only —
 *  on the Sanity backend the old Community page renders instead. */
export async function getCommunity(slug: string, locale: Locale): Promise<CommunityPage | null> {
  if (activeBackend() !== "payload") return null;
  return findCommunity(slug, locale);
}
