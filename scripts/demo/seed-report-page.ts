/**
 * Demo of a report page that reads like the reader (2026-11-20). LOCAL/DEV ONLY — refuses production.
 *
 *   pnpm exec tsx scripts/demo/seed-report-page.ts            # an approved, report-layout research output
 *   pnpm exec tsx scripts/demo/seed-report-page.ts --remove   # delete it again
 *
 * Its text borrows two Global Agenda chapters (one with headings, one with
 * footnotes) so the page shows its "On this page" menu and footnotes. It is in
 * the demo project, and the demo reader document (seed-reader-document.ts)
 * becomes its online version, so the page offers "Read online".
 */
export {};

type Row = Record<string, unknown>;
const SLUG = "demo-coastal-report-output";
const DOC = "demo-coastal-report";
const PROJECT = "coastal-livelihoods-study";

async function main() {
  const remove = process.argv.includes("--remove");
  const { assertPayloadDatabase, getPayloadInstance, IMPORT_WRITE_CONTEXT, loadEnv } = await import("../payload-import/lib/runtime");
  await loadEnv();
  assertPayloadDatabase(process.env.PAYLOAD_DATABASE_URL, { action: remove ? "remove the demo report" : "write the demo report" });
  const payload = await getPayloadInstance();
  const context = IMPORT_WRITE_CONTEXT;
  const one = async (collection: string, where: Row) =>
    (await payload.find({ collection: collection as never, where: where as never, limit: 1, depth: 0, overrideAccess: true, draft: true })).docs[0] as unknown as Row | undefined;

  const doc = await one("readerDocuments", { slug: { equals: DOC } });
  const old = await one("researchOutputs", { slug: { equals: SLUG } });
  if (doc && old && String(doc.researchOutput ?? "") === String(old.id)) {
    await payload.update({ collection: "readerDocuments", id: String(doc.id), data: { researchOutput: null, _status: "published" } as never, overrideAccess: true, context });
  }
  if (old) await payload.delete({ collection: "researchOutputs", id: String(old.id), overrideAccess: true, context });
  if (remove) {
    console.log("Removed the demo report.");
    process.exit(0);
  }

  const chapterBody = async (slug: string) => {
    const c = await one("docsChapters", { and: [{ collection: { equals: "global-agenda" } }, { slug: { equals: slug } }] });
    return ((c?.body as { root?: { children?: unknown[] } } | undefined)?.root?.children ?? []) as unknown[];
  };
  const children = [...(await chapterBody("global-research-agenda")), ...(await chapterBody("introduction"))];
  const project = await one("projects", { slug: { equals: PROJECT } });

  const output = await payload.create({
    collection: "researchOutputs",
    locale: "en",
    overrideAccess: true,
    context,
    data: {
      title: "Coastal Livelihoods Report (demo)",
      slug: SLUG,
      excerpt: "A demo report page: its headings make an “On this page” menu and its footnotes are collected after the text.",
      outputType: "report",
      layout: "report",
      moderationStatus: "approved",
      publishDate: "2026-11-01",
      body: { root: { type: "root", version: 1, format: "", indent: 0, direction: "ltr", children } },
      ...(project ? { projects: [project.id] } : {}),
    } as never,
  });
  if (doc) {
    await payload.update({ collection: "readerDocuments", id: String(doc.id), data: { researchOutput: output.id, _status: "published" } as never, overrideAccess: true, context });
  }
  console.log(`Saved /research-and-action/research-outputs/${SLUG} (${children.length} blocks)${doc ? `, read online at /reader/${DOC}` : ""}.`);
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
