import { activeBackend } from "@/lib/content/internal/backend";

/** Is this deployment still serving content from Sanity? Draft mode means
 *  Sanity's Presentation there, and Payload live preview otherwise. */
export function isSanityContentBackend(): boolean {
  return activeBackend() === "sanity";
}

/** Which store serves a content domain ("news", "case-studies", …) — the
 *  public face of the internal switch, for callers outside lib/content that
 *  only need to label what they rendered (e.g. the `content_viewed` event). */
export function contentBackendFor(domain: string): "sanity" | "payload" {
  return activeBackend(domain);
}
