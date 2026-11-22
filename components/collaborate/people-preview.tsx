"use client";

import { CollaborateUserCard } from "@/components/collaborate/collaborate-user-card";
import { AddFocusPrompt, PEOPLE_GRID, useInCommon } from "@/components/collaborate/people-directory";
import type { DirectoryPerson } from "@/lib/collaborate/people-directory";
import type { RequestStatus } from "@/generated/prisma";

/**
 * A few people on the Collaborate page: the closest matches for the viewer
 * (or the people open to collaborating first, when there's nothing to match
 * on yet), each saying what they have in common with the viewer.
 */
export function PeoplePreview({
  people,
  communities,
  focusTopicLabels,
  contactStatuses = {},
  viewerHasFocus,
}: {
  people: DirectoryPerson[];
  communities: Array<{ id: string; name: string; regionalName: string | null }>;
  focusTopicLabels: Record<string, string>;
  contactStatuses?: Record<string, RequestStatus>;
  viewerHasFocus: boolean;
}) {
  const inCommon = useInCommon(communities, focusTopicLabels);
  return (
    <div className="space-y-4">
      {!viewerHasFocus && <AddFocusPrompt />}
      <ul className={PEOPLE_GRID}>
        {people.map((p, i) => (
          // Phones get three; "See all" is right above.
          <li key={p.id} className={i >= 3 ? "hidden sm:block" : undefined}>
            <CollaborateUserCard user={p} contactStatus={contactStatuses[p.id] ?? null} inCommon={inCommon(p)} />
          </li>
        ))}
      </ul>
    </div>
  );
}
