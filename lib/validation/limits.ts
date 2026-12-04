/**
 * The one character-limit map (Slice 13a, audit P2).
 *
 * Every text field a member can type into reads its cap from here — the
 * server zod, the client zod, the input's `maxLength` and the counter under
 * it — so the four can never disagree. `lib/__tests__/limits-parity.test.ts`
 * checks the server schemas against these numbers and that no listed file
 * keeps a private numeric `.max(` on a string field.
 *
 * Numbers that already existed on the server were kept; the four fields that
 * were unbounded on both ends (case-study title/excerpt/author/organisation)
 * got caps sized to their longest real values with headroom.
 */
/** What a card shows in full on three lines (user, 2026-10-03); every title that lands on a card uses it. */
export const CARD_TITLE_MAX = 90;

export const LIMITS = {
  caseStudy: {
    title: CARD_TITLE_MAX,
    excerpt: 500,
    authorName: 100,
    organizationName: 200,
    /** The free-text label of a picked place (`place.text`). */
    placeText: 200,
    /** The country or city name carried alongside a picked place. */
    placeName: 120,
  },
  livedExperience: {
    title: CARD_TITLE_MAX,
    description: 800,
    issue: 400,
    personContext: 400,
  },
  researchOutput: {
    title: CARD_TITLE_MAX,
    excerpt: 600,
  },
  event: {
    title: CARD_TITLE_MAX,
    description: 2000,
    locationName: 200,
    placeText: 200,
    organiserName: 160,
  },
  profile: {
    firstName: 50,
    lastName: 50,
    username: 30,
    headline: 120,
    bio: 500,
    motivation: 600,
    country: 100,
    city: 100,
    organization: 200,
    position: 200,
    workBio: 1000,
    linkedinProfile: 100,
    pronouns: 40,
    language: 40,
    focusTopic: 60,
    lookingFor: 40,
    collaborationInterests: 600,
    /** One answer to a profile prompt ("A place that shaped me…"). */
    promptAnswer: 600,
    livedExperienceStatement: 1000,
    /** What the box accepts; the iD is stored as 0000-0000-0000-0000 (19). The
     *  longest honest paste, "https://www.orcid.org/0000-0002-1825-0097/", is 42. */
    orcidId: 60,
    socialPlatform: 40,
  },
  recentWork: {
    title: 100,
    description: 500,
  },
  tags: {
    /** One free-text tag suggestion on a submission. */
    suggestion: 40,
    /** How many a submission may carry. */
    suggestions: 3,
  },
  collaboration: {
    title: 200,
    description: 2000,
    stage: 200,
    task: 300,
    taskDescription: 2000,
    doc: 200,
    thread: 160,
  },
} as const;

export type Limits = typeof LIMITS;
