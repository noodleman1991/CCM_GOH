/**
 * Message keys for the profile vocabularies shown on Collaborate (one place,
 * instead of a copy in every component). Values are the database enums and
 * region codes; labels live in messages/<locale>.json.
 */

/** Regional community code → `navigation.regions.<key>`. */
export const REGION_KEY: Record<string, string> = {
  ssa: "subSaharanAfrica",
  nawa: "northernAfricaWesternAsia",
  csa: "centralSouthernAsia",
  esea: "easternSouthEasternAsia",
  lac: "latinAmericaCaribbean",
  oce: "oceania",
  enam: "europeNorthAmerica",
};

/** WorkType enum → `profile.work.types.<key>`. */
export const WORK_TYPE_KEY: Record<string, string> = {
  RESEARCH: "research",
  POLICY: "policy",
  LIVED_EXPERIENCE_EXPERT: "livedExperience",
  NGO: "ngo",
  COMMUNITY_ORGANIZATION: "communityOrg",
  EDUCATION_TEACHING: "education",
};

/** ExpertiseArea enum → `profile.work.expertise.<key>`. */
export const EXPERTISE_KEY: Record<string, string> = {
  CLIMATE_CHANGE: "climate",
  MENTAL_HEALTH: "mentalHealth",
  HEALTH: "health",
  EDUCATION: "education",
  SOCIAL_JUSTICE: "socialJustice",
};

/** The key for a value, or a readable fallback for one added since. */
export const keyFor = (map: Record<string, string>, value: string) => map[value] ?? value.toLowerCase().replace(/_/g, "");
