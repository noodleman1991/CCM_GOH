import "server-only";
import { resolveCommentTarget } from "@/lib/content/discovery";
import { prisma, safeQuery } from "@/lib/prisma";
import type { CommentTargetType } from "@/generated/prisma";
import { isWorkspaceCommentTarget, type WorkspaceCommentTarget } from "@/lib/comments/types";

/**
 * Validate at WRITE time that a comment target exists AND is publicly
 * commentable, re-asserting the public predicate (e.g. caseStudy must be
 * `status == "approved"`). This guards against the ISR staleness window and a
 * client aiming the polymorphic targetId at an arbitrary document.
 *
 * Sanity-backed targets are checked via a targeted existence GROQ; Postgres
 * targets (collaboration threads/files) are checked in the DB.
 *
 * Results are cached briefly in-process to blunt repeated lookups from the same
 * target (and to limit Sanity load from anonymous traffic). Rate limiting must
 * run BEFORE calling this.
 */

type CacheEntry = { ok: boolean; at: number };
const cache = new Map<string, CacheEntry>();
const TTL_MS = 30_000;

/** How to find each workspace target's row and its workspace. A task has no
 *  collaborationId of its own — it reaches its workspace through its stage
 *  and plan — so each kind carries its own lookup. Ids are bound parameters;
 *  the SQL text is fixed per kind. */
const WORKSPACE_TARGET_SQL: Record<WorkspaceCommentTarget, string> = {
  collaborationThread: `SELECT "collaborationId" FROM "CollaborationThread" WHERE "id" = $1 LIMIT 1`,
  collaborationFile: `SELECT "collaborationId" FROM "CollaborationFile" WHERE "id" = $1 LIMIT 1`,
  collaborationDoc: `SELECT "collaborationId" FROM "CollaborationDoc" WHERE "id" = $1 LIMIT 1`,
  collaborationTask: `SELECT p."collaborationId" FROM "Task" t
    JOIN "PlanStage" s ON s."id" = t."stageId"
    JOIN "Plan" p ON p."id" = s."planId"
    WHERE t."id" = $1 LIMIT 1`,
};

export async function isCommentTargetValid(
  targetType: CommentTargetType,
  targetId: string
): Promise<boolean> {
  const cacheKey = `${targetType}:${targetId}`;
  const hit = cache.get(cacheKey);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.ok;

  let ok = false;

  if (isWorkspaceCommentTarget(targetType)) {
    // Existence only: the membership check at the call site gates access.
    ok = (await collaborationIdForTarget(targetType, targetId)) !== null;
  } else {
    // Sanity-backed target types (caseStudy/newsPost/livedExperience/
    // researchOutput/event) — resolveCommentTarget re-asserts the public
    // predicate and degrades to null on failure, so no try/catch needed here.
    ok = (await resolveCommentTarget(targetType, targetId)) !== null;
  }

  cache.set(cacheKey, { ok, at: Date.now() });
  return ok;
}

/** Resolve the parent collaboration id for a workspace target (for authz). */
export async function collaborationIdForTarget(
  targetType: WorkspaceCommentTarget,
  targetId: string
): Promise<string | null> {
  const sql = WORKSPACE_TARGET_SQL[targetType];
  const r = await safeQuery(async () => {
    try {
      const rows = await prisma.$queryRawUnsafe<{ collaborationId: string }[]>(sql, targetId);
      return rows[0]?.collaborationId ?? null;
    } catch {
      return null;
    }
  });
  return r.success ? r.data : null;
}
