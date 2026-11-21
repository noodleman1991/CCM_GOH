/**
 * Gives the Global Research and Action Agenda its Reader document (2026-11-20),
 * so the reader and the Agenda's report know about each other: the report's
 * page offers "Read online", the Report section can feature it, and editors
 * see its chapters in the document's Chapters tab.
 *
 *   pnpm exec tsx scripts/reader/link-global-agenda.ts                      # dev dry run
 *   pnpm exec tsx scripts/reader/link-global-agenda.ts --execute            # dev write
 *   … --revert [--execute]                                                  # undo: unlink the chapters, delete the document
 *   … --production [--execute | --revert]                                   # PRODUCTION (user only)
 *
 * The document lives at the address "global-agenda", which the reader shows at
 * /reader itself; its chapters keep their addresses. Safe to run twice.
 *
 * It publishes nothing an editor hasn't (2026-11-21): a chapter with
 * unpublished changes keeps them unpublished and a chapter never published
 * stays a draft (saveKeepingDrafts); a document already there with
 * unpublished changes is left as it is. The dry run lists each case.
 */
import en from "../../messages/en.json";
import es from "../../messages/es.json";
import fr from "../../messages/fr.json";
import ar from "../../messages/ar.json";
import { draftStateOf, saveKeepingDrafts, type DraftState } from "../../payload/lib/save-keeping-drafts";

type Row = Record<string, unknown>;
const ADDRESS = "global-agenda";
const REPORT = "global-research-and-action-agenda";
const TITLES = { en: en.reader.documentTitle, es: es.reader.documentTitle, fr: fr.reader.documentTitle, ar: ar.reader.documentTitle } as const;

async function main() {
  const argv = process.argv.slice(2);
  const execute = argv.includes("--execute");
  const revert = argv.includes("--revert");
  const production = argv.includes("--production") || argv.includes("--allow-production");

  const { assertPayloadDatabase, getPayloadInstance, IMPORT_WRITE_CONTEXT, loadEnv } = await import("../payload-import/lib/runtime");
  await loadEnv();
  assertPayloadDatabase(process.env.PAYLOAD_DATABASE_URL, {
    action: revert ? "unlink the Global Agenda's reader document" : execute ? "link the Global Agenda's reader document" : "read the reader documents",
    ...(production ? { allowProduction: true } : {}),
  });
  const payload = await getPayloadInstance();
  const drafts = payload as unknown as Parameters<typeof saveKeepingDrafts>[0];
  const context = IMPORT_WRITE_CONTEXT;
  const say = (line: string) => console.log(`${execute ? "" : "[dry run] "}${line}`);

  const existing = (await payload.find({ collection: "readerDocuments", where: { slug: { equals: ADDRESS } }, depth: 0, draft: true, overrideAccess: true, limit: 1 }))
    .docs[0] as unknown as Row | undefined;
  const chapters = (
    await payload.find({ collection: "docsChapters", where: { collection: { equals: ADDRESS } }, depth: 0, draft: true, overrideAccess: true, pagination: false, sort: "order" })
  ).docs as unknown as Row[];

  const states = async (rows: Row[]) => {
    const counts: Record<DraftState, number> = { published: 0, pending: 0, unpublished: 0 };
    for (const c of rows) counts[await draftStateOf(drafts, "docsChapters", c.id)] += 1;
    return `${counts.published} published, ${counts.pending} with unpublished changes (kept unpublished), ${counts.unpublished} never published (kept as drafts)`;
  };

  if (revert) {
    const linked = existing ? chapters.filter((c) => String(c.document ?? "") === String(existing.id)) : [];
    say(`Unlink ${linked.length} chapters (${await states(linked)}) and delete the document${existing ? "" : " (none found)"}.`);
    if (!execute) return process.exit(0);
    for (const c of linked) await saveKeepingDrafts(drafts, { collection: "docsChapters", id: String(c.id), data: { document: null }, context });
    if (existing) await payload.delete({ collection: "readerDocuments", id: String(existing.id), overrideAccess: true, context });
    console.log("Done.");
    return process.exit(0);
  }

  const report = (await payload.find({ collection: "researchOutputs", where: { slug: { equals: REPORT } }, depth: 0, overrideAccess: true, limit: 1 })).docs[0] as unknown as Row | undefined;
  // A document already there is only updated when it is published with nothing pending.
  const documentState = existing ? await draftStateOf(drafts, "readerDocuments", existing.id) : null;
  const leaveDocument = documentState !== null && documentState !== "published";
  say(
    leaveDocument
      ? `Leave the document "${TITLES.en}" as it is: it has ${documentState === "pending" ? "unpublished changes" : "never been published"}. Publish or discard that in the admin, then run this again to fill in its titles and report.`
      : `${existing ? "Keep" : "Create"} the document "${TITLES.en}" at /reader${report ? `, the online version of the report "${REPORT}"` : " (report not found: not linked)"}.`,
  );
  const unlinked = chapters.filter((c) => !c.document);
  say(`Link ${unlinked.length} of ${chapters.length} Global Agenda chapters to it: ${await states(unlinked)}.`);
  if (!execute) return process.exit(0);

  let id = existing ? String(existing.id) : null;
  if (!id) {
    const created = await payload.create({
      collection: "readerDocuments",
      locale: "en",
      overrideAccess: true,
      context,
      data: { title: TITLES.en, slug: ADDRESS, ...(report ? { researchOutput: report.id } : {}), _status: "published" } as never,
    });
    id = String(created.id);
  } else if (!leaveDocument && report && !existing?.researchOutput) {
    await payload.update({ collection: "readerDocuments", id, locale: "en", data: { researchOutput: report.id, _status: "published" } as never, overrideAccess: true, context });
  }
  if (!leaveDocument) {
    for (const locale of ["es", "fr", "ar"] as const) {
      await payload.update({ collection: "readerDocuments", id, locale, data: { title: TITLES[locale], _status: "published" } as never, overrideAccess: true, context });
    }
  }
  for (const c of unlinked) await saveKeepingDrafts(drafts, { collection: "docsChapters", id: String(c.id), data: { document: id }, context });
  const after = (await payload.find({ collection: "docsChapters", where: { document: { equals: id } }, depth: 0, overrideAccess: true, pagination: false })).docs as unknown as Row[];
  const kept = after.every((c) => c.collection === ADDRESS);
  console.log(`Linked: the document has ${after.length} chapters; their addresses ${kept ? "are unchanged" : "CHANGED — check"}.`);
  process.exit(kept ? 0 : 1);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
