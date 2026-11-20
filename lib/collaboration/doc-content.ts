/**
 * Workspace doc content. Docs are stored as the editor's own JSON (TipTap /
 * ProseMirror: `{ type: "doc", content: [...] }`) so tables, to-do lists,
 * highlights, @mentions and anchored comments survive a save. Docs written
 * before 2026-11 hold Portable Text (an array) and are converted on load.
 *
 * Pure module — safe on client and server.
 */

export type DocNode = {
  type: string;
  attrs?: Record<string, unknown>;
  content?: DocNode[];
  marks?: { type: string; attrs?: Record<string, unknown> }[];
  text?: string;
};

export type TiptapDoc = { type: "doc"; content?: DocNode[] };

/** A doc title to show: "" when it is empty or the schema's English default
 *  ("Untitled"), so the caller can show the reader's own word for it. */
export function docTitle(title: string | null | undefined): string {
  const v = (title ?? "").trim();
  return v.toLowerCase() === "untitled" ? "" : v;
}

/** 2 MB of JSON is far beyond any real doc; it bounds a hostile payload. */
export const MAX_DOC_JSON_BYTES = 2_000_000;

export function isTiptapDoc(v: unknown): v is TiptapDoc {
  return (
    typeof v === "object" &&
    v !== null &&
    !Array.isArray(v) &&
    (v as { type?: unknown }).type === "doc" &&
    ((v as { content?: unknown }).content === undefined || Array.isArray((v as { content?: unknown }).content))
  );
}

/** Legacy Portable Text (array) or editor JSON — anything else is rejected. */
export function isStorableDocContent(v: unknown): boolean {
  if (!(isTiptapDoc(v) || Array.isArray(v))) return false;
  try {
    return JSON.stringify(v).length <= MAX_DOC_JSON_BYTES;
  } catch {
    return false;
  }
}

function walk(node: DocNode | undefined, visit: (n: DocNode) => void) {
  if (!node) return;
  visit(node);
  for (const child of node.content ?? []) walk(child, visit);
}

/** User ids @mentioned in the doc (unique, document order). */
export function docMentionIds(doc: unknown): string[] {
  if (!isTiptapDoc(doc)) return [];
  const ids: string[] = [];
  walk(doc as DocNode, (n) => {
    const id = n.type === "mention" ? n.attrs?.id : null;
    if (typeof id === "string" && !ids.includes(id)) ids.push(id);
  });
  return ids;
}

/** Comment-thread ids anchored in the doc (unique, document order). An id
 *  that is no longer anchored is a resolved thread. */
export function docCommentIds(doc: unknown): string[] {
  if (!isTiptapDoc(doc)) return [];
  const ids: string[] = [];
  walk(doc as DocNode, (n) => {
    for (const m of n.marks ?? []) {
      const id = m.type === "comment" ? m.attrs?.commentId : null;
      if (typeof id === "string" && !ids.includes(id)) ids.push(id);
    }
  });
  return ids;
}

/** The text a comment is anchored to (all of its marked runs, joined). */
export function docCommentQuote(doc: unknown, commentId: string, max = 140): string {
  if (!isTiptapDoc(doc)) return "";
  let out = "";
  walk(doc as DocNode, (n) => {
    if (n.text && n.marks?.some((m) => m.type === "comment" && m.attrs?.commentId === commentId)) {
      out += n.text;
    }
  });
  return out.length > max ? `${out.slice(0, max - 1)}…` : out;
}

/** Plain text of the doc (for previews, empty-checks). */
export function docPlainText(doc: unknown, max = 400): string {
  if (!isTiptapDoc(doc)) return "";
  let out = "";
  walk(doc as DocNode, (n) => {
    if (out.length >= max) return;
    if (n.text) out += n.text;
    else if (n.type === "paragraph" || n.type === "heading") out += " ";
  });
  return out.replace(/\s+/g, " ").trim().slice(0, max);
}

/** Drop comment marks and empty attrs (null / "" defaults), sort keys —
 *  so the same content compares equal however it was serialized. */
function stripCommentMarks(node: unknown): unknown {
  if (Array.isArray(node)) return node.map(stripCommentMarks);
  if (typeof node !== "object" || node === null) return node;
  const out: Record<string, unknown> = {};
  for (const k of Object.keys(node).sort()) {
    const v = (node as Record<string, unknown>)[k];
    if (v === null || v === undefined || v === "") continue;
    if (k === "marks" && Array.isArray(v)) {
      const kept = v.filter((m) => (m as { type?: unknown })?.type !== "comment").map(stripCommentMarks);
      if (kept.length) out.marks = kept;
    } else if (k === "attrs" && typeof v === "object") {
      const attrs = stripCommentMarks(v) as Record<string, unknown>;
      if (Object.keys(attrs).length) out.attrs = attrs;
    } else {
      out[k] = stripCommentMarks(v);
    }
  }
  return out;
}

/** Collapse adjacent text runs with identical marks, the way ProseMirror
 *  does after a mark is removed, so the comparison ignores run splitting. */
function normalizeRuns(node: unknown): unknown {
  if (Array.isArray(node)) return node.map(normalizeRuns);
  if (typeof node !== "object" || node === null) return node;
  const n = node as DocNode & Record<string, unknown>;
  const out: Record<string, unknown> = { ...n };
  if (Array.isArray(n.content)) {
    const merged: DocNode[] = [];
    for (const child of n.content.map(normalizeRuns) as DocNode[]) {
      const prev = merged[merged.length - 1];
      if (
        prev?.type === "text" &&
        child.type === "text" &&
        JSON.stringify(prev.marks ?? []) === JSON.stringify(child.marks ?? [])
      ) {
        merged[merged.length - 1] = { ...prev, text: (prev.text ?? "") + (child.text ?? "") };
      } else {
        merged.push(child);
      }
    }
    out.content = merged;
  }
  return out;
}

/**
 * True when `next` differs from `prev` only by comment anchors. This lets
 * commenters (who can't edit text) anchor and resolve comment threads: the
 * server accepts their save only if nothing but comment marks changed.
 */
export function onlyCommentMarksChanged(prev: unknown, next: unknown): boolean {
  if (!isTiptapDoc(prev) || !isTiptapDoc(next)) return false;
  const a = JSON.stringify(normalizeRuns(stripCommentMarks(prev)));
  const b = JSON.stringify(normalizeRuns(stripCommentMarks(next)));
  return a === b;
}
