/**
 * Demo + live check of reader documents (2026-11-20). LOCAL/DEV ONLY — refuses production.
 *
 *   pnpm exec tsx scripts/demo/seed-reader-document.ts            # "Coastal Livelihoods Report" with 2 chapters
 *   pnpm exec tsx scripts/demo/seed-reader-document.ts --remove   # delete it and its chapters
 *
 * On the way it checks the real hooks: a chapter's hidden key follows its
 * document, two documents may each have an "introduction", and renaming a
 * document keeps its chapters with it.
 */
export {};

type Row = Record<string, unknown>;
const DOC = "demo-coastal-report";
const PROJECT = "coastal-livelihoods-study";

const text = (t: string) => ({ type: "text", version: 1, text: t, format: 0, detail: 0, mode: "normal", style: "" });
const para = (t: string) => ({ type: "paragraph", version: 1, format: "", indent: 0, direction: "ltr", textFormat: 0, children: [text(t)] });
const h2 = (t: string) => ({ type: "heading", tag: "h2", version: 1, format: "", indent: 0, direction: "ltr", children: [text(t)] });
const lexical = (children: unknown[]) => ({ root: { type: "root", version: 1, format: "", indent: 0, direction: "ltr", children } });

async function main() {
  const remove = process.argv.includes("--remove");
  const { assertPayloadDatabase, getPayloadInstance, IMPORT_WRITE_CONTEXT, loadEnv } = await import("../payload-import/lib/runtime");
  await loadEnv();
  assertPayloadDatabase(process.env.PAYLOAD_DATABASE_URL, { action: remove ? "remove the demo reader document" : "write the demo reader document" });
  const payload = await getPayloadInstance();
  const context = IMPORT_WRITE_CONTEXT;

  for (const slug of [DOC, `${DOC}-renamed`]) {
    const found = await payload.find({ collection: "readerDocuments", where: { slug: { equals: slug } }, depth: 0, draft: true, overrideAccess: true, pagination: false });
    for (const doc of found.docs) {
      const chapters = await payload.find({ collection: "docsChapters", where: { document: { equals: doc.id } }, depth: 0, draft: true, overrideAccess: true, pagination: false });
      for (const c of chapters.docs) await payload.delete({ collection: "docsChapters", id: c.id, overrideAccess: true, context });
      await payload.delete({ collection: "readerDocuments", id: doc.id, overrideAccess: true, context });
    }
  }
  if (remove) {
    console.log("Removed the demo reader document.");
    process.exit(0);
  }

  const check = (label: string, ok: boolean, got?: unknown) => {
    console.log(`${ok ? "ok  " : "FAIL"} ${label}${ok ? "" : ` (got ${JSON.stringify(got)})`}`);
    if (!ok) process.exitCode = 1;
  };

  const project = (await payload.find({ collection: "projects", where: { slug: { equals: PROJECT } }, limit: 1, depth: 0, overrideAccess: true, draft: true })).docs[0] as unknown as Row | undefined;
  const doc = await payload.create({
    collection: "readerDocuments",
    locale: "en",
    overrideAccess: true,
    context,
    data: {
      title: "Coastal Livelihoods Report",
      slug: DOC,
      summary: "What two years of listening to fishing communities taught us about climate, income and care.",
      ...(project ? { project: project.id } : {}),
      _status: "published",
    } as never,
  });

  const chapter = (order: number, title: string, slug: string, body: unknown[]) =>
    payload.create({
      collection: "docsChapters",
      overrideAccess: true,
      context,
      data: { title, slug, order, document: doc.id, body: lexical(body), _status: "published" } as never,
    });
  const intro = await chapter(1, "Introduction", "introduction", [
    para("Fishing communities along three coastlines told us how a changing sea changes their lives."),
    h2("Why this study"),
    para("Most climate data counts fish, not families. We set out to count both."),
    h2("How to read this report"),
    para("Each chapter stands on its own; the menu on the side takes you to any of them."),
  ]);
  await chapter(2, "Methods", "methods", [
    para("We spent two seasons with 14 villages, combining household surveys with listening circles."),
    h2("Who took part"),
    para("412 households, of which 61% were led by women."),
  ]);

  const key = async (id: unknown) => ((await payload.findByID({ collection: "docsChapters", id: String(id), depth: 0, overrideAccess: true, draft: true })) as unknown as Row).collection;
  check("a chapter's key follows its document", (await key(intro.id)) === DOC, await key(intro.id));

  const agendaIntro = await payload.find({ collection: "docsChapters", where: { and: [{ collection: { equals: "global-agenda" } }, { slug: { equals: "introduction" } }] }, depth: 0, overrideAccess: true, limit: 1 });
  check("the Global Agenda keeps its own “introduction” beside this one", agendaIntro.docs.length === 1, agendaIntro.docs.length);

  let refused = "";
  try {
    await chapter(3, "Introduction again", "introduction", [para("x")]);
  } catch (error) {
    refused = String((error as { data?: { errors?: Array<{ message?: string }> } }).data?.errors?.[0]?.message ?? error);
  }
  check("one document can't have two chapters at the same address", refused.includes("already uses this address"), refused);

  await payload.update({ collection: "readerDocuments", id: doc.id, data: { slug: `${DOC}-renamed`, _status: "published" } as never, overrideAccess: true, context });
  const found = await payload.find({ collection: "docsChapters", where: { or: [{ collection: { equals: `${DOC}-renamed` } }, { "document.slug": { equals: `${DOC}-renamed` } }] }, depth: 0, overrideAccess: true, pagination: false });
  check("renaming the document keeps its chapters with it", found.docs.length === 2, found.docs.length);
  await payload.update({ collection: "readerDocuments", id: doc.id, data: { slug: DOC, _status: "published" } as never, overrideAccess: true, context });

  console.log(`Saved /reader/${DOC} with 2 chapters${project ? `, part of /projects/${PROJECT}` : ""}.`);
  process.exit(process.exitCode ?? 0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
