import "server-only";
import { queryPreviewable } from "@/lib/content/internal/payload-source";
import { imageGroup } from "@/lib/content/internal/image-shape";
import { collapseLocales } from "@/lib/content/internal/localize";
import type { Locale } from "@/lib/content/types";

type Row = Record<string, unknown>;

export interface ReaderDocumentView {
  id: string;
  slug: string;
  title: string;
  summary: string | null;
  cover: unknown;
  project: { name: string; slug: string } | null;
  researchOutput: { slug: string; title: string } | null;
}

/** A plain or `{en, fr, …}` value in the reader's language, falling back to English. */
function text(value: unknown, locale: Locale): string | null {
  if (typeof value === "string") return value.trim() || null;
  if (value && typeof value === "object") {
    const byLocale = value as Record<string, unknown>;
    for (const l of [locale, "en"]) {
      const v = byLocale[l];
      if (typeof v === "string" && v.trim()) return v.trim();
    }
  }
  return null;
}

/** A reader document by its address (2026-11-20); null unless published (or previewed). */
export async function readerDocument(slug: string, locale: Locale): Promise<ReaderDocumentView | null> {
  const result = await queryPreviewable<{ docs?: Row[] }>({
    type: "find",
    collection: "readerDocuments",
    where: { slug: { equals: slug } },
    locale: "all",
    depth: 1,
    limit: 1,
    pagination: false,
    // Only what the reader shows: no chapters, its report trimmed (review fix 2026-11-21).
    select: { slug: true, title: true, summary: true, cover: true, project: true, researchOutput: true },
    populate: { researchOutputs: { slug: true, title: true, moderationStatus: true } },
  });
  const doc = result?.docs?.[0];
  if (!doc) return null;
  const title = text(doc.title, locale);
  if (!title) return null;
  // A draft project or a report still under review is never named (review fix 2026-11-21).
  const project = doc.project && typeof doc.project === "object" && (doc.project as Row)._status === "published" ? (doc.project as Row) : null;
  const output =
    doc.researchOutput && typeof doc.researchOutput === "object" && (doc.researchOutput as Row).moderationStatus === "approved" ? (doc.researchOutput as Row) : null;
  const projectName = project ? text(project.name, locale) : null;
  const outputTitle = output ? text(output.title, locale) : null;
  return {
    id: String(doc.id),
    slug: String(doc.slug),
    title,
    summary: text(doc.summary, locale),
    cover: doc.cover ? imageGroup(collapseLocales(doc.cover, locale), { asset: ["_id", "url", "dimensions"], keys: ["alt"] }) : null,
    project: project && projectName && typeof project.slug === "string" ? { name: projectName, slug: project.slug } : null,
    researchOutput: output && outputTitle && typeof output.slug === "string" ? { slug: output.slug, title: outputTitle } : null,
  };
}

/** Every published reader document's address — and a draft's too while it is previewed. */
export async function readerDocumentSlugs(): Promise<string[]> {
  const result = await queryPreviewable<{ docs?: Row[] }>({
    type: "find",
    collection: "readerDocuments",
    depth: 0,
    limit: 500,
    pagination: false,
    select: { slug: true },
  });
  return (result?.docs ?? []).map((d) => d.slug).filter((s): s is string => typeof s === "string" && s.length > 0);
}
