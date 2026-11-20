/**
 * Shared PDF annotations, stored as one JSON list per file
 * (CollaborationFileAnnotations.data) in EmbedPDF's transfer shape:
 * `{ annotation: { id, pageIndex, type, … } }`.
 *
 * Saving used to overwrite the whole list with whatever one browser had, so
 * two people marking up the same PDF erased each other. Now each browser
 * sends only what it changed (diffAnnotations) and the server applies it to
 * the current list (mergeAnnotationChanges): your notes are yours to change,
 * editors can tidy anyone's, and the author is stamped server-side.
 *
 * Pure module: safe for client and server.
 */

export type StoredAnnotation = {
  id: string;
  pageIndex: number;
  type?: number;
  contents?: string;
  author?: string;
  custom?: Record<string, unknown> | null;
  [key: string]: unknown;
};
export type StoredItem = { annotation: StoredAnnotation };
export type AnnotationChanges = { upserts: StoredItem[]; deletes: string[] };

export const MAX_ANNOTATIONS = 2000;
export const MAX_ANNOTATIONS_JSON = 2_000_000;
export const MAX_NOTE_LENGTH = 4000;

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

/**
 * Tolerant read of a stored or sent list: keeps items with a string id and a
 * page index, drops binary context (`ctx`, e.g. stamp images) and anything
 * malformed, caps note length. JSON round-trips, so Dates become strings.
 */
export function toStoredItems(raw: unknown): StoredItem[] {
  if (!Array.isArray(raw)) return [];
  const out: StoredItem[] = [];
  const seen = new Set<string>();
  for (const entry of raw) {
    const a = isRecord(entry) && isRecord(entry.annotation) ? entry.annotation : null;
    if (!a || typeof a.id !== "string" || !a.id || a.id.length > 128) continue;
    if (typeof a.pageIndex !== "number" || !Number.isInteger(a.pageIndex) || a.pageIndex < 0) continue;
    if (seen.has(a.id)) continue;
    seen.add(a.id);
    const annotation = JSON.parse(JSON.stringify(a)) as StoredAnnotation;
    if (typeof annotation.contents === "string" && annotation.contents.length > MAX_NOTE_LENGTH) {
      annotation.contents = annotation.contents.slice(0, MAX_NOTE_LENGTH);
    }
    out.push({ annotation });
    if (out.length >= MAX_ANNOTATIONS) break;
  }
  return out;
}

/** The person who made an annotation (stamped by the server), if known. */
export function annotationOwner(item: StoredItem): string | null {
  const v = item.annotation.custom?.authorId;
  return typeof v === "string" ? v : null;
}

/** Stable text form for "did this change?" (key order independent). */
export function fingerprint(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(fingerprint).join(",")}]`;
  if (isRecord(value)) {
    return `{${Object.keys(value)
      .filter((k) => value[k] !== undefined)
      .sort()
      .map((k) => `${JSON.stringify(k)}:${fingerprint(value[k])}`)
      .join(",")}}`;
  }
  return JSON.stringify(value) ?? "null";
}

/** What changed between the last saved list and what the viewer has now. */
export function diffAnnotations(baseline: ReadonlyMap<string, string>, current: StoredItem[]): AnnotationChanges {
  const upserts: StoredItem[] = [];
  const now = new Set<string>();
  for (const item of current) {
    now.add(item.annotation.id);
    if (baseline.get(item.annotation.id) !== fingerprint(withoutServerFields(item.annotation))) upserts.push(item);
  }
  const deletes = [...baseline.keys()].filter((id) => !now.has(id));
  return { upserts, deletes };
}

/**
 * Fields the server stamps (owner, author name). The viewer's copy may lack
 * or differ in them, so they never count as a local change.
 */
export function withoutServerFields(a: StoredAnnotation): StoredAnnotation {
  const { custom: _custom, author: _author, ...rest } = a;
  void _custom;
  void _author;
  return rest;
}

/** Baseline map (id → fingerprint) for a list the server just confirmed. */
export function baselineOf(items: StoredItem[]): Map<string, string> {
  return new Map(items.map((it) => [it.annotation.id, fingerprint(withoutServerFields(it.annotation))]));
}

/**
 * Apply one person's changes to the stored list.
 * - New annotations are stamped with the actor as owner (and their name).
 * - Changing or deleting someone else's needs `canModerate` (editors);
 *   ownerless (older) annotations are open to anyone who may annotate.
 * - The owner never changes.
 */
export function mergeAnnotationChanges(
  existing: StoredItem[],
  changes: AnnotationChanges,
  actor: { id: string; name: string | null; canModerate: boolean }
): { items: StoredItem[]; rejected: string[] } {
  const byId = new Map(existing.map((it) => [it.annotation.id, it]));
  const rejected: string[] = [];
  const mayChange = (prev: StoredItem) => {
    const owner = annotationOwner(prev);
    return !owner || owner === actor.id || actor.canModerate;
  };

  for (const id of changes.deletes) {
    const prev = byId.get(id);
    if (!prev) continue;
    if (!mayChange(prev)) rejected.push(id);
    else byId.delete(id);
  }
  for (const item of changes.upserts) {
    const id = item.annotation.id;
    const prev = byId.get(id);
    if (prev && !mayChange(prev)) {
      rejected.push(id);
      continue;
    }
    const owner = prev ? annotationOwner(prev) : actor.id;
    const custom = { ...(isRecord(item.annotation.custom) ? item.annotation.custom : {}), authorId: owner ?? undefined };
    if (!owner) delete custom.authorId;
    const annotation: StoredAnnotation = {
      ...item.annotation,
      custom,
      author: prev ? prev.annotation.author : actor.name ?? item.annotation.author,
    };
    if (annotation.author === undefined) delete annotation.author;
    byId.set(id, { annotation });
  }
  return { items: [...byId.values()], rejected };
}

/** EmbedPDF expects Date objects where JSON gave strings. */
export function reviveAnnotation<T extends StoredAnnotation>(a: T): T {
  const out: Record<string, unknown> = { ...a };
  for (const k of ["created", "modified"]) {
    const v = out[k];
    if (typeof v === "string") {
      const d = new Date(v);
      if (!Number.isNaN(d.getTime())) out[k] = d;
      else delete out[k];
    }
  }
  return out as T;
}
