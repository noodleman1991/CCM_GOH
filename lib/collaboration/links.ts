/**
 * Workspace deep links. Every place in a workspace — a tab, an open doc, a
 * thread, a task, a file — has a URL, so reloads keep your place, links can
 * be shared, and notifications land exactly where the thing happened.
 *
 * Pure module: safe for client and server.
 */

export const WORKSPACE_TABS = [
  "overview",
  "outputs",
  "plan",
  "docs",
  "threads",
  "files",
  "media",
  "members",
] as const;

export type WorkspaceTab = (typeof WORKSPACE_TABS)[number];

const TAB_SET = new Set<string>(WORKSPACE_TABS);

export function parseWorkspaceTab(value: unknown): WorkspaceTab {
  return typeof value === "string" && TAB_SET.has(value) ? (value as WorkspaceTab) : "overview";
}

/** The item a tab has open (doc / thread / task / file), keyed by its param.
 *  `msg` points at one message inside the open thread. */
export type WorkspaceFocus = { doc?: string; thread?: string; task?: string; file?: string; msg?: string };

export function workspaceHref(
  collaborationId: string,
  tab: WorkspaceTab = "overview",
  focus: WorkspaceFocus = {}
): string {
  const params = new URLSearchParams();
  if (tab !== "overview") params.set("tab", tab);
  for (const key of ["doc", "thread", "task", "file", "msg"] as const) {
    const v = focus[key];
    if (v) params.set(key, v);
  }
  const qs = params.toString();
  return `/collaborations/${collaborationId}${qs ? `?${qs}` : ""}`;
}

/** Read the focus params a workspace URL carries (string | string[] tolerant). */
export function parseWorkspaceFocus(
  sp: Record<string, string | string[] | undefined> | URLSearchParams
): WorkspaceFocus {
  const get = (k: string): string | undefined => {
    if (sp instanceof URLSearchParams) return sp.get(k) ?? undefined;
    const v = sp[k];
    return Array.isArray(v) ? v[0] : v;
  };
  const focus: WorkspaceFocus = {};
  for (const key of ["doc", "thread", "task", "file", "msg"] as const) {
    const v = get(key);
    if (v && /^[A-Za-z0-9_-]{1,64}$/.test(v)) focus[key] = v;
  }
  return focus;
}
