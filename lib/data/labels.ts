/**
 * The few words the data sections print themselves (2026-11-20).
 *
 * Not in the message catalog on purpose: these components also render inside
 * rich text, which client components draw outside NextIntlClientProvider —
 * the same reason components/portable-text-renderer.tsx keeps PT_LABELS.
 */
const DATA_LABELS: Record<string, { source: string }> = {
  en: { source: "Source" },
  es: { source: "Fuente" },
  fr: { source: "Source" },
  ar: { source: "المصدر" },
};

export const dataLabels = (locale: string | undefined) => DATA_LABELS[locale ?? "en"] ?? DATA_LABELS.en;
