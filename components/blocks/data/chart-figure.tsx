import SectionContainer, { type SectionPadding } from "@/components/ui/section-container";
import { dataLabels } from "@/lib/data/labels";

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
  const figure = (
    <figure className="rounded-2xl border border-border p-4 sm:p-6">
      {/* The chart is drawn 640 wide; on a phone it keeps 520 so its labels stay readable, and slides sideways. */}
      <div className="overflow-x-auto" dir="ltr" tabIndex={0}>
        <div
          className="[&_svg]:mx-auto [&_svg]:h-auto [&_svg]:w-full [&_svg]:min-w-[520px] [&_svg]:max-w-[640px] @content-md/page:[&_svg]:min-w-0"
          {...(alt ? { role: "img", "aria-label": alt } : {})}
          // Safe: produced by our own chart engine and sanitized (lib/story-blocks/sanitize-svg.ts).
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      </div>
      {(caption || source) && (
        <figcaption className="mt-4 flex flex-wrap gap-x-5 gap-y-1 border-t border-border pt-3 text-start text-[13px] leading-relaxed text-muted-foreground">
          {caption && <span>{caption}</span>}
          {source && (
            <span>
              <span className="font-bold text-foreground/80">{dataLabels(locale).source}: </span>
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
      <div className="mx-auto max-w-4xl px-4 @content-sm/page:px-6 @content-lg/page:px-8">{figure}</div>
    </SectionContainer>
  );
}
