import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { ArrowUpRight, MapPin, Play } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { mixHex } from "@/lib/mix-hex";
import { TYPE_STYLE, type TypedCardItem } from "@/lib/cards/type-style";
import { caseStudyMapSrc } from "@/lib/maps/case-study-map";

/**
 * Task 13: the ONE card language (approved mock v3). Every content type keeps
 * a fixed identity — colour, eyebrow, signature element — and recomposes into
 * three densities:
 *   grid — cover strip + body (Atlas panel, region sections)
 *   row  — signature element leads, meta column trails (search results)
 *   mini — bento cell (homepage strips)
 *   lead — bento's tall editorial pick (cover + dek)
 *
 * Server-renderable (no hooks beyond next-intl); pass a fully-adapted
 * TypedCardItem — adapters live next to each surface.
 */
export type TypedCardVariant = "grid" | "row" | "mini" | "lead";

const CASE_STUDY_PATH = "/research-and-action/case-studies/";

export function TypedCard({
  item,
  variant = "grid",
  evenCovers = false,
  className,
}: {
  item: TypedCardItem;
  variant?: TypedCardVariant;
  /** Grid cards in a row where some have a picture: every card keeps the
   *  picture's shape, so the row lines up instead of one card ending short. */
  evenCovers?: boolean;
  className?: string;
}) {
  const t = useTranslations("typedCards");
  const locale = useLocale();
  const style = TYPE_STYLE[item.type];

  const eyebrow = (
    <span
      className="flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.12em]"
      style={{ color: style.color }}
    >
      <span className="size-2 rounded-full" style={{ background: style.color }} aria-hidden />
      {t(`type.${style.labelKey}`)}
    </span>
  );

  const title = (
    <span className={cn(item.quote && "before:me-0.5 before:content-['“'] after:ms-0.5 after:content-['”']")}>
      <bdi>{item.title || t("untitled")}</bdi>
      {item.external && (
        <>
          <ArrowUpRight className="ms-0.5 inline size-3.5 align-text-top rtl:-scale-x-100" style={{ color: style.color }} aria-hidden />
          <span className="sr-only"> {t("newTab")}</span>
        </>
      )}
    </span>
  );
  // Another site's page (an outside event) opens in its own tab.
  const newTab = item.external ? { target: "_blank", rel: "noopener" } : {};

  // A case study without a picture of its own shows its place on the map.
  const caseStudySlug =
    item.type === "caseStudy" && item.href.startsWith(CASE_STUDY_PATH) ? item.href.slice(CASE_STUDY_PATH.length) : null;
  const image = item.image || (caseStudySlug ? caseStudyMapSrc(locale, caseStudySlug) : null);

  // Cover: real image, else the type-tinted blob placeholder.
  const cover = (h: string) => (
    <div className={cn("relative overflow-hidden", h)} style={blobStyle(style.color)}>
      {image && (
        <Image
          src={image}
          alt=""
          fill
          sizes="(max-width: 640px) 90vw, 320px"
          className="object-cover"
          placeholder={item.imageLqip ? "blur" : undefined}
          blurDataURL={item.imageLqip ?? undefined}
        />
      )}
      {item.type === "livedExperience" && (
        <span className="absolute inset-0 m-auto grid size-9 place-items-center rounded-full bg-white/90 shadow" aria-hidden>
          <Play className="size-4 fill-ccm-midnight text-ccm-midnight" />
        </span>
      )}
      {item.isNew && (
        <span className="absolute start-3 top-2.5 rounded-full bg-ccm-amber px-2 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wider text-white">
          {t("new")}
        </span>
      )}
    </div>
  );

  const placeLine = item.place && (
    <span className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
      <MapPin className="size-3.5 flex-none" style={{ color: style.color }} aria-hidden />
      <bdi className="truncate">{item.place}</bdi>
    </span>
  );

  const docChips = item.docs && item.docs.length > 0 && (
    <span className="mt-2 flex flex-wrap gap-1.5">
      {item.docs.slice(0, 3).map((d) => (
        <span key={d} className="rounded-md border bg-background px-2 py-0.5 text-[11px] font-bold">
          {d}
        </span>
      ))}
      {item.docs.length > 3 && (
        <span className="rounded-md border bg-background px-2 py-0.5 text-[11px] font-bold">+{item.docs.length - 3}</span>
      )}
    </span>
  );

  const dateTile = item.event?.startAt && <DateTile iso={item.event.startAt} color={style.color} locale={locale} />;

  const avatar = item.person && (
    <span
      className="grid size-10 flex-none place-items-center overflow-hidden rounded-full font-heading text-sm font-extrabold text-white"
      style={{ background: `linear-gradient(135deg, ${TYPE_STYLE.person.color}, ${TYPE_STYLE.caseStudy.color})` }}
    >
      {item.person.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={item.person.image} alt="" className="size-full object-cover" />
      ) : (
        item.person.initials
      )}
    </span>
  );

  /* ── row (search results) ─────────────────────────────── */
  if (variant === "row") {
    const lead =
      item.type === "event" && dateTile ? (
        dateTile
      ) : item.type === "person" ? (
        avatar
      ) : item.type === "caseStudy" ? (
        <span className="grid w-6 flex-none place-items-center pt-1">
          <MapPin className="size-4" style={{ color: style.color }} aria-hidden />
        </span>
      ) : (
        <span className="relative block w-[88px] flex-none overflow-hidden rounded-lg aspect-video">{cover("h-full w-full")}</span>
      );
    return (
      <Link
        href={item.href}
        {...newTab}
        className={cn("flex items-center gap-3.5 rounded-xl bg-card p-3.5 shadow-sm transition-shadow hover:shadow-md", className)}
      >
        {lead}
        <span className="min-w-0 flex-1">
          {eyebrow}
          <span className="mt-0.5 block truncate font-heading text-[15px] font-semibold leading-snug">{title}</span>
          {(item.meta || item.place) && (
            <span className="block truncate text-xs text-muted-foreground">
              <bdi>{item.meta ?? item.place}</bdi>
            </span>
          )}
        </span>
        {item.date && (
          <span className="flex-none text-[11.5px] text-muted-foreground">{shortDate(item.date, locale)}</span>
        )}
      </Link>
    );
  }

  /* ── mini (bento cell) ────────────────────────────────── */
  if (variant === "mini") {
    return (
      <Link
        href={item.href}
        {...newTab}
        className={cn("flex flex-col overflow-hidden rounded-xl bg-card shadow-sm transition-shadow hover:shadow-md", className)}
      >
        {item.type === "livedExperience" && cover("aspect-video flex-none")}
        <span className="flex flex-1 flex-col gap-1 px-4 py-3">
          {item.type === "event" && dateTile ? (
            <span className="flex items-center gap-2.5">
              {dateTile}
              {eyebrow}
            </span>
          ) : (
            eyebrow
          )}
          <span className="font-heading text-[13.5px] font-semibold leading-snug line-clamp-3" title={item.title || undefined}>{title}</span>
          {docChips ||
            (item.meta || item.place ? (
              <span className="truncate text-[11.5px] text-muted-foreground">
                <bdi>{item.meta ?? item.place}</bdi>
              </span>
            ) : null)}
        </span>
      </Link>
    );
  }

  /* ── lead (bento editorial pick) ──────────────────────── */
  if (variant === "lead") {
    return (
      <Link
        href={item.href}
        {...newTab}
        className={cn("flex flex-col overflow-hidden rounded-2xl bg-card shadow-sm transition-shadow hover:shadow-md", className)}
      >
        {cover("aspect-[16/8] flex-none")}
        <span className="flex flex-1 flex-col gap-1.5 p-5">
          {eyebrow}
          <span className="font-heading text-lg font-semibold leading-snug text-balance">{title}</span>
          {item.excerpt && <span className="text-[13.5px] leading-relaxed text-muted-foreground line-clamp-3">{item.excerpt}</span>}
          <span className="mt-auto pt-2">{placeLine || (item.meta && <span className="text-xs text-muted-foreground"><bdi>{item.meta}</bdi></span>)}</span>
        </span>
      </Link>
    );
  }

  /* ── grid (default: Atlas panel, region sections) ─────── */
  return (
    <Link
      href={item.href}
      {...newTab}
      className={cn("flex flex-col overflow-hidden rounded-2xl bg-card shadow-sm transition-shadow hover:shadow-md", className)}
    >
      {/* No picture: a short banner, unless the cards around it have pictures. */}
      {cover(evenCovers || image || item.type === "livedExperience" ? "aspect-video flex-none" : "aspect-[16/5] flex-none")}
      <span className="flex flex-1 flex-col gap-1 px-4 pb-4 pt-3">
        {item.type === "event" && dateTile ? (
          <span className="flex items-center gap-2.5">
            {dateTile}
            {eyebrow}
          </span>
        ) : item.type === "person" ? (
          <span className="flex items-center gap-2.5">
            {avatar}
            {eyebrow}
          </span>
        ) : (
          eyebrow
        )}
        <span className="font-heading text-[15px] font-semibold leading-snug line-clamp-3 min-h-[3lh]" title={item.title || undefined}>{title}</span>
        {placeLine}
        {docChips}
        {!item.place && !item.docs?.length && (item.meta || item.date) && (
          <span className="truncate text-xs text-muted-foreground">
            <bdi>{item.meta ?? shortDate(item.date!, locale)}</bdi>
          </span>
        )}
      </span>
    </Link>
  );
}

function DateTile({ iso, color, locale }: { iso: string; color: string; locale: string }) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return (
    <span className="flex-none rounded-lg border bg-muted/40 px-2.5 py-1 text-center leading-tight" aria-hidden>
      <span className="block text-[9px] font-extrabold uppercase tracking-widest" style={{ color }}>
        {d.toLocaleDateString(locale, { month: "short" })}
      </span>
      <span className="block font-heading text-[17px] font-bold tabular-nums">
        {d.toLocaleDateString(locale, { day: "numeric" })}
      </span>
    </span>
  );
}

/** Type-tinted blob placeholder (the hub's illustration language, CSS-only).
 *
 * Colours are mixed HERE, not with CSS color-mix(): an inline style has no
 * fallback, and on iPhones whose Safari predates color-mix (iOS < 16.2) the
 * whole `background` declaration was dropped — every cover painted as an empty
 * white box (the "cards are blank on my phone" report, 2026-11-18). */
function blobStyle(color: string): React.CSSProperties {
  return {
    background: [
      `radial-gradient(90px 70px at 78% 18%, rgba(144, 224, 244, 0.45), transparent 70%)`,
      `radial-gradient(140px 110px at 12% 88%, rgba(155, 198, 218, 0.55), transparent 72%)`,
      `linear-gradient(125deg, ${mixHex(color, "#06213f", 0.88)}, #0B3160)`,
    ].join(", "),
  };
}

function shortDate(iso: string, locale: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" });
}
