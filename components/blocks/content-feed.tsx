import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { ArrowRight, CalendarPlus } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { TypedCard } from "@/components/cards/typed-card";
import { resolveContentFeed } from "@/lib/content/feeds/resolve";
import { normalizeFeedSettings, viewAllLink } from "@/lib/content/feeds/engine";
import type { FeedContext } from "@/lib/content/feeds/types";
import { CONTAINER_WIDTH, SECTION_SPACING_Y } from "@/lib/design-tokens";
import type { TypedCardItem } from "@/lib/cards/type-style";
import { cn } from "@/lib/utils";

const LOCALES: readonly FeedContext["locale"][] = ["en", "es", "fr", "ar"];

/**
 * The Content feed section (spec §3.2): the editor's mix of content as typed
 * cards — a grid, a snap-scroll carousel, or a list. Nothing matching means
 * nothing rendered, never an empty frame.
 */
export default async function ContentFeed({
  settings,
  locale,
  communityId = null,
  communityRegion = null,
  projectId = null,
  whenEmpty = null,
}: {
  _type?: "content-feed";
  _key?: string;
  settings: unknown;
  locale: string;
  communityId?: string | null;
  communityRegion?: string | null;
  /** The project whose page this is: its items by default (2026-11-20). */
  projectId?: string | null;
  /** What a page shows in place of a feed with nothing in it (default: nothing). */
  whenEmpty?: ReactNode;
}) {
  const pageLocale = LOCALES.includes(locale as FeedContext["locale"]) ? (locale as FeedContext["locale"]) : "en";
  const [{ items }, t] = await Promise.all([
    resolveContentFeed(settings, { locale: pageLocale, communityId, communityRegion, ...(projectId ? { projectId } : {}) }),
    getTranslations({ locale: pageLocale, namespace: "feed" }),
  ]);
  const s = normalizeFeedSettings(settings);
  // An events-only feed also invites people to add theirs (events spec §3.6).
  const suggest = s.kinds.length === 1 && s.kinds[0] === "events";
  if (items.length === 0) {
    // An empty calendar still says something: the section stays as a short
    // invitation instead of vanishing (and the page never shows a blank frame).
    return suggest ? (
      <EmptyEvents
        heading={s.heading}
        labels={{
          title: s.emptyTitle ?? t("emptyEvents.title"),
          body: s.emptyText ?? t("emptyEvents.body"),
          suggest: t("suggestEvent"),
          all: t("emptyEvents.all"),
        }}
      />
    ) : whenEmpty;
  }

  // Some cards with pictures, some without: give them all the picture's shape.
  const evenCovers = items.some((i) => i.image);
  const more = viewAllLink(s);
  const moreLabel = more ? (more.labelKey ? t(more.labelKey) : more.label) : null;
  const linkClass =
    "inline-flex min-h-11 flex-none items-center gap-1 text-sm font-bold text-ccm-sea underline-offset-2 hover:underline";

  return (
    <section className={`mx-auto px-4 @content-sm/page:px-6 @content-lg/page:px-8 ${CONTAINER_WIDTH.default} ${SECTION_SPACING_Y.md}`}>
      {(s.heading || s.intro || more || suggest) && (
        <div className="mb-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
          <div className="min-w-0 space-y-1">
            {s.heading && (
              <h2 className="font-heading text-xl font-bold text-ccm-midnight @content-sm/page:text-2xl">
                <bdi>{s.heading}</bdi>
              </h2>
            )}
            {s.intro && <p className="max-w-prose text-ccm-midnight/75">{s.intro}</p>}
          </div>
          <div className="flex flex-wrap items-center gap-x-5">
          {suggest && (
            <Link href="/events/suggest" className={linkClass}>
              <CalendarPlus className="size-4" aria-hidden />
              {t("suggestEvent")}
            </Link>
          )}
          {more &&
            (more.siteLink ? (
              <Link href={more.href} className={linkClass}>
                {moreLabel}
                <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden />
              </Link>
            ) : (
              <a href={more.href} className={linkClass}>
                {moreLabel}
                <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden />
              </a>
            ))}
          </div>
        </div>
      )}

      {s.layout === "spotlight" && items.length > 1 ? (
        <Spotlight items={items} />
      ) : s.layout === "list" ? (
        <ul className="divide-y divide-ccm-midnight/10">
          {items.map((item) => (
            <li key={`${item.type}:${item.id}`}>
              <TypedCard item={item} variant="row" />
            </li>
          ))}
        </ul>
      ) : s.layout === "carousel" ? (
        <div
          role="region"
          aria-label={s.heading ?? undefined}
          tabIndex={0}
          className="flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item) => (
            <div
              key={`${item.type}:${item.id}`}
              className="w-[86%] flex-none snap-start @content-sm/page:w-[45%] @content-xl/page:w-[31%]"
            >
              <TypedCard item={item} variant="grid" evenCovers={evenCovers} className="h-full" />
            </div>
          ))}
        </div>
      ) : (
        <div
          className={cn(
            "grid gap-3.5 @content-md/page:grid-cols-2",
            // Three across once there's room — unless that would strand one
            // card on a row of its own (4 items read better as 2 × 2).
            items.length !== 4 && "@content-lg/page:grid-cols-3",
          )}
        >
          {items.map((item) => (
            <TypedCard key={`${item.type}:${item.id}`} item={item} variant="grid" evenCovers={evenCovers} className="h-full" />
          ))}
        </div>
      )}
    </section>
  );
}

/**
 * Spotlight: the newest item with real cover art leads in a tall cell, the
 * rest sit beside it as compact typed cards (the approved "Fresh on the hub"
 * bento, mock v3). On narrow screens it relaxes into the hub's snap strip.
 */
function Spotlight({ items }: { items: TypedCardItem[] }) {
  const leadIdx = Math.max(items.findIndex((i) => !!i.image), 0);
  const lead = items[leadIdx];
  const rest = items.filter((_, i) => i !== leadIdx).slice(0, 4);
  // One or two companions stack in a single column as full cards (picture band
  // and all, so they never stretch into empty boxes beside a tall lead); three
  // or four fill a 2 × 2 of compact cells.
  const wide = rest.length > 2;
  return (
    <div
      className={cn(
        "flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        "@content-md/page:grid @content-md/page:overflow-visible @content-md/page:pb-0",
        wide
          ? "@content-md/page:grid-cols-[1.35fr_1fr_1fr] @content-md/page:grid-rows-2"
          : rest.length === 2
            ? "@content-md/page:grid-cols-[1.35fr_1fr] @content-md/page:grid-rows-2"
            : "@content-md/page:grid-cols-[1.35fr_1fr]",
      )}
    >
      {/* Placement/width flip at the same breakpoint as the parent's grid —
          otherwise the cards go w-auto while it is still a strip and collapse. */}
      <div
        className={cn(
          "w-[82%] flex-none snap-start @content-md/page:col-start-1 @content-md/page:w-auto",
          rest.length > 1 && "@content-md/page:row-span-2",
        )}
      >
        <TypedCard item={lead} variant="lead" className="h-full" />
      </div>
      {rest.map((item) => (
        <div key={`${item.type}:${item.id}`} className="w-[62%] flex-none snap-start @content-md/page:w-auto">
          <TypedCard item={item} variant={wide ? "mini" : "grid"} className="h-full" />
        </div>
      ))}
    </div>
  );
}

/** The events feed with nothing coming up: a short, warm invitation. */
function EmptyEvents({
  heading,
  labels,
}: {
  heading: string | null;
  labels: { title: string; body: string; suggest: string; all: string };
}) {
  return (
    <section className={`mx-auto px-4 @content-sm/page:px-6 @content-lg/page:px-8 ${CONTAINER_WIDTH.default} ${SECTION_SPACING_Y.md}`}>
      {heading && (
        <h2 className="mb-4 font-heading text-xl font-bold text-ccm-midnight @content-sm/page:text-2xl">
          <bdi>{heading}</bdi>
        </h2>
      )}
      <div className="relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-ccm-sky/60 bg-ccm-sky/15 p-5 @content-md/page:flex-row @content-md/page:items-center @content-md/page:justify-between @content-md/page:p-6">
        <div className="flex min-w-0 items-start gap-4">
          <span className="grid size-12 flex-none place-items-center rounded-xl bg-white text-[#3D8FA8] shadow-sm" aria-hidden>
            <CalendarPlus className="size-6" />
          </span>
          <div className="min-w-0 space-y-1">
            <p className="font-heading text-base font-semibold text-ccm-midnight">{labels.title}</p>
            <p className="max-w-prose text-sm text-ccm-midnight/75">{labels.body}</p>
          </div>
        </div>
        <div className="flex flex-none flex-wrap items-center gap-x-5 gap-y-2">
          <Link
            href="/events/suggest"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ccm-sea px-5 text-sm font-bold text-white transition-colors hover:bg-ccm-midnight"
          >
            <CalendarPlus className="size-4" aria-hidden />
            {labels.suggest}
          </Link>
          <Link
            href="/events"
            className="inline-flex min-h-11 items-center gap-1 text-sm font-bold text-ccm-sea underline-offset-2 hover:underline"
          >
            {labels.all}
            <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
