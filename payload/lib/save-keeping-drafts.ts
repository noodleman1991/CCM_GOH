/**
 * Change a field on a document without publishing anything the editor hasn't
 * (2026-11-21): when a page's address follows its parent, or a chapter is
 * linked to its document, the editor's own unpublished changes must stay
 * unpublished, and a document never published must stay unpublished.
 *
 * - Published, nothing pending: an ordinary save.
 * - Published with unpublished changes: the live document changes alone (that
 *   field and nothing else, written straight to the database), and the draft
 *   gets the same change as a draft. An ordinary save would publish the draft,
 *   and a draft save would leave the live page out of step.
 * - Never published: saved as a draft.
 *
 * Only for fields that aren't translated: the database write takes the whole
 * set of translations, so a partial translated write would drop the others.
 */

export type DraftState = "published" | "pending" | "unpublished";

type PayloadLike = {
  findByID: (args: Record<string, unknown>) => Promise<unknown>;
  update: (args: Record<string, unknown>) => Promise<unknown>;
  db: { updateOne: (args: Record<string, unknown>) => Promise<unknown> };
};

interface Save {
  collection: string;
  id: unknown;
  data: Record<string, unknown>;
  req?: unknown;
  context?: object;
}

const statusOf = async (payload: PayloadLike, collection: string, id: unknown, draft: boolean, req?: unknown) =>
  (
    (await payload
      .findByID({ collection, id, draft, depth: 0, overrideAccess: true, disableErrors: true, ...(req ? { req } : {}) })
      .catch(() => null)) as { _status?: unknown } | null
  )?._status;

export async function draftStateOf(payload: PayloadLike, collection: string, id: unknown, req?: unknown): Promise<DraftState> {
  const latest = await statusOf(payload, collection, id, true, req);
  if (latest !== "draft") return "published";
  return (await statusOf(payload, collection, id, false, req)) === "published" ? "pending" : "unpublished";
}

export async function saveKeepingDrafts(payload: PayloadLike, { collection, id, data, req, context }: Save): Promise<DraftState> {
  const state = await draftStateOf(payload, collection, id, req);
  const common = { collection, id, data, depth: 0, overrideAccess: true, ...(req ? { req } : {}), ...(context ? { context } : {}) };
  if (state === "published") {
    await payload.update(common);
    return state;
  }
  if (state === "pending") await payload.db.updateOne({ collection, id, data, ...(req ? { req } : {}) });
  await payload.update({ ...common, draft: true });
  return state;
}
