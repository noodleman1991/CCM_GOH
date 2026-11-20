/**
 * The 2026-11-20 homepage refresh: new order (new content leads, then what's
 * coming up, stories, communities…), rewritten copy in all four languages, the
 * hero's name fixed, and "New on the hub" in the spotlight layout.
 * Plan: scripts/homepage/refresh-plan.ts.
 *
 *   pnpm exec tsx scripts/homepage/refresh-content.ts                      # dev dry run
 *   pnpm exec tsx scripts/homepage/refresh-content.ts --execute            # dev write (saves a backup first)
 *   pnpm exec tsx scripts/homepage/refresh-content.ts --revert=<backup>    # put a backup back
 *   … --production [--execute | --revert=<backup>]                         # PRODUCTION (user only)
 *
 * `--no-spotlight` keeps the feed's current layout (for a database that does
 * not yet have migration 20261120_053129_content_feed_spotlight).
 *
 * Before writing, the whole current homepage (all languages) is saved to
 * backups/homepage-<timestamp>.json; `--revert=` writes that file's sections
 * back exactly. Nothing is deleted from the database: the old fixed slots stay.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { planRefresh } from "./refresh-plan";
import { toLocaleData, withIdsFrom } from "./write";

type Row = Record<string, unknown>;
const OTHER_LOCALES = ["es", "fr", "ar"] as const;

async function main() {
  const argv = process.argv.slice(2);
  const execute = argv.includes("--execute");
  const production = argv.includes("--production");
  const spotlight = !argv.includes("--no-spotlight");
  const revertFrom = argv.find((a) => a.startsWith("--revert="))?.slice("--revert=".length);

  const { assertPayloadDatabase, getPayloadInstance, IMPORT_WRITE_CONTEXT, loadEnv } = await import("../payload-import/lib/runtime");
  await loadEnv();
  assertPayloadDatabase(process.env.PAYLOAD_DATABASE_URL, {
    action: revertFrom ? "put the homepage back from a backup" : execute ? "refresh the homepage" : "read the homepage",
    ...(production ? { allowProduction: true } : {}),
  });
  const payload = await getPayloadInstance();
  const context = IMPORT_WRITE_CONTEXT;

  const write = async (sections: Row[]) => {
    await payload.updateGlobal({ slug: "homepage", locale: "en", draft: false, data: { sections: toLocaleData(sections, "en"), _status: "published" } as never, context });
    const saved = (await payload.findGlobal({ slug: "homepage", locale: "en", depth: 0, draft: false })) as unknown as Row;
    for (const locale of OTHER_LOCALES) {
      await payload.updateGlobal({
        slug: "homepage",
        locale,
        draft: false,
        data: { sections: withIdsFrom(saved.sections, toLocaleData(sections, locale)), _status: "published" } as never,
        context,
      });
    }
  };

  if (revertFrom) {
    const backup = JSON.parse(readFileSync(revertFrom, "utf8")) as Row;
    const sections = (backup.sections ?? []) as Row[];
    console.log(`Backup holds ${sections.length} sections.`);
    if (!execute) {
      console.log("Dry run — nothing was written. Add --execute to put it back.");
      process.exit(0);
    }
    await write(sections);
    console.log("The homepage is back as it was in the backup. Clear the site cache so visitors see it.");
    process.exit(0);
  }

  const global = (await payload.findGlobal({ slug: "homepage", locale: "all", depth: 0, draft: false })) as unknown as Row;
  const current = (Array.isArray(global.sections) ? global.sections : []) as Row[];
  if (current.length === 0) {
    console.error("The homepage has no Sections (it is still on the old fixed slots). Run move-to-sections.ts first. Nothing was changed.");
    process.exit(1);
  }

  const plan = planRefresh(current, { spotlight });
  console.log("\nNew homepage order");
  plan.sections.forEach((s, i) => {
    const h = (s.heading ?? s.title) as Record<string, string | null> | undefined;
    console.log(`  ${String(i + 1).padEnd(3)} ${String(s.blockType).padEnd(18)} ${(h?.en ?? "").slice(0, 60)}${s.layout ? `  [${s.layout}]` : ""}`);
  });
  for (const r of plan.removed) console.log(`Taken off: ${r.blockType} — ${r.why}`);
  if (plan.kept.length) console.log(`Kept as they are (not part of the plan): ${plan.kept.join(", ")}`);
  if (plan.missing.length) console.log(`Not on this homepage, skipped: ${plan.missing.join(", ")}`);

  if (!execute) {
    console.log("\nDry run — nothing was written. Re-run with --execute to apply.");
    process.exit(0);
  }

  const dir = join(process.cwd(), "backups");
  mkdirSync(dir, { recursive: true });
  const file = join(dir, `homepage-${production ? "production" : "dev"}-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  writeFileSync(file, JSON.stringify(global, null, 1));
  console.log(`\nBackup saved: ${file}`);

  await write(plan.sections);
  console.log(`Done: ${plan.sections.length} sections written in en, es, fr, ar. To undo: --revert=${file} --execute`);
  console.log(`Clear the site cache so visitors see it:`);
  console.log(`  curl -X POST <site>/api/cache/revalidate -H "Authorization: Bearer $ADMIN_API_KEY" -H 'content-type: application/json' -d '{"all":true}'`);
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
