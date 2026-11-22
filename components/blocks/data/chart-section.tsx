import ChartFigure from "@/components/blocks/data/chart-figure";
import type { SectionPadding } from "@/components/ui/section-container";
import type { ChartSectionSettings } from "@/lib/data/chart-section";

interface ChartSectionProps {
  /** What the editor set: the pasted data, kind of chart, series to highlight… */
  chart?: ChartSectionSettings | null;
  alt?: string | null;
  caption?: string | null;
  source?: string | null;
  sourceUrl?: string | null;
  padding?: SectionPadding | null;
  locale?: string;
}

/**
 * The Chart section, drawn as the page renders (2026-11-22). The chart engine
 * sanitizes with jsdom, a large module, so it is imported here, only on
 * pages that show a chart, rather than wherever page sections are read.
 */
export default async function ChartSection({ chart, alt, caption, source, sourceUrl, padding, locale = "en" }: ChartSectionProps) {
  const { chartSectionSvg } = await import("@/lib/data/chart-section");
  const svg = chartSectionSvg(chart ?? {});
  if (!svg) return null;
  return <ChartFigure svg={svg} alt={alt} caption={caption} source={source} sourceUrl={sourceUrl} padding={padding} locale={locale} />;
}
