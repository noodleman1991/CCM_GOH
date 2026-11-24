import type { Payload } from "payload";
import { MODERATED_COLLECTIONS } from "@/payload/moderation/workflows";
import { reviewRows, reviewSummary, type ReviewSummary } from "./pending-review";

type Row = Record<string, unknown>;

/**
 * What members sent in that still needs a decision, per type, with the
 * longest-waiting few (2026-11-24).
 *
 * Every read goes by each submission's newest version (`draft: true`), as the
 * admin list and the moderation page do: on case studies and lived
 * experiences a "send back" or "reject" is saved as a draft and never reaches
 * the main row, which would otherwise say "pending" for good (review fix).
 * `count` can't read drafts, so the counts come from a one-row `find`.
 */
export async function waitingForReview(payload: Payload, now = Date.now()): Promise<ReviewSummary> {
  const lists = await Promise.all(
    MODERATED_COLLECTIONS.map(async (collection) => {
      const [[pending, revision], waitingLongest] = await Promise.all([
        Promise.all(
          (["pending", "revision"] as const).map((status) =>
            payload
              .find({
                collection,
                where: { moderationStatus: { equals: status } },
                select: { createdAt: true } as never,
                limit: 1,
                depth: 0,
                draft: true,
                overrideAccess: true,
              })
              .then((r) => r.totalDocs)
              .catch(() => 0),
          ),
        ),
        // The longest-waiting few; titles in every language, so a member's own language shows.
        payload
          .find({
            collection,
            where: { moderationStatus: { equals: "pending" } },
            select: { title: true, createdAt: true } as never,
            sort: "createdAt",
            limit: 5,
            locale: "all",
            depth: 0,
            draft: true,
            overrideAccess: true,
          })
          .catch(() => ({ docs: [] })),
      ]);
      return { collection, pending, revision, rows: reviewRows(waitingLongest.docs as Row[], collection, now) };
    }),
  );
  return reviewSummary(lists, 5);
}
