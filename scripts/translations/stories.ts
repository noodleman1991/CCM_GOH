/**
 * Lived-experience stories: the 35 imported videos carry one English title
 * pattern — "<Name>'s Lived Experience story - Mental health impacts of climate
 * change - <Place>" — and a description that is the title after "A lived
 * experience video: ". Spanish, French and Arabic had nothing, so those pages
 * fell back to English.
 *
 * Titles are rebuilt as "<Name>: <lived experience of climate change's impact
 * on mental health> — <Place>" in every language. Leading with the name avoids
 * possessives that would force a guess at the person's gender (Spanish
 * "del Dr." / "de la Dra.") or elision rules (French "d'Ibrahim"). The wording
 * reuses the hub's own terms: "Experiencia vivida", "Expérience vécue",
 * "تجربة معاشة". Names are written in Arabic script for Arabic.
 *
 * A title that doesn't match the pattern, or whose name or place has no
 * translation here, is reported and left alone — never guessed.
 */

export type Lang = "es" | "fr" | "ar";

const PHRASE: Record<Lang, string> = {
  es: "experiencia vivida del impacto del cambio climático en la salud mental",
  fr: "expérience vécue de l’impact du changement climatique sur la santé mentale",
  ar: "تجربة معاشة لأثر تغيّر المناخ على الصحة النفسية",
};
/** The one story whose title has no name, only "from India". */
const FROM_PLACE: Record<Lang, string> = {
  es: "Experiencia vivida del impacto del cambio climático en la salud mental",
  fr: "Expérience vécue de l’impact du changement climatique sur la santé mentale",
  ar: "تجربة معاشة لأثر تغيّر المناخ على الصحة النفسية",
};
const VIDEO: Record<Lang, string> = {
  es: "Un vídeo de experiencia vivida: ",
  fr: "Une vidéo d’expérience vécue : ",
  ar: "فيديو تجربة معاشة: ",
};
/** French puts a space before the colon. */
const COLON: Record<Lang, string> = { es: ": ", fr: " : ", ar: ": " };

/** Names in Arabic script (Latin names stay as written in es/fr). */
export const AR_NAMES: Record<string, string> = {
  Sunday: "سانداي",
  Paul: "بول",
  Lindokuhle: "ليندوكولي",
  "Dr. Elvis Tata": "د. إلفيس تاتا",
  James: "جيمس",
  Faye: "فاي",
  Chloe: "كلوي",
  Serena: "سيرينا",
  Laila: "ليلى",
  Ibrahim: "إبراهيم",
  Abdullah: "عبد الله",
  "Vashti Eve": "فاشتي إيف",
  Raquel: "راكيل",
  Norton: "نورتون",
  Gloria: "غلوريا",
  Samridha: "سامريدها",
  Hilde: "هيلده",
  Claire: "كلير",
  Charles: "تشارلز",
  "Dr. Adrienne": "د. أدريان",
  Veronica: "فيرونيكا",
  Marinel: "مارينيل",
  Madihah: "مديحة",
  Jhonatan: "جوناتان",
  Monuja: "مونوجا",
  Dharma: "دارما",
  Bektemir: "بكتيمير",
  Bektursun: "بكتورسون",
  Laureen: "لورين",
  Ibiso: "إيبيسو",
  Diya: "ديا",
  Laetania: "لايتانيا",
  "Dr Mercy": "د. ميرسي",
  Leah: "ليا",
};

export const PLACES: Record<string, Record<Lang, string>> = {
  Nigeria: { es: "Nigeria", fr: "Nigeria", ar: "نيجيريا" },
  "Anambra State, Nigeria": { es: "Estado de Anambra, Nigeria", fr: "État d’Anambra, Nigeria", ar: "ولاية أنامبرا، نيجيريا" },
  Eswatini: { es: "Esuatini", fr: "Eswatini", ar: "إسواتيني" },
  Cameroon: { es: "Camerún", fr: "Cameroun", ar: "الكاميرون" },
  "Solomon Islands": { es: "Islas Salomón", fr: "Îles Salomon", ar: "جزر سليمان" },
  "Aotearoa / New Zealand": { es: "Aotearoa / Nueva Zelanda", fr: "Aotearoa / Nouvelle-Zélande", ar: "أوتياروا / نيوزيلندا" },
  Australia: { es: "Australia", fr: "Australie", ar: "أستراليا" },
  Jordan: { es: "Jordania", fr: "Jordanie", ar: "الأردن" },
  Iraq: { es: "Irak", fr: "Irak", ar: "العراق" },
  "The Bahamas": { es: "Bahamas", fr: "Bahamas", ar: "جزر البهاما" },
  Brazil: { es: "Brasil", fr: "Brésil", ar: "البرازيل" },
  Nicaragua: { es: "Nicaragua", fr: "Nicaragua", ar: "نيكاراغوا" },
  Haiti: { es: "Haití", fr: "Haïti", ar: "هايتي" },
  "Nepal and India": { es: "Nepal e India", fr: "Népal et Inde", ar: "نيبال والهند" },
  Germany: { es: "Alemania", fr: "Allemagne", ar: "ألمانيا" },
  Malta: { es: "Malta", fr: "Malte", ar: "مالطا" },
  "Pennsylvania, USA": { es: "Pensilvania, EE. UU.", fr: "Pennsylvanie, États-Unis", ar: "بنسلفانيا، الولايات المتحدة" },
  "California, USA": { es: "California, EE. UU.", fr: "Californie, États-Unis", ar: "كاليفورنيا، الولايات المتحدة" },
  Philippines: { es: "Filipinas", fr: "Philippines", ar: "الفلبين" },
  Malaysia: { es: "Malasia", fr: "Malaisie", ar: "ماليزيا" },
  Indonesia: { es: "Indonesia", fr: "Indonésie", ar: "إندونيسيا" },
  Bangladesh: { es: "Bangladés", fr: "Bangladesh", ar: "بنغلاديش" },
  Nepal: { es: "Nepal", fr: "Népal", ar: "نيبال" },
  Kyrgyzstan: { es: "Kirguistán", fr: "Kirghizistan", ar: "قيرغيزستان" },
  India: { es: "India", fr: "Inde", ar: "الهند" },
  Kenya: { es: "Kenia", fr: "Kenya", ar: "كينيا" },
};

export interface ParsedTitle {
  /** `null` for the "Lived Experience story from <place>" title. */
  name: string | null;
  place: string | null;
}

/** Collapse runs of spaces and tidy the stray spaces the imports carried
 *  ("Sunday 's", "Charles'  Lived", "Aotearoa /New Zealand"). */
export function tidyEnglish(text: string): string {
  return text
    .replace(/\s+'s\b/g, "'s")
    .replace(/\s*\/\s*/g, " / ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

const STORY = /^(.+?)'s? Lived Experience [Ss]tory - Mental health impacts? of climate change(?: - (.+))?$/;
const FROM = /^Lived Experience [Ss]tory from (.+?) - Mental health impacts? of climate change(?: - (.+))?$/;

export function parseStoryTitle(title: string): ParsedTitle | null {
  const t = tidyEnglish(title);
  const from = t.match(FROM);
  if (from) return { name: null, place: from[2] ?? from[1] };
  const m = t.match(STORY);
  if (!m) return null;
  return { name: m[1].trim(), place: m[2]?.trim() ?? null };
}

export type StoryTranslation = { title: string; description: string };

/** The story's title and description in `lang`, or why it can't be made. */
export function translateStory(title: string, lang: Lang): StoryTranslation | { problem: string } {
  const parsed = parseStoryTitle(title);
  if (!parsed) return { problem: "title doesn't follow the story pattern" };
  const place = parsed.place ? PLACES[parsed.place]?.[lang] : null;
  if (parsed.place && !place) return { problem: `no ${lang} name for the place “${parsed.place}”` };
  let name: string | null = parsed.name;
  if (name && lang === "ar") {
    name = AR_NAMES[name] ?? null;
    if (!name) return { problem: `no Arabic spelling for “${parsed.name}”` };
  }
  const head = name ? `${name}${COLON[lang]}${PHRASE[lang]}` : FROM_PLACE[lang];
  const out = place ? `${head} — ${place}` : head;
  return { title: out, description: `${VIDEO[lang]}${out}` };
}

/** The English title and description with only their stray spacing tidied. */
export function tidyStory(title: string, description: string | null): StoryTranslation {
  return { title: tidyEnglish(title), description: description ? tidyEnglish(description) : `A lived experience video: ${tidyEnglish(title)}` };
}
