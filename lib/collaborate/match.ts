/**
 * Who to show first on Collaborate → People: the people you have most in
 * common with. Pure, so the ranking is testable and the same everywhere.
 *
 * Only what a person shows on their card counts: someone who hides their
 * work details is never matched on their expertise or kind of work, or the
 * "In common" line would reveal what they chose to hide.
 */

export type Focus = {
  /** CMS-curated climate × mental health themes (profile → About you). */
  focusTopics: string[];
  expertiseAreas: string[];
  workTypes: string[];
  /** Regional community ids. */
  regionIds: string[];
};

export type PersonForMatch = {
  focusTopics?: string[] | null;
  expertiseAreas?: string[] | null;
  workTypes?: string[] | null;
  showWorkDetails?: boolean | null;
  openToCollaboration?: boolean | null;
  communityMemberships?: Array<{ communityId?: string; community?: { id?: string; type?: string | null } | null }> | null;
};

export const NO_FOCUS: Focus = { focusTopics: [], expertiseAreas: [], workTypes: [], regionIds: [] };

/** A person's visible focus, as matching may use it. */
export function focusOf(person: PersonForMatch): Focus {
  const work = person.showWorkDetails !== false;
  return {
    focusTopics: person.focusTopics ?? [],
    expertiseAreas: work ? (person.expertiseAreas ?? []) : [],
    workTypes: work ? (person.workTypes ?? []) : [],
    regionIds: (person.communityMemberships ?? [])
      .filter((m) => m.community?.type === "REGIONAL")
      .map((m) => m.communityId ?? m.community?.id ?? "")
      .filter(Boolean),
  };
}

export function hasFocus(f: Focus): boolean {
  return f.focusTopics.length + f.expertiseAreas.length + f.workTypes.length > 0;
}

const both = (a: string[], b: string[]) => {
  const set = new Set(a);
  return [...new Set(b)].filter((x) => set.has(x));
};

/** What two people share. */
export function shared(viewer: Focus, person: Focus): Focus {
  return {
    focusTopics: both(viewer.focusTopics, person.focusTopics),
    expertiseAreas: both(viewer.expertiseAreas, person.expertiseAreas),
    workTypes: both(viewer.workTypes, person.workTypes),
    regionIds: both(viewer.regionIds, person.regionIds),
  };
}

/** Themes weigh most, then fields, then the kind of work and the region. */
export function matchScore(common: Focus): number {
  return common.focusTopics.length * 3 + common.expertiseAreas.length * 2 + common.workTypes.length + common.regionIds.length;
}

/** People per page on Collaborate → People ("Show more"). */
export const PEOPLE_PAGE = 12;

/** Enough in common to suggest someone: a theme or a field, or two lesser things. */
export const SUGGEST_AT = 2;

export type Ranked<T> = { person: T; common: Focus; score: number };

/**
 * People ordered for this viewer: open to collaborating first (while the
 * team has that on: `openFirst`), then by how much they share. Ties keep the
 * incoming order (most recently active). With `keepOrder` (a search), the
 * incoming order is the relevance order and is kept; only the "In common"
 * detail is added.
 */
export function rankForViewer<T extends PersonForMatch>(
  viewer: Focus,
  people: T[],
  { keepOrder = false, openFirst = true }: { keepOrder?: boolean; openFirst?: boolean } = {}
): Ranked<T>[] {
  const isOpen = (p: PersonForMatch) => Number(openFirst && p.openToCollaboration === true);
  const ranked = people.map((person, i) => {
    const common = shared(viewer, focusOf(person));
    return { person, common, score: matchScore(common), i };
  });
  if (!keepOrder) {
    ranked.sort((a, b) => isOpen(b.person) - isOpen(a.person) || b.score - a.score || a.i - b.i);
  }
  return ranked.map(({ person, common, score }) => ({ person, common, score }));
}
