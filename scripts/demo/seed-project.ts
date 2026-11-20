/**
 * A demo project with three pages (2026-11-20), for checking projects-as-pages
 * on a dev database. LOCAL/DEV ONLY — refuses production.
 *
 *   pnpm exec tsx scripts/demo/seed-project.ts            # create or refresh "Coastal Livelihoods Study"
 *   pnpm exec tsx scripts/demo/seed-project.ts --remove   # delete it, its pages, and unlink the content
 *
 * Links two existing research outputs and one case study to the project, so
 * the overview's Content feed (no filter set) shows exactly those.
 */
// A module, not a global script: the demo seeds each declare the same helper names.
export {};

type Row = Record<string, unknown>;
const SLUG = "coastal-livelihoods-study";

const text = (t: string) => ({ type: "text", version: 1, text: t, format: 0, detail: 0, mode: "normal", style: "" });
const para = (t: string) => ({ type: "paragraph", version: 1, format: "", indent: 0, direction: "ltr", textFormat: 0, children: [text(t)] });
const h2 = (t: string) => ({ type: "heading", tag: "h2", version: 1, format: "", indent: 0, direction: "ltr", children: [text(t)] });
const lexical = (children: unknown[]) => ({ root: { type: "root", version: 1, format: "", indent: 0, direction: "ltr", children } });

const TABLE = "Site\t2022\t2023\nGazi\t60%\t72%\nVanga\t51%\t64%\nShimoni\t47%\t58%";

async function main() {
  const remove = process.argv.includes("--remove");
  const { assertPayloadDatabase, getPayloadInstance, IMPORT_WRITE_CONTEXT, loadEnv } = await import("../payload-import/lib/runtime");
  await loadEnv();
  assertPayloadDatabase(process.env.PAYLOAD_DATABASE_URL, { action: remove ? "remove the demo project" : "write the demo project" });
  const payload = await getPayloadInstance();
  const context = IMPORT_WRITE_CONTEXT;
  const ids = (docs: Array<{ id: unknown }>) => docs.map((d) => String(d.id));

  const existing = (await payload.find({ collection: "projects", where: { slug: { equals: SLUG } }, limit: 1, depth: 0, draft: true, overrideAccess: true })).docs[0];

  // Unlink whatever points at the project, then remove its pages and the project.
  const unlink = async (projectId: string) => {
    for (const collection of ["researchOutputs", "caseStudies"] as const) {
      const linked = await payload.find({ collection, where: { projects: { in: [projectId] } }, limit: 50, depth: 0, overrideAccess: true });
      for (const doc of linked.docs as unknown as Row[]) {
        const keep = ((doc.projects as unknown[]) ?? []).map((p) => (typeof p === "object" && p ? String((p as Row).id) : String(p))).filter((p) => p !== projectId);
        await payload.update({ collection, id: String(doc.id), data: { projects: keep } as never, overrideAccess: true, context });
      }
    }
  };
  if (existing) {
    await unlink(String(existing.id));
    const pages = await payload.find({ collection: "projectPages", where: { project: { equals: existing.id } }, limit: 50, depth: 0, draft: true, overrideAccess: true });
    for (const id of ids(pages.docs)) await payload.delete({ collection: "projectPages", id, overrideAccess: true, context });
    await payload.delete({ collection: "projects", id: String(existing.id), overrideAccess: true, context });
  }
  if (remove) {
    console.log(existing ? "Removed the demo project, its pages and its links." : "Nothing to remove.");
    process.exit(0);
  }

  const orgs = ids((await payload.find({ collection: "organizations", where: { showOnSite: { not_equals: false } }, limit: 3, depth: 0, overrideAccess: true, sort: "name" })).docs);
  const photos = ids((await payload.find({ collection: "media", where: { mimeType: { in: ["image/jpeg", "image/jpg"] } }, limit: 6, depth: 0, overrideAccess: true, sort: "-createdAt" })).docs);
  const outputs = ids((await payload.find({ collection: "researchOutputs", limit: 2, depth: 0, overrideAccess: true, sort: "-createdAt" })).docs);
  const caseStudy = (await payload.find({ collection: "caseStudies", where: { moderationStatus: { equals: "approved" } }, limit: 1, depth: 0, overrideAccess: true, sort: "-createdAt" })).docs[0] as unknown as Row | undefined;
  if (orgs.length < 2 || photos.length < 3 || outputs.length < 2 || !caseStudy) throw new Error("Needs 2 organisations, 3 photos, 2 research outputs and 1 approved case study.");

  const project = await payload.create({
    collection: "projects",
    locale: "en",
    overrideAccess: true,
    context,
    data: {
      name: "Coastal Livelihoods Study",
      slug: SLUG,
      description: "How three Kenyan fishing communities are adapting as catches fall and storms grow — and what their own data says works.",
      stage: "active",
      startDate: "2023-03-01T00:00:00.000Z",
      endDate: "2026-12-31T00:00:00.000Z",
      coverImage: { asset: photos[0], alt: "Fishing boats at low tide" },
      leadOrganization: orgs[0],
      partnerOrganizations: orgs.slice(1, 3),
      website: "https://connectingclimateminds.org",
      regions: ["ssa"],
      _status: "published",
      sections: [
        {
          blockType: "textSection",
          body: lexical([
            h2("Why this study"),
            para("Fishing families on the Kenyan coast told us their incomes were falling faster than official figures showed. This study measures it with them, site by site, and tests the adaptations they are already trying."),
          ]),
        },
        {
          blockType: "keyFigures",
          heading: "So far",
          items: [
            { value: "3", label: "fishing communities" },
            { value: "412", label: "households surveyed" },
            { value: "72%", label: "lost income in 2023", note: "Gazi" },
          ],
          source: "Coastal Livelihoods Study, 2023 survey",
        },
        { blockType: "contentFeed", heading: "What the project has published", kinds: ["researchOutputs", "caseStudies"], fill: "automatic", count: 6, layout: "grid" },
      ],
    } as never,
  });
  // No Arabic name: publishing one would need every required section field filled in Arabic too.
  // The Arabic page shows the English name, which is what readers see until a translation is made.

  const page = (title: string, slug: string, sections: Row[], extra: Row = {}) =>
    payload.create({
      collection: "projectPages",
      locale: "en",
      overrideAccess: true,
      context,
      data: { project: project.id, title, slug, sections, _status: "published", ...extra } as never,
    });
  await page("Findings", "findings", [
    { blockType: "textSection", body: lexical([h2("Incomes fell at every site"), para("Between 2022 and 2023 the share of households reporting lost income rose at all three sites, most at Gazi.")]) },
    {
      blockType: "chart",
      heading: "Households reporting lost income",
      chartType: "groupedBar",
      data: TABLE,
      highlight: "2023",
      unit: "% of households",
      alt: "At all three sites more households lost income in 2023 than in 2022; Gazi is highest at 72%.",
      source: "Coastal Livelihoods Study",
    },
    { blockType: "dataTable", heading: "The numbers", data: TABLE, highlight: "column:2023", firstColumnLabels: true, source: "Coastal Livelihoods Study" },
  ]);
  await page("Gallery", "gallery", [{ blockType: "pictures", layout: "feature", items: photos.slice(0, 5).map((image, n) => ({ image, caption: `From the field ${n + 1}` })) }]);
  await page("The team", "team", [{ blockType: "peopleWidget", limit: 6 }], { menuLabel: "Team" });
  await page("Internal notes", "notes", [{ blockType: "textSection", body: lexical([para("Not in the menu.")]) }], { showInMenu: false });

  // Link content to the project.
  for (const id of outputs) await payload.update({ collection: "researchOutputs", id, data: { projects: [project.id] } as never, overrideAccess: true, context });
  await payload.update({ collection: "caseStudies", id: String(caseStudy.id), data: { projects: [project.id] } as never, overrideAccess: true, context });

  // Two many-to-many conditions together (project AND one of its tags) must still find the case study.
  const tag = ((caseStudy.tags as unknown[]) ?? [])[0];
  if (tag) {
    const both = await payload.count({
      collection: "caseStudies",
      where: { and: [{ projects: { in: [project.id] } }, { tags: { in: [typeof tag === "object" ? (tag as Row).id : tag] } }] },
      overrideAccess: true,
    });
    console.log(`Project AND tag finds the case study: ${both.totalDocs === 1 ? "yes" : `NO (${both.totalDocs})`}`);
  }
  console.log(`Saved /projects/${SLUG} (id ${project.id}) with pages findings, gallery, team (+ notes, hidden); linked ${outputs.length} research outputs and 1 case study.`);
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
