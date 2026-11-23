/**
 * Fills in the missing Spanish, French and Arabic text of the CMS content that
 * had none (2026-11-23): the 35 lived-experience stories (title + description)
 * and the news posts (title, subtitle, excerpt, article, picture alt text).
 * It also tidies stray spaces in the English story titles ("Sunday 's").
 *
 *   pnpm exec tsx scripts/translations/apply-content.ts                       # dev dry run
 *   pnpm exec tsx scripts/translations/apply-content.ts --execute             # dev write (backup first)
 *   pnpm exec tsx scripts/translations/apply-content.ts --revert=<backup> --execute
 *   … --production [--execute | --revert=<backup> --execute]                 # PRODUCTION (user only)
 *
 * Rules: a language's field is written only when it is empty or still a copy
 * of the English — a real translation an editor wrote is never touched. News
 * posts must still carry the English title the translation was made from;
 * stories must match the title pattern (scripts/translations/stories.ts).
 * Anything that doesn't fit is listed and left alone.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tidyStory, translateStory, type Lang } from "./stories";
import { NEWS, textPieces, translateRichText } from "./news";

type Row = Record<string, unknown>;
type Localized = Partial<Record<"en" | Lang, unknown>>;
const LANGS: Lang[] = ["es", "fr", "ar"];

interface Write {
  collection: "livedExperiences" | "newsPosts";
  id: string;
  locale: "en" | Lang;
  data: Row;
  what: string;
}

const loc = (row: Row, field: string): Localized => ((row[field] ?? {}) as Localized);
const str = (v: unknown) => (typeof v === "string" ? v : "");
/** Empty, or still the English copy. */
const untranslated = (value: unknown, english: unknown) =>
  value == null || (typeof value === "string" && value.trim() === "") || JSON.stringify(value) === JSON.stringify(english);

function planStories(rows: Row[], skipped: string[]): Write[] {
  const writes: Write[] = [];
  for (const row of rows) {
    const id = String(row.id);
    const title = loc(row, "title");
    const description = loc(row, "description");
    const en = str(title.en);
    if (!en) {
      skipped.push(`story ${id}: no English title`);
      continue;
    }
    const tidy = tidyStory(en, str(description.en) || null);
    if (tidy.title !== en || (description.en && tidy.description !== description.en)) {
      writes.push({ collection: "livedExperiences", id, locale: "en", data: { title: tidy.title, description: tidy.description }, what: `tidy English: ${tidy.title}` });
    }
    for (const lang of LANGS) {
      if (!untranslated(title[lang], title.en)) continue;
      const out = translateStory(en, lang);
      if ("problem" in out) {
        skipped.push(`story ${id} (${lang}): ${out.problem}`);
        continue;
      }
      const data: Row = { title: out.title };
      if (untranslated(description[lang], description.en)) data.description = out.description;
      writes.push({ collection: "livedExperiences", id, locale: lang, data, what: out.title });
    }
  }
  return writes;
}

function planNews(rows: Row[], skipped: string[]): Write[] {
  const writes: Write[] = [];
  const byId = new Map(rows.map((r) => [String(r.id), r]));
  for (const source of NEWS) {
    const row = byId.get(source.id);
    if (!row) {
      skipped.push(`news ${source.id}: not in this database`);
      continue;
    }
    if (str(loc(row, "title").en) !== source.englishTitle) {
      skipped.push(`news ${source.id}: English title changed since translating — “${str(loc(row, "title").en)}”`);
      continue;
    }
    const enContent = loc(row, "content").en;
    for (const lang of LANGS) {
      const t = source.langs[lang];
      if (!t) continue;
      const data: Row = {};
      for (const field of ["title", "subtitle", "excerpt"] as const) {
        const value = t[field];
        if (value && untranslated(loc(row, field)[lang], loc(row, field).en)) data[field] = value;
      }
      const image = row.image as Row | null | undefined;
      if (t.imageAlt && image && image.asset) {
        const alt = (image.alt ?? {}) as Localized;
        if (untranslated(alt[lang], alt.en)) data.image = { asset: image.asset, alt: t.imageAlt };
      }
      if (t.content) {
        const current = loc(row, "content")[lang];
        const stillEnglish = current == null || JSON.stringify(textPieces(current)) === JSON.stringify(textPieces(enContent));
        if (stillEnglish) {
          if (textPieces(enContent).length !== source.contentPieces) {
            skipped.push(`news ${source.id} (${lang}): the English article has changed since translating — article left as it is`);
          } else {
            const translated = translateRichText(enContent, t.content, t.blockAlt);
            if (translated) data.content = translated;
          }
        }
      }
      if (Object.keys(data).length) writes.push({ collection: "newsPosts", id: source.id, locale: lang, data, what: `${Object.keys(data).join(", ")} — ${t.title ?? str(loc(row, "title")[lang])}` });
    }
  }
  return writes;
}

async function main() {
  const argv = process.argv.slice(2);
  const execute = argv.includes("--execute");
  const production = argv.includes("--production");
  const revertFrom = argv.find((a) => a.startsWith("--revert="))?.slice("--revert=".length);

  const { assertPayloadDatabase, getPayloadInstance, IMPORT_WRITE_CONTEXT, loadEnv } = await import("../payload-import/lib/runtime");
  await loadEnv();
  assertPayloadDatabase(process.env.PAYLOAD_DATABASE_URL, {
    action: revertFrom ? "put content translations back from a backup" : execute ? "write content translations" : "read content",
    ...(production ? { allowProduction: true } : {}),
  });
  const payload = await getPayloadInstance();
  const context = IMPORT_WRITE_CONTEXT;

  const read = async () => ({
    livedExperiences: (await payload.find({ collection: "livedExperiences", locale: "all", depth: 0, draft: false, pagination: false } as never)).docs as unknown as Row[],
    newsPosts: (await payload.find({ collection: "newsPosts", locale: "all", depth: 0, draft: false, pagination: false } as never)).docs as unknown as Row[],
  });

  const run = async (writes: Write[], statusOf: Map<string, unknown>) => {
    let failed = 0;
    for (const w of writes) {
      try {
        await payload.update({
          collection: w.collection,
          id: w.id,
          locale: w.locale,
          draft: false,
          data: { ...w.data, _status: statusOf.get(`${w.collection}:${w.id}`) ?? "published" },
          context,
        } as never);
      } catch (error) {
        failed++;
        console.error(`FAILED ${w.collection} ${w.id} (${w.locale}): ${(error as Error).message}`);
      }
    }
    return failed;
  };

  if (revertFrom) {
    const backup = JSON.parse(readFileSync(revertFrom, "utf8")) as Record<"livedExperiences" | "newsPosts", Row[]>;
    const fields = { livedExperiences: ["title", "description"], newsPosts: ["title", "subtitle", "excerpt", "content", "image"] } as const;
    const writes: Write[] = [];
    const status = new Map<string, unknown>();
    for (const collection of ["livedExperiences", "newsPosts"] as const) {
      for (const row of backup[collection] ?? []) {
        status.set(`${collection}:${row.id}`, row._status);
        for (const locale of ["en", ...LANGS] as const) {
          const data: Row = {};
          for (const f of fields[collection]) {
            if (f === "image") {
              const image = row.image as Row | null;
              if (image?.asset) data.image = { asset: image.asset, alt: ((image.alt ?? {}) as Localized)[locale] ?? null };
            } else data[f] = loc(row, f)[locale] ?? null;
          }
          writes.push({ collection, id: String(row.id), locale, data, what: "restore" });
        }
      }
    }
    console.log(`Backup holds ${writes.length} language versions to restore.`);
    if (!execute) {
      console.log("Dry run — nothing was written. Add --execute to put them back.");
      process.exit(0);
    }
    const failed = await run(writes, status);
    console.log(`Restored${failed ? `, with ${failed} failures listed above (a language that had no text may refuse an empty required field)` : ""}. Clear the site cache.`);
    process.exit(failed ? 1 : 0);
  }

  const current = await read();
  const skipped: string[] = [];
  const writes = [...planStories(current.livedExperiences, skipped), ...planNews(current.newsPosts, skipped)];

  const count = (c: string, l: string) => writes.filter((w) => w.collection === c && w.locale === l).length;
  console.log("\nWhat will be written");
  for (const c of ["livedExperiences", "newsPosts"]) console.log(`  ${c.padEnd(17)} en(tidy) ${count(c, "en")}  es ${count(c, "es")}  fr ${count(c, "fr")}  ar ${count(c, "ar")}`);
  console.log("\nSamples");
  for (const w of writes.filter((_, i) => i % 9 === 0).slice(0, 14)) console.log(`  [${w.locale}] ${w.what.slice(0, 110)}`);
  if (skipped.length) {
    console.log("\nLeft alone");
    for (const s of skipped) console.log(`  ${s}`);
  }
  if (!execute) {
    console.log("\nDry run — nothing was written. Re-run with --execute to apply.");
    process.exit(0);
  }

  const touched = new Set(writes.map((w) => `${w.collection}:${w.id}`));
  const backup = {
    livedExperiences: current.livedExperiences.filter((r) => touched.has(`livedExperiences:${r.id}`)),
    newsPosts: current.newsPosts.filter((r) => touched.has(`newsPosts:${r.id}`)),
  };
  const dir = join(process.cwd(), "backups");
  mkdirSync(dir, { recursive: true });
  const file = join(dir, `translations-${production ? "production" : "dev"}-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  writeFileSync(file, JSON.stringify(backup, null, 1));
  console.log(`\nBackup saved: ${file}`);

  const status = new Map<string, unknown>();
  for (const c of ["livedExperiences", "newsPosts"] as const) for (const r of current[c]) status.set(`${c}:${r.id}`, r._status);
  const failed = await run(writes, status);
  console.log(`Done: ${writes.length - failed} of ${writes.length} written. To undo: --revert=${file} --execute`);
  console.log(`Clear the site cache so visitors see it:`);
  console.log(`  curl -X POST <site>/api/cache/revalidate -H "Authorization: Bearer $ADMIN_API_KEY" -H 'content-type: application/json' -d '{"all":true}'`);
  process.exit(failed ? 1 : 0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
