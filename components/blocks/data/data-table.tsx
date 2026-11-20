import SectionContainer, { type SectionPadding } from "@/components/ui/section-container";
import { formatCell, highlightIndex, parseTable } from "@/lib/data/table";
import { heading as headingScale } from "@/lib/design-tokens";
import { cn } from "@/lib/utils";
import { dataLabels } from "@/lib/data/labels";

interface DataTableProps {
  data?: string | null;
  heading?: string | null;
  highlight?: string | null;
  firstColumnLabels?: boolean | null;
  caption?: string | null;
  source?: string | null;
  sourceUrl?: string | null;
  padding?: SectionPadding | null;
  locale?: string;
  /** Inside rich text: no section frame, the article supplies the spacing. */
  embedded?: boolean;
}

/**
 * A table pasted from a spreadsheet, as an editorial table: numbers in the
 * reader's language and lined up at the end, one column or row picked out in
 * amber, the row names kept in view while the table scrolls sideways on a
 * phone, and its source underneath.
 */
export default function DataTable({
  data,
  heading,
  highlight,
  firstColumnLabels = true,
  caption,
  source,
  sourceUrl,
  padding,
  locale = "en",
  embedded = false,
}: DataTableProps) {
  const table = parseTable(data ?? "");
  if (table.header.length === 0) return null;
  const { column, row } = highlightIndex(table, highlight);
  const labels = firstColumnLabels !== false;

  // A first column of row names ("2019", "SSA") is never treated as a number (review fix 2026-11-21).
  const isNumber = (c: number) => table.numeric[c] && !(c === 0 && labels);
  const cellClass = (c: number, r: number | null) =>
    cn(
      "px-3 py-2.5 align-top",
      isNumber(c) ? "text-end tabular-nums whitespace-nowrap" : "text-start",
      c === 0 && labels && "sticky start-0 z-[1] bg-background font-semibold text-ccm-midnight",
      c === column && "bg-amber-50 font-semibold text-ccm-midnight",
      r !== null && r === row && "bg-amber-50 font-semibold text-ccm-midnight",
    );

  const figure = (
    <figure className="min-w-0">
      {heading && <h2 className={cn("mb-4 font-heading font-bold text-ccm-midnight text-balance", headingScale("md"))}>{heading}</h2>}
      <div className="overflow-x-auto rounded-xl border border-ccm-midnight/10" tabIndex={0} role="region" aria-label={heading || caption || undefined}>
        <table className="w-full border-collapse text-sm @content-md/page:text-base">
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead>
            <tr className="border-b-2 border-ccm-midnight/15">
              {table.header.map((name, c) => (
                <th
                  key={c}
                  scope="col"
                  data-highlight={c === column ? "column" : undefined}
                  className={cn(
                    cellClass(c, null),
                    "font-heading text-xs font-bold uppercase tracking-wide text-ccm-sea",
                    c === 0 && labels && "text-ccm-sea",
                    c === column && "border-t-[3px] border-t-amber-500 text-ccm-midnight",
                  )}
                >
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((cells, r) => (
              <tr key={r} className={cn("border-b border-ccm-midnight/10 last:border-b-0", r === row && "shadow-[inset_3px_0_0_0_theme(colors.amber.500)] rtl:shadow-[inset_-3px_0_0_0_theme(colors.amber.500)]")}>
                {cells.map((value, c) => {
                  const marked = c === column ? "column" : r === row && c === 0 ? "row" : undefined;
                  const content = <bdi>{formatCell(value, isNumber(c), locale)}</bdi>;
                  return c === 0 && labels ? (
                    <th key={c} scope="row" data-highlight={marked} className={cellClass(c, r)}>
                      {content}
                    </th>
                  ) : (
                    <td key={c} data-highlight={marked} className={cellClass(c, r)}>
                      {content}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {(caption || source) && (
        <figcaption className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-start text-[13px] leading-relaxed text-muted-foreground">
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

  if (embedded) return <div className="my-8">{figure}</div>;
  return (
    <SectionContainer padding={padding}>
      <div className="mx-auto max-w-5xl px-4 @content-sm/page:px-6 @content-lg/page:px-8">{figure}</div>
    </SectionContainer>
  );
}
