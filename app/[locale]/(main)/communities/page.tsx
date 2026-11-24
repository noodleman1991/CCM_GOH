import type { Metadata } from "next";
import type { ComponentProps } from "react";
import { getTranslations } from "next-intl/server";
import Blocks from "@/components/blocks";
import CommunityDirectory from "@/components/blocks/community-directory";
import { getPageBySlug } from "@/lib/content/pages";
import { getActor, getViewerUserId, isStaff } from "@/lib/authz";
import { pageEditHref, sectionEditHref } from "@/lib/cms/edit-links";
import type { Locale } from "@/lib/content/types";

/** The CMS page (Pages, address "communities") whose sections make up this index. */
const INDEX_PAGE_SLUG = "communities";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const [t, page] = await Promise.all([
    getTranslations({ locale, namespace: "communitiesIndex" }),
    getPageBySlug(INDEX_PAGE_SLUG, locale as Locale),
  ]);
  return {
    title: page?.meta_title || t("pageTitle"),
    description: page?.meta_description || t("pageDescription"),
  };
}

/**
 * Every community in one place, built from the CMS page at the address
 * "communities": its sections, including "Community cards" sections that list
 * the regional communities and the communities of shared experience. Until
 * that page has its own Community cards, both standard grids follow its
 * sections; without the page at all, the standard heading opens it.
 */
export default async function CommunitiesIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const [t, tNav, tSpecial, page] = await Promise.all([
    getTranslations({ locale, namespace: "communitiesIndex" }),
    getTranslations({ locale, namespace: "navigation" }),
    getTranslations({ locale, namespace: "specialCommunity" }),
    getPageBySlug(INDEX_PAGE_SLUG, locale as Locale),
  ]);
  const opening = page && page.blocks.length > 0 ? page : null;
  const hasOwnCards = Boolean(opening?.blocks.some((b) => (b as { _type?: string })._type === "community-directory"));

  let blocksEdit: Pick<ComponentProps<typeof Blocks>, "editHref" | "editLabel" | "pageEdit"> = {};
  if (opening?.fromSections && opening.id && isStaff(await getActor())) {
    const tBlocks = await getTranslations({ locale, namespace: "blocks" });
    const admin = `/admin/collections/pages/${opening.id}`;
    const back = `/${locale}/communities`;
    blocksEdit = {
      editHref: (i) => sectionEditHref(admin, i, back),
      editLabel: tBlocks("editSection"),
      pageEdit: { href: pageEditHref(admin, back), label: tBlocks("editPage") },
    };
  }

  return (
    <div className="pb-12">
      {opening ? (
        <Blocks
          blocks={opening.blocks as unknown as ComponentProps<typeof Blocks>["blocks"]}
          locale={locale}
          userId={await getViewerUserId()}
          {...blocksEdit}
        />
      ) : (
        <div className="mx-auto w-full max-w-6xl space-y-2 px-4 py-8 @content-sm/page:px-6 @content-lg/page:px-8">
          <h1 className="font-heading text-3xl font-bold tracking-tight @content-lg/page:text-4xl">{t("pageTitle")}</h1>
          <p className="max-w-2xl text-muted-foreground">{t("pageDescription")}</p>
        </div>
      )}

      {!hasOwnCards && (
        <>
          {/* Without the CMS page, the heading above already says "Regional Communities". */}
          <CommunityDirectory group="regional" heading={opening ? tNav("regionalCommunities") : null} locale={locale} />
          <CommunityDirectory group="shared" heading={tSpecial("menu")} locale={locale} />
        </>
      )}
    </div>
  );
}
