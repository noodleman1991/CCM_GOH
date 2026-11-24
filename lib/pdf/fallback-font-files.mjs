// The PDF engine's fallback fonts we serve ourselves: one list read by both
// the install step that copies them (scripts/vendor/copy-pdfium.mjs) and the
// viewer that asks for them (lib/pdf/fallback-fonts.ts).
// `package` is the @embedpdf font package (a dependency of @embedpdf/engines)
// the file is copied from.

export const PDF_FONTS_PATH = "/vendor/pdf-fonts";

export const FALLBACK_FONT_FILES = {
  arabic: [
    { package: "@embedpdf/fonts-arabic", file: "NotoNaskhArabic-Regular.ttf", weight: 400 },
    { package: "@embedpdf/fonts-arabic", file: "NotoNaskhArabic-Bold.ttf", weight: 700 },
  ],
  hebrew: [
    { package: "@embedpdf/fonts-hebrew", file: "NotoSansHebrew-Regular.ttf", weight: 400 },
    { package: "@embedpdf/fonts-hebrew", file: "NotoSansHebrew-Bold.ttf", weight: 700 },
  ],
  latin: [
    { package: "@embedpdf/fonts-latin", file: "NotoSans-Regular.ttf", weight: 400 },
    { package: "@embedpdf/fonts-latin", file: "NotoSans-Italic.ttf", weight: 400, italic: true },
    { package: "@embedpdf/fonts-latin", file: "NotoSans-Bold.ttf", weight: 700 },
    { package: "@embedpdf/fonts-latin", file: "NotoSans-BoldItalic.ttf", weight: 700, italic: true },
  ],
};
