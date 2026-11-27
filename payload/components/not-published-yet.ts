import type { Payload } from "payload";
import { UNPUBLISHED_KINDS, draftsSummary, unpublishedRows, type DraftsSummary, type UnpublishedKind } from "./unpublished";

type Row = Record<string, unknown>;

/**
 * The Drafts panel's read (2026-11-20, moved here 2026-11-24): pages,
 * projects, project pages and reader documents whose newest version is a
 * draft. `draft: true` reads each one's newest version, all of them (drafts
 * run to tens), so the counts are exact; the second read says which already
 * have a live one.
 *
 * Null when any read fails (logged): the panel then says it couldn't check,
 * rather than showing wrong numbers or "nothing waiting".
 */
export async function notPublishedYet(payload: Payload): Promise<DraftsSummary | null> {
  try {
    const lists = await Promise.all(
      (Object.keys(UNPUBLISHED_KINDS) as UnpublishedKind[]).map(async (kind) => {
        const [drafts, live] = await Promise.all([
          payload.find({
            collection: kind,
            where: { _status: { equals: "draft" } },
            select: { [UNPUBLISHED_KINDS[kind].name]: true, _status: true, updatedAt: true, lastEditedBy: true } as never,
            sort: "-updatedAt",
            pagination: false,
            draft: true,
            locale: "en",
            depth: 0,
            overrideAccess: true,
          }),
          payload.find({
            collection: kind,
            where: { _status: { equals: "published" } },
            select: { _status: true } as never,
            pagination: false,
            depth: 0,
            overrideAccess: true,
          }),
        ]);
        return { kind, rows: unpublishedRows(drafts.docs as Row[], kind, new Set((live.docs as Row[]).map((d) => String(d.id)))) };
      }),
    );
    return draftsSummary(lists, 5);
  } catch (error) {
    console.error("[admin home] couldn't read the drafts:", error);
    return null;
  }
}
