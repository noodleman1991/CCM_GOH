"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { getPostHog } from "@/lib/analytics/client";
import { track } from "@/lib/analytics/events";
import { contentKindForPath, unlocalizedPath } from "@/lib/analytics/content-kind";

/**
 * Manual `$pageview` for the App Router (Slice 11). Separate from the provider
 * because `useSearchParams()` must sit under a Suspense boundary.
 *
 * The locale prefix is stripped so /en/news and /ar/news roll up together
 * (`locale` is already a super property), and the query string is reduced to
 * a boolean: /search?q= carries what a member typed.
 *
 * Also hosts the one document-level listener for `external_link_clicked`: it
 * mounts only after consent + init, like the pageview, and sends the host
 * alone — a full outbound URL can carry tokens or a person's own links.
 */
export function PostHogPageview() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const ph = getPostHog();
    if (!ph || !pathname) return;
    ph.capture("$pageview", {
      $current_url: `${window.location.origin}${pathname}`,
      path_unlocalized: unlocalizedPath(pathname),
      has_query: searchParams.size > 0,
    });
  }, [pathname, searchParams]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.type === "auxclick" && e.button !== 1) return; // right-click opens a menu, not the link
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      let url: URL;
      try {
        url = new URL(a.href, window.location.href);
      } catch {
        return;
      }
      if (!/^https?:$/.test(url.protocol) || url.host === window.location.host) return;
      void track("external_link_clicked", {
        host: url.host,
        from_kind: contentKindForPath(unlocalizedPath(window.location.pathname)),
      });
    };
    // Capture phase + auxclick: middle-clicks and links that stop propagation still count.
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, []);

  return null;
}
