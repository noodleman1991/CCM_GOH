/**
 * The 2026-11-20 community pages refresh. Plan: scripts/communities/refresh-plan.ts.
 *
 *   pnpm exec tsx scripts/communities/refresh-content.ts                     # dev dry run
 *   pnpm exec tsx scripts/communities/refresh-content.ts --execute           # dev write (saves a backup first)
 *   pnpm exec tsx scripts/communities/refresh-content.ts --revert=<backup> --execute
 *   … --production [--execute | --revert=<backup>]                           # PRODUCTION (user only)
 *
 *   --only=regions   the 7 regional pages: tagline, header words, order, headings
 *   --only=stories   stories with no region get one from their country (only empty ones)
 *   --only=special   create the Indigenous communities, Youth and Small farmers &
 *                    fisher peoples pages (skipped if a page with that address exists)
 *   --only=names     the 7 regional communities' names in Spanish, French and
 *                    Arabic (only where still empty or the English copied over)
 *   --only=index     /communities: the CMS page at the address "communities" —
 *                    opening + two Community cards sections (skipped if it
 *                    exists unless --replace; needs migration
 *                    community_directory)
 *   --replace        rewrite those pages if they exist (their whole content is
 *                    saved to the backup first, and --revert puts it back)
 *   --publish        on production, publish the new pages straight away
 *                    (without it they are created as drafts for review)
 *
 * Needs migrations 20261120_053129_content_feed_spotlight and
 * 20261120_055659_sections_data_and_communities on the target database.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { isoToRegion } from "@/lib/maps/iso-to-region";
import { REGION_TO_RC_SLUG } from "@/lib/maps/region-codes";
import { toLocaleData, withIdsFrom } from "../homepage/write";
import { COMMUNITIES_INDEX, REGION_COPY, REGION_NAMES, inLocale, planRegion, specialCommunities, untranslated, type Locale } from "./refresh-plan";

type Row = Record<string, unknown>;
const OTHER_LOCALES = ["es", "fr", "ar"] as const satisfies readonly Locale[];
const PARTS = ["regions", "stories", "special", "index", "names"] as const;
type Part = (typeof PARTS)[number];

async function main() {
  const argv = process.argv.slice(2);
  const execute = argv.includes("--execute");
  const production = argv.includes("--production");
  const publish = !production || argv.includes("--publish");
  const replace = argv.includes("--replace");
  const revertFrom = argv.find((a) => a.startsWith("--revert="))?.slice("--revert=".length);
  const only = argv.find((a) => a.startsWith("--only="))?.slice("--only=".length) as Part | undefined;
  if (only && !PARTS.includes(only)) {
    console.error(`--only must be one of: ${PARTS.join(", ")}`);
    process.exit(1);
  }
  const doPart = (p: Part) => !only || only === p;

  const { assertPayloadDatabase, getPayloadInstance, IMPORT_WRITE_CONTEXT, loadEnv } = await import("../payload-import/lib/runtime");
  await loadEnv();
  assertPayloadDatabase(process.env.PAYLOAD_DATABASE_URL, {
    action: revertFrom ? "put the community pages back from a backup" : execute ? "refresh the community pages" : "read the community pages",
    ...(production ? { allowProduction: true } : {}),
  });
  const payload = await getPayloadInstance();
  const context = IMPORT_WRITE_CONTEXT;

  /** Write one regional community's sections + tagline in every language onto the same rows. */
  const writeRegion = async (id: string, sections: Row[], tagline: Row | null) => {
    const taglineIn = (l: Locale) => (tagline ? ((tagline as Record<string, string | null>)[l] ?? null) : undefined);
    await payload.update({
      collection: "regionalCommunities",
      id,
      locale: "en",
      draft: false,
      data: { sections: toLocaleData(sections, "en"), ...(tagline ? { tagline: taglineIn("en") } : {}), _status: "published" } as never,
      context,
    });
    const saved = (await payload.findByID({ collection: "regionalCommunities", id, locale: "en", depth: 0, draft: false })) as unknown as Row;
    for (const locale of OTHER_LOCALES) {
      await payload.update({
        collection: "regionalCommunities",
        id,
        locale,
        draft: false,
        data: { sections: withIdsFrom(saved.sections, toLocaleData(sections, locale)), ...(tagline ? { tagline: taglineIn(locale) } : {}), _status: "published" } as never,
        context,
      });
    }
  };

  /** Write a special community's content in every language onto the same rows (English first). */
  async function writeSpecial(id: string, dataIn: (l: Locale) => Row, published: boolean) {
    const status = published ? "published" : "draft";
    await payload.update({ collection: "specialCommunities", id, locale: "en", draft: !published, data: { ...dataIn("en"), _status: status } as never, context });
    const saved = (await payload.findByID({ collection: "specialCommunities", id, locale: "en", depth: 0, draft: !published })) as unknown as Row;
    for (const locale of OTHER_LOCALES) {
      const d = dataIn(locale);
      await payload.update({
        collection: "specialCommunities",
        id,
        locale,
        draft: !published,
        data: { ...d, sections: withIdsFrom(saved.sections, d.sections), cardImage: withIdsFrom(saved.cardImage, d.cardImage), _status: status } as never,
        context,
      });
    }
  }
  /** A saved (all-languages) special community, in one language, ready to write back. */
  const specialData = (doc: Row, l: Locale): Row => {
    const one = toLocaleData([doc], l)[0] as Row;
    return { name: one.name, tagline: one.tagline, audiences: doc.audiences, cardImage: one.cardImage, active: doc.active, orderRank: doc.orderRank, sections: one.sections };
  };

  /** Write the /communities opening page in every language onto the same rows (English first). */
  async function writeIndex(id: string, dataIn: (l: Locale) => Row, published: boolean) {
    const status = published ? "published" : "draft";
    await payload.update({ collection: "pages", id, locale: "en", draft: !published, data: { ...dataIn("en"), _status: status } as never, context });
    const saved = (await payload.findByID({ collection: "pages", id, locale: "en", depth: 0, draft: !published })) as unknown as Row;
    for (const locale of OTHER_LOCALES) {
      const d = dataIn(locale);
      await payload.update({ collection: "pages", id, locale, draft: !published, data: { ...d, sections: withIdsFrom(saved.sections, d.sections), _status: status } as never, context });
    }
  }
  /** A saved (all-languages) page, in one language, ready to write back. */
  const indexData = (doc: Row, l: Locale): Row => {
    const one = toLocaleData([doc], l)[0] as Row;
    return { title: one.title, meta_title: one.meta_title, meta_description: one.meta_description, sections: one.sections };
  };
  const plannedIndex = (l: Locale): Row => ({
    title: COMMUNITIES_INDEX.title[l],
    meta_title: COMMUNITIES_INDEX.metaTitle[l],
    meta_description: COMMUNITIES_INDEX.metaDescription[l],
    sections: COMMUNITIES_INDEX.sections(l),
  });

  // ---------------------------------------------------------------- revert
  if (revertFrom) {
    const backup = JSON.parse(readFileSync(revertFrom, "utf8")) as {
      regions?: Array<{ id: string; sections: Row[]; tagline: Row | null }>;
      stories?: Array<{ id: string }>;
      createdSpecial?: string[];
      replacedSpecial?: Array<{ id: string; doc: Row }>;
      createdIndex?: string | null;
      replacedIndex?: { id: string; doc: Row } | null;
      names?: Array<{ id: string; locale: Locale; name: string | null }>;
    };
    console.log(
      `Backup holds ${backup.regions?.length ?? 0} regional pages, ${backup.stories?.length ?? 0} story regions, ${backup.createdSpecial?.length ?? 0} new special pages.`,
    );
    if (!execute) {
      console.log("Dry run — nothing was written. Add --execute to put it back.");
      process.exit(0);
    }
    for (const r of backup.regions ?? []) await writeRegion(r.id, r.sections, r.tagline ?? { en: null, es: null, fr: null, ar: null });
    for (const s of backup.stories ?? []) await payload.update({ collection: "livedExperiences", id: s.id, draft: false, data: { region: null } as never, context });
    for (const id of backup.createdSpecial ?? []) await payload.delete({ collection: "specialCommunities", id, context });
    for (const { id, doc } of backup.replacedSpecial ?? []) await writeSpecial(id, (l) => specialData(doc, l), doc._status === "published");
    for (const n of backup.names ?? []) {
      await payload.update({ collection: "regionalCommunities", id: n.id, locale: n.locale, draft: false, data: { name: n.name, _status: "published" } as never, context });
    }
    if (backup.createdIndex) await payload.delete({ collection: "pages", id: backup.createdIndex, context });
    if (backup.replacedIndex) {
      const { id, doc } = backup.replacedIndex;
      await writeIndex(id, (l) => indexData(doc, l), doc._status === "published");
    }
    console.log("Put back as it was in the backup. Clear the site cache so visitors see it.");
    process.exit(0);
  }

  const backup: {
    regions: Array<{ id: string; sections: Row[]; tagline: Row | null }>;
    stories: Array<{ id: string }>;
    createdSpecial: string[];
    replacedSpecial: Array<{ id: string; doc: Row }>;
    createdIndex: string | null;
    replacedIndex: { id: string; doc: Row } | null;
    names: Array<{ id: string; locale: Locale; name: string | null }>;
  } = { regions: [], stories: [], createdSpecial: [], replacedSpecial: [], createdIndex: null, replacedIndex: null, names: [] };
  const work: Array<() => Promise<void>> = [];

  // ---------------------------------------------------------------- regions
  if (doPart("regions")) {
    console.log("\nRegional communities");
    for (const slug of Object.keys(REGION_COPY)) {
      const id = `regional-community-${slug}`;
      const doc = (await payload.findByID({ collection: "regionalCommunities", id, locale: "all", depth: 0, draft: false, disableErrors: true })) as Row | null;
      if (!doc) {
        console.log(`  ${slug}: not found, skipped`);
        continue;
      }
      const current = (Array.isArray(doc.sections) ? doc.sections : []) as Row[];
      if (current.length === 0) {
        console.log(`  ${slug}: has no Sections yet (run the page-builder move first), skipped`);
        continue;
      }
      const plan = planRegion(slug, current);
      console.log(`  ${slug}`);
      plan.sections.forEach((s, i) => {
        const h = inLocale(s.heading ?? s.title ?? s.intro, "en");
        console.log(`    ${String(i + 1).padEnd(3)} ${String(s.blockType).padEnd(18)} ${String(h ?? "").slice(0, 60)}${s.layout ? `  [${s.layout}]` : ""}`);
      });
      backup.regions.push({ id, sections: current, tagline: (doc.tagline as Row) ?? null });
      work.push(() => writeRegion(id, plan.sections, REGION_COPY[slug].tagline as unknown as Row));
    }
  }

  // ---------------------------------------------------------------- stories
  if (doPart("stories")) {
    const { docs } = await payload.find({
      collection: "livedExperiences",
      where: { region: { exists: false } },
      depth: 0,
      limit: 500,
      draft: false,
      pagination: false,
    });
    console.log(`\nStories with no region: ${docs.length}`);
    for (const doc of docs as unknown as Row[]) {
      const id = String(doc.id);
      const iso = String((doc.place as Row | undefined)?.countryCode ?? "").toUpperCase();
      const code = iso ? isoToRegion(iso) : null;
      if (!code) {
        console.log(`  ${id}: country "${iso || "none"}" — no region to give, left as is`);
        continue;
      }
      // Never write over an editor's pending draft: only when the newest version is the published one.
      const { docs: latest } = await payload.findVersions({
        collection: "livedExperiences",
        where: { and: [{ parent: { equals: id } }, { latest: { equals: true } }] },
        limit: 1,
        depth: 0,
      });
      const latestStatus = (latest[0] as unknown as { version?: { _status?: string } } | undefined)?.version?._status;
      if (doc._status !== "published" || (latestStatus && latestStatus !== "published")) {
        console.log(`  ${id}: has an unpublished draft — left for its editor`);
        continue;
      }
      const regionId = `regional-community-${REGION_TO_RC_SLUG[code]}`;
      console.log(`  ${id}: ${iso} → ${REGION_TO_RC_SLUG[code]}`);
      backup.stories.push({ id });
      work.push(async () => {
        await payload.update({ collection: "livedExperiences", id, draft: false, data: { region: regionId } as never, context });
      });
    }
  }

  // ---------------------------------------------------------------- special
  if (doPart("special")) {
    const { docs: tagDocs } = await payload.find({ collection: "tags", where: { category: { equals: "audience" } }, depth: 0, limit: 100, pagination: false });
    const tags = Object.fromEntries((tagDocs as unknown as Row[]).map((t) => [String(t.value), String(t.id)]));
    console.log(`\nSpecial communities (${publish ? "published" : "created as drafts for review"})`);
    for (const plan of specialCommunities({ tags })) {
      const { docs: existing } = await payload.find({ collection: "specialCommunities", where: { slug: { equals: plan.slug } }, depth: 0, limit: 1, draft: true });
      const current = existing[0] as unknown as Row | undefined;
      if (current && !replace) {
        console.log(`  /communities/${plan.slug}: already exists, left as is (--replace to rewrite it)`);
        continue;
      }
      const en = plan.sections("en");
      console.log(`  /communities/${plan.slug}: ${plan.name.en} — ${en.length} sections (audiences: ${plan.audiences.length})`);
      en.forEach((s, i) => console.log(`    ${String(i + 1).padEnd(3)} ${String(s.blockType).padEnd(18)} ${String(s.heading ?? s.title ?? s.tagLine ?? "").slice(0, 60)}`));
      const planned = (l: Locale): Row => ({
        name: plan.name[l],
        tagline: plan.tagline[l],
        audiences: plan.audiences,
        cardImage: { asset: plan.image, alt: plan.name[l] },
        active: true,
        orderRank: plan.orderRank,
        sections: plan.sections(l),
      });
      if (current) {
        const id = String(current.id);
        const doc = (await payload.findByID({ collection: "specialCommunities", id, locale: "all", depth: 0, draft: true })) as unknown as Row;
        console.log(`    (rewrites the existing page; its current content goes into the backup)`);
        work.push(async () => {
          backup.replacedSpecial.push({ id, doc });
          await writeSpecial(id, planned, publish);
        });
        continue;
      }
      work.push(async () => {
        const status = publish ? "published" : "draft";
        const created = (await payload.create({
          collection: "specialCommunities",
          locale: "en",
          draft: !publish,
          data: {
            slug: plan.slug,
            name: plan.name.en,
            tagline: plan.tagline.en,
            audiences: plan.audiences,
            cardImage: { asset: plan.image, alt: plan.name.en },
            active: true,
            orderRank: plan.orderRank,
            sections: en,
            _status: status,
          } as never,
          context,
        })) as unknown as Row;
        const id = String(created.id);
        backup.createdSpecial.push(id);
        const saved = (await payload.findByID({ collection: "specialCommunities", id, locale: "en", depth: 0, draft: !publish })) as unknown as Row;
        for (const locale of OTHER_LOCALES) {
          await payload.update({
            collection: "specialCommunities",
            id,
            locale,
            draft: !publish,
            data: {
              name: plan.name[locale],
              tagline: plan.tagline[locale],
              cardImage: withIdsFrom(saved.cardImage, { asset: plan.image, alt: plan.name[locale] }),
              sections: withIdsFrom(saved.sections, plan.sections(locale)),
              _status: status,
            } as never,
            context,
          });
        }
      });
    }
  }

  // ---------------------------------------------------------------- names
  if (doPart("names")) {
    console.log("\nRegional community names in Spanish, French and Arabic");
    for (const [slug, names] of Object.entries(REGION_NAMES)) {
      const id = `regional-community-${slug}`;
      const doc = (await payload.findByID({ collection: "regionalCommunities", id, locale: "all", depth: 0, draft: false, disableErrors: true })) as Row | null;
      if (!doc) {
        console.log(`  ${slug}: not found, skipped`);
        continue;
      }
      // Never write over an editor's pending draft: only when the newest version is the published one.
      const { docs: latest } = await payload.findVersions({
        collection: "regionalCommunities",
        where: { and: [{ parent: { equals: id } }, { latest: { equals: true } }] },
        limit: 1,
        depth: 0,
      });
      const latestStatus = (latest[0] as unknown as { version?: { _status?: string } } | undefined)?.version?._status;
      if (latestStatus && latestStatus !== "published") {
        console.log(`  ${slug}: has an unpublished draft — left for its editor`);
        continue;
      }
      const current = (doc.name ?? {}) as Partial<Record<Locale, string | null>>;
      for (const locale of OTHER_LOCALES) {
        if (!untranslated(current[locale], current.en)) {
          console.log(`  ${slug} [${locale}]: already translated ("${current[locale]}"), left as is`);
          continue;
        }
        console.log(`  ${slug} [${locale}]: ${names[locale]}`);
        work.push(async () => {
          backup.names.push({ id, locale, name: current[locale] ?? null });
          await payload.update({ collection: "regionalCommunities", id, locale, draft: false, data: { name: names[locale], _status: "published" } as never, context });
        });
      }
    }
  }

  // ---------------------------------------------------------------- index
  if (doPart("index")) {
    const { docs: existing } = await payload.find({ collection: "pages", where: { slug: { equals: COMMUNITIES_INDEX.slug } }, depth: 0, limit: 1, draft: true });
    const current = existing[0] as unknown as Row | undefined;
    console.log(`\nThe opening of /communities (Pages → "${COMMUNITIES_INDEX.slug}", ${publish ? "published" : "created as a draft for review"})`);
    if (current && !replace) {
      console.log("  already exists, left as is (--replace to rewrite it)");
    } else {
      COMMUNITIES_INDEX.sections("en").forEach((s, i) => console.log(`    ${String(i + 1).padEnd(3)} ${String(s.blockType).padEnd(18)} ${String(s.title ?? "").slice(0, 60)}`));
      if (current) {
        const id = String(current.id);
        const doc = (await payload.findByID({ collection: "pages", id, locale: "all", depth: 0, draft: true })) as unknown as Row;
        console.log("    (rewrites the existing page; its current content goes into the backup)");
        work.push(async () => {
          backup.replacedIndex = { id, doc };
          await writeIndex(id, plannedIndex, publish);
        });
      } else {
        work.push(async () => {
          const created = (await payload.create({
            collection: "pages",
            locale: "en",
            draft: !publish,
            data: { slug: COMMUNITIES_INDEX.slug, ...plannedIndex("en"), _status: publish ? "published" : "draft" } as never,
            context,
          })) as unknown as Row;
          backup.createdIndex = String(created.id);
          await writeIndex(String(created.id), plannedIndex, publish);
        });
      }
    }
  }

  if (!execute) {
    console.log("\nDry run — nothing was written. Re-run with --execute to apply.");
    process.exit(0);
  }

  const dir = join(process.cwd(), "backups");
  mkdirSync(dir, { recursive: true });
  const file = join(dir, `communities-${production ? "production" : "dev"}-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  const save = () => writeFileSync(file, JSON.stringify(backup, null, 1));
  save();
  console.log(`\nBackup saved: ${file}`);
  for (const step of work) {
    await step();
    save(); // keeps the list of created pages current, so a half-finished run can still be undone
  }
  console.log(`Done. To undo: --revert=${file} --execute`);
  console.log("Clear the site cache so visitors see it:");
  console.log(`  curl -X POST <site>/api/cache/revalidate -H "Authorization: Bearer $ADMIN_API_KEY" -H 'content-type: application/json' -d '{"all":true}'`);
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
