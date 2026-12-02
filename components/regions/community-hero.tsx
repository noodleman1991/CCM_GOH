import Image from "next/image";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { Blob } from "@/components/ui/blob";
import { FollowButton } from "@/components/follow/follow-button";
import type { SanityLinkData } from "@/components/ui/sanity-button";
import { CCM } from "@/lib/ccm-colors";
import { cn } from "@/lib/utils";

/**
 * Accent colours a community header can wear (payload/blocks/community-header.ts
 * HEADER_ACCENTS). All read on the midnight band. `green` is a light tint of
 * the hub's region green (#2C7A5B) — the dark green itself is unreadable here.
 */
export const HERO_ACCENT: Record<string, string> = {
  gold: CCM.gold,
  sky: CCM.sky,
  aqua: CCM.secondary,
  green: "#7CCB9A",
  amber: CCM.amber,
};

export interface CommunityHeroProps {
  kicker: string;
  title: string;
  intro: string | null;
  /** Up to two buttons; the first is the solid one. */
  links: Array<{ title: string; href: string; external?: boolean }>;
  /** The picture: a CMS image URL, or a ready-made artwork node (the region map). */
  image?: { src: string; alt: string } | null;
  art?: ReactNode;
  accent?: string | null;
  stats: Array<{ value: number; label: string }>;
  follow?: { targetType: "REGION"; targetId: string } | null;
}

/**
 * Every community's header (regional and special): the hub's midnight band
 * with blob accents, a coloured kicker, the community's own words, its live
 * numbers and its picture — the region on the map, or the community's own
 * artwork. Words, buttons, picture and colour all come from the CMS header
 * section; this only lays them out.
 */
export function CommunityHero({ kicker, title, intro, links, image, art, accent, stats, follow }: CommunityHeroProps) {
  const color = HERO_ACCENT[accent ?? ""] ?? HERO_ACCENT.gold;
  const picture = image?.src ? (
    <Image src={image.src} alt={image.alt} fill sizes="(max-width: 768px) 92vw, 480px" className="object-cover" priority />
  ) : (
    art
  );

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-ccm-midnight via-ccm-midnight to-ccm-sea">
      <Blob size={288} opacity={0.15} className="-top-16 -end-16" />
      <Blob size={320} opacity={0.1} className="-bottom-24 -start-10" />
      <div
        className={cn(
          "relative z-10 mx-auto grid max-w-6xl gap-6 px-4 py-6 @content-sm/page:px-6 @content-md/page:gap-8 @content-md/page:py-10 @content-lg/page:px-8 @content-lg/page:py-14",
          picture && "@content-md/page:grid-cols-[1.2fr_1fr] @content-md/page:items-center",
        )}
      >
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color }}>
            <span className="h-0.5 w-6 rounded-full" style={{ background: color }} aria-hidden />
            <bdi>{kicker}</bdi>
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-bold text-balance text-white @content-md/page:text-4xl @content-xl/page:text-5xl">
            <bdi>{title}</bdi>
          </h1>
          {intro && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-pretty text-ccm-sky @content-md/page:text-lg">
              <bdi>{intro}</bdi>
            </p>
          )}

          {(links.length > 0 || follow) && (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {links.map((link, i) => {
                const cls =
                  i === 0
                    ? "bg-white text-ccm-midnight hover:bg-ccm-sky"
                    : "border border-white/40 text-white hover:bg-white/10";
                const className = cn(
                  "inline-flex min-h-11 items-center rounded-full px-5 text-sm font-bold transition-colors",
                  cls,
                );
                return link.external ? (
                  <a key={link.href} href={link.href} target="_blank" rel="noopener" className={className}>
                    {link.title}
                  </a>
                ) : link.href.startsWith("#") ? (
                  // A jump to a chapter on this page — no locale prefix.
                  <a key={link.href} href={link.href} className={className}>
                    {link.title}
                  </a>
                ) : (
                  <Link key={link.href} href={link.href} className={className}>
                    {link.title}
                  </Link>
                );
              })}
              {follow && (
                <FollowButton
                  targetType={follow.targetType}
                  targetId={follow.targetId}
                  className="min-h-11 rounded-full border-white/40 bg-transparent text-white hover:bg-white/10"
                />
              )}
            </div>
          )}

          {stats.length > 0 && (
            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-3">
              {stats.map((stat) => (
                <div key={stat.label} className="border-s-2 ps-3" style={{ borderColor: color }}>
                  <dt className="text-xs font-bold uppercase tracking-wider text-ccm-sky/80">{stat.label}</dt>
                  <dd className="font-heading text-2xl font-bold text-white tabular-nums">{stat.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        {picture && (
          // Narrow: a short banner above the words, so it is never cut by the
          // bottom of the screen. Beside the words as soon as there is room.
          <div
            className="relative order-first h-40 overflow-hidden @content-sm/page:h-48 @content-md/page:order-none @content-md/page:aspect-[16/10] @content-md/page:h-auto rounded-2xl shadow-xl ring-4 ring-offset-0"
            style={{ ["--tw-ring-color" as string]: hexAlpha(color, 0.35) }}
          >
            {picture}
          </div>
        )}
      </div>
    </section>
  );
}

/** `#rrggbb` + alpha → rgba() (inline styles get no color-mix fallback on old Safari). */
function hexAlpha(hex: string, alpha: number): string {
  const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
  if (!m) return hex;
  return `rgba(${parseInt(m[1], 16)}, ${parseInt(m[2], 16)}, ${parseInt(m[3], 16)}, ${alpha})`;
}

/** CMS link rows → hero buttons (only complete ones). */
export function heroLinks(links: SanityLinkData[] | null | undefined): CommunityHeroProps["links"] {
  return (links ?? []).flatMap((l) =>
    l?.title && l?.href ? [{ title: l.title, href: l.href, external: l.target === true || /^https?:/i.test(l.href) }] : [],
  );
}
