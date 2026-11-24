export declare const PDF_FONTS_PATH: "/vendor/pdf-fonts";

export interface FallbackFontFile {
  package: string;
  file: string;
  weight: number;
  italic?: boolean;
}

export declare const FALLBACK_FONT_FILES: {
  arabic: FallbackFontFile[];
  hebrew: FallbackFontFile[];
  latin: FallbackFontFile[];
};
