"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import useSWR from "swr";
import { toast } from "sonner";
import { InviteMembers } from "@/components/collaboration/invite-members";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { SidebarTrigger } from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ChevronDown,
  ChevronRight,
  MoreHorizontal,
  Globe,
  Lock,
  Eye,
  LogOut,
  Archive,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigation";
import {
  setMemberRole,
  removeMember,
  leaveCollaboration,
  archiveCollaboration,
  setCollaborationVisibility,
  updateCollaboration,
} from "@/lib/actions/collaboration";
import { createDoc } from "@/lib/actions/docs";
import { docPlainText, docTitle } from "@/lib/collaboration/doc-content";
import { jsonFetcher } from "@/lib/swr";
import { useDirection } from "@/hooks/use-direction";
import type { CollaborationRole } from "@/generated/prisma";
import type { WorkspaceTab } from "@/lib/collaboration/links";
import type { ActivityItem } from "@/lib/collaboration/service";
import { WorkspaceThreads } from "./workspace-threads";
import { WorkspaceFiles } from "./workspace-files";
import { WorkspaceMedia } from "./workspace-media";
import { WorkspacePlan } from "./workspace-plan";
import { WorkspaceDocs } from "./workspace-docs";
import WorkspaceOutputs from "./workspace-outputs";
import WorkspaceHome from "./workspace-home";
import { InlineText } from "@/components/ui/inline-text";
import { CollaborationPdfDialog } from "./collaboration-pdf-dialog";
import { ConfirmDialog } from "./confirm-dialog";
import { useWorkspaceNav } from "./use-workspace-nav";
import { WorkspaceNav } from "./workspace-nav";
import { LIMITS } from "@/lib/validation/limits";

type Member = {
  userId: string;
  role: CollaborationRole;
  name: string;
  image: string | null;
  username: string | null;
};

type CollabProps = {
  id: string;
  title: string;
  description: string | null;
  visibility: "PUBLIC" | "MEMBERS";
  status: string;
  counts: { threads: number; files: number; media: number; members: number; outputs: number; docs: number };
  members: Member[];
};

type PlanStageProp = {
  id: string;
  title: string;
  tasks: {
    id: string;
    title: string;
    description: string | null;
    status: "TODO" | "IN_PROGRESS" | "DONE";
    assigneeId: string | null;
    /** "YYYY-MM-DD" or null. */
    dueDate: string | null;
    commentCount: number;
  }[];
};

type DocProp = { id: string; title: string; content: unknown; updatedAt: string };

type OutputProp = { id: string; sanityId: string; sanityType: string; title: string; status: string; slug: string | null };
type AttentionProp = {
  kind: "task" | "output" | "notification";
  id: string;
  title: string;
  detail: string | null;
  tab: string;
  href: string;
  dueDate?: string | null;
};

type Confirm = "leave" | "archive" | "visibility" | null;

export function WorkspaceShell({
  collaboration,
  myRole,
  isStaff,
  isSignedIn,
  viewerId = null,
  r2Configured,
  planStages,
  docs,
  outputs,
  activity,
  attention,
}: {
  collaboration: CollabProps;
  myRole: CollaborationRole | null;
  isStaff: boolean;
  isSignedIn: boolean;
  /** The signed-in member's user id (for "Mine" / "Assign to me"). */
  viewerId?: string | null;
  r2Configured: boolean;
  planStages: PlanStageProp[];
  docs: DocProp[];
  outputs: OutputProp[];
  activity: ActivityItem[];
  attention?: AttentionProp[];
}) {
  const t = useTranslations("collaboration");
  const td = useTranslations("docs");
  const { tab: section, focus, go, hrefFor } = useWorkspaceNav(collaboration.id);
  const [pdf, setPdf] = useState<{ fileId: string; fileName: string; url: string } | null>(null);
  const [confirm, setConfirm] = useState<Confirm>(null);
  // Editors+ (and the plan reuses collab:editPlan = EDITOR+).
  const canEdit = myRole === "OWNER" || myRole === "EDITOR";
  const isMember = myRole !== null;
  // Read-only exploration: public visitors (PUBLIC workspaces) and staff both
  // reach the shell without a membership role.
  const readOnlyVisitor = !isMember;
  const canArchive = myRole === "OWNER" || isStaff;
  const archived = collaboration.status === "ARCHIVED";

  // Optimistic local copies so inline edits show immediately.
  const [title, setTitle] = useState(collaboration.title);
  const [description, setDescription] = useState(collaboration.description ?? "");
  const [visibility, setVisibility] = useState(collaboration.visibility);

  const saveTitle = async (next: string) => {
    const prev = title;
    setTitle(next);
    const res = await updateCollaboration(collaboration.id, { title: next });
    if (!res.ok) { setTitle(prev); toast.error(res.error); }
  };
  const saveDescription = async (next: string) => {
    const prev = description;
    setDescription(next);
    const res = await updateCollaboration(collaboration.id, { description: next });
    if (!res.ok) { setDescription(prev); toast.error(res.error); }
  };

  // Docs live here (not inside the Docs view) so the side panel lists them
  // by name and stays right as they're created, renamed or deleted.
  const [docList, setDocList] = useState(() => docs.map((d) => ({ ...d, title: docTitle(d.title) })));
  const newDoc = async () => {
    const res = await createDoc(collaboration.id);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    setDocList((d) => [...d, { id: res.docId, title: "", content: { type: "doc", content: [] }, updatedAt: res.updatedAt }]);
    go("docs", { doc: res.docId });
  };

  // Same key as the panel and the Threads view: one request, shared cache.
  const { data: threadData } = useSWR<{ threads: { id: string; title: string }[] }>(
    `/api/collaborations/${collaboration.id}/threads`,
    jsonFetcher,
    { refreshInterval: 20000, revalidateOnFocus: true }
  );

  const [drawer, setDrawer] = useState(false);
  const dir = useDirection();

  const sectionLabel: Record<WorkspaceTab, string> = {
    overview: t("nav.home"),
    outputs: t("nav.outputs"),
    plan: t("nav.plan"),
    docs: t("nav.docs"),
    threads: t("nav.threads"),
    files: t("nav.files"),
    media: t("nav.media"),
    members: t("nav.members"),
  };
  const openItem =
    section === "docs" && focus.doc
      ? (() => {
          const d = docList.find((x) => x.id === focus.doc);
          return d?.title || (d && docPlainText(d.content, 60)) || td("untitled");
        })()
      : section === "threads" && focus.thread
        ? threadData?.threads.find((th) => th.id === focus.thread)?.title ?? null
        : null;

  const shownMembers = collaboration.members.slice(0, 4);
  const hasMenu = isMember || canArchive;

  const navPanel = (onNavigate?: () => void) => (
    <WorkspaceNav
      collaborationId={collaboration.id}
      title={title}
      visibility={visibility}
      section={section}
      focus={focus}
      hrefFor={hrefFor}
      go={go}
      docs={docList}
      members={collaboration.members}
      memberCount={collaboration.counts.members}
      attentionCount={attention?.length ?? 0}
      viewerId={viewerId}
      canEdit={canEdit && !archived}
      canPost={(canEdit || myRole === "COMMENTER") && !archived}
      canInvite={myRole === "OWNER" && !archived}
      onNewDoc={newDoc}
      onNavigate={onNavigate}
    />
  );

  return (
    // data-workspace-shell hides the site's own top bar (layout.tsx): this
    // page brings its own, with the menu button in it.
    <div data-workspace-shell className="flex min-h-svh">
      <aside className="sticky top-0 hidden h-[calc(100svh-0.5rem)] w-64 shrink-0 border-e bg-muted/30 lg:block">
        {navPanel()}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-12 shrink-0 items-center gap-2 border-b bg-background/90 px-3 backdrop-blur supports-[backdrop-filter]:bg-background/75 md:px-4">
          <SidebarTrigger className="-ms-1" />
          <Separator orientation="vertical" className="h-4" />

          {/* Phones and tablets: where you are, and the panel in a drawer. */}
          <button
            type="button"
            onClick={() => setDrawer(true)}
            aria-haspopup="dialog"
            aria-label={t("nav.openPanel")}
            className="flex min-h-9 min-w-0 items-center gap-1.5 rounded-md px-2 text-sm font-medium text-ccm-midnight hover:bg-muted lg:hidden"
          >
            <span className="truncate">
              <bdi>{openItem ?? sectionLabel[section]}</bdi>
            </span>
            <ChevronDown className="size-4 shrink-0 text-muted-foreground" aria-hidden />
          </button>

          {/* Wide screens: the place, as a trail. */}
          <p className="hidden min-w-0 items-center gap-1.5 text-sm lg:flex">
            {openItem ? (
              <>
                <Link
                  href={hrefFor(section)}
                  scroll={false}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                    e.preventDefault();
                    go(section);
                  }}
                  className="shrink-0 text-muted-foreground hover:text-foreground"
                >
                  {sectionLabel[section]}
                </Link>
                <ChevronRight className="size-3.5 shrink-0 text-muted-foreground rtl:-scale-x-100" aria-hidden />
                <span className="truncate font-medium text-ccm-midnight">
                  <bdi>{openItem}</bdi>
                </span>
              </>
            ) : (
              <span className="truncate font-medium text-ccm-midnight">{sectionLabel[section]}</span>
            )}
          </p>

          <div className="ms-auto flex shrink-0 items-center gap-1.5">
            <Link
              href={hrefFor("members")}
              onClick={(e) => { e.preventDefault(); go("members"); }}
              className="hidden items-center -space-x-2 sm:flex rtl:space-x-reverse"
              aria-label={t("membersCount", { count: collaboration.counts.members })}
            >
              {shownMembers.map((m) => (
                <Avatar key={m.userId} className="size-7 border-2 border-background">
                  {m.image && <AvatarImage src={m.image} alt="" />}
                  <AvatarFallback className="text-[10px]">{m.name.slice(0, 1)}</AvatarFallback>
                </Avatar>
              ))}
              {collaboration.counts.members > shownMembers.length && (
                <span className="grid size-7 place-items-center rounded-full border-2 border-background bg-muted text-[10px] font-semibold">
                  +{collaboration.counts.members - shownMembers.length}
                </span>
              )}
            </Link>
            {myRole === "OWNER" && !archived && (
              <Button size="sm" variant="outline" className="h-8" onClick={() => go("members")}>
                {t("invitePeople")}
              </Button>
            )}
            {hasMenu && (
              <DropdownMenu dir={dir}>
                <DropdownMenuTrigger asChild>
                  <Button size="icon" variant="ghost" className="size-8" aria-label={t("workspaceActions")}>
                    <MoreHorizontal className="size-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem asChild>
                    <Link href={`/collaborations/${collaboration.id}?view=public`}>
                      <Eye className="me-2 size-4" aria-hidden /> {t("viewPublicPage")}
                    </Link>
                  </DropdownMenuItem>
                  {myRole === "OWNER" && (
                    <DropdownMenuItem onSelect={() => setConfirm("visibility")}>
                      {visibility === "PUBLIC" ? <Lock className="me-2 size-4" aria-hidden /> : <Globe className="me-2 size-4" aria-hidden />}
                      {t(visibility === "PUBLIC" ? "makePrivate" : "makePublic")}
                    </DropdownMenuItem>
                  )}
                  {(isMember && myRole !== "OWNER") || (canArchive && !archived) ? <DropdownMenuSeparator /> : null}
                  {isMember && myRole !== "OWNER" && (
                    <DropdownMenuItem onSelect={() => setConfirm("leave")} className="text-destructive focus:text-destructive">
                      <LogOut className="me-2 size-4" aria-hidden /> {t("leaveWorkspace")}
                    </DropdownMenuItem>
                  )}
                  {canArchive && !archived && (
                    <DropdownMenuItem onSelect={() => setConfirm("archive")} className="text-destructive focus:text-destructive">
                      <Archive className="me-2 size-4" aria-hidden /> {t("archiveWorkspace")}
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </header>

        {(readOnlyVisitor || archived) && (
          <p className="border-b bg-muted/50 px-4 py-2 text-sm text-muted-foreground md:px-8">
            {archived ? t("archivedNotice") : t("readOnlyNotice")}{" "}
            {readOnlyVisitor && !archived && (
              <Link href={`/collaborations/${collaboration.id}?view=public`} className="text-ccm-sea underline-offset-2 hover:underline">
                {t("readOnlyJoinLink")}
              </Link>
            )}
          </p>
        )}

        <div
          className={cn(
            "mx-auto w-full min-w-0 flex-1 px-4 py-6 md:px-8 md:py-8",
            section === "docs" && focus.doc ? "max-w-[90rem]" : "max-w-6xl"
          )}
        >
          {section === "overview" && (
            <section className="space-y-6">
              <header className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <InlineText maxLength={LIMITS.collaboration.title}
                    value={title}
                    onCommit={saveTitle}
                    canEdit={canEdit}
                    as="h1"
                    placeholder={t("untitledWorkspace")}
                    className="min-w-0 font-heading text-3xl font-bold text-ccm-midnight"
                    inputClassName="font-heading text-3xl font-bold text-ccm-midnight"
                  />
                  <Badge variant={visibility === "PUBLIC" ? "secondary" : "outline"} className="shrink-0">
                    <span className="inline-flex items-center gap-1">
                      {visibility === "PUBLIC" ? <Globe className="size-3" aria-hidden /> : <Lock className="size-3" aria-hidden />}
                      {t(visibility === "PUBLIC" ? "public" : "members")}
                    </span>
                  </Badge>
                  {archived && <Badge variant="outline" className="shrink-0">{t("archivedBadge")}</Badge>}
                </div>
                {(canEdit || description) && (
                  <InlineText maxLength={LIMITS.collaboration.description}
                    value={description}
                    onCommit={saveDescription}
                    canEdit={canEdit}
                    as="p"
                    multiline
                    placeholder={t("addDescription")}
                    className="block max-w-3xl text-base font-normal text-muted-foreground"
                  />
                )}
              </header>
              <WorkspaceHome
                collaborationId={collaboration.id}
                outputs={outputs}
                planStages={planStages}
                activity={activity}
                memberCount={collaboration.counts.members}
                attention={attention}
                canEdit={canEdit}
                hrefFor={hrefFor}
                onNavigate={go}
              />
            </section>
          )}

          {section === "outputs" && (
            <WorkspaceOutputs outputs={outputs} collaborationId={collaboration.id} canEdit={canEdit} />
          )}

          {section === "plan" && (
            <WorkspacePlan
              collaborationId={collaboration.id}
              initialStages={planStages}
              canEdit={canEdit}
              canComment={(canEdit || myRole === "COMMENTER") && !archived}
              members={collaboration.members.map((m) => ({ userId: m.userId, name: m.name, image: m.image, username: m.username }))}
              viewerId={viewerId}
              openTaskId={focus.task ?? null}
              focusMessageId={focus.msg ?? null}
              onOpenTask={(taskId) => go("plan", taskId ? { task: taskId } : {}, { replace: !taskId })}
            />
          )}

          {section === "docs" && (
            <WorkspaceDocs
              collaborationId={collaboration.id}
              docs={docList}
              setDocs={setDocList}
              onNewDoc={newDoc}
              canEdit={canEdit}
              canComment={isMember && myRole !== "VIEWER"}
              members={collaboration.members.map((m) => ({ id: m.userId, label: m.name, image: m.image, username: m.username }))}
              openDocId={focus.doc ?? null}
              onOpenDoc={(docId, opts) => go("docs", docId ? { doc: docId } : {}, opts)}
            />
          )}

          {section === "threads" && (
            <WorkspaceThreads
              collaborationId={collaboration.id}
              myRole={myRole}
              isSignedIn={isSignedIn}
              viewerId={viewerId}
              members={collaboration.members.map((m) => ({ userId: m.userId, name: m.name, image: m.image, username: m.username }))}
              openThreadId={focus.thread ?? null}
              openMessageId={focus.msg ?? null}
              onOpenThread={(threadId) => go("threads", threadId ? { thread: threadId } : {})}
            />
          )}

          {section === "files" &&
            (r2Configured ? (
              <WorkspaceFiles
                collaborationId={collaboration.id}
                myRole={myRole}
                viewerId={viewerId}
                members={collaboration.members.map((m) => ({ userId: m.userId, name: m.name }))}
                focusFileId={focus.file ?? null}
                onOpenPdf={(f) => f.url && setPdf({ fileId: f.id, fileName: f.fileName, url: f.url })}
              />
            ) : (
              <section className="rounded-lg border border-dashed p-8 text-center">
                <p className="text-muted-foreground">{t("storageNotConfigured")}</p>
              </section>
            ))}

          {section === "media" && (
            <WorkspaceMedia collaborationId={collaboration.id} myRole={myRole} isSignedIn={isSignedIn} />
          )}

          {section === "members" && (
            <MembersSection
              collaborationId={collaboration.id}
              members={collaboration.members}
              canManage={myRole === "OWNER"}
            />
          )}
        </div>
      </div>

      <Sheet open={drawer} onOpenChange={setDrawer}>
        <SheetContent side={dir === "rtl" ? "right" : "left"} className="w-[85vw] max-w-xs gap-0 p-0 lg:hidden">
          <SheetTitle className="sr-only">{t("nav.sections")}</SheetTitle>
          {navPanel(() => setDrawer(false))}
        </SheetContent>
      </Sheet>

      {pdf && (
        <CollaborationPdfDialog
          open={!!pdf}
          onOpenChange={(o) => !o && setPdf(null)}
          fileId={pdf.fileId}
          fileName={pdf.fileName}
          url={pdf.url}
          canAnnotate={myRole === "COMMENTER" || myRole === "EDITOR" || myRole === "OWNER"}
          canModerate={myRole === "EDITOR" || myRole === "OWNER"}
          viewer={(() => {
            const me = viewerId ? collaboration.members.find((m) => m.userId === viewerId) : undefined;
            return me ? { id: me.userId, name: me.name } : null;
          })()}
          isSignedIn={isSignedIn}
        />
      )}

      <ConfirmDialog
        open={confirm === "visibility"}
        onOpenChange={(o) => !o && setConfirm(null)}
        title={t(visibility === "PUBLIC" ? "makePrivate" : "makePublic")}
        body={t(visibility === "PUBLIC" ? "makePrivateBody" : "makePublicBody")}
        confirmLabel={t(visibility === "PUBLIC" ? "makePrivate" : "makePublic")}
        destructive={false}
        onConfirm={async () => {
          const next = visibility === "PUBLIC" ? "MEMBERS" : "PUBLIC";
          const res = await setCollaborationVisibility(collaboration.id, next);
          if (!res.ok) toast.error(res.error);
          else {
            setVisibility(next);
            toast.success(t(next === "PUBLIC" ? "nowPublic" : "nowPrivate"));
          }
        }}
      />
      <ConfirmDialog
        open={confirm === "leave"}
        onOpenChange={(o) => !o && setConfirm(null)}
        title={t("leaveTitle", { title })}
        body={t("leaveBody")}
        confirmLabel={t("leaveWorkspace")}
        onConfirm={async () => {
          const res = await leaveCollaboration(collaboration.id);
          if (!res.ok) toast.error(res.error);
          else window.location.assign("/collaborations");
        }}
      />
      <ConfirmDialog
        open={confirm === "archive"}
        onOpenChange={(o) => !o && setConfirm(null)}
        title={t("archiveTitle", { title })}
        body={t("archiveBody")}
        confirmLabel={t("archiveWorkspace")}
        onConfirm={async () => {
          const res = await archiveCollaboration(collaboration.id);
          if (!res.ok) toast.error(res.error);
          else {
            toast.success(t("archived"));
            window.location.reload();
          }
        }}
      />
    </div>
  );
}

function MembersSection({
  collaborationId,
  members,
  canManage,
}: {
  collaborationId: string;
  members: Member[];
  canManage: boolean;
}) {
  const t = useTranslations("collaboration");
  const roles: CollaborationRole[] = ["OWNER", "EDITOR", "COMMENTER", "VIEWER"];

  const [removing, setRemoving] = useState<Member | null>(null);
  const [gone, setGone] = useState<Set<string>>(new Set());

  const change = async (userId: string, role: CollaborationRole) => {
    const res = await setMemberRole(collaborationId, userId, role);
    if (!res.ok) toast.error(res.error);
    else toast.success(t("roleUpdated"));
  };

  return (
    <section className="space-y-3">
      {canManage && (
        <InviteMembers collaborationId={collaborationId} existingIds={members.map((m) => m.userId)} />
      )}
      {members.filter((m) => !gone.has(m.userId)).map((m) => (
        <div key={m.userId} className="flex items-center gap-3 rounded-lg border p-3">
          <Avatar className="size-9">
            {m.image && <AvatarImage src={m.image} alt="" />}
            <AvatarFallback>{m.name.slice(0, 1)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">
              {m.username ? (
                <Link href={`/profiles/${m.username}`} className="hover:underline">
                  <bdi>{m.name}</bdi>
                </Link>
              ) : (
                <bdi>{m.name}</bdi>
              )}
            </p>
            <p className="truncate text-xs text-muted-foreground">{t(`roleHint.${m.role}`)}</p>
          </div>
          {canManage ? (
            <Select defaultValue={m.role} onValueChange={(v) => change(m.userId, v as CollaborationRole)}>
              <SelectTrigger className="w-36" aria-label={t("roleFor", { name: m.name })}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {roles.map((r) => (
                  <SelectItem key={r} value={r}>
                    {t(`role.${r}`)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ) : (
            <Badge variant="outline">{t(`role.${m.role}`)}</Badge>
          )}
          {canManage && (
            <Button variant="ghost" size="sm" className="min-h-8 shrink-0" onClick={() => setRemoving(m)}>
              {t("removeMember")}
            </Button>
          )}
        </div>
      ))}
      <ConfirmDialog
        open={!!removing}
        onOpenChange={(o) => !o && setRemoving(null)}
        title={t("removeTitle", { name: removing?.name ?? "" })}
        body={t("removeBody")}
        confirmLabel={t("removeMember")}
        onConfirm={async () => {
          if (!removing) return;
          const res = await removeMember(collaborationId, removing.userId);
          if (!res.ok) toast.error(res.error);
          else {
            setGone((g) => new Set(g).add(removing.userId));
            toast.success(t("memberRemoved"));
          }
        }}
      />
    </section>
  );
}
