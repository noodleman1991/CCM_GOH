/**
 * Demo + live check of sub-pages (2026-11-20). LOCAL/DEV ONLY — refuses production.
 *
 *   pnpm exec tsx scripts/demo/seed-subpage.ts            # "About the hub" with a sub-page "Our team"
 *   pnpm exec tsx scripts/demo/seed-subpage.ts --remove   # delete both
 *
 * On the way it checks the real hooks: the sub-page's address follows its
 * parent, follows it again when the parent is published at a new address,
 * a page can't be put under its own sub-page, and clearing the parent brings
 * the page back to the top level.
 */
export {};

type Row = Record<string, unknown>;
const PARENT = "demo-about";
const LEAF = "our-team";

const text = (t: string) => ({ type: "text", version: 1, text: t, format: 0, detail: 0, mode: "normal", style: "" });
const para = (t: string) => ({ type: "paragraph", version: 1, format: "", indent: 0, direction: "ltr", textFormat: 0, children: [text(t)] });
const h2 = (t: string) => ({ type: "heading", tag: "h2", version: 1, format: "", indent: 0, direction: "ltr", children: [text(t)] });
const lexical = (children: unknown[]) => ({ root: { type: "root", version: 1, format: "", indent: 0, direction: "ltr", children } });

async function main() {
  const remove = process.argv.includes("--remove");
  const { assertPayloadDatabase, getPayloadInstance, IMPORT_WRITE_CONTEXT, loadEnv } = await import("../payload-import/lib/runtime");
  await loadEnv();
  assertPayloadDatabase(process.env.PAYLOAD_DATABASE_URL, { action: remove ? "remove the demo sub-page" : "write the demo sub-page" });
  const payload = await getPayloadInstance();
  const context = IMPORT_WRITE_CONTEXT;
  const find = async (slug: string) =>
    (await payload.find({ collection: "pages", where: { slug: { equals: slug } }, limit: 1, depth: 0, overrideAccess: true, draft: true })).docs[0] as unknown as Row | undefined;
  const slugOf = async (id: unknown) => ((await payload.findByID({ collection: "pages", id: String(id), depth: 0, overrideAccess: true })) as unknown as Row).slug;

  for (const slug of [`${PARENT}/${LEAF}`, `${PARENT}-moved/${LEAF}`, LEAF, PARENT, `${PARENT}-moved`]) {
    const doc = await find(slug);
    if (doc) await payload.delete({ collection: "pages", id: String(doc.id), overrideAccess: true, context });
  }
  if (remove) {
    console.log("Removed the demo pages.");
    process.exit(0);
  }

  const check = (label: string, ok: boolean, got?: unknown) => {
    console.log(`${ok ? "ok  " : "FAIL"} ${label}${ok ? "" : ` (got ${JSON.stringify(got)})`}`);
    if (!ok) process.exitCode = 1;
  };

  const parent = await payload.create({
    collection: "pages",
    locale: "en",
    overrideAccess: true,
    context,
    data: {
      title: "About the hub",
      slug: PARENT,
      _status: "published",
      sections: [{ blockType: "textSection", body: lexical([h2("About the hub"), para("Who we are and how the hub works.")]) }],
    } as never,
  });
  const child = await payload.create({
    collection: "pages",
    locale: "en",
    overrideAccess: true,
    context,
    data: {
      title: "Our team",
      slug: LEAF,
      parent: parent.id,
      _status: "published",
      sections: [{ blockType: "textSection", body: lexical([h2("Our team"), para("The people who keep the hub running.")]) }],
    } as never,
  });
  check("a sub-page's address goes under its parent's", (await slugOf(child.id)) === `${PARENT}/${LEAF}`, await slugOf(child.id));

  await payload.update({ collection: "pages", id: parent.id, data: { slug: `${PARENT}-moved`, _status: "published" } as never, overrideAccess: true, context });
  check("publishing the parent at a new address moves the sub-page", (await slugOf(child.id)) === `${PARENT}-moved/${LEAF}`, await slugOf(child.id));

  let refused = "";
  try {
    await payload.update({ collection: "pages", id: parent.id, data: { parent: child.id } as never, overrideAccess: true, context });
  } catch (error) {
    refused = String((error as { data?: { errors?: Array<{ message?: string }> } }).data?.errors?.[0]?.message ?? error);
  }
  check("a page can't go under its own sub-page", refused.includes("can't sit under itself"), refused);

  await payload.update({ collection: "pages", id: parent.id, data: { slug: PARENT, _status: "published" } as never, overrideAccess: true, context });
  check("…and back again", (await slugOf(child.id)) === `${PARENT}/${LEAF}`, await slugOf(child.id));

  console.log(`Saved /${PARENT} with its sub-page /${PARENT}/${LEAF}.`);
  process.exit(process.exitCode ?? 0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
