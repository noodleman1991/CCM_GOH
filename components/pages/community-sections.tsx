import { getTranslations } from "next-intl/server";
import Blocks from "@/components/blocks";
import { pageEditHref, sectionEditHref } from "@/lib/cms/edit-links";
import { StaffEditPill } from "@/components/cms/staff-edit-pill";
import { RegionSectionSpine } from "@/components/regions/region-section-spine";
import { CHAPTER_MESSAGE, groupIntoChapters } from "@/lib/content/chapters";
import { resolveContentFeed } from "@/lib/content/feeds/resolve";
import { normalizeFeedSettings } from "@/lib/content/feeds/engine";
import type { FeedContext } from "@/lib/content/feeds/types";

type Section = { _type: string; _key: string; chapter?: { kind?: string | null; label?: string | null } | null } & Record<string, unknown>;

const LOCALES: readonly FeedContext["locale"][] = ["en", "es", "fr", "ar"];

const isEventsOnly = (settings: unknown) => {
  const { kinds } = normalizeFeedSettings(settings);
  return kinds.length === 1 && kinds[0] === "events";
};

/**
 * A community page's sections (CMS project 3): grouped into the chapters the
 * sections name, with the sticky chapter menu when there are two or more.
 *
 * Feeds are resolved up front (the same cached reads the feeds make): a feed
 * with nothing to show is dropped before grouping, so the menu never offers
 * an empty chapter, and a chapter that starts with a feed shows its count —
 * as the old page's menu did. Every section knows its community; staff get an
 * edit link per section, numbered by its row in the whole list.
 */
export default async function CommunitySections({
  sections,
  communityId,
  communitySlug,
  communityRegion = null,
  adminCollection = "regionalCommunities",
  locale,
  userId,
  canEdit = false,
  editLabel,
  returnTo,
}: {
  sections: Section[];
  communityId: string;
  communitySlug: string;
  /** Where the record is edited. A special community's feeds are not scoped to
   *  a regional community, so it passes no region and is not a feed context. */
  adminCollection?: "regionalCommunities" | "specialCommunities";
  /** Items in this region count on the page even when not linked to the community. */
  communityRegion?: string | null;
  locale: string;
  userId?: string;
  canEdit?: boolean;
  editLabel?: string;
  /** The site path "Back to the page" returns to from the admin. */
  returnTo?: string;
}) {
  const feedLocale = LOCALES.includes(locale as FeedContext["locale"]) ? (locale as FeedContext["locale"]) : "en";
  // Only a regional community narrows its feeds to itself.
  const feedCommunityId = adminCollection === "regionalCommunities" ? communityId : null;
  const [t, tBlocks, counts] = await Promise.all([
    getTranslations({ locale, namespace: "regional" }),
    getTranslations({ locale, namespace: "blocks" }),
    Promise.all(
      sections.map(async (section) => {
        if (section._type !== "content-feed") return null;
        try {
          const { items } = await resolveContentFeed(section.settings, { locale: feedLocale, communityId: feedCommunityId, communityRegion });
          return items.length;
        } catch {
          return null; // the feed renders (or hides) itself as usual
        }
      }),
    ),
  ]);

  // Keep each section's row in the whole list for the admin edit links. An
  // empty feed is dropped — except an events-only one, which says "nothing on
  // the calendar yet, suggest one" instead of disappearing.
  const shown = sections
    .map((section, row) => ({ ...section, _row: row, _count: counts[row] }))
    .filter((section) => section._count !== 0 || (section._type === "content-feed" && isEventsOnly((section as Record<string, unknown>).settings)));

  const chapters = groupIntoChapters(shown, (kind) => t(`sectionTitles.${CHAPTER_MESSAGE[kind]}`));
  const menu = chapters
    .filter((c) => c.id && c.label)
    .map((c) => {
      const lead = c.blocks[0]._count;
      return { id: c.id!, label: c.label!, ...(typeof lead === "number" && lead > 0 ? { count: lead } : {}) };
    });

  return (
    <>
      {menu.length > 1 && <RegionSectionSpine sections={menu} />}
      {chapters.map((chapter) => {
        const rows = chapter.blocks.map((b) => b._row);
        return (
          <section key={chapter.id ?? `lead-${rows[0]}`} id={chapter.id ?? undefined} className="scroll-mt-14">
            <Blocks
              blocks={chapter.blocks}
              locale={locale}
              userId={userId}
              context={{ communityId: feedCommunityId ?? undefined, communitySlug, communityRegion }}
              editHref={canEdit ? (i) => sectionEditHref(`/admin/collections/${adminCollection}/${communityId}`, rows[i], returnTo ?? `/${locale}/communities/${communitySlug}`) : undefined}
              editLabel={editLabel}
            />
          </section>
        );
      })}
      {canEdit && (
        <StaffEditPill
          href={pageEditHref(`/admin/collections/${adminCollection}/${communityId}`, returnTo ?? `/${locale}/communities/${communitySlug}`)}
          label={tBlocks("editPage")}
        />
      )}
    </>
  );
}
