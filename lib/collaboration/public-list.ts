import "server-only";
import { Prisma, prisma, safeQuery } from "@/lib/prisma";
import { getActor } from "@/lib/authz";

export type PublicProjectCard = {
  id: string;
  title: string;
  description: string | null;
  memberCount: number;
  leadName: string | null;
  isMember: boolean;
};

/** Public, active projects for the Collaborate → Projects tab (§4.6).
 *  isMember is computed for the signed-in actor so the card CTA can route
 *  members straight into the workspace; anonymous readers get false. */
export async function getPublicProjects(): Promise<PublicProjectCard[]> {
  const actor = await getActor().catch(() => null);
  const r = await safeQuery(() =>
    prisma.collaboration.findMany({
      where: { visibility: "PUBLIC", status: "ACTIVE" },
      orderBy: { updatedAt: "desc" },
      take: 60,
      select: {
        id: true,
        title: true,
        description: true,
        createdBy: { select: { firstName: true, lastName: true, username: true } },
        _count: { select: { members: true } },
        members: actor ? { where: { userId: actor.id }, select: { userId: true } } : undefined,
      },
    })
  );
  if (!r.success) return [];
  return r.data.map((c) => ({
    id: c.id,
    title: c.title,
    description: c.description,
    memberCount: c._count.members,
    leadName:
      [c.createdBy?.firstName, c.createdBy?.lastName].filter(Boolean).join(" ") ||
      c.createdBy?.username ||
      null,
    isMember: Array.isArray(c.members) && c.members.length > 0,
  }));
}

export type MyWorkspaceCard = {
  id: string;
  title: string;
  /** Latest change anywhere in the workspace: docs, tasks, threads, files. */
  activeAt: Date;
  memberCount: number;
  /** Tasks not done yet across the workspace's plan. */
  openTasks: number;
};

/** The signed-in member's most recently active workspaces, for the
 *  "Your workspaces" strip at the top of Collaborate. The workspace row's own
 *  updatedAt only moves when its title or settings change, so activity is
 *  read from what's inside it. Archived ones are left out; anonymous readers
 *  and failures get an empty list. */
export async function getMyRecentWorkspaces(take = 3): Promise<MyWorkspaceCard[]> {
  const actor = await getActor().catch(() => null);
  if (!actor) return [];
  const r = await safeQuery(() =>
    prisma.$queryRaw<MyWorkspaceCard[]>(Prisma.sql`
      SELECT c.id, c.title,
        GREATEST(
          c."updatedAt",
          (SELECT max(d."updatedAt") FROM "CollaborationDoc" d WHERE d."collaborationId" = c.id),
          (SELECT max(th."updatedAt") FROM "CollaborationThread" th WHERE th."collaborationId" = c.id),
          (SELECT max(f."createdAt") FROM "CollaborationFile" f WHERE f."collaborationId" = c.id),
          (SELECT max(t."updatedAt") FROM "Task" t JOIN "PlanStage" s ON s.id = t."stageId"
             JOIN "Plan" p ON p.id = s."planId" WHERE p."collaborationId" = c.id)
        ) AS "activeAt",
        (SELECT count(*)::int FROM "CollaborationMember" m WHERE m."collaborationId" = c.id) AS "memberCount",
        (SELECT count(*)::int FROM "Task" t JOIN "PlanStage" s ON s.id = t."stageId"
           JOIN "Plan" p ON p.id = s."planId" WHERE p."collaborationId" = c.id AND t.status <> 'DONE') AS "openTasks"
      FROM "Collaboration" c
      WHERE c.status <> 'ARCHIVED'
        AND EXISTS (SELECT 1 FROM "CollaborationMember" m WHERE m."collaborationId" = c.id AND m."userId" = ${actor.id})
      ORDER BY "activeAt" DESC
      LIMIT ${take}`)
  );
  return r.success ? r.data : [];
}
