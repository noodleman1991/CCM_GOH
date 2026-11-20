/**
 * The 2026-11-20 homepage refresh, as a pure plan: today's Sections in, the
 * refreshed Sections out. Every section is found by WHAT it is (block type,
 * what a feed shows, where a split row's button goes), never by position, so
 * the same plan runs against dev and production even if an editor has moved
 * things around. Nothing an editor added is lost: unrecognised sections keep
 * their relative order and sit just before the closing sections.
 *
 * Story of the new page, top to bottom:
 *   hero → what's NEW (spotlight) → what's COMING UP → stories → share yours
 *   → communities → map → the agenda + downloads → collaborate → news
 *   → what we mean by mental health → who funds it → partners.
 *
 * Copy is written in all four languages; nothing in it is a number or claim
 * the hub did not already make (960+ experts / 90 countries / seven regional
 * communities are from the existing agenda text and the community list).
 */

type Row = Record<string, unknown>;
export type LocaleMap = { en: string; es: string; fr: string; ar: string };
const LOCALES = ["en", "es", "fr", "ar"] as const;

/** A Lexical rich-text value per language: one paragraph per string. */
export function richText(paragraphs: LocaleMap[]): Record<string, unknown> {
  return Object.fromEntries(
    LOCALES.map((l) => [
      l,
      {
        root: {
          type: "root",
          format: "",
          indent: 0,
          version: 1,
          direction: null,
          children: paragraphs.map((p) => ({
            type: "paragraph",
            format: "",
            indent: 0,
            version: 1,
            direction: null,
            textStyle: "",
            textFormat: 0,
            children: [{ mode: "normal", text: p[l], type: "text", style: "", detail: 0, format: 0, version: 1 }],
          })),
        },
      },
    ]),
  );
}

export const COPY = {
  hero: {
    tagLine: { en: "Connecting Climate Minds", es: "Connecting Climate Minds", fr: "Connecting Climate Minds", ar: "Connecting Climate Minds" },
    title: {
      en: "Where climate change and mental health research meet action",
      es: "Donde la investigación sobre cambio climático y salud mental se convierte en acción",
      fr: "Là où la recherche sur le changement climatique et la santé mentale devient action",
      ar: "حيث تلتقي أبحاث تغيّر المناخ والصحة النفسية بالعمل",
    },
    body: {
      en: "A global hub for researchers, practitioners, policymakers and people with lived experience. Explore the evidence, hear stories from every region, and find people to work with.",
      es: "Un espacio global para personas investigadoras, profesionales, responsables de políticas y personas con experiencia vivida. Explora la evidencia, escucha historias de todas las regiones y encuentra con quién colaborar.",
      fr: "Un hub mondial pour les chercheurs, les praticiens, les décideurs et les personnes ayant une expérience vécue. Explorez les données, écoutez des témoignages de toutes les régions et trouvez avec qui travailler.",
      ar: "منصة عالمية للباحثين والممارسين وصنّاع السياسات وأصحاب التجارب المعاشة. استكشف الأدلة، واستمع إلى قصص من كل منطقة، وابحث عمّن تعمل معهم.",
    },
    primary: { en: "Explore the research", es: "Explorar la investigación", fr: "Explorer la recherche", ar: "استكشف الأبحاث" },
    secondary: { en: "Join the community", es: "Únete a la comunidad", fr: "Rejoindre la communauté", ar: "انضم إلى المجتمع" },
  },
  fresh: {
    heading: { en: "New on the hub", es: "Novedades en el hub", fr: "Nouveautés sur le hub", ar: "الجديد على المنصة" },
    intro: {
      en: "The latest case studies, stories, research and news, shared by people working on climate and mental health around the world.",
      es: "Los últimos estudios de caso, historias, investigaciones y noticias, compartidos por personas que trabajan en clima y salud mental en todo el mundo.",
      fr: "Les dernières études de cas, témoignages, recherches et actualités, partagés par des personnes qui travaillent sur le climat et la santé mentale partout dans le monde.",
      ar: "أحدث دراسات الحالة والقصص والأبحاث والأخبار، يشاركها أشخاص يعملون في مجال المناخ والصحة النفسية حول العالم.",
    },
  },
  events: {
    heading: { en: "Coming up", es: "Próximamente", fr: "À venir", ar: "قريبًا" },
    intro: {
      en: "Events from Connecting Climate Minds, our regional communities and partners.",
      es: "Eventos de Connecting Climate Minds, nuestras comunidades regionales y organizaciones aliadas.",
      fr: "Événements de Connecting Climate Minds, de nos communautés régionales et de nos partenaires.",
      ar: "فعاليات من Connecting Climate Minds ومجتمعاتنا الإقليمية وشركائنا.",
    },
  },
  stories: {
    heading: { en: "Stories of grief, resilience and hope", es: "Historias de dolor, resiliencia y esperanza", fr: "Histoires de deuil, de résilience et d'espoir", ar: "قصص الحزن والصمود والأمل" },
    intro: {
      en: "People from every region describe, in their own words, how climate change is touching their mental health and their communities.",
      es: "Personas de todas las regiones cuentan, con sus propias palabras, cómo el cambio climático afecta a su salud mental y a sus comunidades.",
      fr: "Des personnes de toutes les régions racontent, avec leurs propres mots, comment le changement climatique touche leur santé mentale et leurs communautés.",
      ar: "أشخاص من كل منطقة يروون بكلماتهم كيف يمسّ تغيّر المناخ صحتهم النفسية ومجتمعاتهم.",
    },
  },
  communities: {
    heading: { en: "Regional communities driving global research", es: "Comunidades regionales que impulsan la investigación global", fr: "Des communautés régionales qui font avancer la recherche mondiale", ar: "مجتمعات إقليمية تقود البحث العالمي" },
    intro: {
      en: "Seven regional communities shape research and action where they live. Find yours, see what members are working on, and join in.",
      es: "Siete comunidades regionales orientan la investigación y la acción donde viven. Encuentra la tuya, descubre en qué trabajan sus miembros y súmate.",
      fr: "Sept communautés régionales orientent la recherche et l'action là où elles vivent. Trouvez la vôtre, découvrez le travail de ses membres et rejoignez-la.",
      ar: "سبعة مجتمعات إقليمية توجّه البحث والعمل حيث تعيش. ابحث عن مجتمعك، واطّلع على ما يعمل عليه أعضاؤه، وانضم إليه.",
    },
  },
  map: {
    title: { en: "Explore by region", es: "Explorar por región", fr: "Explorer par région", ar: "استكشف حسب المنطقة" },
    description: {
      en: "See where case studies, stories and research come from. Choose a region to explore what has been shared there.",
      es: "Descubre de dónde vienen los estudios de caso, las historias y las investigaciones. Elige una región para ver lo que se ha compartido allí.",
      fr: "Découvrez d'où viennent les études de cas, les témoignages et les recherches. Choisissez une région pour voir ce qui y a été partagé.",
      ar: "اكتشف من أين تأتي دراسات الحالة والقصص والأبحاث. اختر منطقة لتستكشف ما تمت مشاركته فيها.",
    },
  },
  agenda: {
    tagLine: { en: "The Global Agenda", es: "La Agenda Global", fr: "L'Agenda mondial", ar: "الأجندة العالمية" },
  },
  agendas: {
    heading: { en: "Research and action agendas", es: "Agendas de investigación y acción", fr: "Agendas de recherche et d'action", ar: "أجندات البحث والعمل" },
    intro: {
      en: "Priorities shaped with more than 960 experts and people with lived experience in 90 countries. Download them, use them and build on them.",
      es: "Prioridades definidas con más de 960 personas expertas y con experiencia vivida en 90 países. Descárgalas, utilízalas y construye a partir de ellas.",
      fr: "Des priorités définies avec plus de 960 experts et personnes ayant une expérience vécue dans 90 pays. Téléchargez-les, utilisez-les, prolongez-les.",
      ar: "أولويات صيغت مع أكثر من 960 خبيرًا وصاحب تجربة معاشة في 90 دولة. نزّلها واستخدمها وابنِ عليها.",
    },
  },
  collaborate: {
    tagLine: { en: "Collaborate", es: "Colaborar", fr: "Collaborer", ar: "التعاون" },
    title: { en: "Find people to work with", es: "Encuentra con quién colaborar", fr: "Trouvez avec qui travailler", ar: "ابحث عمّن تعمل معهم" },
    body: {
      en: "Looking for expertise for a project, partners for research, or a place to test an idea? Collaborate brings together people and organisations from research, policy, practice and lived experience.",
      es: "¿Buscas experiencia para un proyecto, aliados para una investigación o un lugar donde probar una idea? Colaborar reúne a personas y organizaciones de la investigación, las políticas, la práctica y la experiencia vivida.",
      fr: "Vous cherchez une expertise pour un projet, des partenaires de recherche ou un endroit où tester une idée ? Collaborer réunit des personnes et des organisations de la recherche, des politiques, de la pratique et de l'expérience vécue.",
      ar: "هل تبحث عن خبرة لمشروع، أو شركاء في بحث، أو مكان لتجربة فكرة؟ يجمع قسم التعاون أشخاصًا ومؤسسات من البحث والسياسات والممارسة والتجربة المعاشة.",
    },
    link: { en: "Start collaborating", es: "Empezar a colaborar", fr: "Commencer à collaborer", ar: "ابدأ التعاون" },
  },
  news: {
    heading: { en: "Latest news in the field", es: "Últimas noticias del campo", fr: "Dernières nouvelles du domaine", ar: "آخر الأخبار في هذا المجال" },
    intro: {
      en: "What is happening in climate and mental health research, policy and practice.",
      es: "Lo que está pasando en la investigación, las políticas y la práctica sobre clima y salud mental.",
      fr: "Ce qui se passe dans la recherche, les politiques et la pratique sur le climat et la santé mentale.",
      ar: "ما يجري في أبحاث المناخ والصحة النفسية وسياساتها وممارساتها.",
    },
  },
  about: {
    tagLine: { en: "About the project", es: "Sobre el proyecto", fr: "À propos du projet", ar: "عن المشروع" },
  },
} satisfies Record<string, Record<string, LocaleMap>>;

// ── finding sections ────────────────────────────────────────────────────────

const kindsOf = (s: Row) => (Array.isArray(s.kinds) ? (s.kinds as string[]) : []);
const only = (s: Row, kind: string) => s.blockType === "contentFeed" && kindsOf(s).length === 1 && kindsOf(s)[0] === kind;
const contentColumn = (s: Row): Row | undefined =>
  Array.isArray(s.splitColumns) ? (s.splitColumns as Row[]).find((c) => c.blockType === "splitContent") : undefined;
const splitHref = (s: Row) => (s.blockType === "splitRow" ? ((contentColumn(s)?.link as Row | undefined)?.href as string | undefined) : undefined);

export type SlotName =
  | "hero" | "fresh" | "events" | "stories" | "storyBanner" | "communities" | "map" | "agenda" | "agendas"
  | "collaborate" | "signUp" | "news" | "mentalHealth" | "about" | "partners";

const MATCHERS: Record<SlotName, (s: Row) => boolean> = {
  hero: (s) => s.blockType === "hero1",
  fresh: (s) => s.blockType === "contentFeed" && kindsOf(s).length > 1,
  events: (s) => only(s, "events"),
  stories: (s) => only(s, "livedExperiences"),
  storyBanner: (s) => s.blockType === "submitStoryBanner",
  communities: (s) => s.blockType === "communityCarousel",
  map: (s) => s.blockType === "regionMap",
  agenda: (s) => splitHref(s) === "/research-and-action/global-agenda",
  agendas: (s) => only(s, "agendas"),
  collaborate: (s) => splitHref(s) === "/collaborate",
  signUp: (s) => splitHref(s) === "/sign-up",
  news: (s) => only(s, "newsPosts"),
  mentalHealth: (s) => s.blockType === "cta1",
  about: (s) => splitHref(s) === "/about",
  partners: (s) => s.blockType === "logoCloud1",
};

/** The new order. `signUp` is not in it: the hero now carries "Join the community". */
export const ORDER: SlotName[] = [
  "hero", "fresh", "events", "stories", "storyBanner", "communities", "map",
  "agenda", "agendas", "collaborate", "news", "mentalHealth", "about", "partners",
];
const CLOSING: SlotName[] = ["mentalHealth", "about", "partners"];

// ── edits ───────────────────────────────────────────────────────────────────

const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v)) as T;

function feed(s: Row, copy: { heading: LocaleMap; intro: LocaleMap }, extra: Row = {}): Row {
  return { ...s, heading: copy.heading, intro: copy.intro, ...extra };
}

function splitWith(s: Row, edit: (content: Row) => Row): Row {
  return { ...s, splitColumns: (s.splitColumns as Row[]).map((c) => (c.blockType === "splitContent" ? edit(c) : c)) };
}

function heroLink(base: Row | undefined, href: string, title: LocaleMap, variant: string): Row {
  const keep = base && base.href === href ? { id: base.id } : {};
  return { ...keep, href, target: false, title, buttonVariant: { variant, size: "lg", stroke: "none" } };
}

const EDITS: Partial<Record<SlotName, (s: Row, opts: PlanOptions) => Row>> = {
  hero: (s) => {
    const links = (Array.isArray(s.links) ? s.links : []) as Row[];
    return {
      ...s,
      tagLine: COPY.hero.tagLine,
      title: COPY.hero.title,
      body: richText([COPY.hero.body]),
      links: [
        heroLink(links[0], "/research-and-action/all-outputs", COPY.hero.primary, "default"),
        heroLink(links[1], "/sign-up", COPY.hero.secondary, "outline"),
      ],
    };
  },
  fresh: (s, o) => feed(s, COPY.fresh, { layout: o.spotlight ? "spotlight" : s.layout, count: 5, kinds: ["caseStudies", "newsPosts", "livedExperiences", "researchOutputs"] }),
  events: (s) => feed(s, COPY.events, { count: 3, layout: "grid" }),
  stories: (s) => feed(s, COPY.stories, { layout: "carousel", count: 8 }),
  communities: (s) => ({ ...s, heading: COPY.communities.heading, intro: COPY.communities.intro }),
  map: (s) => ({ ...s, title: COPY.map.title, description: COPY.map.description }),
  agenda: (s) => splitWith(s, (c) => ({ ...c, tagLine: COPY.agenda.tagLine })),
  agendas: (s) => feed(s, COPY.agendas, { count: 3, layout: "grid" }),
  collaborate: (s) =>
    splitWith(s, (c) => ({
      ...c,
      tagLine: COPY.collaborate.tagLine,
      title: COPY.collaborate.title,
      body: richText([COPY.collaborate.body]),
      link: { ...(c.link as Row), title: COPY.collaborate.link },
    })),
  news: (s) => feed(s, COPY.news, { count: 3, layout: "grid" }),
  about: (s) => splitWith(s, (c) => ({ ...c, tagLine: COPY.about.tagLine })),
  // The English definition ran two sentences together ("terminologies.Mental").
  mentalHealth: (s) => ({ ...s, body: fixText(s.body, (t) => t.replace("terminologies.Mental", "terminologies. Mental")) }),
};

/** Every rich-text `text` node passed through `fix`. */
function fixText(value: unknown, fix: (t: string) => string): unknown {
  if (Array.isArray(value)) return value.map((v) => fixText(v, fix));
  if (value && typeof value === "object") {
    const row = value as Row;
    return Object.fromEntries(
      Object.entries(row).map(([k, v]) => [k, k === "text" && row.type === "text" && typeof v === "string" ? fix(v) : fixText(v, fix)]),
    );
  }
  return value;
}

export interface PlanOptions {
  /** Use the feed's "spotlight" layout (needs the layout-enum migration). */
  spotlight: boolean;
}

export interface Plan {
  sections: Row[];
  /** Slots this homepage doesn't have (nothing to edit). */
  missing: SlotName[];
  /** Sections taken off the page, with why. */
  removed: { blockType: string; why: string }[];
  /** Editor-added sections the plan doesn't know, kept as they are. */
  kept: string[];
}

export function planRefresh(current: Row[], opts: PlanOptions): Plan {
  const pool = current.map((s) => clone(s));
  const used = new Set<number>();
  const found = new Map<SlotName, Row>();
  for (const name of [...ORDER, "signUp"] as SlotName[]) {
    const i = pool.findIndex((s, idx) => !used.has(idx) && MATCHERS[name](s));
    if (i >= 0) {
      used.add(i);
      found.set(name, pool[i]);
    }
  }
  const unknown = pool.filter((_, i) => !used.has(i));
  const edited = (name: SlotName): Row[] => {
    const s = found.get(name);
    if (!s) return [];
    const edit = EDITS[name];
    return [edit ? edit(s, opts) : s];
  };
  const body = ORDER.filter((n) => !CLOSING.includes(n)).flatMap(edited);
  const closing = CLOSING.flatMap(edited);
  return {
    sections: [...body, ...unknown, ...closing],
    missing: ORDER.filter((n) => !found.has(n)),
    removed: found.has("signUp") ? [{ blockType: "splitRow", why: "“Your collaborative space…” sign-up row — the hero's “Join the community” button replaces it" }] : [],
    kept: unknown.map((s) => String(s.blockType)),
  };
}
