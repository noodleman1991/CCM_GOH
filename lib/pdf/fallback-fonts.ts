import { FontCharset } from "@embedpdf/models";
import type { FontFallbackConfig } from "@embedpdf/engines";
import { FALLBACK_FONT_FILES, PDF_FONTS_PATH } from "./fallback-font-files.mjs";

/**
 * Fonts the PDF engine borrows when a PDF names a font it didn't embed.
 *
 * EmbedPDF fetches these from cdn.jsdelivr.net by default, which the site's
 * CSP (rightly) blocks, so text in such PDFs drew as blanks. We serve our own
 * copies (scripts/vendor/copy-pdfium.mjs puts them in public/vendor/pdf-fonts)
 * for the scripts the hub's readers and writers use: Arabic, Hebrew and the
 * Latin family's Cyrillic, Greek and Vietnamese. Chinese, Japanese and Korean
 * are left out on purpose: 30–40 MB each for PDFs we've never been sent.
 *
 * `origin` is required because the engine runs in a worker started from a
 * blob: URL, where a path alone doesn't resolve.
 */
export function pdfFallbackFonts(origin: string): FontFallbackConfig {
  const variants = (family: keyof typeof FALLBACK_FONT_FILES) =>
    FALLBACK_FONT_FILES[family].map(({ file, weight, italic }) => ({
      url: `${origin}${PDF_FONTS_PATH}/${file}`,
      weight,
      italic: italic ?? false,
    }));
  const latin = variants("latin");
  return {
    fonts: {
      [FontCharset.ARABIC]: variants("arabic"),
      [FontCharset.HEBREW]: variants("hebrew"),
      [FontCharset.CYRILLIC]: latin,
      [FontCharset.GREEK]: latin,
      [FontCharset.VIETNAMESE]: latin,
    },
  };
}
