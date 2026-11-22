import "server-only";
import { prisma } from "@/lib/prisma";
import { getAboutYouContent } from "@/lib/content/onboarding-about-you";
import { getContactStatuses } from "@/lib/requests/contact-status";
import { getPeopleDirectory, type DirectoryQuery, type PeopleDirectory } from "@/lib/collaborate/people-directory";
import type { RequestStatus } from "@/generated/prisma";
import type { SupportedLocale } from "@/types/prisma";

export type PeoplePageData = {
  directory: PeopleDirectory;
  communities: Array<{ id: string; name: string; regionalName: string | null }>;
  /** CMS focus-topic value → label, for the "In common" lines. */
  focusTopicLabels: Record<string, string>;
  /** The viewer's contact-request status per member, so Connect survives a reload. */
  contactStatuses: Record<string, RequestStatus>;
};

const EMPTY: PeoplePageData = {
  directory: { suggested: [], people: [], total: 0, openCount: 0, viewerHasFocus: true, viewerOpen: true },
  communities: [],
  focusTopicLabels: {},
  contactStatuses: {},
};

/**
 * Everything a list of people cards needs, for one viewer. A failure leaves
 * an empty list (logged) so the rest of the page still works.
 */
export async function getPeoplePageData(
  viewerId: string,
  locale: SupportedLocale,
  query: DirectoryQuery,
  opts: { openFirst: boolean; limit?: number }
): Promise<PeoplePageData> {
  try {
    const [directory, communities, aboutYou] = await Promise.all([
      getPeopleDirectory(viewerId, locale, query, opts),
      prisma.community.findMany({
        where: { type: "REGIONAL" },
        orderBy: { name: "asc" },
        select: { id: true, name: true, regionalName: true },
      }),
      getAboutYouContent(locale).catch(() => ({ focusTopics: [] as { value: string; label: string }[] })),
    ]);
    const contactStatuses = await getContactStatuses(
      viewerId,
      [...directory.suggested, ...directory.people].map((u) => u.id)
    ).catch((error: unknown) => {
      console.error("People contact-status fetch error:", error);
      return {} as Record<string, RequestStatus>;
    });
    return {
      directory,
      communities,
      focusTopicLabels: Object.fromEntries(aboutYou.focusTopics.map((o) => [o.value, o.label])),
      contactStatuses,
    };
  } catch (error) {
    console.error("People data fetch error:", error);
    return EMPTY;
  }
}
