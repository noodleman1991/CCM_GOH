import "server-only";
import { prisma } from "@/lib/prisma";
import { focusOf, NO_FOCUS, type Focus } from "@/lib/collaborate/match";

/**
 * What the viewer works on, for matching them with others. Their own details
 * always count for their matches, whether or not they show them.
 */
export async function getViewerFocus(viewerId: string): Promise<Focus & { openToCollaboration: boolean }> {
  const viewer = await prisma.user.findUnique({
    where: { id: viewerId },
    select: {
      focusTopics: true,
      expertiseAreas: true,
      workTypes: true,
      openToCollaboration: true,
      communityMemberships: { select: { communityId: true, community: { select: { id: true, type: true } } } },
    },
  });
  if (!viewer) return { ...NO_FOCUS, openToCollaboration: false };
  return { ...focusOf({ ...viewer, showWorkDetails: true }), openToCollaboration: viewer.openToCollaboration === true };
}
