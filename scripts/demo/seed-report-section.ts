/**
 * Demo of the Report section (2026-11-20). LOCAL/DEV ONLY — refuses production.
 *
 *   pnpm exec tsx scripts/demo/seed-report-section.ts            # two Report sections on /demo-about
 *   pnpm exec tsx scripts/demo/seed-report-section.ts --remove   # take them off again
 *
 * Needs scripts/demo/seed-subpage.ts (the page) and seed-reader-document.ts
 * (the document) first. One section features the demo reader document (read
 * online); the other an approved research output (its page and its PDF).
 */
export {};

type Row = Record<string, unknown>;
const PAGE = "demo-about";
const DOC = "demo-coastal-report";
const OUTPUT = "latin-america-and-the-caribbean-regional-agenda";

async function main() {
  const remove = process.argv.includes("--remove");
  const { assertPayloadDatabase, getPayloadInstance, IMPORT_WRITE_CONTEXT, loadEnv } = await import("../payload-import/lib/runtime");
  await loadEnv();
  assertPayloadDatabase(process.env.PAYLOAD_DATABASE_URL, { action: remove ? "remove the demo Report sections" : "write the demo Report sections" });
  const payload = await getPayloadInstance();
  const context = IMPORT_WRITE_CONTEXT;
  const one = async (collection: string, slug: string) =>
    (await payload.find({ collection: collection as never, where: { slug: { equals: slug } }, limit: 1, depth: 0, overrideAccess: true, draft: true })).docs[0] as unknown as Row | undefined;

  const page = await one("pages", PAGE);
  if (!page) throw new Error(`Run scripts/demo/seed-subpage.ts first (no /${PAGE}).`);
  const kept = ((page.sections as Row[] | undefined) ?? []).filter((s) => s.blockType !== "report");
  let sections: Row[] = kept;
  if (!remove) {
    const doc = await one("readerDocuments", DOC);
    const output = await one("researchOutputs", OUTPUT);
    if (!doc) throw new Error("Run scripts/demo/seed-reader-document.ts first.");
    sections = [
      ...kept,
      { blockType: "report", heading: "Our latest report", item: { relationTo: "readerDocuments", value: doc.id } },
      ...(output ? [{ blockType: "report", item: { relationTo: "researchOutputs", value: output.id } }] : []),
    ];
  }
  await payload.update({ collection: "pages", id: String(page.id), locale: "en", data: { sections, _status: "published" } as never, overrideAccess: true, context });
  console.log(remove ? `Took the Report sections off /${PAGE}.` : `Added ${sections.length - kept.length} Report sections to /${PAGE}.`);
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
