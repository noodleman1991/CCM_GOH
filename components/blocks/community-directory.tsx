import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Card } from "@/components/ui/card";
import { RegionArtwork } from "@/components/regions/region-artwork";
import { CONTAINER_WIDTH, SECTION_SPACING_Y } from "@/lib/design-tokens";
import { REGION_CODES, REGION_I18N_KEY, REGION_TO_RC_SLUG, type RegionCode } from "@/lib/maps/region-codes";
import { getCommunityCards } from "@/lib/content/communities";
import { getSpecialCommunities } from "@/lib/content/special-communities";
import { imageUrl } from "@/lib/content/images";
import type { Locale } from "@/lib/content/types";

const LOCALES = ["en", "es", "fr", "ar"] as const;

export interface CommunityDirectoryProps {
  _type?: "community-directory";
  _key?: string;
  /** Which communities: the seven regional ones, or the communities of shared experience. */
  group?: "regional" | "shared";
  heading?: string | null;
  intro?: string | null;
  locale: string;
}

const GRID = "grid grid-cols-1 gap-4 @content-md/page:grid-cols-2 @content-lg/page:grid-cols-3";
const CHEVRON =
  "mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5";

/**
 * The Community cards section: a grid of community cards, each with the name,
 * tagline and picture: the region drawn on the map, or (for communities of
 * shared experience) the picture from that community's own record. The section's heading and intro are the editor's.
 * A regional card falls back to the menus' translated region name where its
 * CMS name has no translation of its own yet.
 */
export default async function CommunityDirectory({ group = "regional", heading, intro, locale }: CommunityDirectoryProps) {
  const pageLocale: Locale = (LOCALES as readonly string[]).includes(locale) ? (locale as Locale) : "en";
  const cards = group === "shared" ? await sharedCards(pageLocale) : await regionalCards(pageLocale);
  if (cards.length === 0) return null;

  return (
    <section className={`mx-auto w-full px-4 @content-sm/page:px-6 @content-lg/page:px-8 ${CONTAINER_WIDTH.default} ${SECTION_SPACING_Y.md}`}>
      {(heading || intro) && (
        <div className="mb-4 space-y-1">
          {heading && (
            <h2 className="font-heading text-xl font-bold text-ccm-midnight @content-sm/page:text-2xl">
              <bdi>{heading}</bdi>
            </h2>
          )}
          {intro && <p className="max-w-prose text-ccm-midnight/75">{intro}</p>}
        </div>
      )}
      <ul className={GRID}>
        {cards.map((c) => (
          <li key={c.slug}>
            <Link href={`/communities/${c.slug}`} className="group block h-full">
              <Card className="flex h-full items-start gap-4 overflow-hidden p-5 transition-shadow hover:shadow-md">
                {c.region ? (
                  <RegionArtwork region={c.region} className="aspect-[16/10] w-28 shrink-0 rounded-xl" />
                ) : c.picture ? (
                  <span className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-ccm-sky/30">
                    <Image src={c.picture} alt="" fill sizes="64px" className="object-cover" />
                  </span>
                ) : (
                  <span className="mt-0.5 h-10 w-1.5 shrink-0 rounded-full bg-ccm-amber" aria-hidden />
                )}
                <span className="min-w-0 flex-1">
                  <span className="block font-medium leading-snug group-hover:underline">{c.name}</span>
                  {c.tagline && <span className="mt-1 block text-sm text-pretty text-muted-foreground">{c.tagline}</span>}
                </span>
                <ChevronRight className={CHEVRON} aria-hidden />
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

type DirectoryCard = { slug: string; name: string; tagline: string | null; picture: string; region?: RegionCode };

async function regionalCards(locale: Locale): Promise<DirectoryCard[]> {
  const [cards, tRegions] = await Promise.all([
    getCommunityCards(locale),
    getTranslations({ locale, namespace: "navigation.regions" }),
  ]);
  const bySlug = new Map(cards.map((c) => [c.slug, c]));
  return REGION_CODES.map((code) => {
    const slug = REGION_TO_RC_SLUG[code];
    const card = bySlug.get(slug);
    return { slug, name: card?.name || tRegions(REGION_I18N_KEY[code]), tagline: card?.tagline ?? null, picture: "", region: code };
  });
}

async function sharedCards(locale: Locale): Promise<DirectoryCard[]> {
  const special = await getSpecialCommunities(locale);
  return special.map((c) => ({
    slug: c.slug,
    name: c.name,
    tagline: c.tagline,
    picture: c.image ? imageUrl(c.image, { width: 200 }) : "",
  }));
}
