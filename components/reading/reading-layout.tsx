import type { ComponentProps, ReactNode } from "react";
import { ReaderToc } from "@/components/reader/reader-toc";
import type { TocItem } from "@/lib/portable-text-headings";
import { cn } from "@/lib/utils";

/** Reading width: about 70 characters a line at the article's text size. */
const COLUMN = "max-w-[44rem]";
/** The column plus the outline beside it, on wide screens. */
const WITH_OUTLINE = "max-w-[44rem] xl:max-w-[60rem]";
/** The report layout: text and its "At a glance" sidebar. */
const REPORT = "max-w-[54rem]";

/**
 * The frame of a reading page (a case study, a story, a research output).
 * Header, pictures, text and the closing notes share one column of reading
 * width, so every block starts on the same edge. A piece with two headings or
 * more gets the reader's "On this page" outline beside it on wide screens.
 *
 * `after` is what follows the piece (related reading, the discussion): the
 * same column, below the outline rather than beside it. `wide` is the report
 * layout, which brings its own "At a glance" sidebar.
 */
export function ReadingLayout({
  toc = [],
  wide = false,
  after,
  className,
  children,
  ...props
}: ComponentProps<"div"> & { toc?: TocItem[]; wide?: boolean; after?: ReactNode }) {
  const outline = !wide && toc.length >= 2;
  const frame = wide ? REPORT : outline ? WITH_OUTLINE : COLUMN;
  return (
    <div {...props} className={cn("px-4 py-8 sm:px-6 lg:px-8", className)}>
      <div
        className={cn(
          "mx-auto",
          frame,
          outline && "xl:grid xl:grid-cols-[minmax(0,44rem)_13rem] xl:justify-between xl:gap-x-12"
        )}
      >
        <div className="min-w-0 space-y-8">{children}</div>
        {outline && <ReaderToc items={toc} />}
      </div>
      {after && (
        <div className={cn("mx-auto mt-12", frame)}>
          <div className={cn("space-y-8", outline && "xl:max-w-[44rem]")}>{after}</div>
        </div>
      )}
    </div>
  );
}
