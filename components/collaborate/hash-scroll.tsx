"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

/**
 * Scrolls to the URL's #anchor once the content it names is on screen.
 * The Collaborate paths link to sections inside tab panels
 * (`?tab=projects#start-something`); a panel only mounts when its tab is
 * chosen, so neither the browser nor the router finds the anchor on its own.
 * Runs on load and whenever the query (the tab) changes.
 */
export function HashScroll() {
  const searchParams = useSearchParams();
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, [searchParams]);
  return null;
}
