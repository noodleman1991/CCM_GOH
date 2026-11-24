/**
 * The 2026-11-20 community pages refresh, as a pure plan (no I/O).
 *
 * Regional communities: today's Sections in, refreshed Sections out. Every
 * section is found by WHAT it is (block type, what a feed shows), never by
 * position, so the same plan runs on dev and production even if an editor has
 * moved things. Unrecognised sections keep their relative order and sit just
 * before the members list. Order, top to bottom:
 *   header (the region's own words, its map) → voices (people first) → case
 *   studies (spotlight) → the regional agenda → events (an invitation when the
 *   calendar is empty) → the atlas → news → members → partners.
 *
 * Special communities (Indigenous communities, Youth, Small farmers & fisher
 * peoples): their whole first page, built from the research brief
 * docs/superpowers/specs/2026-11-20-special-communities-research.md. Every
 * claim in the copy comes from CCM's own agendas as summarised there; nothing
 * offers support services the hub has not verified.
 *
 * All of it is ordinary CMS content: editors change any word, picture or
 * order in the admin afterwards.
 */

type Row = Record<string, unknown>;
export type LocaleMap = { en: string; es: string; fr: string; ar: string };
export const LOCALES = ["en", "es", "fr", "ar"] as const;
export type Locale = (typeof LOCALES)[number];

const pick = (m: LocaleMap | null | undefined, l: Locale) => (m ? m[l] : null);
const isLocaleMap = (v: unknown): v is Partial<LocaleMap> => !!v && typeof v === "object" && !Array.isArray(v) && Object.keys(v).every((k) => (LOCALES as readonly string[]).includes(k));

/** A Lexical rich-text value: one paragraph per string. */
export function lexical(paragraphs: string[]): Row {
  return {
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
        children: [{ mode: "normal", text: p, type: "text", style: "", detail: 0, format: 0, version: 1 }],
      })),
    },
  };
}

/** A Lexical value that opens with a section heading, then paragraphs. */
export function lexicalWithHeading(headingText: string, paragraphs: string[]): Row {
  const doc = lexical(paragraphs) as { root: { children: Row[] } };
  doc.root.children.unshift({
    type: "heading",
    tag: "h2",
    format: "",
    indent: 0,
    version: 1,
    direction: null,
    children: [{ mode: "normal", text: headingText, type: "text", style: "", detail: 0, format: 0, version: 1 }],
  });
  return doc;
}

// ---------------------------------------------------------------------------
// Regional communities
// ---------------------------------------------------------------------------

export const REGION_COPY: Record<string, { tagline: LocaleMap; intro: LocaleMap; cases: LocaleMap }> = {
  "sub-saharan-africa": {
    tagline: {
      en: "Floods, failed harvests and heat, and the communities building their own ways to heal.",
      es: "Inundaciones, cosechas perdidas y calor, y comunidades que crean sus propias formas de sanar.",
      fr: "Inondations, récoltes perdues et chaleur, et des communautés qui inventent leurs propres façons de guérir.",
      ar: "فيضانات ومواسم حصاد ضائعة وحرّ شديد، ومجتمعات تبني طرقها الخاصة للتعافي.",
    },
    intro: {
      en: "Researchers, practitioners and people with lived experience across Sub-Saharan Africa, from Nigeria and Cameroon to Kenya and Eswatini, sharing what climate change is doing to mental health and what is helping.",
      es: "Personas investigadoras, profesionales y con experiencia vivida de toda África subsahariana, de Nigeria y Camerún a Kenia y Esuatini, comparten lo que el cambio climático está haciendo a la salud mental y lo que está ayudando.",
      fr: "Des chercheurs, des praticiens et des personnes ayant une expérience vécue de toute l'Afrique subsaharienne, du Nigeria et du Cameroun au Kenya et à l'Eswatini, partagent ce que le changement climatique fait à la santé mentale et ce qui aide.",
      ar: "باحثون وممارسون وأصحاب تجارب معاشة من أنحاء أفريقيا جنوب الصحراء، من نيجيريا والكاميرون إلى كينيا وإسواتيني، يشاركون ما يفعله تغيّر المناخ بالصحة النفسية وما الذي يساعد.",
    },
    cases: {
      en: "From flood recovery to mental health literacy",
      es: "De la recuperación tras las inundaciones a la alfabetización en salud mental",
      fr: "Du relèvement après les inondations à la littératie en santé mentale",
      ar: "من التعافي بعد الفيضانات إلى التثقيف في الصحة النفسية",
    },
  },
  "northern-africa-and-western-asia": {
    tagline: {
      en: "Where heat, water scarcity and displacement meet, and where new responses are taking root.",
      es: "Donde se cruzan el calor, la escasez de agua y el desplazamiento, y donde echan raíces nuevas respuestas.",
      fr: "Là où se rencontrent chaleur, pénurie d'eau et déplacement, et où de nouvelles réponses prennent racine.",
      ar: "حيث يلتقي الحرّ وشحّ المياه والنزوح، وحيث تتجذّر استجابات جديدة.",
    },
    intro: {
      en: "People working across Northern Africa and Western Asia, from Morocco to Jordan and Iraq, on how heat, drought and displacement affect mental health, and how communities and health systems are responding.",
      es: "Personas que trabajan en el norte de África y Asia occidental, de Marruecos a Jordania e Irak, sobre cómo el calor, la sequía y el desplazamiento afectan a la salud mental, y cómo responden las comunidades y los sistemas de salud.",
      fr: "Des personnes qui travaillent en Afrique du Nord et en Asie occidentale, du Maroc à la Jordanie et à l'Irak, sur la façon dont la chaleur, la sécheresse et le déplacement affectent la santé mentale, et sur les réponses des communautés et des systèmes de santé.",
      ar: "أشخاص يعملون في شمال أفريقيا وغرب آسيا، من المغرب إلى الأردن والعراق، على فهم كيف يؤثّر الحرّ والجفاف والنزوح في الصحة النفسية، وكيف تستجيب المجتمعات والأنظمة الصحية.",
    },
    cases: {
      en: "Light, land and public health: what's being tried",
      es: "Luz, tierra y salud pública: lo que se está probando",
      fr: "Lumière, terre et santé publique : ce qui est expérimenté",
      ar: "الضوء والأرض والصحة العامة: ما الذي تتم تجربته",
    },
  },
  "central-and-southern-asia": {
    tagline: {
      en: "Floods, heatwaves and drought, met by communities, health workers and researchers together.",
      es: "Inundaciones, olas de calor y sequías, afrontadas juntas por comunidades, sanitarios e investigadores.",
      fr: "Inondations, canicules et sécheresses, affrontées ensemble par communautés, soignants et chercheurs.",
      ar: "فيضانات وموجات حرّ وجفاف، تواجهها المجتمعات والعاملون الصحيون والباحثون معًا.",
    },
    intro: {
      en: "From Pakistan and Afghanistan to India, Nepal and Bangladesh: people sharing how floods, heat and drought affect mental health, especially in communities already pushed to the margins.",
      es: "De Pakistán y Afganistán a India, Nepal y Bangladés: personas que comparten cómo las inundaciones, el calor y la sequía afectan a la salud mental, sobre todo en comunidades ya marginadas.",
      fr: "Du Pakistan et de l'Afghanistan à l'Inde, au Népal et au Bangladesh : des personnes partagent comment les inondations, la chaleur et la sécheresse affectent la santé mentale, surtout dans les communautés déjà marginalisées.",
      ar: "من باكستان وأفغانستان إلى الهند ونيبال وبنغلاديش: أشخاص يشاركون كيف تؤثّر الفيضانات والحرّ والجفاف في الصحة النفسية، خصوصًا في المجتمعات المهمّشة أصلًا.",
    },
    cases: {
      en: "Floods, heat and the communities most exposed",
      es: "Inundaciones, calor y las comunidades más expuestas",
      fr: "Inondations, chaleur et les communautés les plus exposées",
      ar: "الفيضانات والحرّ والمجتمعات الأكثر عرضة",
    },
  },
  "eastern-and-south-eastern-asia": {
    tagline: {
      en: "From island coasts to forest communities: protecting minds as the climate changes.",
      es: "De las costas insulares a las comunidades del bosque: proteger la mente mientras cambia el clima.",
      fr: "Des côtes insulaires aux communautés forestières : protéger les esprits face au changement climatique.",
      ar: "من سواحل الجزر إلى مجتمعات الغابات: حماية العقول مع تغيّر المناخ.",
    },
    intro: {
      en: "Across Eastern and South-Eastern Asia, in the Philippines, Indonesia, Vietnam, Japan and Malaysia, people are linking environmental change, mental health and care, from supporting environmental defenders to bringing mental health into climate policy.",
      es: "En Asia oriental y sudoriental, en Filipinas, Indonesia, Vietnam, Japón y Malasia, hay personas que conectan el cambio ambiental, la salud mental y los cuidados, desde el apoyo a defensores ambientales hasta la inclusión de la salud mental en la política climática.",
      fr: "En Asie de l'Est et du Sud-Est, aux Philippines, en Indonésie, au Vietnam, au Japon et en Malaisie, des personnes relient changement environnemental, santé mentale et soins, du soutien aux défenseurs de l'environnement à l'intégration de la santé mentale dans les politiques climatiques.",
      ar: "في شرق آسيا وجنوب شرقها، في الفلبين وإندونيسيا وفيتنام واليابان وماليزيا، يربط أشخاص بين التغيّر البيئي والصحة النفسية والرعاية، من دعم المدافعين عن البيئة إلى إدراج الصحة النفسية في السياسات المناخية.",
    },
    cases: {
      en: "Defenders, forests and policy: work across the region",
      es: "Defensores, bosques y políticas: el trabajo en la región",
      fr: "Défenseurs, forêts et politiques : le travail dans la région",
      ar: "المدافعون والغابات والسياسات: العمل في أنحاء المنطقة",
    },
  },
  "latin-america-and-the-caribbean": {
    tagline: {
      en: "Islands and coasts facing water stress, storms and loss, and turning to each other.",
      es: "Islas y costas frente al estrés hídrico, las tormentas y la pérdida, que se apoyan mutuamente.",
      fr: "Îles et côtes face au stress hydrique, aux tempêtes et aux pertes, qui se tournent les unes vers les autres.",
      ar: "جزر وسواحل تواجه شحّ المياه والعواصف والفقدان، ويستند أهلها بعضهم إلى بعض.",
    },
    intro: {
      en: "Across Latin America and the Caribbean, from Trinidad and Tobago and Barbados to Brazil, Haiti and Nicaragua, people sharing how water stress, storms and changing seasons weigh on mental health, and the local responses that help.",
      es: "En América Latina y el Caribe, de Trinidad y Tobago y Barbados a Brasil, Haití y Nicaragua, personas que comparten cómo el estrés hídrico, las tormentas y el cambio de las estaciones pesan sobre la salud mental, y las respuestas locales que ayudan.",
      fr: "En Amérique latine et dans les Caraïbes, de Trinité-et-Tobago et la Barbade au Brésil, à Haïti et au Nicaragua, des personnes partagent comment le stress hydrique, les tempêtes et le dérèglement des saisons pèsent sur la santé mentale, et les réponses locales qui aident.",
      ar: "في أمريكا اللاتينية والكاريبي، من ترينيداد وتوباغو وباربادوس إلى البرازيل وهايتي ونيكاراغوا، أشخاص يشاركون كيف يثقل شحّ المياه والعواصف وتبدّل المواسم على الصحة النفسية، والاستجابات المحلية التي تساعد.",
    },
    cases: {
      en: "Water, farming and the case for recognition",
      es: "Agua, agricultura y la necesidad de reconocimiento",
      fr: "Eau, agriculture et la nécessité d'être reconnu",
      ar: "المياه والزراعة والحاجة إلى الاعتراف",
    },
  },
  oceania: {
    tagline: {
      en: "From Pacific islands to bushfire country: living with change, and moving with it.",
      es: "De las islas del Pacífico a las tierras de incendios forestales: vivir con el cambio y moverse con él.",
      fr: "Des îles du Pacifique aux terres de feux de brousse : vivre avec le changement, et se déplacer avec lui.",
      ar: "من جزر المحيط الهادئ إلى أراضي حرائق الغابات: العيش مع التغيّر والانتقال معه.",
    },
    intro: {
      en: "Across Australia, Aotearoa New Zealand and the Pacific islands, people are sharing how bushfires, rising seas and moving home affect mental health, and how communities prepare and recover together.",
      es: "En Australia, Aotearoa Nueva Zelanda y las islas del Pacífico, hay personas que comparten cómo los incendios forestales, la subida del mar y el tener que dejar su hogar afectan a la salud mental, y cómo las comunidades se preparan y se recuperan juntas.",
      fr: "En Australie, à Aotearoa Nouvelle-Zélande et dans les îles du Pacifique, des personnes partagent comment les feux de brousse, la montée des eaux et le fait de devoir quitter son foyer affectent la santé mentale, et comment les communautés se préparent et se relèvent ensemble.",
      ar: "في أستراليا وأوتياروا نيوزيلندا وجزر المحيط الهادئ، يشارك أشخاص كيف تؤثّر حرائق الغابات وارتفاع البحار والاضطرار إلى ترك البيت في الصحة النفسية، وكيف تستعدّ المجتمعات وتتعافى معًا.",
    },
    cases: {
      en: "Bushfires, mobility and young people",
      es: "Incendios forestales, movilidad y juventud",
      fr: "Feux de brousse, mobilité et jeunesse",
      ar: "حرائق الغابات والتنقّل والشباب",
    },
  },
  "europe-and-northern-america": {
    tagline: {
      en: "Climate emotions in classrooms, clinics and communities, and what helps.",
      es: "Las emociones climáticas en aulas, consultas y comunidades, y lo que ayuda.",
      fr: "Les émotions climatiques dans les classes, les cabinets et les communautés, et ce qui aide.",
      ar: "المشاعر المناخية في الصفوف الدراسية والعيادات والمجتمعات، وما الذي يساعد.",
    },
    intro: {
      en: "From classrooms in Rome to communities in North Carolina, Germany and Malta: researchers, practitioners and people with lived experience working on climate emotions, resilience and care.",
      es: "De las aulas de Roma a las comunidades de Carolina del Norte, Alemania y Malta: personas investigadoras, profesionales y con experiencia vivida que trabajan en emociones climáticas, resiliencia y cuidados.",
      fr: "Des salles de classe de Rome aux communautés de Caroline du Nord, d'Allemagne et de Malte : des chercheurs, des praticiens et des personnes ayant une expérience vécue travaillent sur les émotions climatiques, la résilience et le soin.",
      ar: "من الصفوف الدراسية في روما إلى المجتمعات في كارولاينا الشمالية وألمانيا ومالطا: باحثون وممارسون وأصحاب تجارب معاشة يعملون على المشاعر المناخية والصمود والرعاية.",
    },
    cases: {
      en: "Schools, communities and climate emotions",
      es: "Escuelas, comunidades y emociones climáticas",
      fr: "Écoles, communautés et émotions climatiques",
      ar: "المدارس والمجتمعات والمشاعر المناخية",
    },
  },
};

/** The same words on every regional page. */
export const REGION_SHARED = {
  casesIntro: {
    en: "Projects from across the region, written up by the people who ran them.",
    es: "Proyectos de toda la región, contados por las personas que los llevaron a cabo.",
    fr: "Des projets de toute la région, racontés par les personnes qui les ont menés.",
    ar: "مشاريع من أنحاء المنطقة، يرويها من نفّذوها.",
  },
  voices: { en: "In their own words", es: "En sus propias palabras", fr: "Avec leurs propres mots", ar: "بكلماتهم الخاصة" },
  voicesIntro: {
    en: "People across the region describe how a changing climate is touching their lives, their work and their wellbeing.",
    es: "Personas de toda la región cuentan cómo un clima cambiante está afectando a su vida, su trabajo y su bienestar.",
    fr: "Des personnes de toute la région racontent comment un climat qui change touche leur vie, leur travail et leur bien-être.",
    ar: "أشخاص من أنحاء المنطقة يروون كيف يمسّ المناخ المتغيّر حياتهم وعملهم وعافيتهم.",
  },
  agenda: { en: "Our regional agenda", es: "Nuestra agenda regional", fr: "Notre agenda régional", ar: "أجندتنا الإقليمية" },
  agendaIntro: {
    en: "The priorities for research and action that people across the region set together through the regional dialogues.",
    es: "Las prioridades de investigación y acción que personas de toda la región definieron juntas en los diálogos regionales.",
    fr: "Les priorités de recherche et d'action que des personnes de toute la région ont définies ensemble lors des dialogues régionaux.",
    ar: "أولويات البحث والعمل التي حدّدها أشخاص من أنحاء المنطقة معًا خلال الحوارات الإقليمية.",
  },
  events: { en: "Coming up in the region", es: "Próximamente en la región", fr: "À venir dans la région", ar: "قريبًا في المنطقة" },
  news: { en: "News from the region", es: "Noticias de la región", fr: "Actualités de la région", ar: "أخبار من المنطقة" },
  members: { en: "The people behind this community", es: "Las personas detrás de esta comunidad", fr: "Les personnes derrière cette communauté", ar: "الأشخاص وراء هذا المجتمع" },
  emptyEventsTitle: { en: "Nothing on in the region yet", es: "Todavía no hay nada previsto en la región", fr: "Rien de prévu dans la région pour l'instant", ar: "لا شيء مقرّر في المنطقة بعد" },
  emptyEventsText: {
    en: "Organising a talk, workshop or gathering in the region on climate and mental health? Share it and we'll list it here.",
    es: "¿Organizas una charla, un taller o un encuentro en la región sobre clima y salud mental? Compártelo y lo publicaremos aquí.",
    fr: "Vous organisez une conférence, un atelier ou une rencontre dans la région sur le climat et la santé mentale ? Partagez-le et nous l'afficherons ici.",
    ar: "هل تنظّم محاضرة أو ورشة عمل أو لقاءً في المنطقة حول المناخ والصحة النفسية؟ شاركه وسننشره هنا.",
  },
};

const ORDER = ["communityHeader", "feed:livedExperiences", "feed:caseStudies", "feed:agendas", "feed:events", "atlasEmbed", "feed:newsPosts", "*", "communityMembers", "logoCloud1"];

function roleOf(section: Row): string {
  const type = String(section.blockType ?? "");
  if (type !== "contentFeed") return type;
  const kinds = Array.isArray(section.kinds) ? (section.kinds as string[]) : [];
  return kinds.length === 1 ? `feed:${kinds[0]}` : "feed:mixed";
}

/**
 * One regional community's refreshed sections. `sections` is the list as read
 * with `locale: "all"` (every translatable field a `{ en, es, fr, ar }` map);
 * the result is in the same shape. Only words, layout and order change —
 * chapters, filters, picks and anything an editor set elsewhere stay.
 */
export function planRegion(slug: string, sections: Row[]): { sections: Row[]; changed: boolean } {
  const copy = REGION_COPY[slug];
  if (!copy) return { sections, changed: false };
  const s = REGION_SHARED;
  const rank = (section: Row) => {
    const i = ORDER.indexOf(roleOf(section));
    return i === -1 ? ORDER.indexOf("*") : i;
  };
  const updated = sections.map((section): Row => {
    switch (roleOf(section)) {
      case "communityHeader":
        return { ...section, intro: copy.intro, accent: "gold", showNumbers: true };
      case "feed:livedExperiences":
        return { ...section, heading: s.voices, intro: s.voicesIntro, layout: "carousel", count: 10 };
      case "feed:caseStudies":
        return { ...section, heading: copy.cases, intro: s.casesIntro, layout: "spotlight", count: 5 };
      case "feed:agendas":
        return { ...section, heading: s.agenda, intro: s.agendaIntro };
      case "feed:events":
        return {
          ...section,
          heading: s.events,
          layout: "grid",
          count: 3,
          sort: "upcomingSoonest",
          filters: { ...((section.filters as Row) ?? {}), upcomingOnly: true },
          emptyTitle: s.emptyEventsTitle,
          emptyText: s.emptyEventsText,
        };
      case "feed:newsPosts":
        return { ...section, heading: s.news, layout: "list", count: 4 };
      case "communityMembers":
        return { ...section, title: s.members };
      default:
        return section;
    }
  });
  // Stable sort by role; unknown sections keep their relative order.
  const ordered = updated
    .map((section, i) => ({ section, i }))
    .sort((a, b) => rank(a.section) - rank(b.section) || a.i - b.i)
    .map((x) => x.section);
  return { sections: ordered, changed: JSON.stringify(ordered) !== JSON.stringify(sections) };
}

/** A section's field in one language, whether stored per language or not (for printing). */
export function inLocale(value: unknown, l: Locale): unknown {
  return isLocaleMap(value) ? (value[l] ?? null) : value;
}

// ---------------------------------------------------------------------------
// Special communities
// ---------------------------------------------------------------------------

export interface SpecialRefs {
  /** Audience tag ids by value (`youth`, `farmers`…). */
  tags: Record<string, string>;
}

type FeedOpts = {
  heading: LocaleMap;
  intro?: LocaleMap;
  kinds: string[];
  picks?: Array<{ relationTo: string; value: string }>;
  fill?: "automatic" | "automaticWithPicks" | "picksOnly";
  audiences?: string[];
  layout?: "grid" | "carousel" | "list" | "spotlight";
  count?: number;
  sort?: string;
  upcomingOnly?: boolean;
  chapter: string;
  viewAll?: boolean;
  empty?: { title: LocaleMap; text: LocaleMap };
};

function feed(o: FeedOpts, l: Locale): Row {
  return {
    blockType: "contentFeed",
    heading: o.heading[l],
    intro: pick(o.intro, l),
    kinds: o.kinds,
    fill: o.fill ?? (o.picks?.length ? "picksOnly" : "automatic"),
    picks: o.picks ?? [],
    filters: { regions: [], audiences: o.audiences ?? [], tags: [], organizations: [], featuredOnly: false, upcomingOnly: o.upcomingOnly ?? false },
    sort: o.sort ?? (o.picks?.length && o.fill !== "automaticWithPicks" ? "myOrder" : "newest"),
    count: o.count ?? 6,
    layout: o.layout ?? "grid",
    viewAll: { show: o.viewAll ?? true },
    ...(o.empty ? { emptyTitle: o.empty.title[l], emptyText: o.empty.text[l] } : {}),
    chapter: { kind: o.chapter },
  };
}

const agenda = (id: string) => ({ relationTo: "agendas", value: id });
const caseStudy = (id: string) => ({ relationTo: "caseStudies", value: id });
const news = (id: string) => ({ relationTo: "newsPosts", value: id });

const T = {
  getInvolved: { en: "Share your story", es: "Comparte tu historia", fr: "Partagez votre histoire", ar: "شارك قصتك" },
  readAgenda: { en: "Read the agenda", es: "Leer la agenda", fr: "Lire l'agenda", ar: "اقرأ الأجندة" },
  events: { en: "Gatherings and events", es: "Encuentros y eventos", fr: "Rencontres et événements", ar: "اللقاءات والفعاليات" },
};

/** The special communities, each as one record: details + sections in every language. */
export function specialCommunities(refs: SpecialRefs) {
  const tag = (value: string) => refs.tags[value];
  const tags = (...values: string[]) => values.map(tag).filter(Boolean);

  return [
    {
      slug: "indigenous",
      orderRank: 1,
      image: "image-61d99780b61149d7b9ff2ecd631beb3b1541cd27-3840x2160-png",
      audiences: tags("indigenous-communities"),
      name: { en: "Indigenous communities", es: "Comunidades indígenas", fr: "Communautés autochtones", ar: "مجتمعات الشعوب الأصلية" },
      tagline: {
        en: "Land, culture, spirit and mind cannot be separated. Knowledge shared on communities' own terms.",
        es: "La tierra, la cultura, el espíritu y la mente no se pueden separar. Saberes compartidos en los términos de cada comunidad.",
        fr: "La terre, la culture, l'esprit et le mental sont indissociables. Des savoirs partagés selon les conditions des communautés.",
        ar: "لا يمكن الفصل بين الأرض والثقافة والروح والعقل. معارف تُشارَك وفق شروط المجتمعات نفسها.",
      },
      sections: (l: Locale): Row[] => [
        {
          blockType: "communityHeader",
          title: null,
          intro: {
            en: "For many Indigenous Peoples, the health of the land, culture, spirit and mind cannot be separated, and climate change, extraction and dispossession affect them all at once. This page shares what communities and collaborators chose to share with Connecting Climate Minds, and how to work alongside them on their terms.",
            es: "Para muchos pueblos indígenas, la salud de la tierra, la cultura, el espíritu y la mente no se puede separar, y el cambio climático, el extractivismo y el despojo las afectan a la vez. Esta página reúne lo que comunidades y colaboradores decidieron compartir con Connecting Climate Minds, y cómo trabajar junto a ellos en sus propios términos.",
            fr: "Pour de nombreux peuples autochtones, la santé de la terre, de la culture, de l'esprit et du mental est indissociable, et le changement climatique, l'extractivisme et la dépossession les touchent toutes à la fois. Cette page rassemble ce que des communautés et des collaborateurs ont choisi de partager avec Connecting Climate Minds, et comment travailler à leurs côtés, selon leurs conditions.",
            ar: "بالنسبة لكثير من الشعوب الأصلية، لا يمكن الفصل بين صحة الأرض والثقافة والروح والعقل، ويصيبها تغيّر المناخ والاستخراج ونزع الملكية جميعًا في آن واحد. تجمع هذه الصفحة ما اختارت المجتمعات والمتعاونون مشاركته مع Connecting Climate Minds، وكيفية العمل إلى جانبهم وفق شروطهم.",
          }[l],
          links: [
            { title: T.readAgenda[l], href: "#agendas" },
            { title: { en: "See the work", es: "Ver el trabajo", fr: "Voir le travail", ar: "اطّلع على العمل" }[l], href: "#case-studies" },
          ],
          image: { asset: "image-61d99780b61149d7b9ff2ecd631beb3b1541cd27-3840x2160-png", alt: { en: "Cover of the Indigenous communities research and action agenda", es: "Portada de la agenda de investigación y acción de las comunidades indígenas", fr: "Couverture de l'agenda de recherche et d'action des communautés autochtones", ar: "غلاف أجندة البحث والعمل لمجتمعات الشعوب الأصلية" }[l] },
          accent: "amber",
          showNumbers: true,
          chapter: { kind: "overview" },
        },
        {
          blockType: "cta1",
          padding: { top: true, bottom: true },
          sectionWidth: "narrow",
          stackAlign: "left",
          background: { type: "ccm-palette", ccmColor: "ccm-sky", lightText: false, blobAccent: true },
          tagLine: { en: "Whose voice is this?", es: "¿De quién es esta voz?", fr: "À qui est cette voix ?", ar: "صوتُ مَن هذا؟" }[l],
          title: { en: "Shared with consent, credited as people chose", es: "Compartido con consentimiento, atribuido como cada persona eligió", fr: "Partagé avec consentement, attribué comme chacun l'a choisi", ar: "شوركت بموافقة أصحابها، ونُسبت كما اختاروا" }[l],
          body: lexical([
            {
              en: "The work on this page was gathered with collective consent from traditional authorities first, then the consent of each person, guided by an Indigenous Advisory Group. It does not speak for all Indigenous Peoples.",
              es: "El trabajo de esta página se reunió primero con el consentimiento colectivo de las autoridades tradicionales y después con el de cada persona, con la guía de un Grupo Asesor Indígena. No habla en nombre de todos los pueblos indígenas.",
              fr: "Le travail présenté ici a été recueilli d'abord avec le consentement collectif des autorités traditionnelles, puis avec celui de chaque personne, sous la conduite d'un groupe consultatif autochtone. Il ne parle pas au nom de tous les peuples autochtones.",
              ar: "جُمع العمل في هذه الصفحة بموافقة جماعية من السلطات التقليدية أولًا، ثم بموافقة كل شخص، بتوجيه من فريق استشاري من الشعوب الأصلية. وهو لا يتحدّث باسم جميع الشعوب الأصلية.",
            }[l],
            {
              en: "If something here is yours and you would like it changed, credited differently or removed, tell us through Feedback.",
              es: "Si algo de lo que aparece aquí es tuyo y quieres que se cambie, se atribuya de otra forma o se retire, dínoslo a través de Comentarios.",
              fr: "Si quelque chose ici vous appartient et que vous souhaitez le modifier, le faire créditer autrement ou le retirer, dites-le-nous via Commentaires.",
              ar: "إذا كان شيء هنا يخصّك وتريد تعديله أو نسبته بطريقة مختلفة أو إزالته، أخبرنا عبر صفحة الملاحظات.",
            }[l],
          ]),
          links: [{ title: { en: "Send feedback", es: "Enviar comentarios", fr: "Envoyer un commentaire", ar: "أرسل ملاحظاتك" }[l], href: "/feedback", buttonVariant: { variant: "outline" } }],
          chapter: { kind: "none" },
        },
        feed(
          {
            heading: { en: "Our lands, our minds", es: "Nuestras tierras, nuestras mentes", fr: "Nos terres, nos esprits", ar: "أراضينا، عقولنا" },
            intro: {
              en: "The research and action agenda on Indigenous mental health in a changing climate, shaped with Kichwa community members in the Peruvian Amazon, Kom and Anam communities in Cameroon, Nigeria and Kenya, and Indigenous collaborators worldwide. Available in English and Spanish.",
              es: "La agenda de investigación y acción sobre la salud mental indígena en un clima cambiante, construida con miembros de la comunidad kichwa de la Amazonía peruana, comunidades kom y anam de Camerún, Nigeria y Kenia, y colaboradores indígenas de todo el mundo. Disponible en inglés y español.",
              fr: "L'agenda de recherche et d'action sur la santé mentale autochtone dans un climat qui change, élaboré avec des membres de la communauté kichwa de l'Amazonie péruvienne, des communautés kom et anam du Cameroun, du Nigeria et du Kenya, et des collaborateurs autochtones du monde entier. Disponible en anglais et en espagnol.",
              ar: "أجندة البحث والعمل حول الصحة النفسية للشعوب الأصلية في مناخ متغيّر، صيغت مع أفراد من مجتمع الكيتشوا في الأمازون البيروفي، ومجتمعات كوم وأنام في الكاميرون ونيجيريا وكينيا، ومتعاونين من الشعوب الأصلية حول العالم. متاحة بالإنجليزية والإسبانية.",
            },
            kinds: ["agendas"],
            picks: [agenda("agenda-indigenous-communities-research-and-action-agenda-full"), agenda("agenda-indigenous-communities-research-and-action-agenda-summary")],
            layout: "grid",
            count: 2,
            chapter: "agendas",
            viewAll: false,
          },
          l,
        ),
        {
          blockType: "timelineRow",
          timelines: [
            {
              tagLine: { en: "What we heard", es: "Lo que escuchamos", fr: "Ce que nous avons entendu", ar: "ما سمعناه" }[l],
              title: { en: "Land and mind are one", es: "La tierra y la mente son una", fr: "La terre et l'esprit ne font qu'un", ar: "الأرض والعقل واحد" }[l],
              body: lexical([{
                en: "Land, culture, spirituality and mental health were described as inseparable. Climate change arrives together with extraction, colonial violence and the loss of land.",
                es: "La tierra, la cultura, la espiritualidad y la salud mental se describieron como inseparables. El cambio climático llega junto con el extractivismo, la violencia colonial y la pérdida de la tierra.",
                fr: "La terre, la culture, la spiritualité et la santé mentale ont été décrites comme indissociables. Le changement climatique arrive avec l'extractivisme, la violence coloniale et la perte des terres.",
                ar: "وُصفت الأرض والثقافة والروحانية والصحة النفسية بأنها لا تنفصل. ويأتي تغيّر المناخ مصحوبًا بالاستخراج والعنف الاستعماري وفقدان الأرض.",
              }[l]]),
            },
            {
              tagLine: { en: "What protects", es: "Lo que protege", fr: "Ce qui protège", ar: "ما الذي يحمي" }[l],
              title: { en: "Culture carried forward", es: "La cultura que continúa", fr: "Une culture transmise", ar: "ثقافة تنتقل عبر الأجيال" }[l],
              body: lexical([{
                en: "Cultural continuity, Elders passing knowledge to young people, and adaptation led by communities themselves.",
                es: "La continuidad cultural, los mayores que transmiten su saber a los jóvenes y la adaptación dirigida por las propias comunidades.",
                fr: "La continuité culturelle, les aînés qui transmettent leur savoir aux jeunes et une adaptation menée par les communautés elles-mêmes.",
                ar: "الاستمرارية الثقافية، ونقل الكبار معارفهم إلى الشباب، والتكيّف الذي تقوده المجتمعات بنفسها.",
              }[l]]),
            },
            {
              tagLine: { en: "What's asked for", es: "Lo que se pide", fr: "Ce qui est demandé", ar: "ما المطلوب" }[l],
              title: { en: "Knowledge protected, work on communities' terms", es: "Saberes protegidos, trabajo en los términos de las comunidades", fr: "Des savoirs protégés, un travail selon les conditions des communautés", ar: "حماية المعارف، والعمل وفق شروط المجتمعات" }[l],
              body: lexical([{
                en: "Protect traditional healing and ecological knowledge in community-controlled archives; fund communities directly over several years; train researchers who speak community languages; protect land and sacred sites.",
                es: "Proteger la medicina tradicional y los saberes ecológicos en archivos controlados por las comunidades; financiar a las comunidades directamente durante varios años; formar a investigadores que hablen las lenguas de las comunidades; proteger la tierra y los lugares sagrados.",
                fr: "Protéger la guérison traditionnelle et les savoirs écologiques dans des archives contrôlées par les communautés ; financer directement les communautés sur plusieurs années ; former des chercheurs qui parlent les langues des communautés ; protéger les terres et les sites sacrés.",
                ar: "حماية الطب التقليدي والمعارف البيئية في أرشيفات تديرها المجتمعات؛ وتمويل المجتمعات مباشرة على مدى سنوات؛ وتدريب باحثين يتحدثون لغاتها؛ وحماية الأرض والأماكن المقدسة.",
              }[l]]),
            },
          ],
          chapter: { kind: "none" },
        },
        feed(
          {
            heading: {
              en: "Work with Indigenous and tribal communities",
              es: "Trabajo con comunidades indígenas y tribales",
              fr: "Travailler avec des communautés autochtones et tribales",
              ar: "العمل مع مجتمعات الشعوب الأصلية والمجتمعات القبلية",
            },
            intro: {
              en: "Shared by the people who did it.",
              es: "Contado por quienes lo realizaron.",
              fr: "Raconté par celles et ceux qui l'ont mené.",
              ar: "يرويه من قاموا به.",
            },
            kinds: ["caseStudies"],
            picks: [caseStudy("case-study-13"), caseStudy("case-study-32"), caseStudy("case-study-29")],
            fill: "automaticWithPicks",
            audiences: tags("indigenous-communities"),
            layout: "spotlight",
            count: 5,
            chapter: "caseStudies",
          },
          l,
        ),
        {
          blockType: "textSection",
          width: "wide",
          body: lexicalWithHeading(
            { en: "Working alongside Indigenous communities", es: "Trabajar junto a las comunidades indígenas", fr: "Travailler aux côtés des communautés autochtones", ar: "العمل إلى جانب مجتمعات الشعوب الأصلية" }[l],
            [
              {
                en: "What the agenda's dialogues asked of anyone who wants to research or act with Indigenous communities.",
                es: "Lo que los diálogos de la agenda piden a quien quiera investigar o actuar junto a comunidades indígenas.",
                fr: "Ce que les dialogues de l'agenda demandent à toute personne qui souhaite mener des recherches ou agir avec des communautés autochtones.",
                ar: "ما تطلبه حوارات الأجندة من كل من يريد البحث أو العمل مع مجتمعات الشعوب الأصلية.",
              }[l],
            ],
          ),
          chapter: { kind: "custom", label: { en: "Working together", es: "Trabajar juntos", fr: "Travailler ensemble", ar: "العمل معًا" }[l] },
        },
        {
          blockType: "faqs",
          faqs: [
            {
              title: { en: "How should work with Indigenous communities begin?", es: "¿Cómo debería empezar el trabajo con comunidades indígenas?", fr: "Comment un travail avec des communautés autochtones devrait-il commencer ?", ar: "كيف ينبغي أن يبدأ العمل مع مجتمعات الشعوب الأصلية؟" }[l],
              body: lexical([{
                en: "With collective consent from traditional authorities, then the consent of each person, at the pace of trust. The agenda's dialogues read consent forms aloud and accepted a signature or a fingerprint.",
                es: "Con el consentimiento colectivo de las autoridades tradicionales y después el de cada persona, al ritmo de la confianza. En los diálogos de la agenda, los formularios de consentimiento se leyeron en voz alta y se aceptó firma o huella dactilar.",
                fr: "Par le consentement collectif des autorités traditionnelles, puis celui de chaque personne, au rythme de la confiance. Lors des dialogues de l'agenda, les formulaires de consentement étaient lus à voix haute et une signature ou une empreinte digitale était acceptée.",
                ar: "بموافقة جماعية من السلطات التقليدية، ثم بموافقة كل شخص، وبوتيرة تتيح بناء الثقة. في حوارات الأجندة، قُرئت استمارات الموافقة بصوت عالٍ وقُبل التوقيع أو البصمة.",
              }[l]]),
            },
            {
              title: { en: "Who owns the knowledge that is shared?", es: "¿A quién pertenece el conocimiento que se comparte?", fr: "À qui appartiennent les savoirs partagés ?", ar: "لمن تعود المعارف التي تُشارَك؟" }[l],
              body: lexical([{
                en: "The communities who hold it. The agenda follows Indigenous data sovereignty: communities decide who owns, controls, accesses and keeps their knowledge, and how it may be used.",
                es: "A las comunidades que lo poseen. La agenda sigue la soberanía de datos indígena: las comunidades deciden quién posee, controla, accede y conserva su conocimiento, y cómo puede usarse.",
                fr: "Aux communautés qui les détiennent. L'agenda suit la souveraineté autochtone des données : les communautés décident qui possède, contrôle, consulte et conserve leurs savoirs, et comment ils peuvent être utilisés.",
                ar: "للمجتمعات التي تحملها. تتبع الأجندة مبدأ سيادة الشعوب الأصلية على بياناتها: فالمجتمعات تقرّر من يملك معارفها ويتحكم فيها ويطّلع عليها ويحفظها، وكيف يجوز استخدامها.",
              }[l]]),
            },
            {
              title: { en: "Should collaborators be paid?", es: "¿Se debe remunerar a quienes colaboran?", fr: "Les collaborateurs doivent-ils être rémunérés ?", ar: "هل ينبغي أن يحصل المتعاونون على أجر؟" }[l],
              body: lexical([{
                en: "Yes. The agenda's Indigenous Advisory Group were paid advisors, and the agenda asks funders for simpler, multi-year funding that communities direct themselves.",
                es: "Sí. Las personas del Grupo Asesor Indígena de la agenda fueron asesoras remuneradas, y la agenda pide a los financiadores fondos más sencillos y plurianuales que las propias comunidades dirijan.",
                fr: "Oui. Les membres du groupe consultatif autochtone de l'agenda étaient des conseillers rémunérés, et l'agenda demande aux bailleurs des financements plus simples, pluriannuels et pilotés par les communautés elles-mêmes.",
                ar: "نعم. كان أعضاء الفريق الاستشاري من الشعوب الأصلية مستشارين يتقاضون أجرًا، وتطلب الأجندة من المموّلين تمويلًا أبسط ومتعدد السنوات توجّهه المجتمعات بنفسها.",
              }[l]]),
            },
            {
              title: { en: "Why is there no map on this page?", es: "¿Por qué no hay un mapa en esta página?", fr: "Pourquoi n'y a-t-il pas de carte sur cette page ?", ar: "لماذا لا توجد خريطة في هذه الصفحة؟" }[l],
              body: lexical([{
                en: "Pinning stories to places can expose land, sacred sites and land defenders to harm. Places are named only as communities choose.",
                es: "Ubicar historias en un mapa puede exponer tierras, lugares sagrados y defensores de la tierra a daños. Los lugares solo se nombran como las comunidades deciden.",
                fr: "Situer des témoignages sur une carte peut exposer des terres, des sites sacrés et des défenseurs de la terre à des dangers. Les lieux ne sont nommés que comme les communautés le choisissent.",
                ar: "قد يعرّض تثبيت القصص على الخريطة الأراضي والأماكن المقدسة والمدافعين عن الأرض للأذى. لذلك لا تُذكر الأماكن إلا كما تختار المجتمعات.",
              }[l]]),
            },
          ],
          chapter: { kind: "none" },
        },
        feed(
          {
            heading: T.events,
            kinds: ["events"],
            audiences: tags("indigenous-communities"),
            upcomingOnly: true,
            sort: "upcomingSoonest",
            count: 3,
            chapter: "events",
            empty: {
              title: { en: "No gatherings listed yet", es: "Aún no hay encuentros anunciados", fr: "Aucune rencontre annoncée pour l'instant", ar: "لا توجد لقاءات معلنة بعد" },
              text: {
                en: "Hosting a gathering, dialogue or event with or for Indigenous communities? Share it, with the community's agreement, and we'll list it here.",
                es: "¿Organizas un encuentro, diálogo o evento con o para comunidades indígenas? Compártelo, con el acuerdo de la comunidad, y lo publicaremos aquí.",
                fr: "Vous organisez une rencontre, un dialogue ou un événement avec ou pour des communautés autochtones ? Partagez-le, avec l'accord de la communauté, et nous l'afficherons ici.",
                ar: "هل تنظّم لقاءً أو حوارًا أو فعالية مع مجتمعات الشعوب الأصلية أو من أجلها؟ شاركه، بموافقة المجتمع، وسننشره هنا.",
              },
            },
          },
          l,
        ),
        {
          blockType: "submitStoryBanner",
          title: { en: "Share on your terms", es: "Comparte en tus propios términos", fr: "Partagez selon vos conditions", ar: "شارك وفق شروطك" }[l],
          subtitle: {
            en: "You choose how you are credited: by name, by community, or not at all. You can ask for your story to be changed or taken down at any time.",
            es: "Tú decides cómo se te atribuye: con tu nombre, con el de tu comunidad o de forma anónima. Puedes pedir que tu historia se cambie o se retire en cualquier momento.",
            fr: "Vous choisissez comment vous êtes crédité : par votre nom, par votre communauté ou pas du tout. Vous pouvez demander à tout moment que votre histoire soit modifiée ou retirée.",
            ar: "أنت تختار كيف تُنسب إليك قصتك: باسمك، أو باسم مجتمعك، أو دون ذكر اسم. ويمكنك أن تطلب تعديل قصتك أو إزالتها في أي وقت.",
          }[l],
          ctaLabel: T.getInvolved[l],
          chapter: { kind: "none" },
        },
      ],
    },
    {
      slug: "youth",
      orderRank: 2,
      image: "image-a188992df760eecc7333d6fbe0c264d859fb3523-3840x2160-png",
      audiences: tags("youth"),
      name: { en: "Youth", es: "Juventud", fr: "Jeunesse", ar: "الشباب" },
      tagline: {
        en: "It's a reasonable response, and it can become action. A space shaped by young people.",
        es: "Es una respuesta razonable, y puede convertirse en acción. Un espacio construido por jóvenes.",
        fr: "C'est une réaction légitime, et elle peut devenir action. Un espace façonné par des jeunes.",
        ar: "إنها استجابة مفهومة، ويمكن أن تتحول إلى فعل. مساحة صاغها الشباب.",
      },
      sections: (l: Locale): Row[] => [
        {
          blockType: "communityHeader",
          title: {
            en: "It's a reasonable response, and it can become action",
            es: "Es una respuesta razonable, y puede convertirse en acción",
            fr: "C'est une réaction légitime, et elle peut devenir action",
            ar: "إنها استجابة مفهومة، ويمكن أن تتحول إلى فعل",
          }[l],
          kicker: { en: "Youth community", es: "Comunidad joven", fr: "Communauté jeunesse", ar: "مجتمع الشباب" }[l],
          intro: {
            en: "Young people around the world helped write Connecting Climate Minds' youth research and action agenda and the Youth Declaration. This is their space: find others who feel what you feel, see what young people are already doing, and help shape the research and decisions that affect your future.",
            es: "Jóvenes de todo el mundo ayudaron a escribir la agenda juvenil de investigación y acción de Connecting Climate Minds y la Declaración de la Juventud. Este es su espacio: encuentra a otras personas que sienten lo mismo que tú, descubre lo que ya están haciendo otros jóvenes y ayuda a orientar la investigación y las decisiones que afectan a tu futuro.",
            fr: "Des jeunes du monde entier ont contribué à écrire l'agenda jeunesse de recherche et d'action de Connecting Climate Minds et la Déclaration de la jeunesse. C'est leur espace : trouvez d'autres personnes qui ressentent la même chose que vous, découvrez ce que des jeunes font déjà, et contribuez à orienter la recherche et les décisions qui touchent votre avenir.",
            ar: "ساعد شباب من حول العالم في كتابة أجندة البحث والعمل الخاصة بالشباب في Connecting Climate Minds وإعلان الشباب. هذه مساحتهم: ابحث عمّن يشعرون بما تشعر به، واطّلع على ما يفعله الشباب بالفعل، وساهم في توجيه الأبحاث والقرارات التي تمسّ مستقبلك.",
          }[l],
          links: [
            { title: { en: "Read the Youth Declaration", es: "Leer la Declaración de la Juventud", fr: "Lire la Déclaration de la jeunesse", ar: "اقرأ إعلان الشباب" }[l], href: "#agendas" },
            { title: T.getInvolved[l], href: "/lived-experiences/submit" },
          ],
          image: { asset: "image-a188992df760eecc7333d6fbe0c264d859fb3523-3840x2160-png", alt: { en: "Cover of the Young People research and action agenda", es: "Portada de la agenda de investigación y acción de la juventud", fr: "Couverture de l'agenda de recherche et d'action des jeunes", ar: "غلاف أجندة البحث والعمل الخاصة بالشباب" }[l] },
          accent: "aqua",
          showNumbers: true,
          chapter: { kind: "overview" },
        },
        {
          blockType: "cta1",
          padding: { top: true, bottom: true },
          sectionWidth: "default",
          stackAlign: "center",
          background: { type: "ccm-palette", ccmColor: "ccm-midnight", lightText: true, blobAccent: true },
          tagLine: { en: "Start where you are", es: "Empieza desde donde estás", fr: "Commencez là où vous en êtes", ar: "ابدأ من حيث أنت" }[l],
          title: { en: "Feeling it, or ready to act?", es: "¿Lo estás sintiendo o lista para actuar?", fr: "Vous le ressentez, ou vous êtes prêt à agir ?", ar: "هل تشعر بذلك، أم أنك مستعد للتحرك؟" }[l],
          body: lexical([{
            en: "Worry, grief and anger about the climate are common, and they make sense. Hear from people who feel it too, or find projects and people to act with.",
            es: "La preocupación, el duelo y la rabia por el clima son comunes, y tienen sentido. Escucha a otras personas que lo sienten también, o encuentra proyectos y personas con quienes actuar.",
            fr: "L'inquiétude, le chagrin et la colère face au climat sont courants, et ils ont du sens. Écoutez d'autres personnes qui les ressentent aussi, ou trouvez des projets et des personnes avec qui agir.",
            ar: "القلق والحزن والغضب بشأن المناخ مشاعر شائعة، ولها ما يبرّرها. استمع إلى من يشعرون بها مثلك، أو ابحث عن مشاريع وأشخاص تتحرك معهم.",
          }[l]]),
          links: [
            { title: { en: "Hear their stories", es: "Escuchar sus historias", fr: "Écouter leurs histoires", ar: "استمع إلى قصصهم" }[l], href: "/lived-experiences" },
            { title: { en: "Find people to act with", es: "Encontrar con quién actuar", fr: "Trouver avec qui agir", ar: "ابحث عمّن تتحرك معهم" }[l], href: "/collaborate", buttonVariant: { variant: "secondary" } },
          ],
          chapter: { kind: "none" },
        },
        feed(
          {
            heading: { en: "The Youth Declaration and agenda", es: "La Declaración de la Juventud y la agenda", fr: "La Déclaration de la jeunesse et l'agenda", ar: "إعلان الشباب والأجندة" },
            intro: {
              en: "Written through a global dialogue facilitated by young people, pop-up dialogues in Port Harcourt and Bangalore, and a survey of 162 young people in 47 countries. Co-written with Force of Nature, SustyVibes and The Eco-anxiety Africa Project.",
              es: "Escritas a partir de un diálogo global facilitado por jóvenes, diálogos presenciales en Port Harcourt y Bangalore, y una encuesta a 162 jóvenes de 47 países. En coautoría con Force of Nature, SustyVibes y The Eco-anxiety Africa Project.",
              fr: "Rédigés à partir d'un dialogue mondial animé par des jeunes, de dialogues éphémères à Port Harcourt et Bangalore, et d'une enquête auprès de 162 jeunes dans 47 pays. Coécrits avec Force of Nature, SustyVibes et The Eco-anxiety Africa Project.",
              ar: "كُتبت عبر حوار عالمي يسّره الشباب، وحوارات ميدانية في بورت هاركورت وبنغالور، واستطلاع شمل 162 شابًا وشابة في 47 بلدًا. شارك في كتابتها Force of Nature وSustyVibes وThe Eco-anxiety Africa Project.",
            },
            kinds: ["agendas"],
            picks: [
              agenda("3c804269-e6a7-435a-b0e5-d48117e4e6f3"),
              agenda("agenda-youth-research-and-action-agenda-full"),
              agenda("agenda-youth-research-and-action-agenda-summary"),
            ],
            layout: "spotlight",
            count: 3,
            chapter: "agendas",
            viewAll: false,
          },
          l,
        ),
        feed(
          {
            heading: { en: "Youth-led and youth-focused work", es: "Trabajo liderado por jóvenes y centrado en ellos", fr: "Des projets menés par et pour les jeunes", ar: "عمل يقوده الشباب ويركّز عليهم" },
            intro: {
              en: "From a climate school programme in Rome to youth-led action in Nigeria.",
              es: "De un programa escolar sobre el clima en Roma a la acción liderada por jóvenes en Nigeria.",
              fr: "D'un programme scolaire sur le climat à Rome à l'action menée par des jeunes au Nigeria.",
              ar: "من برنامج مدرسي عن المناخ في روما إلى عمل يقوده الشباب في نيجيريا.",
            },
            kinds: ["caseStudies", "newsPosts"],
            picks: [caseStudy("case-study-36"), caseStudy("case-study-26"), caseStudy("case-study-31"), news("news-climate-distress-study")],
            fill: "automaticWithPicks",
            audiences: tags("youth"),
            layout: "grid",
            count: 6,
            chapter: "caseStudies",
            viewAll: false,
          },
          l,
        ),
        feed(
          {
            heading: { en: "Climate cafés, dialogues and meet-ups", es: "Cafés climáticos, diálogos y encuentros", fr: "Cafés climat, dialogues et rencontres", ar: "مقاهي المناخ والحوارات واللقاءات" },
            kinds: ["events"],
            audiences: tags("youth"),
            upcomingOnly: true,
            sort: "upcomingSoonest",
            count: 3,
            chapter: "events",
            empty: {
              title: { en: "No climate cafés on the calendar yet", es: "Todavía no hay cafés climáticos en el calendario", fr: "Pas encore de café climat au calendrier", ar: "لا توجد مقاهٍ مناخية في التقويم بعد" },
              text: {
                en: "Hosting a climate café, dialogue or meet-up for young people? Share it and we'll list it here.",
                es: "¿Organizas un café climático, un diálogo o un encuentro para jóvenes? Compártelo y lo publicaremos aquí.",
                fr: "Vous organisez un café climat, un dialogue ou une rencontre pour les jeunes ? Partagez-le et nous l'afficherons ici.",
                ar: "هل تنظّم مقهى مناخيًا أو حوارًا أو لقاءً للشباب؟ شاركه وسننشره هنا.",
              },
            },
          },
          l,
        ),
        {
          blockType: "submitStoryBanner",
          title: { en: "What does climate change feel like where you are?", es: "¿Cómo se vive el cambio climático donde estás?", fr: "Qu'est-ce que le changement climatique vous fait ressentir, là où vous êtes ?", ar: "كيف تعيش تغيّر المناخ حيث أنت؟" }[l],
          subtitle: {
            en: "Your experience is expertise. Share it, and help shape the research and decisions that affect your generation.",
            es: "Tu experiencia es conocimiento. Compártela y ayuda a orientar la investigación y las decisiones que afectan a tu generación.",
            fr: "Votre expérience est une expertise. Partagez-la et contribuez à orienter la recherche et les décisions qui touchent votre génération.",
            ar: "تجربتك خبرة. شاركها وساهم في توجيه الأبحاث والقرارات التي تمسّ جيلك.",
          }[l],
          ctaLabel: T.getInvolved[l],
          chapter: { kind: "none" },
        },
      ],
    },
    {
      slug: "small-farmers-and-fishers",
      orderRank: 3,
      image: "image-ea79b7b3f7ea4bed14666ec5f996d8bc05cb2898-3840x2160-png",
      audiences: tags("farmers", "fisher-people"),
      name: { en: "Small farmers & fisher peoples", es: "Pequeños agricultores y pueblos pescadores", fr: "Petits agriculteurs et peuples pêcheurs", ar: "صغار المزارعين ومجتمعات الصيّادين" },
      tagline: {
        en: "When the season fails, you shouldn't face it alone.",
        es: "Cuando la temporada falla, no deberías enfrentarlo solo.",
        fr: "Quand la saison échoue, vous ne devriez pas y faire face seul.",
        ar: "حين يخذلك الموسم، لا ينبغي أن تواجه ذلك وحدك.",
      },
      sections: (l: Locale): Row[] => [
        {
          blockType: "communityHeader",
          title: { en: "When the season fails, you shouldn't face it alone", es: "Cuando la temporada falla, no deberías enfrentarlo solo", fr: "Quand la saison échoue, vous ne devriez pas y faire face seul", ar: "حين يخذلك الموسم، لا ينبغي أن تواجه ذلك وحدك" }[l],
          kicker: { en: "Small farmers & fisher peoples", es: "Pequeños agricultores y pueblos pescadores", fr: "Petits agriculteurs et peuples pêcheurs", ar: "صغار المزارعين ومجتمعات الصيّادين" }[l],
          intro: {
            en: "Floods, droughts, storms and heat are hitting the people who grow and catch the world's food, and the strain shows in minds as well as harvests. Small farmers and fisher peoples from many countries told Connecting Climate Minds what they are living through and what helps.",
            es: "Las inundaciones, las sequías, las tormentas y el calor golpean a quienes cultivan y pescan los alimentos del mundo, y la presión se nota tanto en la mente como en las cosechas. Pequeños agricultores y pueblos pescadores de muchos países contaron a Connecting Climate Minds lo que están viviendo y lo que les ayuda.",
            fr: "Inondations, sécheresses, tempêtes et chaleur frappent celles et ceux qui cultivent et pêchent la nourriture du monde, et la pression se ressent dans les esprits autant que dans les récoltes. De petits agriculteurs et des peuples pêcheurs de nombreux pays ont raconté à Connecting Climate Minds ce qu'ils vivent et ce qui les aide.",
            ar: "تضرب الفيضانات والجفاف والعواصف والحرّ من يزرعون غذاء العالم ويصطادونه، ويظهر الضغط في النفوس كما في المحاصيل. روى صغار المزارعين والصيّادون من بلدان كثيرة لـ Connecting Climate Minds ما يعيشونه وما الذي يساعدهم.",
          }[l],
          links: [
            { title: T.readAgenda[l], href: "#agendas" },
            { title: { en: "Share your experience", es: "Comparte tu experiencia", fr: "Partagez votre expérience", ar: "شارك تجربتك" }[l], href: "/lived-experiences/submit" },
          ],
          image: { asset: "image-ea79b7b3f7ea4bed14666ec5f996d8bc05cb2898-3840x2160-png", alt: { en: "Cover of the Small Farmer and Fisher Peoples research and action agenda", es: "Portada de la agenda de investigación y acción de pequeños agricultores y pueblos pescadores", fr: "Couverture de l'agenda de recherche et d'action des petits agriculteurs et des peuples pêcheurs", ar: "غلاف أجندة البحث والعمل الخاصة بصغار المزارعين ومجتمعات الصيّادين" }[l] },
          accent: "green",
          showNumbers: true,
          chapter: { kind: "overview" },
        },
        {
          blockType: "timelineRow",
          timelines: [
            {
              tagLine: { en: "The hazard", es: "La amenaza", fr: "L'aléa", ar: "الخطر" }[l],
              title: { en: "Flood, drought, storm or heat", es: "Inundación, sequía, tormenta o calor", fr: "Inondation, sécheresse, tempête ou chaleur", ar: "فيضان أو جفاف أو عاصفة أو حرّ" }[l],
              body: lexical([{
                en: "Help starts before it arrives: early warnings, and knowing who to call.",
                es: "La ayuda empieza antes de que llegue: alertas tempranas y saber a quién llamar.",
                fr: "L'aide commence avant son arrivée : alertes précoces, et savoir qui appeler.",
                ar: "تبدأ المساعدة قبل وصوله: إنذارات مبكرة، ومعرفة بمن تتصل.",
              }[l]]),
            },
            {
              tagLine: { en: "The loss", es: "La pérdida", fr: "La perte", ar: "الخسارة" }[l],
              title: { en: "A harvest, a catch, an income", es: "Una cosecha, una pesca, un ingreso", fr: "Une récolte, une pêche, un revenu", ar: "محصول، أو صيد، أو دخل" }[l],
              body: lexical([{
                en: "Participants named helplines, crop insurance and rural health workers as things that help.",
                es: "Las personas participantes señalaron las líneas de ayuda, los seguros agrícolas y el personal sanitario rural como apoyos útiles.",
                fr: "Les participants ont cité les lignes d'écoute, l'assurance récolte et les agents de santé ruraux parmi ce qui aide.",
                ar: "ذكر المشاركون خطوط المساعدة والتأمين على المحاصيل والعاملين الصحيين في الريف بين ما يساعد.",
              }[l]]),
            },
            {
              tagLine: { en: "The weight", es: "El peso", fr: "Le poids", ar: "العبء" }[l],
              title: { en: "Debt, worry and starting over", es: "Deudas, preocupación y empezar de nuevo", fr: "Dettes, inquiétude et tout recommencer", ar: "الديون والقلق والبدء من جديد" }[l],
              body: lexical([{
                en: "People described being worn down by having to recover again and again. Peer support and community gardens were among what they said helps.",
                es: "Las personas describieron el desgaste de tener que recuperarse una y otra vez. El apoyo entre iguales y los huertos comunitarios estuvieron entre lo que dijeron que ayuda.",
                fr: "Les personnes ont décrit l'usure de devoir se relever encore et encore. Le soutien entre pairs et les jardins communautaires faisaient partie de ce qui, selon elles, aide.",
                ar: "وصف الناس الإنهاك من الاضطرار إلى التعافي مرة بعد مرة. وكان الدعم بين الأقران والحدائق المجتمعية مما قالوا إنه يساعد.",
              }[l]]),
            },
            {
              tagLine: { en: "The recovery", es: "La recuperación", fr: "Le relèvement", ar: "التعافي" }[l],
              title: { en: "Adapting together", es: "Adaptarse juntos", fr: "S'adapter ensemble", ar: "التكيّف معًا" }[l],
              body: lexical([{
                en: "Adaptive and regenerative farming, and networks that connect farmers and fishers in different places to share what works.",
                es: "Agricultura adaptativa y regenerativa, y redes que conectan a agricultores y pescadores de distintos lugares para compartir lo que funciona.",
                fr: "Une agriculture adaptative et régénératrice, et des réseaux qui relient agriculteurs et pêcheurs de différents endroits pour partager ce qui marche.",
                ar: "زراعة متكيّفة ومجدِّدة، وشبكات تصل المزارعين والصيّادين في أماكن مختلفة لتبادل ما ينجح.",
              }[l]]),
            },
          ],
          chapter: { kind: "none" },
        },
        feed(
          {
            heading: { en: "What's working on the ground", es: "Lo que funciona sobre el terreno", fr: "Ce qui marche sur le terrain", ar: "ما الذي ينجح على أرض الواقع" },
            intro: {
              en: "Farmers, fishers and the people who work alongside them, sharing what they tried.",
              es: "Agricultores, pescadores y quienes trabajan a su lado comparten lo que han probado.",
              fr: "Des agriculteurs, des pêcheurs et celles et ceux qui travaillent à leurs côtés partagent ce qu'ils ont essayé.",
              ar: "مزارعون وصيّادون ومن يعملون إلى جانبهم يشاركون ما جرّبوه.",
            },
            kinds: ["caseStudies"],
            picks: [caseStudy("case-study-21"), caseStudy("case-study-35"), caseStudy("case-study-25")],
            fill: "automaticWithPicks",
            audiences: tags("farmers", "fisher-people"),
            layout: "spotlight",
            count: 5,
            chapter: "caseStudies",
          },
          l,
        ),
        feed(
          {
            heading: { en: "The agenda farmers and fishers set", es: "La agenda que definieron agricultores y pescadores", fr: "L'agenda fixé par les agriculteurs et les pêcheurs", ar: "الأجندة التي وضعها المزارعون والصيّادون" },
            intro: {
              en: "Twenty research priorities and actions for funders, researchers, organisations and policymakers, from a dialogue with 28 participants, co-facilitated with the Conscious Food Systems Alliance.",
              es: "Veinte prioridades de investigación y acciones para financiadores, investigadores, organizaciones y responsables de políticas, a partir de un diálogo con 28 participantes, cofacilitado con la Conscious Food Systems Alliance.",
              fr: "Vingt priorités de recherche et des actions pour les bailleurs, les chercheurs, les organisations et les décideurs, issues d'un dialogue avec 28 participants, coanimé avec la Conscious Food Systems Alliance.",
              ar: "عشرون أولوية بحثية وإجراءات للمموّلين والباحثين والمنظمات وصنّاع السياسات، خرجت من حوار شارك فيه 28 شخصًا، بتيسير مشترك مع Conscious Food Systems Alliance.",
            },
            kinds: ["agendas"],
            picks: [agenda("agenda-small-farmers-and-fisher-peoples-research-and-action-agenda-full"), agenda("agenda-small-farmers-and-fisher-peoples-research-and-action-agenda-summary")],
            layout: "grid",
            count: 2,
            chapter: "agendas",
            viewAll: false,
          },
          l,
        ),
        feed(
          {
            heading: { en: "Field days, dialogues and webinars", es: "Jornadas de campo, diálogos y seminarios web", fr: "Journées de terrain, dialogues et webinaires", ar: "أيام ميدانية وحوارات وندوات عبر الإنترنت" },
            kinds: ["events"],
            audiences: tags("farmers", "fisher-people"),
            upcomingOnly: true,
            sort: "upcomingSoonest",
            count: 3,
            chapter: "events",
            empty: {
              title: { en: "No field days or dialogues listed yet", es: "Aún no hay jornadas de campo ni diálogos anunciados", fr: "Aucune journée de terrain ni aucun dialogue annoncé pour l'instant", ar: "لا توجد أيام ميدانية أو حوارات معلنة بعد" },
              text: {
                en: "Running a field day, farmer or fisher dialogue, or webinar on climate and wellbeing? Share it and we'll list it here.",
                es: "¿Organizas una jornada de campo, un diálogo con agricultores o pescadores o un seminario web sobre clima y bienestar? Compártelo y lo publicaremos aquí.",
                fr: "Vous organisez une journée de terrain, un dialogue avec des agriculteurs ou des pêcheurs, ou un webinaire sur le climat et le bien-être ? Partagez-le et nous l'afficherons ici.",
                ar: "هل تنظّم يومًا ميدانيًا أو حوارًا مع المزارعين أو الصيّادين أو ندوة عبر الإنترنت حول المناخ والعافية؟ شاركه وسننشره هنا.",
              },
            },
          },
          l,
        ),
        {
          blockType: "submitStoryBanner",
          title: { en: "Tell us what's changing where you farm or fish", es: "Cuéntanos qué está cambiando donde cultivas o pescas", fr: "Dites-nous ce qui change là où vous cultivez ou pêchez", ar: "أخبرنا بما يتغيّر حيث تزرع أو تصطاد" }[l],
          subtitle: {
            en: "Your experience helps others know they are not alone, and helps researchers ask the right questions.",
            es: "Tu experiencia ayuda a otras personas a saber que no están solas, y ayuda a los investigadores a hacer las preguntas correctas.",
            fr: "Votre expérience aide d'autres personnes à savoir qu'elles ne sont pas seules, et aide les chercheurs à poser les bonnes questions.",
            ar: "تجربتك تساعد الآخرين على معرفة أنهم ليسوا وحدهم، وتساعد الباحثين على طرح الأسئلة الصحيحة.",
          }[l],
          ctaLabel: { en: "Share your experience", es: "Comparte tu experiencia", fr: "Partagez votre expérience", ar: "شارك تجربتك" }[l],
          chapter: { kind: "none" },
        },
      ],
    },
  ];
}

export type SpecialPlan = ReturnType<typeof specialCommunities>[number];

/**
 * /communities: the CMS page at the address "communities" — an opening, then
 * two "Community cards" sections (the cards themselves come from each
 * community's own name, tagline and picture). Editors change it under Pages.
 */
export const COMMUNITIES_INDEX = {
  slug: "communities",
  title: { en: "Communities", es: "Comunidades", fr: "Communautés", ar: "المجتمعات" } satisfies LocaleMap,
  metaTitle: { en: "Communities", es: "Comunidades", fr: "Communautés", ar: "المجتمعات" } satisfies LocaleMap,
  metaDescription: {
    en: "Seven regional communities and three communities of shared experience, connecting researchers, practitioners and people with lived experience of climate change and mental health.",
    es: "Siete comunidades regionales y tres comunidades de experiencia compartida que conectan a investigadores, profesionales y personas con experiencia vivida del cambio climático y la salud mental.",
    fr: "Sept communautés régionales et trois communautés d'expérience partagée qui relient chercheurs, praticiens et personnes ayant une expérience vécue du changement climatique et de la santé mentale.",
    ar: "سبعة مجتمعات إقليمية وثلاثة مجتمعات للتجربة المشتركة تربط الباحثين والممارسين وأصحاب التجارب المعاشة مع تغيّر المناخ والصحة النفسية.",
  } satisfies LocaleMap,
  sections: (l: Locale): Row[] => [
    {
      blockType: "hero1",
      tagLine: { en: "Communities", es: "Comunidades", fr: "Communautés", ar: "المجتمعات" }[l],
      title: {
        en: "Find the people who understand",
        es: "Encuentra a quienes te entienden",
        fr: "Retrouvez celles et ceux qui comprennent",
        ar: "اعثر على من يفهمك",
      }[l],
      body: lexical([
        {
          en: "Seven regional communities connect researchers, practitioners and people with lived experience across the world. Communities of shared experience bring together Indigenous communities, young people, and small farmers and fisher peoples.",
          es: "Siete comunidades regionales conectan a investigadores, profesionales y personas con experiencia vivida en todo el mundo. Las comunidades de experiencia compartida reúnen a comunidades indígenas, jóvenes, y pequeños agricultores y pescadores.",
          fr: "Sept communautés régionales relient chercheurs, praticiens et personnes ayant une expérience vécue dans le monde entier. Les communautés d'expérience partagée rassemblent des communautés autochtones, des jeunes, ainsi que des petits agriculteurs et des pêcheurs.",
          ar: "تربط سبعة مجتمعات إقليمية الباحثين والممارسين وأصحاب التجارب المعاشة حول العالم. وتجمع مجتمعات التجربة المشتركة مجتمعات الشعوب الأصلية والشباب وصغار المزارعين والصيادين.",
        }[l],
        {
          en: "Join one to share what you're seeing and learn from people facing it too.",
          es: "Únete a una para compartir lo que estás viviendo y aprender de quienes también lo enfrentan.",
          fr: "Rejoignez-en une pour partager ce que vous vivez et apprendre de celles et ceux qui y font face aussi.",
          ar: "انضم إلى أحدها لتشارك ما تعيشه وتتعلّم ممن يواجهونه أيضًا.",
        }[l],
      ]),
      links: [
        { title: { en: "Find people", es: "Encontrar personas", fr: "Trouver des personnes", ar: "ابحث عن أشخاص" }[l], href: "/collaborate?tab=people" },
        { title: { en: "Explore the atlas", es: "Explorar el atlas", fr: "Explorer l'atlas", ar: "استكشف الأطلس" }[l], href: "/atlas", buttonVariant: { variant: "outline" } },
      ],
      // No bottom padding: the Community cards below bring their own spacing.
      padding: { top: true, bottom: false },
    },
    {
      blockType: "communityDirectory",
      group: "regional",
      heading: { en: "Regional communities", es: "Comunidades regionales", fr: "Communautés régionales", ar: "المجتمعات الإقليمية" }[l],
      intro: {
        en: "One for each region of the world, where people share what they're seeing and what helps.",
        es: "Una para cada región del mundo, donde las personas comparten lo que están viviendo y lo que ayuda.",
        fr: "Une par région du monde, où chacun partage ce qu'il observe et ce qui aide.",
        ar: "مجتمع لكل منطقة من العالم، يتشارك فيه الناس ما يعيشونه وما يساعدهم.",
      }[l],
    },
    {
      blockType: "communityDirectory",
      group: "shared",
      heading: {
        en: "Communities of shared experience",
        es: "Comunidades de experiencia compartida",
        fr: "Communautés d'expérience partagée",
        ar: "مجتمعات التجربة المشتركة",
      }[l],
      intro: {
        en: "For people connected by who they are, their stage of life or their livelihood, wherever they live.",
        es: "Para personas unidas por quiénes son, su etapa de vida o su forma de ganarse la vida, vivan donde vivan.",
        fr: "Pour les personnes réunies par ce qu'elles sont, leur âge de la vie ou leur métier, où qu'elles vivent.",
        ar: "لأشخاص تجمعهم هويتهم أو مرحلتهم العمرية أو مصدر رزقهم، أينما عاشوا.",
      }[l],
    },
  ],
};

/**
 * Each regional community's name in Spanish, French and Arabic. In the CMS the
 * English name ("Oceania Regional Community") had been copied into every
 * language. Wording follows the hub's own: "Comunidad Regional",
 * "communauté régionale", "المجتمع الإقليمي", and the region names in the menus.
 * English is left as it is.
 */
export const REGION_NAMES: Record<string, { es: string; fr: string; ar: string }> = {
  "sub-saharan-africa": {
    es: "Comunidad Regional de África Subsahariana",
    fr: "Communauté régionale d'Afrique subsaharienne",
    ar: "المجتمع الإقليمي لأفريقيا جنوب الصحراء",
  },
  "northern-africa-and-western-asia": {
    es: "Comunidad Regional de África del Norte y Asia Occidental",
    fr: "Communauté régionale d'Afrique du Nord et d'Asie occidentale",
    ar: "المجتمع الإقليمي لشمال أفريقيا وغرب آسيا",
  },
  "central-and-southern-asia": {
    es: "Comunidad Regional de Asia Central y Meridional",
    fr: "Communauté régionale d'Asie centrale et méridionale",
    ar: "المجتمع الإقليمي لآسيا الوسطى والجنوبية",
  },
  "eastern-and-south-eastern-asia": {
    es: "Comunidad Regional de Asia Oriental y Sudoriental",
    fr: "Communauté régionale d'Asie de l'Est et du Sud-Est",
    ar: "المجتمع الإقليمي لشرق وجنوب شرق آسيا",
  },
  "latin-america-and-the-caribbean": {
    es: "Comunidad Regional de América Latina y el Caribe",
    fr: "Communauté régionale d'Amérique latine et des Caraïbes",
    ar: "المجتمع الإقليمي لأمريكا اللاتينية والكاريبي",
  },
  oceania: {
    es: "Comunidad Regional de Oceanía",
    fr: "Communauté régionale d'Océanie",
    ar: "المجتمع الإقليمي لأوقيانوسيا",
  },
  "europe-and-northern-america": {
    es: "Comunidad Regional de Europa y América del Norte",
    fr: "Communauté régionale d'Europe et d'Amérique du Nord",
    ar: "المجتمع الإقليمي لأوروبا وأمريكا الشمالية",
  },
};

/** True when a name in another language is missing or just the English copied over. */
export function untranslated(value: string | null | undefined, english: string | null | undefined): boolean {
  const v = (value ?? "").trim();
  return v === "" || v === (english ?? "").trim();
}
