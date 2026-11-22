import type { Metadata } from "next";
import type { ComponentProps } from "react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Card } from "@/components/ui/card";
import Blocks from "@/components/blocks";
import { ChevronRight } from "lucide-react";
import {
  REGION_CODES,
  REGION_COLOR,
  REGION_I18N_KEY,
  REGION_TO_RC_SLUG,
} from "@/lib/maps/region-codes";
import { getPageBySlug } from "@/lib/content/pages";
import { getCommunityCards } from "@/lib/content/communities";
import { getSpecialCommunities } from "@/lib/content/special-communities";
import { imageUrl } from "@/lib/content/images";
import { getActor, getViewerUserId, isStaff } from "@/lib/authz";
import { pageEditHref, sectionEditHref } from "@/lib/cms/edit-links";
import type { Locale } from "@/lib/content/types";

/** The CMS page (Pages, address "communities") whose sections open this index. */
const INDEX_PAGE_SLUG = "communities";

const WRAP = "mx-auto w-full max-w-6xl px-4 @content-sm/page:px-6 @content-lg/page:px-8";
const GRID = "grid grid-cols-1 gap-4 @content-md/page:grid-cols-2 @content-lg/page:grid-cols-3";
const CHEVRON =
  "h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5";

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
 * Every community in one place. The opening is the CMS page at the address
 * "communities" (its sections — a heading, an intro, anything editors add);
 * without one, the standard heading and line. Below it, the regional
 * communities (translated region name + CMS tagline) and the communities of
 * shared experience (CMS name, tagline and picture).
 */
export default async function CommunitiesIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const pageLocale = locale as Locale;
  const [t, tRegions, tNav, tSpecial, page, cards, special] = await Promise.all([
    getTranslations({ locale, namespace: "communitiesIndex" }),
    getTranslations({ locale, namespace: "navigation.regions" }),
    getTranslations({ locale, namespace: "navigation" }),
    getTranslations({ locale, namespace: "specialCommunity" }),
    getPageBySlug(INDEX_PAGE_SLUG, pageLocale),
    getCommunityCards(pageLocale),
    getSpecialCommunities(pageLocale),
  ]);
  const bySlug = new Map(cards.map((c) => [c.slug, c]));
  const opening = page && page.blocks.length > 0 ? page : null;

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
        <div className={`${WRAP} space-y-2 py-8`}>
          <h1 className="font-heading text-3xl font-bold tracking-tight @content-lg/page:text-4xl">{t("pageTitle")}</h1>
          <p className="max-w-2xl text-muted-foreground">{t("pageDescription")}</p>
        </div>
      )}

      <section className={`${WRAP} space-y-4`} aria-label={opening ? undefined : t("pageTitle")} aria-labelledby={opening ? "regional-communities" : undefined}>
        {/* Without the CMS opening, the standard heading above already says "Regional Communities". */}
        {opening && (
          <h2 id="regional-communities" className="font-heading text-2xl font-bold tracking-tight">
            {tNav("regionalCommunities")}
          </h2>
        )}
        <div className={GRID}>
          {REGION_CODES.map((code) => {
            const slug = REGION_TO_RC_SLUG[code];
            const card = bySlug.get(slug);
            return (
              <Link key={code} href={`/communities/${slug}`} className="group">
                <Card className="flex h-full items-start gap-4 overflow-hidden p-5 transition-shadow hover:shadow-md">
                  <span className="mt-0.5 h-10 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: REGION_COLOR[code] }} aria-hidden />
                  <span className="min-w-0 flex-1">
                    {/* The region's translated name, as in the menus (the CMS name is
                        English-only in every language); the tagline is the CMS's. */}
                    <span className="block font-medium leading-snug group-hover:underline">
                      {tRegions(REGION_I18N_KEY[code])}
                    </span>
                    {card?.tagline && <span className="mt-1 block text-sm text-pretty text-muted-foreground">{card.tagline}</span>}
                  </span>
                  <ChevronRight className={`mt-1 ${CHEVRON}`} aria-hidden />
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {special.length > 0 && (
        <section className={`${WRAP} mt-10 space-y-4`} aria-labelledby="shared-experience">
          <h2 id="shared-experience" className="font-heading text-2xl font-bold tracking-tight">
            {tSpecial("menu")}
          </h2>
          <div className={GRID}>
            {special.map((c) => {
              const picture = c.image ? imageUrl(c.image, { width: 200 }) : "";
              return (
                <Link key={c.slug} href={`/communities/${c.slug}`} className="group">
                  <Card className="flex h-full items-start gap-4 overflow-hidden p-5 transition-shadow hover:shadow-md">
                    {picture ? (
                      <span className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-ccm-sky/30">
                        <Image src={picture} alt="" fill sizes="64px" className="object-cover" />
                      </span>
                    ) : (
                      <span className="mt-0.5 h-10 w-1.5 shrink-0 rounded-full bg-ccm-gold" aria-hidden />
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium leading-snug group-hover:underline">{c.name}</span>
                      {c.tagline && <span className="mt-1 block text-sm text-pretty text-muted-foreground">{c.tagline}</span>}
                    </span>
                    <ChevronRight className={`mt-1 ${CHEVRON}`} aria-hidden />
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
