import "server-only";
import { query } from "@/lib/content/internal/payload-source";
import { imageGroup } from "@/lib/content/internal/image-shape";
import { collapseLocales } from "@/lib/content/internal/localize";
import type { Locale } from "@/lib/content/types";
import { readerHref } from "@/lib/reader/resolve-path";

type Row = Record<string, unknown>;

export type ReportKind = "researchOutput" | "readerDocument";

export interface ReportVersion {
  kind: string | null;
  lang: string | null;
  label: string | null;
  url: string;
}

/** What the Report section shows (2026-11-20). */
export interface ReportSpotlightView {
  title: string;
  summary: string | null;
  cover: unknown;
  /** The report's own page (a research output's), if it has one. */
  href: string | null;
  /** The reader, when the report can be read online. */
  readOnline: string | null;
  /** Files to download, the best match for the reader first. */
  versions: ReportVersion[];
  project: { name: string; slug: string } | null;
}

const isRow = (v: unknown): v is Row => typeof v === "object" && v !== null && !Array.isArray(v);
const str = (v: unknown): string | null => (typeof v === "string" && v.trim() ? v.trim() : null);
const inLocale = (v: unknown, locale: Locale): string | null => str(collapseLocales(v, locale));
const image = (group: unknown, locale: Locale) =>
  imageGroup(collapseLocales(group, locale), { asset: ["_id", "url", "dimensions"], keys: ["alt"] }) ?? null;

const outputHref = (slug: string) => `/research-and-action/research-outputs/${slug}`;

/** Downloadable files, best first: the full report in the reader's language, then English, then the rest. */
function versionsOf(output: Row | null, locale: Locale): ReportVersion[] {
  const list = Array.isArray(output?.versions) ? output.versions.filter(isRow) : [];
  const rank = (v: ReportVersion) => (v.kind === "full" ? 0 : 2) + (v.lang === locale ? 0 : v.lang === "en" ? 0.5 : 1);
  return list
    .map((v) => ({ kind: str(v.kind), lang: str(v.lang), label: str(v.label), url: isRow(v.file) ? str(v.file.url) : null }))
    .filter((v): v is ReportVersion => v.url !== null)
    .map((v, i) => ({ v, i }))
    .sort((a, b) => rank(a.v) - rank(b.v) || a.i - b.i)
    .map(({ v }) => v);
}

/** The first published project; a draft project's name never shows (review fix 2026-11-21). */
function projectOf(value: unknown, locale: Locale): { name: string; slug: string } | null {
  const published = (v: unknown): v is Row => isRow(v) && v._status === "published";
  const first = Array.isArray(value) ? value.find(published) : published(value) ? value : null;
  const name = first ? inLocale(first.name, locale) : null;
  const slug = first ? str(first.slug) : null;
  return name && slug ? { name, slug } : null;
}

const APPROVED = { moderationStatus: { equals: "approved" } };

async function first(collection: string, where: Row, depth: number, select?: Row, populate?: Row): Promise<Row | null> {
  const result = await query<{ docs?: Row[] }>({
    type: "find",
    collection,
    where,
    locale: "all",
    depth,
    limit: 1,
    pagination: false,
    ...(select ? { select } : {}),
    ...(populate ? { populate } : {}),
  } as never);
  return result?.docs?.find(isRow) ?? null;
}

/** One report to feature: a research output (approved) or a reader document (published). */
export async function reportSpotlight(kind: ReportKind, id: string, locale: Locale): Promise<ReportSpotlightView | null> {
  if (kind === "researchOutput") {
    const output = await first("researchOutputs", { and: [APPROVED, { id: { equals: id } }] }, 2, {
      slug: true,
      title: true,
      excerpt: true,
      coverImage: true,
      versions: true,
      projects: true,
    });
    const title = output ? inLocale(output.title, locale) : null;
    const slug = output ? str(output.slug) : null;
    if (!output || !title || !slug) return null;
    const online = await first("readerDocuments", { researchOutput: { equals: id } }, 0, { slug: true });
    const onlineSlug = online ? str(online.slug) : null;
    return {
      title,
      summary: inLocale(output.excerpt, locale),
      cover: image(output.coverImage, locale),
      href: outputHref(slug),
      readOnline: onlineSlug ? readerHref(onlineSlug) : null,
      versions: versionsOf(output, locale),
      project: projectOf(output.projects, locale),
    };
  }

  // Only what the section shows: no chapters, and the report trimmed (a page's cache entry stays small).
  const doc = await first(
    "readerDocuments",
    { id: { equals: id } },
    2,
    { slug: true, title: true, summary: true, cover: true, project: true, researchOutput: true },
    { researchOutputs: { slug: true, title: true, excerpt: true, coverImage: true, versions: true, projects: true, moderationStatus: true } },
  );
  const title = doc ? inLocale(doc.title, locale) : null;
  const slug = doc ? str(doc.slug) : null;
  if (!doc || !title || !slug) return null;
  // Its report's page and files only when that report is approved.
  const output = isRow(doc.researchOutput) && doc.researchOutput.moderationStatus === "approved" ? doc.researchOutput : null;
  const outputSlug = output ? str(output.slug) : null;
  return {
    title,
    summary: inLocale(doc.summary, locale) ?? (output ? inLocale(output.excerpt, locale) : null),
    cover: image(doc.cover, locale) ?? (output ? image(output.coverImage, locale) : null),
    href: outputSlug ? outputHref(outputSlug) : null,
    readOnline: readerHref(slug),
    versions: versionsOf(output, locale),
    project: projectOf(doc.project, locale) ?? (output ? projectOf(output.projects, locale) : null),
  };
}
