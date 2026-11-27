import "server-only";
import { prisma, safeQuery } from "@/lib/prisma";
import { workspaceHref, type WorkspaceTab } from "@/lib/collaboration/links";
import { parseStructuredSnippet } from "./structured";

/**
 * Where a notification should take you. Workspace notifications used to have
 * no link at all — "X assigned you a task" left you to find the workspace,
 * the tab and the task yourself. Resolved server-side in one batch per entity
 * kind, so the feed stays a dumb renderer.
 */

type LinkableRow = {
  type: string;
  entityType: string | null;
  entityId: string | null;
  snippet: string | null;
};

/** Which workspace tab a workspace-level notification belongs on. Pure. */
export function tabForWorkspaceNotification(type: string): WorkspaceTab {
  switch (type) {
    case "TASK_ASSIGNED":
    case "TASK_DUE":
    case "TASK_COMMENT":
    case "MENTION": // task-note mentions are the only "collaboration" mentions
      return "plan";
    case "OUTPUT_STATUS":
      return "outputs";
    case "MEMBER_JOINED":
      return "members";
    default:
      return "overview";
  }
}

/** Same-shape href for each row (null = nowhere sensible to go). */
export async function resolveNotificationHrefs(rows: LinkableRow[]): Promise<(string | null)[]> {
  const idsOf = (entityType: string) =>
    [...new Set(rows.filter((r) => r.entityType === entityType && r.entityId).map((r) => r.entityId!))];

  const threadIds = idsOf("collaborationThread");
  const directDocIds = idsOf("collaborationDoc");
  const taskIds = idsOf("task");
  const commentIds = idsOf("comment");

  // Comments → their target (a workspace thread / doc / file, or public content).
  const commentsR = commentIds.length
    ? await safeQuery(() =>
        prisma.comment.findMany({
          where: { id: { in: commentIds } },
          select: { id: true, targetType: true, targetId: true },
        })
      )
    : null;
  const comments = commentsR?.success ? commentsR.data : [];
  const commentById = new Map(comments.map((c) => [c.id, c]));
  const targetIds = (t: string) => comments.filter((c) => c.targetType === t).map((c) => c.targetId);

  const allThreadIds = [...new Set([...threadIds, ...targetIds("collaborationThread")])];
  const docIds = [...new Set([...directDocIds, ...targetIds("collaborationDoc")])];
  const fileIds = targetIds("collaborationFile");
  const allTaskIds = [...new Set([...taskIds, ...targetIds("collaborationTask")])];

  const [threadsR, docsR, filesR, tasksR] = await Promise.all([
    allThreadIds.length
      ? safeQuery(() =>
          prisma.collaborationThread.findMany({
            where: { id: { in: allThreadIds } },
            select: { id: true, collaborationId: true },
          })
        )
      : null,
    docIds.length
      ? safeQuery(() =>
          prisma.collaborationDoc.findMany({
            where: { id: { in: docIds } },
            select: { id: true, collaborationId: true },
          })
        )
      : null,
    fileIds.length
      ? safeQuery(() =>
          prisma.collaborationFile.findMany({
            where: { id: { in: fileIds } },
            select: { id: true, collaborationId: true },
          })
        )
      : null,
    allTaskIds.length
      ? safeQuery(() =>
          prisma.task.findMany({
            where: { id: { in: allTaskIds } },
            select: { id: true, stage: { select: { plan: { select: { collaborationId: true } } } } },
          })
        )
      : null,
  ]);
  const collabOf = (r: typeof threadsR) =>
    new Map((r?.success ? r.data : []).map((x) => [x.id, x.collaborationId]));
  const threadCollab = collabOf(threadsR);
  const docCollab = collabOf(docsR);
  const fileCollab = collabOf(filesR);
  const taskCollab = new Map(
    (tasksR?.success ? tasksR.data : []).map((x) => [x.id, x.stage.plan.collaborationId])
  );

  return rows.map((n) => {
    if (!n.entityId) return n.entityType === "contribution" ? "/dashboard/submissions" : null;
    switch (n.entityType) {
      case "collaboration": {
        // Removed from the workspace: there's nothing for you to open.
        if (parseStructuredSnippet(n.snippet)?.k === "removedFromWorkspace") return null;
        return workspaceHref(n.entityId, tabForWorkspaceNotification(n.type));
      }
      case "collaborationThread": {
        const c = threadCollab.get(n.entityId);
        return c ? workspaceHref(c, "threads", { thread: n.entityId }) : null;
      }
      case "task": {
        const c = taskCollab.get(n.entityId);
        return c ? workspaceHref(c, "plan", { task: n.entityId }) : null;
      }
      case "collaborationDoc": {
        const c = docCollab.get(n.entityId);
        return c ? workspaceHref(c, "docs", { doc: n.entityId }) : null;
      }
      case "comment": {
        const comment = commentById.get(n.entityId);
        if (!comment) return null;
        if (comment.targetType === "collaborationThread") {
          const c = threadCollab.get(comment.targetId);
          return c ? workspaceHref(c, "threads", { thread: comment.targetId, msg: n.entityId }) : null;
        }
        if (comment.targetType === "collaborationDoc") {
          const c = docCollab.get(comment.targetId);
          return c ? workspaceHref(c, "docs", { doc: comment.targetId }) : null;
        }
        if (comment.targetType === "collaborationFile") {
          const c = fileCollab.get(comment.targetId);
          return c ? workspaceHref(c, "files", { file: comment.targetId }) : null;
        }
        if (comment.targetType === "collaborationTask") {
          const c = taskCollab.get(comment.targetId);
          return c ? workspaceHref(c, "plan", { task: comment.targetId }) : null;
        }
        return null;
      }
      case "event":
        return `/events/${n.entityId}`;
      case "contribution":
        return "/dashboard/submissions";
      default:
        return null;
    }
  });
}
