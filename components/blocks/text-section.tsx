import type { PortableTextBlock } from "@portabletext/types";
import SectionContainer, { type SectionPadding } from "@/components/ui/section-container";
import PortableTextRenderer from "@/components/portable-text-renderer";
import { isRTL } from "@/i18n/i18n-helpers";

interface TextSectionProps {
  body?: PortableTextBlock[] | null;
  width?: "reading" | "wide" | null;
  padding?: SectionPadding | null;
  locale?: string;
}

/**
 * Writing from the full editor, at reading width (or wide), in the site's
 * reading style. It starts on the page's edge like every other section (the
 * page title, a row of numbers, a list of cards), keeping its reading width,
 * so a page has one edge to follow rather than a column floating in the middle.
 */
export default function TextSection({ body, width = "reading", padding, locale = "en" }: TextSectionProps) {
  if (!body || body.length === 0) return null;
  return (
    <SectionContainer padding={padding}>
      <div className={width === "wide" ? "max-w-5xl" : "max-w-prose"}>
        <div className="text-base leading-relaxed @content-md/page:text-lg">
          <PortableTextRenderer value={body} locale={locale} isRTL={isRTL(locale)} />
        </div>
      </div>
    </SectionContainer>
  );
}
