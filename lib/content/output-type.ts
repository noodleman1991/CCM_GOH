/**
 * A research output's type in the reader's language (2026-11-22). The names
 * are the ones the submission form already shows (researchOutputSubmission.types);
 * a type without one reads as plain words, "policy-brief" → "Policy brief".
 * Pure.
 */
export function outputTypeLabel(type: string, translate: (key: string) => string | null): string {
  const named = translate(type);
  if (named) return named;
  const words = type.replace(/-/g, " ").trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}
