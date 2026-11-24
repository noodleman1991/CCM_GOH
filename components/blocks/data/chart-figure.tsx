import { MoveHorizontal } from "lucide-react";
import SectionContainer, { type SectionPadding } from "@/components/ui/section-container";
import { dataLabels } from "@/lib/data/labels";
import { cn } from "@/lib/utils";

interface ChartFigureProps {
  /** Sanitized SVG from the hub's chart engine (lib/story-blocks). */
  svg?: string | null;
  alt?: string | null;
  caption?: string | null;
  source?: string | null;
  sourceUrl?: string | null;
  locale?: string;
  padding?: SectionPadding | null;
  /** Inside rich text: no section frame. */
  embedded?: boolean;
}

/**
 * The editorial chart frame: the chart (which carries its own title and
 * unit), then caption and source — what makes a chart citable rather than a
 * floating picture. The chart is always drawn left to right, Arabic pages
 * included: its axes and labels are laid out that way.
 */
export default function ChartFigure({ svg, alt, caption, source, sourceUrl, locale = "en", padding, embedded = false }: ChartFigureProps) {
  if (!svg) return null;
  const labels = dataLabels(locale);
  const figure = (
    <figure className="rounded-2xl border border-border p-4 sm:p-6">
      {/*
        The chart is drawn 640 wide. As a section, on a phone it keeps 520 so
        its labels stay readable, slides sideways, and says so — up to where
        520 fits (a 600px page). Inside rich text it shrinks to fit, as
        members' charts always have (2026-11-22).
      */}
      <div className="overflow-x-auto" dir="ltr" tabIndex={0}>
        <div
          className={cn(
            "[&_svg]:mx-auto [&_svg]:h-auto [&_svg]:w-full [&_svg]:max-w-[640px]",
            !embedded && "[&_svg]:min-w-[520px] @content-md/page:[&_svg]:min-w-0",
          )}
          {...(alt ? { role: "img", "aria-label": alt } : {})}
          // Safe: produced by our own chart engine and sanitized (lib/story-blocks/sanitize-svg.ts).
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      </div>
      {!embedded && (
        <p className="mt-2 flex items-center justify-center gap-1.5 text-[13px] text-muted-foreground @min-[37.5rem]/page:hidden">
          <MoveHorizontal aria-hidden className="size-4 shrink-0" />
          {labels.swipeChart}
        </p>
      )}
      {(caption || source) && (
        <figcaption className="mt-4 flex flex-wrap gap-x-5 gap-y-1 border-t border-border pt-3 text-start text-[13px] leading-relaxed text-muted-foreground">
          {caption && <span>{caption}</span>}
          {source && (
            <span>
              <span className="font-bold text-foreground/80">{labels.source}: </span>
              {sourceUrl ? (
                <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="text-ccm-sea underline underline-offset-2">
                  <bdi>{source}</bdi>
                </a>
              ) : (
                <bdi>{source}</bdi>
              )}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
  if (embedded) return <div className="my-10">{figure}</div>;
  return (
    <SectionContainer padding={padding}>
      {/* Starts on the page's edge like the text and sections around it. */}
      <div className="max-w-4xl">{figure}</div>
    </SectionContainer>
  );
}
