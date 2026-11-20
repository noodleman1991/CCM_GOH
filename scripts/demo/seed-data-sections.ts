/**
 * A demo page with one of every data & picture section (2026-11-20), for
 * checking them on a dev database. LOCAL/DEV ONLY — refuses production.
 *
 *   pnpm exec tsx scripts/demo/seed-data-sections.ts            # create or update /demo-data-sections
 *   pnpm exec tsx scripts/demo/seed-data-sections.ts --remove   # delete it
 */
// A module, not a global script: the demo seeds each declare the same helper names.
export {};

type Row = Record<string, unknown>;
const SLUG = "demo-data-sections";

const text = (t: string) => ({ type: "text", version: 1, text: t, format: 0, detail: 0, mode: "normal", style: "" });
const para = (t: string) => ({ type: "paragraph", version: 1, format: "", indent: 0, direction: "ltr", textFormat: 0, children: [text(t)] });
const h2 = (t: string) => ({ type: "heading", tag: "h2", version: 1, format: "", indent: 0, direction: "ltr", children: [text(t)] });
const embed = (fields: Row) => ({ type: "block", version: 2, format: "", fields: { blockName: "", ...fields } });
const lexical = (children: unknown[]) => ({ root: { type: "root", version: 1, format: "", indent: 0, direction: "ltr", children } });

const TABLE = "Region\t2022\t2023\tChange\nSub-Saharan Africa\t61%\t72%\t+11\nLatin America & the Caribbean\t58%\t64%\t+6\nCentral & Southern Asia\t49%\t57%\t+8\nOceania\t33%\t41%\t+8";

async function main() {
  const remove = process.argv.includes("--remove");
  const { assertPayloadDatabase, getPayloadInstance, IMPORT_WRITE_CONTEXT, loadEnv } = await import("../payload-import/lib/runtime");
  await loadEnv();
  assertPayloadDatabase(process.env.PAYLOAD_DATABASE_URL, { action: remove ? "remove the demo page" : "write the demo page" });
  const payload = await getPayloadInstance();
  const context = IMPORT_WRITE_CONTEXT;

  const existing = await payload.find({ collection: "pages", where: { slug: { equals: SLUG } }, limit: 1, depth: 0, draft: true, overrideAccess: true });
  if (remove) {
    if (existing.docs[0]) await payload.delete({ collection: "pages", id: existing.docs[0].id, overrideAccess: true, context });
    console.log(existing.docs[0] ? "Removed." : "Nothing to remove.");
    process.exit(0);
  }

  const media = await payload.find({ collection: "media", where: { mimeType: { in: ["image/jpeg", "image/jpg"] } }, limit: 5, depth: 0, overrideAccess: true, sort: "-createdAt" });
  const images = media.docs.map((d) => d.id);
  if (images.length < 3) throw new Error("Needs at least 3 images in media.");

  const sections: Row[] = [
    { blockType: "hero1", title: "Data & picture sections", body: lexical([para("A demo page: every new section, as visitors see it.")]) },
    {
      blockType: "keyFigures",
      heading: "What the survey found",
      items: [
        { value: "72%", label: "of households lost income after the floods", note: "Sub-Saharan Africa, 2023" },
        { value: "1,204", label: "households surveyed" },
        { value: "7", label: "regions" },
        { value: "$3.2m", label: "in community-led adaptation" },
      ],
      source: "Connecting Climate Minds survey, 2023",
    },
    {
      blockType: "textSection",
      body: lexical([
        h2("How the floods changed incomes"),
        para("Across every region we surveyed, the share of households reporting lost income rose between 2022 and 2023."),
        embed({ id: "rt-chart", blockType: "storyChart", chartType: "line", title: "Households reporting lost income (%)", pastedData: TABLE.split("\n").map((l) => l.split("\t").slice(0, 3).join("\t")).join("\n"), caption: "Lost income rose everywhere.", source: "CCM survey" }),
        para("The table below gives the numbers behind the chart."),
        embed({ id: "rt-table", blockType: "dataTable", data: TABLE, highlight: "column:2023", firstColumnLabels: true, source: "CCM survey" }),
        embed({ id: "rt-figures", blockType: "keyFigures", items: [{ value: "+11", label: "points in Sub-Saharan Africa" }, { value: "+6", label: "points in Latin America" }] }),
      ]),
    },
    {
      blockType: "chart",
      heading: "Lost income by region",
      chartType: "groupedBar",
      data: TABLE.split("\n").map((l) => l.split("\t").slice(0, 3).join("\t")).join("\n"),
      highlight: "2023",
      unit: "% of households",
      alt: "In every region more households lost income in 2023 than in 2022; Sub-Saharan Africa is highest at 72%.",
      annotations: [{ atLabel: "Sub-Saharan Africa", text: "Highest" }],
      caption: "2023 highlighted.",
      source: "CCM survey",
      sourceUrl: "https://connectingclimateminds.org",
    },
    { blockType: "dataTable", heading: "The numbers", data: TABLE, highlight: "column:2023", firstColumnLabels: true, caption: "Share of households reporting lost income", source: "CCM survey", sourceUrl: "https://connectingclimateminds.org" },
    { blockType: "pictures", heading: "From the field", layout: "feature", items: images.slice(0, 5).map((id, n) => ({ image: id, caption: `Field photo ${n + 1}`, credit: "CCM" })) },
    { blockType: "pictures", heading: "Side by side", layout: "pair", items: images.slice(0, 2).map((id) => ({ image: id, caption: "A pair" })) },
  ];

  const data = { title: "Data & picture sections (demo)", slug: SLUG, sections, _status: "published" } as never;
  const saved = existing.docs[0]
    ? await payload.update({ collection: "pages", id: existing.docs[0].id, locale: "en", data, overrideAccess: true, context })
    : await payload.create({ collection: "pages", locale: "en", data, overrideAccess: true, context });

  const body = ((saved as unknown as Row).sections as Row[]).find((s) => s.blockType === "textSection")?.body as Row;
  const chartNode = JSON.stringify(body).match(/"blockType":"storyChart".*?"renderStatus":"(\w+)"/);
  console.log(`Saved /${SLUG} (id ${saved.id}). Rich-text chart drawn on save: ${chartNode?.[1] ?? "no status"}`);
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
