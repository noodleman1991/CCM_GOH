import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { after } from "next/server";
import { redirect } from "@/i18n/navigation";
import { getCollaborationAccessFor } from "@/lib/collaboration/access-server";
import { auth } from "@clerk/nextjs/server";
import { getTranslations, getLocale } from "next-intl/server";
import { getCollaboration, getPlan, getDocs, getOutputs, refreshOutputStatuses, getActivity, getTaskCommentCounts } from "@/lib/collaboration/service";
import { toDueDay } from "@/lib/collaboration/due";
import { getActor, isStaff } from "@/lib/authz";
import { r2Configured } from "@/lib/r2";
import { WorkspaceShell } from "@/components/collaboration/workspace-shell";
import { getWorkspaceAttention } from "@/lib/collaboration/attention";
import { WorkspaceSidebarCollapse } from "@/components/collaboration/workspace-sidebar-collapse";
import { canShowPublicProject } from "@/lib/collaboration/public-access";
import { getPublicProject } from "@/lib/collaboration/public";
import { ProjectPublicPage } from "@/components/collaboration/project-public-page";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}): Promise<Metadata> {
  const { locale, id } = await params;
  const collab = await getCollaboration(id);
  if (collab?.title) return { title: collab.title };
  // Fall back to the generic workspaces label when missing/unauthorized.
  const t = await getTranslations({ locale, namespace: "collaboration" });
  return { title: t("pageTitle") };
}

export default async function CollaborationDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const locale = await getLocale();
  const { id } = await params;
  const sp = await searchParams;
  const forcePublic = sp?.view === "public";

  // We intentionally do NOT redirect non-members of a private workspace here:
  // they receive the gated public page (title + "This is a private workspace" +
  // Request to join) rendered by ProjectPublicPage below. The public projection
  // exposes only public-safe fields, so this does not leak private content.
  // (Members/staff still fall through to the full workspace shell.)

  const [collab, { userId }, actor] = await Promise.all([getCollaboration(id), auth(), getActor()]);
  if (!collab) notFound();

  // Membership comes from the members already loaded with the workspace.
  const myRole = userId ? (collab.members.find((m) => m.userId === userId)?.role ?? null) : null;
  // Workspaces closed to this viewer (Settings → Collaboration) — but anyone
  // already in this workspace can always open it (spec C7).
  if (!myRole && !(await getCollaborationAccessFor(actor)).workspaces.see) redirect({ href: "/", locale });

  // Non-members (and non-staff) get the PUBLIC project page, not the workspace shell.
  // Members/staff can also preview the public page via ?view=public.
  //
  // PUBLIC workspaces additionally allow anyone to EXPLORE the workspace
  // read-only via ?view=workspace (the public page links there). This aligns
  // the UI with the authz model, where `collab:read`/`collab:readFiles` are
  // already granted to everyone on PUBLIC — the shell renders with
  // myRole=null, so every editing affordance is off.
  const publicReadOnly =
    sp?.view === "workspace" && collab.visibility === "PUBLIC" && myRole === null;
  if (
    forcePublic ||
    (canShowPublicProject({ membershipRole: myRole, isStaff: isStaff(actor) }) && !publicReadOnly)
  ) {
    const publicProject = await getPublicProject(id);
    if (!publicProject) notFound();
    const viewerIsMember = myRole !== null;
    return (
      <ProjectPublicPage project={publicProject} isSignedIn={!!userId} isMember={viewerIsMember} />
    );
  }

  // Everything the shell needs, in one parallel round. The output-status
  // refresh (a live content read + notification fan-out) runs after the
  // response — the page renders from the cached-read outputs below.
  const [plan, docsRows, outputs, activity] = await Promise.all([
    getPlan(id),
    getDocs(id),
    getOutputs(id),
    getActivity(id),
  ]);
  after(() => refreshOutputStatuses(id));
  const attention = await getWorkspaceAttention(id, actor?.id ?? null, outputs);

  const commentCounts = await getTaskCommentCounts(plan?.stages.flatMap((s) => s.tasks.map((t) => t.id)) ?? []);
  const planStages =
    plan?.stages.map((s) => ({
      id: s.id,
      title: s.title,
      tasks: s.tasks.map((t) => ({
        id: t.id,
        title: t.title,
        description: t.description,
        status: t.status,
        assigneeId: t.assignee?.id ?? null,
        dueDate: toDueDay(t.dueDate),
        commentCount: commentCounts.get(t.id) ?? 0,
      })),
    })) ?? [];

  const docs = docsRows.map((d) => ({
    id: d.id,
    title: d.title,
    content: d.content,
    updatedAt: d.updatedAt.toISOString(),
  }));

  return (
    <>
      <WorkspaceSidebarCollapse />
      <WorkspaceShell
      collaboration={{
        id: collab.id,
        title: collab.title,
        description: collab.description,
        visibility: collab.visibility,
        status: collab.status,
        counts: collab._count,
        members: collab.members.map((m) => ({
          userId: m.userId,
          role: m.role,
          name:
            [m.user.firstName, m.user.lastName].filter(Boolean).join(" ") || m.user.username || "Member",
          image: m.user.image,
          username: m.user.username,
        })),
      }}
      myRole={myRole}
      isStaff={isStaff(actor)}
      isSignedIn={!!userId}
      viewerId={actor?.id ?? null}
      r2Configured={r2Configured()}
      planStages={planStages}
      docs={docs}
      outputs={outputs}
      activity={activity}
      attention={attention}
      />
    </>
  );
}
