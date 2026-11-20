import "server-only";
import { prisma } from "@/lib/prisma";
import { UserService } from "@/lib/services/user.service";
import { withoutContact } from "@/lib/people/without-contact";
import { focusOf, hasFocus, rankForViewer, PEOPLE_PAGE, SUGGEST_AT, type Focus } from "@/lib/collaborate/match";
import type { LocalizedUser, SupportedLocale } from "@/types/prisma";

export { PEOPLE_PAGE };
/** "People who share your focus" at most: one row of the grid. */
const SUGGESTED = 3;
/** The whole pool is ranked at once (≈700 members today). */
const POOL = 1000;

export type DirectoryQuery = {
  search?: string;
  workTypes: string[];
  expertiseAreas: string[];
  communities: string[];
  /** Only people open to collaborating. */
  open: boolean;
};

/** A person as a card shows them: no contact details, plus what they share with the viewer. */
export type DirectoryPerson = LocalizedUser & {
  openToCollaboration?: boolean | null;
  headline?: string | null;
  common: Focus;
};

export type PeopleDirectory = {
  suggested: DirectoryPerson[];
  people: DirectoryPerson[];
  /** Everyone the list holds (suggestions excluded), for "Show more". */
  total: number;
  /** People open to collaborating among the matches (the filter chip's count). */
  openCount: number;
  /** The viewer has said what they work on, so matching has something to go on. */
  viewerHasFocus: boolean;
  viewerOpen: boolean;
};

const isOpen = (u: { openToCollaboration?: boolean | null }) => u.openToCollaboration === true;

/**
 * Collaborate → People for one viewer: everyone once (not once per region),
 * ranked by what they have in common with the viewer, with the closest
 * matches lifted into "People who share your focus" while nothing is
 * filtered. A search keeps its relevance order.
 */
export async function getPeopleDirectory(
  viewerId: string,
  locale: SupportedLocale,
  q: DirectoryQuery,
  { offset = 0, limit = PEOPLE_PAGE, openFirst }: { offset?: number; limit?: number; openFirst: boolean }
): Promise<PeopleDirectory> {
  const search = q.search?.trim() || undefined;
  const [viewer, pool] = await Promise.all([
    prisma.user.findUnique({
      where: { id: viewerId },
      select: {
        focusTopics: true,
        expertiseAreas: true,
        workTypes: true,
        openToCollaboration: true,
        communityMemberships: { select: { communityId: true, community: { select: { id: true, type: true } } } },
      },
    }),
    UserService.getUsersForCollaborate(
      {
        searchQuery: search,
        useFuzzySearch: Boolean(search),
        workTypes: q.workTypes.length ? q.workTypes : undefined,
        expertiseAreas: q.expertiseAreas.length ? q.expertiseAreas : undefined,
        communityIds: q.communities.length ? q.communities : undefined,
      },
      1,
      POOL,
      { locale, isAuthenticated: true }
    ),
  ]);

  // The viewer's own details always count for their matches, shown or not.
  const viewerFocus = viewer ? focusOf({ ...viewer, showWorkDetails: true }) : focusOf({});
  const others = (pool.success ? pool.data.data : []).filter((u) => u.id !== viewerId) as Array<
    LocalizedUser & { openToCollaboration?: boolean | null; focusTopics?: string[] }
  >;
  const openCount = openFirst ? others.filter(isOpen).length : 0;
  const listed = openFirst && q.open ? others.filter(isOpen) : others;
  const ranked = rankForViewer(viewerFocus, listed, { keepOrder: Boolean(search), openFirst });

  const unfiltered = !search && !q.open && !q.workTypes.length && !q.expertiseAreas.length && !q.communities.length;
  const suggestedIds = new Set(
    unfiltered ? ranked.filter((r) => r.score >= SUGGEST_AT).slice(0, SUGGESTED).map((r) => r.person.id) : []
  );
  const card = (r: (typeof ranked)[number]): DirectoryPerson => ({ ...(withoutContact(r.person) as LocalizedUser), common: r.common });
  const rest = ranked.filter((r) => !suggestedIds.has(r.person.id));

  return {
    suggested: offset === 0 ? ranked.filter((r) => suggestedIds.has(r.person.id)).map(card) : [],
    people: rest.slice(offset, offset + limit).map(card),
    total: rest.length,
    openCount,
    viewerHasFocus: hasFocus(viewerFocus),
    viewerOpen: viewer?.openToCollaboration === true,
  };
}
