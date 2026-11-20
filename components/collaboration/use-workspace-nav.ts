"use client";

import { useCallback } from "react";
import { useSearchParams } from "next/navigation";
import {
  parseWorkspaceFocus,
  parseWorkspaceTab,
  workspaceHref,
  type WorkspaceFocus,
  type WorkspaceTab,
} from "@/lib/collaboration/links";

/**
 * The workspace's place lives in the URL (?tab=docs&doc=…), not in component
 * state: reloads keep it, links share it, notifications land on it, and the
 * back button walks it. Navigation is a history push — no server round trip.
 */
export function useWorkspaceNav(collaborationId: string) {
  const searchParams = useSearchParams();
  const tab = parseWorkspaceTab(searchParams.get("tab"));
  const focus = parseWorkspaceFocus(new URLSearchParams(searchParams.toString()));

  /** Locale-less href (for <Link>), keeping a read-only visitor's ?view=. */
  const hrefFor = useCallback(
    (nextTab: WorkspaceTab, nextFocus: WorkspaceFocus = {}) => {
      const href = workspaceHref(collaborationId, nextTab, nextFocus);
      const view = searchParams.get("view");
      if (!view) return href;
      return `${href}${href.includes("?") ? "&" : "?"}view=${encodeURIComponent(view)}`;
    },
    [collaborationId, searchParams]
  );

  const go = useCallback(
    (nextTab: WorkspaceTab, nextFocus: WorkspaceFocus = {}, opts: { replace?: boolean } = {}) => {
      const url = new URL(window.location.href);
      const target = new URL(hrefFor(nextTab, nextFocus), url.origin);
      url.search = target.search;
      if (url.toString() === window.location.href) return;
      window.history[opts.replace ? "replaceState" : "pushState"](null, "", url.toString());
    },
    [hrefFor]
  );

  return { tab, focus, go, hrefFor };
}
