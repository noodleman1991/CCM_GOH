/**
 * A member's photo, or null when what's stored is a stand-in rather than a
 * picture of them. Most members never added a photo, and sign-up filled the
 * field with a generic silhouette (Gravatar's "mystery person", Clerk's
 * default avatar). Shown as-is, a page of people becomes a wall of identical
 * grey heads; treated as "no photo", each gets their initials instead.
 */

/** Gravatar asked for its built-in "mystery person" with no account behind it. */
function isGravatarStandIn(url: URL): boolean {
  if (!/(^|\.)gravatar\.com$/.test(url.hostname)) return false;
  const hash = url.pathname.replace(/^\/avatar\/?/, "");
  return hash === "" || url.searchParams.get("f") === "y" || url.searchParams.get("forcedefault") === "y";
}

/** Clerk's generated default: the path is base64 JSON that starts `{"type":"default"`. */
function isClerkDefault(url: URL): boolean {
  return /(^|\.)clerk\.(com|dev)$/.test(url.hostname) && url.pathname.startsWith("/eyJ0eXBlIjoiZGVmYXVsdC");
}

export function isStandInPhoto(src: string | null | undefined): boolean {
  if (!src) return false;
  try {
    const url = new URL(src);
    return isGravatarStandIn(url) || isClerkDefault(url);
  } catch {
    return false;
  }
}

/** The photo to show, or null for none (show initials). */
export function personPhoto(src: string | null | undefined): string | null {
  return src && !isStandInPhoto(src) ? src : null;
}
