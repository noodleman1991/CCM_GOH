/** A research output document as the cards and the documents switcher see it. */
export interface VersionLike {
  kind?: string | null;
  lang?: string | null;
  label?: string | null;
}

/** The language's own name in the reader's language ("English", "anglais", "الإنجليزية"); the code when the browser or server can't name it. */
export function languageName(code: string, locale: string): string {
  try {
    return new Intl.DisplayNames([locale], { type: "language" }).of(code) ?? code.toUpperCase();
  } catch {
    return code.toUpperCase();
  }
}

/**
 * What a reader calls one of an output's documents: the editor's own label
 * when there is one, otherwise its kind and language in words ("Full report ·
 * English"), never the stored values ("full · EN"). `kindName` returns the
 * kind in the reader's language, or null for a kind it doesn't know (shown
 * capitalised as stored).
 */
export function versionLabel(version: VersionLike, kindName: (kind: string) => string | null, locale: string): string {
  if (version.label?.trim()) return version.label.trim();
  const kind = version.kind ? (kindName(version.kind) ?? version.kind.charAt(0).toUpperCase() + version.kind.slice(1)) : null;
  const lang = version.lang ? languageName(version.lang, locale) : null;
  return [kind, lang].filter(Boolean).join(" · ");
}
