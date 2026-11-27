/**
 * Onboarding form labels in French and Arabic (2026-11-27).
 *
 * Steps 1, 2 and 4 of onboarding showed "Country", "City", "Start Date" … in
 * English to French and Arabic speakers. The CMS held a copy of the English
 * text in the French and Arabic slots, and the form prefers CMS text over the
 * site's own translations, so the copy won. This writes each one in its
 * language, worded like the site's own translations of the same field.
 *
 * It also gives the Spanish and French labels the capitals those languages
 * use (first word and names only): "Fecha de Inicio" → "Fecha de inicio",
 * "Domaines d'Expertise" → "Domaines d'expertise". Spanish "Posición/Título"
 * (a word-for-word copy of the English) becomes "Puesto/Cargo", the usual
 * pair on a Spanish form.
 *
 *   pnpm exec tsx scripts/content/translate-onboarding-labels-2026-11-27.ts                    # dev dry run
 *   pnpm exec tsx scripts/content/translate-onboarding-labels-2026-11-27.ts --execute          # dev write (backup first)
 *   pnpm exec tsx scripts/content/translate-onboarding-labels-2026-11-27.ts --revert=<backup> --execute
 *   … --production [--execute | --revert=<backup> --execute]                                  # PRODUCTION
 *
 * Rules: a label is written only while it is still what this script expects
 * to replace — empty, the English copy, or the exact old wording. An editor's
 * own change is never overwritten, only listed. A revert puts every label of
 * the three steps back as the backup had it.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Row = Record<string, unknown>;
type Lang = "es" | "fr" | "ar";
const LANGS: Lang[] = ["es", "fr", "ar"];

/** Each step's global and the sub-group of `fieldLabels` it owns. */
const STEPS = [
  { slug: "onboardingBasicInfo", group: "basicInfo" },
  { slug: "onboardingWorkInfo", group: "workInfo" },
  { slug: "onboardingRecentWork", group: "recentWork" },
] as const;
type Group = (typeof STEPS)[number]["group"];

/** Labels that were the English copy: their French and Arabic. */
const TRANSLATE: Record<Group, Record<string, Partial<Record<Lang, string>>>> = {
  basicInfo: {
    bioPlaceholder: { fr: "Parlez-nous un peu de vous...", ar: "أخبرنا قليلًا عن نفسك..." },
    country: { fr: "Pays", ar: "البلد" },
    city: { fr: "Ville", ar: "المدينة" },
    firstNamePlaceholder: { fr: "Entrez votre prénom", ar: "أدخل اسمك الأول" },
    lastNamePlaceholder: { fr: "Entrez votre nom de famille", ar: "أدخل اسم العائلة" },
    countryPlaceholder: { fr: "Choisissez votre pays", ar: "اختر بلدك" },
    cityPlaceholder: { fr: "Entrez votre ville", ar: "أدخل مدينتك" },
  },
  workInfo: {
    workTypes: { fr: "Type de travail", ar: "نوع العمل" },
    organizationPlaceholder: { fr: "Entrez le nom de votre organisation", ar: "أدخل اسم منظمتك" },
    position: { fr: "Poste/Fonction", ar: "المنصب/المسمى الوظيفي" },
    positionPlaceholder: { fr: "Entrez votre poste ou votre rôle", ar: "أدخل مسمى وظيفتك أو دورك" },
    workBio: { fr: "Biographie professionnelle", ar: "السيرة المهنية" },
    workBioPlaceholder: {
      fr: "Décrivez votre parcours et votre expérience professionnelle...",
      ar: "صف خلفيتك وخبرتك المهنية...",
    },
    socialLinks: { fr: "Réseaux sociaux", ar: "الروابط الاجتماعية" },
    linkedin: { fr: "Profil LinkedIn", ar: "ملفك على لينكدإن" },
    linkedinPlaceholder: { fr: "votre-identifiant-linkedin", ar: "اسم المستخدم على لينكدإن" },
    website: { fr: "Site web", ar: "الموقع الإلكتروني" },
    websitePlaceholder: { fr: "https://votresite.com", ar: "https://example.com" },
  },
  recentWork: {
    // French "Description" is the English word, so only Arabic changes.
    description: { ar: "الوصف" },
    descriptionPlaceholder: {
      fr: "Décrivez ce que vous avez accompli ou ce sur quoi vous travaillez...",
      ar: "صف ما أنجزته أو ما تعمل عليه...",
    },
    startDate: { fr: "Date de début", ar: "تاريخ البداية" },
    endDate: { fr: "Date de fin", ar: "تاريخ الانتهاء" },
  },
};

/** Exact old wording → new wording (capitals, and one calque). */
const RENAME: Record<Group, Record<string, Partial<Record<Lang, { from: string; to: string }>>>> = {
  basicInfo: {
    bio: { es: { from: "Biografía Breve", to: "Biografía breve" }, fr: { from: "Biographie Courte", to: "Biographie courte" } },
  },
  workInfo: {
    workTypes: { es: { from: "Tipo de Trabajo", to: "Tipo de trabajo" } },
    expertiseAreas: {
      es: { from: "Áreas de Experiencia", to: "Áreas de experiencia" },
      fr: { from: "Domaines d'Expertise", to: "Domaines d'expertise" },
    },
    position: { es: { from: "Posición/Título", to: "Puesto/Cargo" } },
    workBio: { es: { from: "Biografía Profesional", to: "Biografía profesional" } },
    socialLinks: { es: { from: "Enlaces Sociales", to: "Enlaces sociales" } },
    website: { es: { from: "Sitio Web", to: "Sitio web" } },
  },
  recentWork: {
    startDate: { es: { from: "Fecha de Inicio", to: "Fecha de inicio" } },
    endDate: { es: { from: "Fecha de Finalización", to: "Fecha de finalización" } },
  },
};

const str = (v: unknown) => (typeof v === "string" ? v : "");
const labelsOf = (doc: Row, group: Group) =>
  ({ ...(((doc.fieldLabels ?? {}) as Row)[group] as Row | undefined) }) as Row;

interface Write {
  slug: string;
  group: Group;
  locale: Lang;
  changes: Row;
  lines: string[];
}

/** What to write for one step in one language, and what is left alone. */
export function planStep(group: Group, locale: Lang, english: Row, current: Row, skipped: string[]): { changes: Row; lines: string[] } {
  const changes: Row = {};
  const lines: string[] = [];
  for (const [key, langs] of Object.entries(TRANSLATE[group])) {
    const to = langs[locale];
    if (!to) continue;
    const now = str(current[key]).trim();
    if (now === to) continue;
    if (now !== "" && now !== str(english[key]).trim()) {
      skipped.push(`${group}.${key} (${locale}): now “${now}” — left alone`);
      continue;
    }
    changes[key] = to;
    lines.push(`${group}.${key}: ${now || "(empty)"} → ${to}`);
  }
  for (const [key, langs] of Object.entries(RENAME[group])) {
    const rule = langs[locale];
    if (!rule || key in changes) continue;
    const now = str(current[key]);
    if (now === rule.to) continue;
    if (now !== rule.from) {
      skipped.push(`${group}.${key} (${locale}): now “${now}” — left alone`);
      continue;
    }
    changes[key] = rule.to;
    lines.push(`${group}.${key}: ${rule.from} → ${rule.to}`);
  }
  return { changes, lines };
}

async function main() {
  const argv = process.argv.slice(2);
  const execute = argv.includes("--execute");
  const production = argv.includes("--production");
  const revertFrom = argv.find((a) => a.startsWith("--revert="))?.slice("--revert=".length);

  const { assertPayloadDatabase, getPayloadInstance, IMPORT_WRITE_CONTEXT, loadEnv } = await import("../payload-import/lib/runtime");
  await loadEnv();
  assertPayloadDatabase(process.env.PAYLOAD_DATABASE_URL, {
    action: revertFrom ? "put onboarding labels back from a backup" : execute ? "write onboarding label translations" : "read content",
    ...(production ? { allowProduction: true } : {}),
  });
  const payload = await getPayloadInstance();
  const context = IMPORT_WRITE_CONTEXT;

  const read = async (slug: string, locale: string) =>
    (await payload.findGlobal({ slug, locale, fallbackLocale: false, depth: 0 } as never)) as unknown as Row;
  /** Writes one step's whole label group in one language (others untouched). */
  const writeGroup = async (slug: string, group: Group, locale: string, labels: Row) =>
    payload.updateGlobal({ slug, locale, data: { fieldLabels: { [group]: labels } }, context } as never);

  if (revertFrom) {
    const backup = JSON.parse(readFileSync(revertFrom, "utf8")) as Record<string, Record<string, Row>>;
    let failed = 0;
    for (const { slug, group } of STEPS) {
      for (const [locale, labels] of Object.entries(backup[slug] ?? {})) {
        if (!execute) {
          console.log(`would put back ${slug} (${locale})`);
          continue;
        }
        try {
          await writeGroup(slug, group, locale, labels);
          console.log(`put back ${slug} (${locale})`);
        } catch (error) {
          failed++;
          console.error(`FAILED ${slug} (${locale}): ${(error as Error).message}`);
        }
      }
    }
    if (!execute) console.log("\nDry run — nothing was written. Add --execute to put them back.");
    process.exit(failed ? 1 : 0);
  }

  const writes: Write[] = [];
  const skipped: string[] = [];
  const backup: Record<string, Record<string, Row>> = {};
  for (const { slug, group } of STEPS) {
    const english = labelsOf(await read(slug, "en"), group);
    backup[slug] = {};
    for (const locale of LANGS) {
      const current = labelsOf(await read(slug, locale), group);
      backup[slug][locale] = current;
      const { changes, lines } = planStep(group, locale, english, current, skipped);
      if (lines.length) writes.push({ slug, group, locale, changes, lines });
    }
  }

  console.log(`${production ? "PRODUCTION" : "dev"}: ${writes.reduce((n, w) => n + w.lines.length, 0)} labels to write`);
  for (const w of writes) for (const line of w.lines) console.log(`  [${w.locale}] ${line}`);
  if (skipped.length) {
    console.log("\nLeft alone");
    for (const s of skipped) console.log(`  ${s}`);
  }
  if (!execute) {
    console.log("\nDry run — nothing was written. Re-run with --execute to apply.");
    process.exit(0);
  }
  if (!writes.length) {
    console.log("Nothing to write.");
    process.exit(0);
  }

  const dir = join(process.cwd(), "backups");
  mkdirSync(dir, { recursive: true });
  const file = join(dir, `onboarding-labels-${production ? "production" : "dev"}-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  writeFileSync(file, JSON.stringify(backup, null, 1));
  console.log(`\nBackup saved: ${file}`);

  let failed = 0;
  for (const w of writes) {
    try {
      await writeGroup(w.slug, w.group, w.locale, { ...backup[w.slug][w.locale], ...w.changes });
    } catch (error) {
      failed++;
      console.error(`FAILED ${w.slug} (${w.locale}): ${(error as Error).message}`);
    }
  }
  console.log(`Done: ${writes.length - failed} of ${writes.length} step/language groups written. To undo: --revert=${file} --execute`);
  console.log(`Clear the site cache so visitors see it:`);
  console.log(`  curl -X POST <site>/api/cache/revalidate -H "Authorization: Bearer $ADMIN_API_KEY" -H 'content-type: application/json' -d '{"all":true}'`);
  process.exit(failed ? 1 : 0);
}

if (process.argv[1]?.includes("translate-onboarding-labels")) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
