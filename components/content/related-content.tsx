import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { getLocalizedText } from "@/lib/localization-utils";
import { SectionHeader } from "@/components/ui/section-header";
import { BookOpen, Heart, Newspaper, FileText, FolderKanban, Globe } from "lucide-react";
import { useTranslations } from 'next-intl';
import { enumLabel } from "@/lib/i18n/labels";
import { caseStudyMapSrc } from "@/lib/maps/case-study-map";

/** A resolved connection target (from RELATED_CONTENT_PROJECTION). */
interface RelatedTarget {
  _type: string;
  _id: string;
  slug?: string;
  /** Localized record or plain string, projected loosely from GROQ. */
  title?: unknown;
  excerpt?: unknown;
  image?: { asset?: { url?: string }; alt?: string };
  status?: string;
}
interface Connection {
  relation?: string;
  target?: RelatedTarget | null;
}

// Per-type presentation: where it links, its icon, and a label — so a "Related"
// strip reads correctly across content types (case study layouts, lived
// experience formats, news, etc.).
const TYPE_META: Record<
  string,
  { href: (slug?: string) => string; icon: typeof BookOpen; labelKey: string }
> = {
  caseStudy: { href: (s) => `/research-and-action/case-studies/${s}`, icon: BookOpen, labelKey: "caseStudy" },
  livedExperience: { href: (s) => `/lived-experiences/${s}`, icon: Heart, labelKey: "livedExperience" },
  newsPost: { href: (s) => `/news/${s}`, icon: Newspaper, labelKey: "newsPost" },
  report: { href: (s) => `/research-and-action/impact-reports`, icon: FileText, labelKey: "report" },
  project: { href: (s) => `/collaborations/${s}`, icon: FolderKanban, labelKey: "project" },
  regionalCommunity: { href: (s) => `/communities/${s}`, icon: Globe, labelKey: "region" },
};

function plainTitle(title: unknown, locale: string): string {
  if (!title) return "";
  if (typeof title === "string") return title;
  return getLocalizedText(title as Record<string, string>, locale, "");
}

/**
 * Content-type-aware "Related" strip for the bottom of a detail page. Renders
 * each connection target as a compact card that links to the right place and is
 * badged by its type. Only renders when there are links (no empty section).
 */
export function RelatedContent({
  items,
  locale,
  heading,
}: {
  items?: Connection[] | null;
  locale: string;
  heading: string;
}) {
  const tType = useTranslations('typedCards');
  const tEvents = useTranslations('events');
  const valid = (items || []).filter(
    (c): c is Connection & { target: RelatedTarget } =>
      Boolean(c?.target && TYPE_META[c.target._type])
  );
  if (valid.length === 0) return null;

  return (
    <section className="space-y-5">
      <SectionHeader title={heading} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {valid.map(({ target, relation }) => {
          const meta = TYPE_META[target._type];
          const Icon = meta.icon;
          const title = plainTitle(target.title, locale);
          const excerpt = plainTitle(target.excerpt, locale);
          // A case study without a picture shows its place on the map.
          const img =
            target.image?.asset?.url ||
            (target._type === "caseStudy" && target.slug ? caseStudyMapSrc(locale, target.slug) : undefined);
          return (
            <Link
              key={target._id}
              href={meta.href(target.slug)}
              className="group flex flex-col overflow-hidden rounded-2xl border bg-card transition-shadow hover:border-primary/50 hover:shadow-md"
            >
              <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-ccm-sky/40 to-ccm-water/30">
                {img && (
                  <Image
                    src={img}
                    alt={target.image?.asset?.url ? target.image?.alt || title : ""}
                    fill
                    className="object-cover transition-transform duration-200 group-hover:scale-105"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                )}
                <span className="absolute inset-x-3 top-3 inline-flex w-fit items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-ccm-midnight">
                  <Icon className="size-3" />
                  {tType(`type.${meta.labelKey}`)}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-1.5 p-4">
                {relation && relation !== "related" && (
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-ccm-water">
                    {enumLabel(tEvents, relation, 'relation')}
                  </span>
                )}
                <h3 className="font-heading text-base font-semibold leading-snug text-balance line-clamp-3 text-ccm-midnight group-hover:text-primary">
                  {title}
                </h3>
                {excerpt && <p className="line-clamp-2 text-sm text-muted-foreground">{excerpt}</p>}
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default RelatedContent;
