/**
 * Three content fixes (2026-11-30):
 *  - homepage: texts the 2026-11-27 refresh stored as the characters "{}" are
 *    emptied, so the story banner shows the site's own wording again;
 *  - homepage hero: the "Connecting Climate Minds" line above the title goes;
 *  - Global Agenda page: its reader card opens /reader, not the old site.
 *
 *   pnpm exec tsx scripts/content/fix-homepage-and-agenda-2026-11-30.ts            # dev dry run
 *   … --execute                                                                    # write (backup first)
 *   … --revert=<backup> --execute                                                  # undo
 *   … --production                                                                 # PRODUCTION
 *
 * A document with unpublished changes is left alone. Safe to run twice.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { toLocaleData, withIdsFrom } from "../homepage/write";

type Row = Record<string, unknown>;
const OTHERS = ["es", "fr", "ar"] as const;
const PAGE = "research-and-action/global-agenda";
const OLD_READER = /^https?:\/\/reader\.connectingclimateminds\.org\/?$/;
const OLD_TAG = "Connecting Climate Minds";

/** The sections with the fixes made; each one is described in `said`. */
function fix(value: unknown, path: string, said: string[]): unknown {
  if (value === "{}") {
    said.push(`${path}: "{}" → empty`);
    return null;
  }
  if (Array.isArray(value)) return value.map((v, i) => fix(v, `${path}[${i}]`, said));
  if (!value || typeof value !== "object") return value;
  const row = value as Row;
  if (typeof row.href === "string" && OLD_READER.test(row.href)) {
    said.push(`${path}: ${row.href} → /reader, same tab`);
    return { ...row, href: "/reader", target: false };
  }
  const out = Object.fromEntries(Object.entries(row).map(([k, v]) => [k, fix(v, `${path}.${k}`, said)]));
  if (path.startsWith("homepage") && row.blockType === "hero1") {
    const tag = (row.tagLine ?? {}) as Row;
    const texts = Object.values(tag).filter(Boolean);
    if (texts.length && texts.every((t) => t === OLD_TAG)) {
      said.push(`${path}.tagLine: "${OLD_TAG}" → removed`);
      out.tagLine = null;
    }
  }
  return out;
}

async function main() {
  const argv = process.argv.slice(2);
  const execute = argv.includes("--execute");
  const production = argv.includes("--production");
  const revertFrom = argv.find((a) => a.startsWith("--revert="))?.slice("--revert=".length);
  const { assertPayloadDatabase, getPayloadInstance, IMPORT_WRITE_CONTEXT, loadEnv } = await import("../payload-import/lib/runtime");
  await loadEnv();
  assertPayloadDatabase(process.env.PAYLOAD_DATABASE_URL, { action: execute ? "fix the homepage and Global Agenda page" : "read content", ...(production ? { allowProduction: true } : {}) });
  const payload = await getPayloadInstance();
  const context = IMPORT_WRITE_CONTEXT;

  const readHome = async (draft = false) => (await payload.findGlobal({ slug: "homepage", locale: "all", depth: 0, draft })) as unknown as Row;
  const readPage = async (draft = false) =>
    (await payload.find({ collection: "pages", where: { slug: { equals: PAGE } }, locale: "all", depth: 0, limit: 1, draft })).docs[0] as unknown as Row | undefined;
  const writeHome = async (sections: Row[]) => {
    const put = async (locale: string, data: unknown) =>
      (await payload.updateGlobal({ slug: "homepage", locale: locale as never, draft: false, data: { sections: data, _status: "published" } as never, context })) as unknown as Row;
    await put("en", toLocaleData(sections, "en"));
    const saved = (await payload.findGlobal({ slug: "homepage", locale: "en", depth: 0, draft: false })) as unknown as Row;
    for (const l of OTHERS) await put(l, withIdsFrom(saved.sections, toLocaleData(sections, l)));
  };
  const writePage = async (id: string, sections: Row[]) => {
    const put = (locale: string, data: unknown) =>
      payload.update({ collection: "pages", id, locale: locale as never, draft: false, data: { sections: data, _status: "published" } as never, context });
    await put("en", toLocaleData(sections, "en"));
    const saved = (await payload.findByID({ collection: "pages", id, locale: "en", depth: 0 })) as unknown as Row;
    for (const l of OTHERS) await put(l, withIdsFrom(saved.sections, toLocaleData(sections, l)));
  };

  if (revertFrom) {
    const b = JSON.parse(readFileSync(revertFrom, "utf8")) as { home?: Row; page?: Row };
    console.log(`Would put back: ${[b.home && "homepage", b.page && PAGE].filter(Boolean).join(", ")}`);
    if (execute) {
      if (b.home) await writeHome(b.home.sections as Row[]);
      if (b.page) await writePage(String(b.page.id), b.page.sections as Row[]);
      console.log("Done.");
    }
    process.exit(0);
  }

  const [home, page] = [await readHome(), await readPage()];
  const plan: { home?: Row[]; page?: Row[] } = {};
  for (const [key, doc, draft] of [["home", home, await readHome(true)], ["page", page, await readPage(true)]] as const) {
    if (!doc) { console.log(`${key}: not found, skipped`); continue; }
    if (draft?._status === "draft") { console.log(`${key}: has unpublished changes, left alone`); continue; }
    const said: string[] = [];
    const sections = fix(doc.sections ?? [], key === "home" ? "homepage" : "global-agenda", said) as Row[];
    for (const s of said) console.log(`  ${s}`);
    if (said.length) plan[key] = sections;
    else console.log(`  ${key}: nothing to fix`);
  }
  if (!execute) { console.log("\nDry run — nothing was written."); process.exit(0); }
  if (!plan.home && !plan.page) process.exit(0);

  mkdirSync(join(process.cwd(), "backups"), { recursive: true });
  const file = join(process.cwd(), "backups", `homepage-agenda-fix-${production ? "production" : "dev"}-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  writeFileSync(file, JSON.stringify({ ...(plan.home ? { home } : {}), ...(plan.page ? { page } : {}) }, null, 1));
  console.log(`Backup saved: ${file}`);
  if (plan.home) await writeHome(plan.home);
  if (plan.page) await writePage(String(page!.id), plan.page);
  // Read back: nothing but the planned fixes may have changed.
  for (const [key, want, got] of [["home", plan.home, (await readHome()).sections], ["page", plan.page, (await readPage())?.sections]] as const) {
    if (!want) continue;
    let same = true;
    for (const l of ["en", ...OTHERS]) {
      const strip = (v: unknown): unknown =>
        Array.isArray(v) ? v.map(strip)
        : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).filter(([k, x]) => k !== "id" && x !== null && x !== undefined).map(([k, x]) => [k, strip(x)] as const).sort(([a], [b]) => a.localeCompare(b)))
        : v;
      if (JSON.stringify(strip(toLocaleData(want, l))) !== JSON.stringify(strip(toLocaleData(got as Row[], l)))) { same = false; console.log(`  ${key} (${l}): read-back differs`); }
    }
    console.log(`${key}: ${same ? "saved exactly as planned, in all four languages" : "CHECK"}`);
  }
  console.log(`To undo: --revert=${file} --execute`);
  process.exit(0);
}

main().catch((e) => { console.error(e); process.exit(1); });
