/**
 * A special community's page (special communities spec 2026-11-20): its
 * record's Sections in one language, plus what the header and menus need.
 * Same shape and rules as a regional community's (./community.ts) — the shared
 * list or the language's own, text collapsed per field with English behind it.
 */
import "server-only";
import { query, queryPreviewable } from "@/lib/content/internal/payload-source";
import { collapseLocales } from "@/lib/content/internal/localize";
import { pageBlocks } from "@/lib/content/internal/payload/blocks";
import { imageGroup } from "@/lib/content/internal/image-shape";
import type { Locale } from "@/lib/content/types";

type Row = Record<string, unknown>;

export interface SpecialCommunityPage {
  id: string;
  slug: string;
  name: string;
  tagline: string | null;
  /** Audience tag ids — what marks this community's content. */
  audienceTagIds: string[];
  sections: unknown[];
  meta_title: string | null;
  meta_description: string | null;
  noindex: boolean;
  ogImage: unknown;
}

export interface SpecialCommunityLink {
  slug: string;
  name: string;
  tagline: string | null;
  /** The community's card picture from the CMS (for lists), or null. */
  image: Row | null;
}

const isRow = (v: unknown): v is Row => typeof v === "object" && v !== null && !Array.isArray(v);
const text = (v: unknown) => (typeof v === "string" && v.length > 0 ? v : null);
const idOf = (v: unknown) => (isRow(v) ? (v.id != null ? String(v.id) : null) : v != null ? String(v) : null);

function sectionList(record: Row, locale: Locale): unknown[] {
  let list: unknown = record.sections;
  if (record.layoutPerLanguage === true && isRow(record.sectionsByLanguage)) {
    const own = record.sectionsByLanguage[locale];
    list = Array.isArray(own) && own.length > 0 ? own : record.sectionsByLanguage.en;
  }
  return Array.isArray(list) ? list : [];
}

export async function findSpecialCommunity(slug: string, locale: Locale): Promise<SpecialCommunityPage | null> {
  const result = await queryPreviewable<{ docs?: Row[] }>({
    type: "find",
    collection: "specialCommunities",
    where: { slug: { equals: slug } },
    locale: "all",
    // Depth 2 reaches an organisation's logo inside a logo strip; `select`
    // keeps the all-languages read under Next's 2 MB data-cache limit.
    depth: 2,
    select: {
      slug: true,
      name: true,
      tagline: true,
      audiences: true,
      layoutPerLanguage: true,
      sections: true,
      sectionsByLanguage: true,
      meta_title: true,
      meta_description: true,
      noindex: true,
      ogImage: true,
    },
    limit: 1,
    pagination: false,
  });
  const record = result?.docs?.[0];
  if (!record) return null;

  const rows = collapseLocales(sectionList(record, locale), locale) as Row[];
  const sections = rows.flatMap((row) => {
    const mapped = pageBlocks([row])?.[0];
    if (!isRow(mapped)) return [];
    const chapter = isRow(row.chapter) ? row.chapter : {};
    return [{ ...mapped, chapter: { kind: text(chapter.kind), label: text(chapter.label) } }];
  });

  return {
    id: String(record.id),
    slug: String(record.slug ?? slug),
    name: text(collapseLocales(record.name, locale)) ?? "",
    tagline: text(collapseLocales(record.tagline, locale)),
    audienceTagIds: (Array.isArray(record.audiences) ? record.audiences : []).map(idOf).filter((id): id is string => !!id),
    sections,
    meta_title: text(collapseLocales(record.meta_title, locale)),
    meta_description: text(collapseLocales(record.meta_description, locale)),
    noindex: record.noindex === true,
    ogImage: imageGroup(record.ogImage, { asset: ["_id", "url", "dimensions"], keys: ["alt"] }),
  };
}

/** The active special communities, in their editorial order — for menus and lists. */
export async function listSpecialCommunities(locale: Locale): Promise<SpecialCommunityLink[]> {
  const result = await query<{ docs?: Row[] }>({
    type: "find",
    collection: "specialCommunities",
    where: { active: { not_equals: false } },
    sort: "orderRank",
    locale,
    depth: 1,
    select: { slug: true, name: true, tagline: true, cardImage: true },
    limit: 20,
    pagination: false,
  });
  return (result?.docs ?? []).flatMap((doc) => {
    const slug = text(doc.slug);
    const name = text(doc.name);
    return slug && name
      ? [{ slug, name, tagline: text(doc.tagline), image: imageGroup(doc.cardImage, { asset: ["_id", "url", "dimensions"], keys: ["alt"] }) }]
      : [];
  });
}

/** How many published, approved case studies carry any of these audience tags. */
export async function countAudienceCaseStudies(audienceTagIds: string[]): Promise<number> {
  if (audienceTagIds.length === 0) return 0;
  const result = await query<number | { totalDocs?: number }>({
    type: "count",
    collection: "caseStudies",
    // Matched by tag id. (`tags.value` is the related tag's own `value` — its
    // slug, e.g. "youth" — so comparing it with ids like "tag-youth" matched
    // nothing.) `_status` explicitly: the main table holds unpublished drafts too.
    where: { and: [{ _status: { equals: "published" } }, { moderationStatus: { equals: "approved" } }, { tags: { in: audienceTagIds } }] },
  });
  return typeof result === "number" ? result : (result?.totalDocs ?? 0);
}
