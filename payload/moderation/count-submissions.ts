import type { Payload } from "payload";
import type { ModeratedCollection, ModerationStatus } from "./workflows";

/**
 * How many submissions of one type are at `status`, going by each one's
 * newest version (`draft: true`), as the moderation page and the admin list
 * do (2026-11-24). On case studies and lived experiences a send-back or reject
 * is saved as a draft and never reaches the main row, so `payload.count`
 * (which has no `draft` option) would keep counting them as pending. Errors
 * reach the caller.
 */
export async function countSubmissions(payload: Payload, collection: ModeratedCollection, status: ModerationStatus): Promise<number> {
  const res = await payload.find({
    collection,
    where: { moderationStatus: { equals: status } },
    select: { createdAt: true } as never,
    limit: 1,
    depth: 0,
    draft: true,
    overrideAccess: true,
  });
  return res.totalDocs;
}
