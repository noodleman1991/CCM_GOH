/**
 * The profile editor's private draft: the edits a member has made that are not
 * on their profile yet. The editor autosaves them (only the member can read
 * them back), and "Save and view profile" publishes them.
 *
 * A draft holds only the fields that differ from the live profile, never a
 * full copy. Opening the editor lays those fields over whatever is live now,
 * so a change made elsewhere in the meantime (onboarding, another device) is
 * kept for every field the member didn't touch. Pure.
 */

/** Everything the editor can hold back, i.e. every form field except the
 *  photo (it goes live as soon as it's picked), plus the prompt answers. */
export const DRAFT_FIELDS = [
  "firstName",
  "lastName",
  "username",
  "bio",
  "ageGroup",
  "country",
  "city",
  "workTypes",
  "expertiseAreas",
  "organization",
  "position",
  "workBio",
  "personalWebsite",
  "linkedinProfile",
  "otherSocialLinks",
  "recentWork",
  "communityIds",
  "headline",
  "pronouns",
  "languages",
  "motivation",
  "focusTopics",
  "openToCollaboration",
  "lookingFor",
  "collaborationInterests",
  "livedExperienceStatement",
  "showLivedExperience",
  "orcidId",
  "isSearchable",
  "profileVisibility",
  "showEmail",
  "showWorkDetails",
  "showSocialLinks",
  "showLocation",
  "promptAnswers",
] as const;

export type DraftField = (typeof DRAFT_FIELDS)[number];
export type DraftFields = Partial<Record<DraftField, unknown>>;

const DRAFT_FIELD_SET = new Set<string>(DRAFT_FIELDS);

/** Well above a full profile (30 recent works at their longest is ~80 KB). */
export const MAX_DRAFT_BYTES = 200 * 1024;

/** One comparable form of a value: empty text, null and undefined are the
 *  same "nothing", and object key order doesn't matter. */
function canonical(value: unknown): unknown {
  if (value === undefined || value === null || value === "") return null;
  if (Array.isArray(value)) return value.map(canonical);
  if (typeof value === "object") {
    const record = value as Record<string, unknown>;
    return Object.fromEntries(
      Object.keys(record)
        .sort()
        .map((k) => [k, canonical(record[k])] as const)
        .filter(([, v]) => v !== null),
    );
  }
  return value;
}

export function sameValue(a: unknown, b: unknown): boolean {
  return JSON.stringify(canonical(a)) === JSON.stringify(canonical(b));
}

/** Key-order-free JSON of a whole draft, so "is this what the server holds?"
 *  survives the database reordering keys. Unlike `sameValue`, an emptied
 *  field still counts: `{ bio: "" }` is a draft, `{}` is none. */
export function draftKey(fields: DraftFields): string {
  const sort = (v: unknown): unknown =>
    Array.isArray(v)
      ? v.map(sort)
      : v && typeof v === "object"
        ? Object.fromEntries(
            Object.keys(v as Record<string, unknown>)
              .sort()
              .map((k) => [k, sort((v as Record<string, unknown>)[k] ?? null)]),
          )
        : (v ?? null);
  return JSON.stringify(sort(fields));
}

/** The draft to keep: the fields of `current` that differ from `live`. */
export function changedFields(live: Record<string, unknown>, current: Record<string, unknown>): DraftFields {
  const out: DraftFields = {};
  for (const key of DRAFT_FIELDS) {
    if (!sameValue(live[key], current[key])) out[key] = current[key] ?? null;
  }
  return out;
}

type Kind = "empty" | "array" | "string" | "boolean" | "number" | "object";
function kindOf(value: unknown): Kind {
  if (value === undefined || value === null) return "empty";
  if (Array.isArray(value)) return "array";
  return typeof value as Kind;
}

/**
 * A saved draft's fields that still fit the editor: known names, the same kind
 * of value as the live field, and actually different from it. Anything else
 * (say, a draft saved before a field changed shape) is dropped, not forced
 * into the form. An emptied text or list comes back as "" or [].
 */
export function usableDraftFields(live: Record<string, unknown>, saved: unknown): DraftFields {
  if (!saved || typeof saved !== "object" || Array.isArray(saved)) return {};
  const record = saved as Record<string, unknown>;
  const out: DraftFields = {};
  for (const key of DRAFT_FIELDS) {
    if (!(key in record)) continue;
    const liveKind = kindOf(live[key]);
    let value = record[key];
    const kind = kindOf(value);
    if (kind === "empty") {
      if (liveKind === "string") value = "";
      else if (liveKind === "array") value = [];
      else if (liveKind !== "empty") continue;
    } else if (liveKind !== "empty" && liveKind !== kind) {
      continue;
    }
    if (sameValue(live[key], value)) continue;
    out[key] = value;
  }
  return out;
}

export type DraftBodyResult =
  | { ok: true; fields: DraftFields }
  | { ok: false; reason: "shape" | "too_large" };

/**
 * The autosave request body, as the draft route accepts it: `{ fields }` with
 * known field names only (unknown ones are dropped, so an editor a release
 * behind still saves). Values are checked on publish, not here: a draft may
 * hold a half-typed link.
 */
export function readDraftBody(raw: string): DraftBodyResult {
  if (raw.length > MAX_DRAFT_BYTES) return { ok: false, reason: "too_large" };
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return { ok: false, reason: "shape" };
  }
  const fields = (body as { fields?: unknown } | null)?.fields;
  if (!fields || typeof fields !== "object" || Array.isArray(fields)) return { ok: false, reason: "shape" };
  const out: DraftFields = {};
  for (const [key, value] of Object.entries(fields as Record<string, unknown>)) {
    if (DRAFT_FIELD_SET.has(key)) out[key as DraftField] = value;
  }
  return { ok: true, fields: out };
}
