/**
 * CMS fixes the reading-pages work turned up (2026-11-24):
 *
 *  1. Tags: the 27 tags that only had an English name ("Research", "Fishing",
 *     "Migration" …) get their Spanish, French and Arabic names, so they stop
 *     showing in English on the other languages' pages. A stray space at the
 *     end of an English name is tidied. Spanish and French tag names that
 *     capitalised Every Word take those languages' own capitals (first word
 *     and proper nouns only).
 *  2. The Global Research and Action Agenda (and its summary slide deck) take
 *     the Arabic and French title its reader document and the site's own text
 *     use, so the reader's breadcrumb shows one step instead of two.
 *  3. The Global Agenda chapter "Forward" is titled "Foreword". Its address
 *     (/reader/forward) stays, so links keep working.
 *  4. Every chart inside rich text is redrawn with the current chart engine
 *     (long labels on two lines, line-chart labels under their points). A
 *     chart there keeps the drawing from its last save, so its document is
 *     saved again with the chart drawn afresh.
 *
 *   pnpm exec tsx scripts/content/fix-cms-2026-11-24.ts                         # dev dry run
 *   pnpm exec tsx scripts/content/fix-cms-2026-11-24.ts --execute               # dev write (backup first)
 *   pnpm exec tsx scripts/content/fix-cms-2026-11-24.ts --revert=<backup> --execute
 *   … --production [--execute | --revert=<backup> --execute]                   # PRODUCTION (user only)
 *
 * Rules: a name or title is written only when it is still what this script
 * expects to replace (empty, an English copy, an earlier name from this script,
 * or the exact old wording) — an
 * editor's own change is never overwritten, only listed. A revert puts the
 * names and titles back; redrawn charts stay redrawn (their data is unchanged).
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Row = Record<string, unknown>;
type Lang = "es" | "fr" | "ar";
type Locale = "en" | Lang;
const LANGS: Lang[] = ["es", "fr", "ar"];
const LOCALES: Locale[] = ["en", ...LANGS];

/** English name as stored → its names in Spanish, French and Arabic. Spanish
 *  and French capitalise the first word only, as both languages do. */
const TAGS: Record<string, { en: string; es: string; fr: string; ar: string }> = {
  "air-quality": { en: "Air Quality", es: "Calidad del aire", fr: "Qualité de l'air", ar: "جودة الهواء" },
  "climate-anxiety": { en: "Climate Anxiety", es: "Ansiedad climática", fr: "Anxiété climatique", ar: "القلق المناخي" },
  "communities-talking": { en: "Communities Talking", es: "Voces de las comunidades", fr: "Voix des communautés", ar: "أصوات المجتمعات" },
  "damaged-infrastructure": { en: "Damage to Infrastructure", es: "Daños a la infraestructura", fr: "Dégâts aux infrastructures", ar: "تضرر البنية التحتية" },
  "deforestation": { en: "Deforestation", es: "Deforestación", fr: "Déforestation", ar: "إزالة الغابات" },
  "economic-stress": { en: "Economic Stress", es: "Estrés económico", fr: "Stress économique", ar: "الضغوط الاقتصادية" },
  "education": { en: "Education", es: "Educación", fr: "Éducation", ar: "التعليم" },
  "fishing": { en: "Fishing", es: "Pesca", fr: "Pêche", ar: "صيد الأسماك" },
  "gender-and-climate": { en: "Gender and Climate", es: "Género y clima", fr: "Genre et climat", ar: "النوع الاجتماعي والمناخ" },
  "healthcare-systems": { en: "Healthcare Systems", es: "Sistemas de salud", fr: "Systèmes de santé", ar: "أنظمة الرعاية الصحية" },
  "impact-on-agriculture": { en: "Impact on Agriculture", es: "Impacto en la agricultura", fr: "Impact sur l'agriculture", ar: "التأثير على الزراعة" },
  "increased-spread-of-disease": { en: "Increased Spread of Disease", es: "Mayor propagación de enfermedades", fr: "Propagation accrue des maladies", ar: "زيادة انتشار الأمراض" },
  "injustice": { en: "Injustice", es: "Injusticia", fr: "Injustice", ar: "انعدام العدالة" },
  "isolated-communities": { en: "Isolated Communities", es: "Comunidades aisladas", fr: "Communautés isolées", ar: "المجتمعات المعزولة" },
  "lack-of-support": { en: "Lack of Support", es: "Falta de apoyo", fr: "Manque de soutien", ar: "نقص الدعم" },
  "loss-of-life": { en: "Loss of Life", es: "Pérdida de vidas", fr: "Pertes humaines", ar: "الخسائر في الأرواح" },
  "media-coverage": { en: "Media Coverage", es: "Cobertura mediática", fr: "Couverture médiatique", ar: "التغطية الإعلامية" },
  "migration": { en: "Migration", es: "Migración", fr: "Migration", ar: "الهجرة" },
  "organic-farming": { en: "Organic Farming", es: "Agricultura orgánica", fr: "Agriculture biologique", ar: "الزراعة العضوية" },
  "problem-solving": { en: "Problem Solving", es: "Resolución de problemas", fr: "Résolution de problèmes", ar: "حل المشكلات" },
  "research": { en: "Research", es: "Investigación", fr: "Recherche", ar: "البحث العلمي" },
  "rising-temperatures": { en: "Rising Temperatures", es: "Aumento de las temperaturas", fr: "Hausse des températures", ar: "ارتفاع درجات الحرارة" },
  "storms": { en: "Storms", es: "Tormentas", fr: "Tempêtes", ar: "العواصف" },
  "sustainable-living": { en: "Sustainable Living", es: "Vida sostenible", fr: "Mode de vie durable", ar: "العيش المستدام" },
  "typhoons": { en: "Typhoons", es: "Tifones", fr: "Typhons", ar: "الأعاصير المدارية" },
  "unpredictable-weather-patterns": { en: "Unpredictable Weather Patterns", es: "Patrones climáticos impredecibles", fr: "Conditions météorologiques imprévisibles", ar: "أنماط الطقس غير المتوقعة" },
  "water-access": { en: "Water Access", es: "Acceso al agua", fr: "Accès à l'eau", ar: "الوصول إلى المياه" },
};

/** The names this script first gave (dev only, 2026-11-24): replaced by the
 *  ones above wherever they are still in place. */
const EARLIER: Record<string, Partial<Record<Lang, string>>> = {
  "air-quality": { es: "Calidad del Aire", fr: "Qualité de l'Air" },
  "climate-anxiety": { es: "Ansiedad Climática", fr: "Anxiété Climatique" },
  "communities-talking": { es: "Comunidades en Diálogo", fr: "Paroles de Communautés", ar: "المجتمعات تتحدث" },
  "damaged-infrastructure": { es: "Daños a la Infraestructura", fr: "Dégâts aux Infrastructures", ar: "الأضرار في البنية التحتية" },
  "economic-stress": { es: "Estrés Económico", fr: "Stress Économique" },
  "gender-and-climate": { es: "Género y Clima", fr: "Genre et Climat" },
  "healthcare-systems": { es: "Sistemas de Salud", fr: "Systèmes de Santé" },
  "impact-on-agriculture": { es: "Impacto en la Agricultura", fr: "Impact sur l'Agriculture" },
  "increased-spread-of-disease": { es: "Mayor Propagación de Enfermedades", fr: "Propagation Accrue des Maladies" },
  "injustice": { ar: "الظلم" },
  "isolated-communities": { es: "Comunidades Aisladas", fr: "Communautés Isolées" },
  "lack-of-support": { es: "Falta de Apoyo", fr: "Manque de Soutien" },
  "loss-of-life": { es: "Pérdida de Vidas", fr: "Pertes Humaines" },
  "media-coverage": { es: "Cobertura Mediática", fr: "Couverture Médiatique" },
  "organic-farming": { es: "Agricultura Ecológica", fr: "Agriculture Biologique" },
  "problem-solving": { es: "Resolución de Problemas", fr: "Résolution de Problèmes" },
  "rising-temperatures": { es: "Aumento de las Temperaturas", fr: "Hausse des Températures" },
  "sustainable-living": { es: "Vida Sostenible", fr: "Mode de Vie Durable" },
  "typhoons": { ar: "الأعاصير" },
  "unpredictable-weather-patterns": { es: "Patrones Climáticos Impredecibles", fr: "Conditions Météo Imprévisibles" },
  "water-access": { es: "Acceso al Agua", fr: "Accès à l'Eau" },
};

/** Tags already translated before: capital letters as Spanish and French use
 *  them (official UN region names in Spanish keep theirs), plus two wordings —
 *  "Ecoansiedad" is the standard spelling and "agobio" the everyday word. */
const RENAMES: Record<string, Partial<Record<Lang, { from: string; to: string }>>> = {
  "climate-justice": { es: { from: "Justicia Climática", to: "Justicia climática" }, fr: { from: "Justice Climatique", to: "Justice climatique" } },
  "community-action": { es: { from: "Acción Comunitaria", to: "Acción comunitaria" }, fr: { from: "Action Communautaire", to: "Action communautaire" } },
  "connection-to-nature": { es: { from: "Conexión con la Naturaleza", to: "Conexión con la naturaleza" }, fr: { from: "Connexion à la Nature", to: "Connexion à la nature" } },
  "extreme-weather": { es: { from: "Clima Extremo", to: "Clima extremo" }, fr: { from: "Conditions Météorologiques Extrêmes", to: "Conditions météorologiques extrêmes" } },
  "food-insecurity": { es: { from: "Inseguridad Alimentaria", to: "Inseguridad alimentaria" }, fr: { from: "Insécurité Alimentaire", to: "Insécurité alimentaire" } },
  "heatwaves": { es: { from: "olas de calor", to: "Olas de calor" }, fr: { from: "vagues de chaleur", to: "Vagues de chaleur" } },
  "intergenerational-impact": { es: { from: "Impacto Intergeneracional", to: "Impacto intergeneracional" }, fr: { from: "Impact Intergénérationnel", to: "Impact intergénérationnel" } },
  "mental-health-support": { es: { from: "Apoyo de Salud Mental", to: "Apoyo en salud mental" }, fr: { from: "Soutien en Santé Mentale", to: "Soutien en santé mentale" } },
  "sea-level-rise": { es: { from: "Aumento del Nivel del Mar", to: "Aumento del nivel del mar" }, fr: { from: "Élévation du Niveau de la Mer", to: "Élévation du niveau de la mer" } },
  "traditional-knowledge": { es: { from: "Conocimiento Tradicional", to: "Conocimiento tradicional" }, fr: { from: "Savoirs Traditionnels", to: "Savoirs traditionnels" } },
  "wildfires": { es: { from: "Incendios Forestales", to: "Incendios forestales" }, fr: { from: "Feux de Forêt", to: "Feux de forêt" } },
  "central-southern-asia": { fr: { from: "Asie Centrale et du Sud", to: "Asie centrale et du Sud" } },
  "latin-america-caribbean": { fr: { from: "Amérique Latine et Caraïbes", to: "Amérique latine et Caraïbes" } },
  "northern-africa-western-asia": { fr: { from: "Afrique du Nord et Asie Occidentale", to: "Afrique du Nord et Asie occidentale" } },
  "sub-saharan-africa": { fr: { from: "Afrique Subsaharienne", to: "Afrique subsaharienne" } },
  "indigenous-communities": { es: { from: "Comunidades Indígenas", to: "Comunidades indígenas" }, fr: { from: "Communautés Autochtones", to: "Communautés autochtones" } },
  "rural-communities": { es: { from: "Comunidades Rurales", to: "Comunidades rurales" }, fr: { from: "Communautés Rurales", to: "Communautés rurales" } },
  "urban-communities": { es: { from: "Comunidades Urbanas", to: "Comunidades urbanas" }, fr: { from: "Communautés Urbaines", to: "Communautés urbaines" } },
  "vulnerable-populations": { es: { from: "Poblaciones Vulnerables", to: "Poblaciones vulnerables" }, fr: { from: "Populations Vulnérables", to: "Populations vulnérables" } },
  "climate-grief": { es: { from: "Duelo Climático", to: "Duelo climático" }, fr: { from: "Deuil Climatique", to: "Deuil climatique" } },
  "coping-strategies": { es: { from: "Estrategias de Afrontamiento", to: "Estrategias de afrontamiento" }, fr: { from: "Stratégies d'Adaptation", to: "Stratégies d'adaptation" } },
  "eco-anxiety": { es: { from: "Eco-Ansiedad", to: "Ecoansiedad" }, fr: { from: "Éco-Anxiété", to: "Éco-anxiété" } },
  "stress-overwhelm": { es: { from: "Estrés y Abrumamiento", to: "Estrés y agobio" }, fr: { from: "Stress et Surcharge", to: "Stress et surcharge" } },
};

/** Research output slug → title changes (only from the exact old wording). */
const OUTPUT_TITLES: Record<string, Partial<Record<Locale, { from: string; to: string }>>> = {
  "global-research-and-action-agenda": {
    ar: { from: "أجندة البحث والعمل العالمية", to: "الأجندة العالمية للبحث والعمل" },
    fr: { from: "Agenda Mondial de Recherche et d'Action", to: "Agenda mondial de recherche et d'action" },
  },
  "summary-slidedeck-global-research-and-action-agenda": {
    ar: { from: "عرض تقديمي موجز: أجندة البحث والعمل العالمية", to: "عرض تقديمي موجز: الأجندة العالمية للبحث والعمل" },
    fr: { from: "Présentation Résumée : Agenda Mondial de Recherche et d'Action", to: "Présentation résumée : Agenda mondial de recherche et d'action" },
  },
};

/** Chapter slug → title change (chapters have one title for every language). */
const CHAPTER_TITLES: Record<string, { from: string; to: string }> = {
  forward: { from: "Forward", to: "Foreword" },
};

/** Where a chart can sit inside rich text. */
const CHART_COLLECTIONS = [
  "pages", "projects", "projectPages", "regionalCommunities", "regionalCommunityPages", "specialCommunities",
  "caseStudies", "livedExperiences", "researchOutputs", "newsPosts", "events", "docsChapters", "readerDocuments",
] as const;
const CHART_GLOBALS = ["homepage"] as const;

interface Write {
  kind: "collection" | "global";
  slug: string;
  id?: string;
  locale: Locale;
  data: Row;
  what: string;
}

const str = (v: unknown) => (typeof v === "string" ? v : "");
const arms = (row: Row, field: string) => (row[field] ?? {}) as Partial<Record<Locale, unknown>>;
const untranslated = (value: unknown, english: unknown) =>
  value == null || (typeof value === "string" && (value.trim() === "" || value.trim() === str(english).trim()));
const hasChart = (value: unknown) => JSON.stringify(value ?? null).includes('"storyChart"');
const statusOf = (row: Row) => (row._status ? { _status: row._status } : {});

function planTags(rows: Row[], skipped: string[]): Write[] {
  const writes: Write[] = [];
  const byValue = new Map(rows.map((r) => [str(r.value), r]));
  for (const [value, names] of Object.entries(TAGS)) {
    const row = byValue.get(value);
    if (!row) {
      skipped.push(`tag ${value}: not in this database`);
      continue;
    }
    const label = arms(row, "label");
    if (str(label.en).trim() !== names.en) {
      skipped.push(`tag ${value}: English name is now “${str(label.en)}” — left alone`);
      continue;
    }
    if (str(label.en) !== names.en) {
      writes.push({ kind: "collection", slug: "tags", id: String(row.id), locale: "en", data: { label: names.en, ...statusOf(row) }, what: `tidy English “${names.en}”` });
    }
    for (const lang of LANGS) {
      const now = str(label[lang]);
      // Already this name (French "Injustice", "Migration" are the English word).
      if (now === names[lang]) continue;
      if (!untranslated(label[lang], label.en) && now !== EARLIER[value]?.[lang]) {
        skipped.push(`tag ${value} (${lang}): name is now “${now}” — left alone`);
        continue;
      }
      writes.push({ kind: "collection", slug: "tags", id: String(row.id), locale: lang, data: { label: names[lang], ...statusOf(row) }, what: `${now || names.en} → ${names[lang]}` });
    }
  }
  for (const [value, changes] of Object.entries(RENAMES)) {
    const row = byValue.get(value);
    if (!row) {
      skipped.push(`tag ${value}: not in this database`);
      continue;
    }
    const label = arms(row, "label");
    for (const [lang, change] of Object.entries(changes) as [Lang, { from: string; to: string }][]) {
      const now = str(label[lang]);
      if (now === change.to) continue;
      if (now !== change.from) {
        skipped.push(`tag ${value} (${lang}): name is now “${now}” — left alone`);
        continue;
      }
      writes.push({ kind: "collection", slug: "tags", id: String(row.id), locale: lang, data: { label: change.to, ...statusOf(row) }, what: `${now} → ${change.to}` });
    }
  }
  return writes;
}

function planOutputs(rows: Row[], skipped: string[]): Write[] {
  const writes: Write[] = [];
  const bySlug = new Map(rows.map((r) => [str(r.slug), r]));
  for (const [slug, changes] of Object.entries(OUTPUT_TITLES)) {
    const row = bySlug.get(slug);
    if (!row) {
      skipped.push(`research output ${slug}: not in this database`);
      continue;
    }
    for (const [locale, change] of Object.entries(changes) as [Locale, { from: string; to: string }][]) {
      const now = str(arms(row, "title")[locale]);
      if (now === change.to) continue;
      if (now !== change.from) {
        skipped.push(`research output ${slug} (${locale}): title is now “${now}” — left alone`);
        continue;
      }
      writes.push({ kind: "collection", slug: "researchOutputs", id: String(row.id), locale, data: { title: change.to, ...statusOf(row) }, what: `${now} → ${change.to}` });
    }
  }
  return writes;
}

function planChapters(rows: Row[], skipped: string[]): Write[] {
  const writes: Write[] = [];
  for (const [slug, change] of Object.entries(CHAPTER_TITLES)) {
    const matches = rows.filter((r) => str(r.slug) === slug);
    if (matches.length === 0) skipped.push(`chapter ${slug}: not in this database`);
    for (const row of matches) {
      const now = str(row.title);
      if (now === change.to) continue;
      if (now !== change.from) {
        skipped.push(`chapter ${slug}: title is now “${now}” — left alone`);
        continue;
      }
      writes.push({ kind: "collection", slug: "docsChapters", id: String(row.id), locale: "en", data: { title: change.to, ...statusOf(row) }, what: `${now} → ${change.to}` });
    }
  }
  return writes;
}

/** Redraw every chart block inside a value, in place; returns how many drawings changed. */
async function redrawCharts(value: unknown): Promise<number> {
  const { renderChartFields } = await import("@/payload/hooks/render-story-chart");
  let count = 0;
  const walk = async (node: unknown): Promise<void> => {
    if (Array.isArray(node)) {
      for (const item of node) await walk(item);
      return;
    }
    if (!node || typeof node !== "object") return;
    const obj = node as Row;
    const fields = obj.fields as Row | undefined;
    if (obj.type === "block" && fields?.blockType === "storyChart") {
      const before = fields.renderedSvg;
      const result = await renderChartFields(fields);
      fields.renderedSvg = result.svg;
      fields.renderStatus = result.status;
      if (result.svg !== before) count++;
    }
    for (const v of Object.values(obj)) await walk(v);
  };
  await walk(value);
  return count;
}

async function main() {
  const argv = process.argv.slice(2);
  const execute = argv.includes("--execute");
  const production = argv.includes("--production");
  const revertFrom = argv.find((a) => a.startsWith("--revert="))?.slice("--revert=".length);

  const { assertPayloadDatabase, getPayloadInstance, IMPORT_WRITE_CONTEXT, loadEnv } = await import("../payload-import/lib/runtime");
  await loadEnv();
  assertPayloadDatabase(process.env.PAYLOAD_DATABASE_URL, {
    action: revertFrom ? "put CMS names and titles back from a backup" : execute ? "write CMS name, title and chart fixes" : "read content",
    ...(production ? { allowProduction: true } : {}),
  });
  const payload = await getPayloadInstance();
  const context = IMPORT_WRITE_CONTEXT;

  const findAll = async (collection: string, extra: Row = {}) =>
    (await payload.find({ collection, locale: "all", depth: 0, draft: false, pagination: false, ...extra } as never)).docs as unknown as Row[];

  const run = async (writes: Write[]) => {
    let failed = 0;
    for (const w of writes) {
      try {
        if (w.kind === "global") {
          await payload.updateGlobal({ slug: w.slug, locale: w.locale, draft: false, data: w.data, context } as never);
        } else {
          await payload.update({ collection: w.slug, id: w.id, locale: w.locale, draft: false, data: w.data, context } as never);
        }
      } catch (error) {
        failed++;
        console.error(`FAILED ${w.slug} ${w.id ?? ""} (${w.locale}): ${(error as Error).message}`);
      }
    }
    return failed;
  };

  if (revertFrom) {
    const backup = JSON.parse(readFileSync(revertFrom, "utf8")) as { tags: Row[]; researchOutputs: Row[]; docsChapters: Row[] };
    const writes: Write[] = [];
    for (const row of backup.tags ?? []) {
      for (const locale of LOCALES) writes.push({ kind: "collection", slug: "tags", id: String(row.id), locale, data: { label: arms(row, "label")[locale] ?? null, ...statusOf(row) }, what: "restore" });
    }
    for (const row of backup.researchOutputs ?? []) {
      for (const locale of LOCALES) {
        const title = arms(row, "title")[locale];
        if (title) writes.push({ kind: "collection", slug: "researchOutputs", id: String(row.id), locale, data: { title, ...statusOf(row) }, what: "restore" });
      }
    }
    for (const row of backup.docsChapters ?? []) {
      writes.push({ kind: "collection", slug: "docsChapters", id: String(row.id), locale: "en", data: { title: row.title, ...statusOf(row) }, what: "restore" });
    }
    console.log(`Backup holds ${writes.length} names and titles to restore (redrawn charts stay redrawn).`);
    if (!execute) {
      console.log("Dry run — nothing was written. Add --execute to put them back.");
      process.exit(0);
    }
    const failed = await run(writes);
    console.log(`Restored${failed ? `, with ${failed} failures listed above` : ""}. Clear the site cache.`);
    process.exit(failed ? 1 : 0);
  }

  const skipped: string[] = [];
  const tags = await findAll("tags");
  const outputs = await findAll("researchOutputs");
  const chapters = await findAll("docsChapters");
  const writes: Write[] = [...planTags(tags, skipped), ...planOutputs(outputs, skipped), ...planChapters(chapters, skipped)];

  // Charts: find each document holding one, then re-read it per language
  // (no fallback, so a language is only written with its own content).
  let charts = 0;
  const chartDocs: string[] = [];
  for (const collection of CHART_COLLECTIONS) {
    for (const row of await findAll(collection)) {
      if (!hasChart(row)) continue;
      for (const locale of LOCALES) {
        const doc = (await payload.findByID({ collection, id: String(row.id), locale, fallbackLocale: false, depth: 0, draft: false } as never)) as unknown as Row;
        const fields = Object.keys(doc).filter((k) => k !== "id" && hasChart(doc[k]));
        if (fields.length === 0) continue;
        const data: Row = { ...statusOf(doc) };
        let n = 0;
        for (const f of fields) {
          n += await redrawCharts(doc[f]);
          data[f] = doc[f];
        }
        if (n === 0) continue;
        charts += n;
        chartDocs.push(`${collection} ${str(doc.slug) || row.id} (${locale})`);
        writes.push({ kind: "collection", slug: collection, id: String(row.id), locale, data, what: `redraw ${n} chart(s) in ${fields.join(", ")}` });
      }
    }
  }
  for (const slug of CHART_GLOBALS) {
    for (const locale of LOCALES) {
      const doc = (await payload.findGlobal({ slug, locale, fallbackLocale: false, depth: 0, draft: false } as never)) as unknown as Row;
      const fields = Object.keys(doc).filter((k) => hasChart(doc[k]));
      if (fields.length === 0) continue;
      const data: Row = { ...statusOf(doc) };
      let n = 0;
      for (const f of fields) {
        n += await redrawCharts(doc[f]);
        data[f] = doc[f];
      }
      if (n === 0) continue;
      charts += n;
      chartDocs.push(`${slug} (${locale})`);
      writes.push({ kind: "global", slug, locale, data, what: `redraw ${n} chart(s) in ${fields.join(", ")}` });
    }
  }

  console.log("\nWhat will be written");
  const by = (slug: string) => writes.filter((w) => w.slug === slug);
  console.log(`  tag names            ${by("tags").length}`);
  console.log(`  research outputs     ${by("researchOutputs").length}`);
  console.log(`  chapter titles       ${by("docsChapters").filter((w) => "title" in w.data).length}`);
  console.log(`  charts redrawn       ${charts} in ${chartDocs.length} document language(s)${chartDocs.length ? `: ${chartDocs.join("; ")}` : ""}`);
  console.log("\nChanges");
  for (const w of writes.filter((w) => !w.what.startsWith("redraw"))) console.log(`  [${w.locale}] ${w.slug}: ${w.what}`);
  if (skipped.length) {
    console.log("\nLeft alone");
    for (const s of skipped) console.log(`  ${s}`);
  }
  if (!execute) {
    console.log("\nDry run — nothing was written. Re-run with --execute to apply.");
    process.exit(0);
  }

  const touched = (slug: string) => new Set(writes.filter((w) => w.slug === slug).map((w) => w.id));
  const backup = {
    tags: tags.filter((r) => touched("tags").has(String(r.id))),
    researchOutputs: outputs.filter((r) => touched("researchOutputs").has(String(r.id))),
    docsChapters: chapters.filter((r) => touched("docsChapters").has(String(r.id))),
  };
  const dir = join(process.cwd(), "backups");
  mkdirSync(dir, { recursive: true });
  const file = join(dir, `cms-fixes-${production ? "production" : "dev"}-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  writeFileSync(file, JSON.stringify(backup, null, 1));
  console.log(`\nBackup saved: ${file}`);

  const failed = await run(writes);
  console.log(`Done: ${writes.length - failed} of ${writes.length} written. To undo the names and titles: --revert=${file} --execute`);
  console.log(`Clear the site cache so visitors see it:`);
  console.log(`  curl -X POST <site>/api/cache/revalidate -H "Authorization: Bearer $ADMIN_API_KEY" -H 'content-type: application/json' -d '{"all":true}'`);
  process.exit(failed ? 1 : 0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
