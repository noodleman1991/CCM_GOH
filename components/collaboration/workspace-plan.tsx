"use client";

import { useEffect, useRef, useState, useTransition, type ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { toast } from "sonner";
import {
  Plus,
  Circle,
  CircleDot,
  CheckCircle2,
  GripVertical,
  ListTodo,
  MoreHorizontal,
  ArrowLeft,
  ArrowRight,
  Trash2,
  AlignLeft,
  Link2,
  UserRound,
  CalendarDays,
  MessageSquare,
} from "lucide-react";
import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  TouchSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  useDroppable,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { SortableContext, useSortable, verticalListSortingStrategy, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { InlineText } from "@/components/ui/inline-text";
import { cn } from "@/lib/utils";
import { useDirection } from "@/hooks/use-direction";
import { workspaceHref } from "@/lib/collaboration/links";
import { LIMITS } from "@/lib/validation/limits";
import {
  addStage,
  addTask,
  setTaskStatus,
  deleteTask,
  renameStage,
  renameTask,
  deleteStage,
  reorderTasks,
  reorderStages,
  assignTask,
  setTaskDescription,
  setTaskDueDate,
} from "@/lib/actions/plans";
import { useBrowserTimeZone } from "@/components/events/local-when";
import { addDays, dueState, formatDueDay, todayIn, type DueState } from "@/lib/collaboration/due";
import { WorkspaceEmptyState } from "./workspace-empty-state";
import { ConfirmDialog } from "./confirm-dialog";
import { ThreadChat } from "./thread-chat";

type TaskStatus = "TODO" | "IN_PROGRESS" | "DONE";
type Task = {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  assigneeId: string | null;
  /** A calendar day, "YYYY-MM-DD", or null. */
  dueDate: string | null;
  commentCount: number;
};
type Stage = { id: string; title: string; tasks: Task[] };
type Member = { userId: string; name: string; image?: string | null; username?: string | null };

/** Today on the viewer's own calendar — null until the browser says its zone
 *  (the server can't know it), so the first paint shows plain dates. */
function useToday(): string | null {
  const zone = useBrowserTimeZone();
  return zone ? todayIn(zone) : null;
}

const DUE_TONE: Record<DueState, string> = {
  overdue: "bg-destructive/10 font-medium text-destructive",
  today: "bg-ccm-amber/15 font-medium text-ccm-midnight",
  tomorrow: "bg-ccm-amber/15 font-medium text-ccm-midnight",
  soon: "text-muted-foreground",
  later: "text-muted-foreground",
};

const STATUSES: TaskStatus[] = ["TODO", "IN_PROGRESS", "DONE"];
const STATUS_ICON = { TODO: Circle, IN_PROGRESS: CircleDot, DONE: CheckCircle2 } as const;
const STATUS_TONE = {
  TODO: "text-muted-foreground",
  IN_PROGRESS: "text-ccm-amber",
  DONE: "text-ccm-sea",
} as const;
// Plain inputs use named caps; InlineText sites pass LIMITS.collaboration.*
// directly (limits-parity counts them).
const NOTES_MAX = LIMITS.collaboration.taskDescription;
const TASK_TITLE_MAX = LIMITS.collaboration.task;
const STAGE_TITLE_MAX = LIMITS.collaboration.stage;

/**
 * The workspace plan: stages are the steps of the project, tasks move between
 * them. Cards stay calm (title, done circle, when it's due, who's on it, how
 * many comments); everything else — notes, the date, the conversation — lives
 * in the task panel, which has its own link (?tab=plan&task=…).
 * Editors drag by the handle, so tapping a card opens it and the board still
 * scrolls on phones. Viewers see the same board read-only.
 */
export function WorkspacePlan({
  collaborationId,
  initialStages,
  canEdit,
  canComment = false,
  members = [],
  viewerId = null,
  openTaskId = null,
  focusMessageId = null,
  onOpenTask,
}: {
  collaborationId: string;
  initialStages: Stage[];
  canEdit: boolean;
  /** May post task comments (commenters too, not just editors). */
  canComment?: boolean;
  members?: Member[];
  viewerId?: string | null;
  /** ?task=… — the task whose panel is open. */
  openTaskId?: string | null;
  /** ?msg=… — a comment in that task to scroll to. */
  focusMessageId?: string | null;
  onOpenTask?: (taskId: string | null) => void;
}) {
  const t = useTranslations("plan");
  const today = useToday();
  const [stages, setStages] = useState<Stage[]>(initialStages);
  const [filter, setFilter] = useState<"all" | "mine">("all");
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [addingStage, setAddingStage] = useState(false);
  const [confirmStage, setConfirmStage] = useState<Stage | null>(null);
  const [, startTransition] = useTransition();
  const isMember = !!viewerId && members.some((m) => m.userId === viewerId);

  const allTasks = stages.flatMap((s) => s.tasks);
  const doneCount = allTasks.filter((tk) => tk.status === "DONE").length;
  const mineCount = viewerId ? allTasks.filter((tk) => tk.assigneeId === viewerId && tk.status !== "DONE").length : 0;
  const locatedStage = openTaskId ? stages.find((s) => s.tasks.some((tk) => tk.id === openTaskId)) : undefined;
  const located = locatedStage
    ? { stage: locatedStage, task: locatedStage.tasks.find((tk) => tk.id === openTaskId)! }
    : null;

  // ── State helpers ─────────────────────────────────────────────────────────
  const patchTask = (taskId: string, patch: Partial<Task>) =>
    setStages((s) => s.map((st) => ({ ...st, tasks: st.tasks.map((tk) => (tk.id === taskId ? { ...tk, ...patch } : tk)) })));

  /** Optimistic update with rollback on failure. */
  const optimistic = (apply: () => void, run: () => Promise<{ ok: boolean; error?: string }>) => {
    const prev = stages;
    apply();
    startTransition(async () => {
      const res = await run();
      if (!res.ok) {
        setStages(prev);
        toast.error(res.error ?? t("saveFailed"));
      }
    });
  };

  // ── Stages ────────────────────────────────────────────────────────────────
  const onAddStage = async (title: string) => {
    const res = await addStage(collaborationId, title);
    if (!res.ok) {
      toast.error(res.error);
      return false;
    }
    setStages((s) => [...s, { id: res.stageId, title, tasks: [] }]);
    return true;
  };

  const onRenameStage = async (stageId: string, title: string) => {
    const res = await renameStage(collaborationId, stageId, title);
    if (!res.ok) toast.error(res.error);
    else setStages((prev) => prev.map((s) => (s.id === stageId ? { ...s, title } : s)));
  };

  const onMoveStage = (stageId: string, dir: -1 | 1) => {
    const idx = stages.findIndex((st) => st.id === stageId);
    const to = idx + dir;
    if (idx < 0 || to < 0 || to >= stages.length) return;
    const next = [...stages];
    const [moved] = next.splice(idx, 1);
    next.splice(to, 0, moved);
    optimistic(
      () => setStages(next),
      () => reorderStages(collaborationId, next.map((st) => st.id))
    );
  };

  const onDeleteStage = async (stage: Stage) => {
    const res = await deleteStage(collaborationId, stage.id);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    setStages((s) => s.filter((st) => st.id !== stage.id));
    if (located?.stage.id === stage.id) onOpenTask?.(null);
  };

  // ── Tasks ─────────────────────────────────────────────────────────────────
  const onAddTask = async (stageId: string, title: string) => {
    const res = await addTask(collaborationId, stageId, title);
    if (!res.ok) {
      toast.error(res.error);
      return false;
    }
    setStages((s) =>
      s.map((st) =>
        st.id === stageId
          ? {
              ...st,
              tasks: [
                ...st.tasks,
                { id: res.taskId, title, description: null, status: "TODO", assigneeId: null, dueDate: null, commentCount: 0 },
              ],
            }
          : st
      )
    );
    return true;
  };

  const onStatus = (task: Task, status: TaskStatus) => {
    if (!canEdit || task.status === status) return;
    optimistic(
      () => patchTask(task.id, { status }),
      () => setTaskStatus(collaborationId, task.id, status)
    );
  };

  const onAssign = (task: Task, assigneeId: string | null) => {
    if (!canEdit) return;
    optimistic(
      () => patchTask(task.id, { assigneeId }),
      () => assignTask(collaborationId, task.id, assigneeId)
    );
  };

  const onDue = (task: Task, dueDate: string | null) => {
    if (!canEdit || task.dueDate === dueDate) return;
    optimistic(
      () => patchTask(task.id, { dueDate }),
      () => setTaskDueDate(collaborationId, task.id, dueDate)
    );
  };

  const onRenameTask = async (taskId: string, title: string) => {
    const res = await renameTask(collaborationId, taskId, title);
    if (!res.ok) toast.error(res.error);
    else patchTask(taskId, { title });
  };

  const onDescribe = async (taskId: string, description: string) => {
    const res = await setTaskDescription(collaborationId, taskId, description);
    if (!res.ok) {
      toast.error(res.error);
      return false;
    }
    patchTask(taskId, { description: description.trim() || null });
    return true;
  };

  const onMoveToStage = (task: Task, toStageId: string) => {
    const target = stages.find((s) => s.id === toStageId);
    if (!target || target.tasks.some((tk) => tk.id === task.id)) return;
    const nextTarget = [...target.tasks, task];
    optimistic(
      () =>
        setStages((s) =>
          s.map((st) =>
            st.id === toStageId
              ? { ...st, tasks: nextTarget }
              : { ...st, tasks: st.tasks.filter((tk) => tk.id !== task.id) }
          )
        ),
      () => reorderTasks(collaborationId, toStageId, nextTarget.map((tk) => tk.id))
    );
  };

  const onDeleteTask = async (task: Task) => {
    const res = await deleteTask(collaborationId, task.id);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    setStages((s) => s.map((st) => ({ ...st, tasks: st.tasks.filter((tk) => tk.id !== task.id) })));
    onOpenTask?.(null);
    toast.success(t("taskDeleted"));
  };

  // ── Drag and drop ─────────────────────────────────────────────────────────
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 150, tolerance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );
  const dragEnabled = canEdit && filter === "all";
  const draggingTask = draggingId ? allTasks.find((tk) => tk.id === draggingId) ?? null : null;

  const onDragStart = (e: DragStartEvent) => setDraggingId(String(e.active.id));

  // One DndContext for the whole board: reorder within a stage, or drop on
  // another stage's task / its empty column ("stage:<id>"). reorderTasks
  // re-homes tasks server-side (it writes stageId on every row).
  const onDragEnd = (e: DragEndEvent) => {
    setDraggingId(null);
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const activeId = String(active.id);
    const overId = String(over.id);
    const source = stages.find((st) => st.tasks.some((tk) => tk.id === activeId));
    const target = overId.startsWith("stage:")
      ? stages.find((st) => st.id === overId.slice(6))
      : stages.find((st) => st.tasks.some((tk) => tk.id === overId));
    if (!source || !target) return;

    if (source.id === target.id) {
      if (overId.startsWith("stage:")) return;
      const ids = source.tasks.map((tk) => tk.id);
      const from = ids.indexOf(activeId);
      const to = ids.indexOf(overId);
      if (from < 0 || to < 0) return;
      const next = [...source.tasks];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      optimistic(
        () => setStages((s) => s.map((st) => (st.id === source.id ? { ...st, tasks: next } : st))),
        () => reorderTasks(collaborationId, source.id, next.map((tk) => tk.id))
      );
      return;
    }

    const task = source.tasks.find((tk) => tk.id === activeId);
    if (!task) return;
    const overIndex = overId.startsWith("stage:") ? target.tasks.length : target.tasks.findIndex((tk) => tk.id === overId);
    const nextTarget = [...target.tasks];
    nextTarget.splice(overIndex < 0 ? nextTarget.length : overIndex, 0, task);
    optimistic(
      () =>
        setStages((s) =>
          s.map((st) =>
            st.id === source.id
              ? { ...st, tasks: st.tasks.filter((tk) => tk.id !== activeId) }
              : st.id === target.id
                ? { ...st, tasks: nextTarget }
                : st
          )
        ),
      () => reorderTasks(collaborationId, target.id, nextTarget.map((tk) => tk.id))
    );
  };

  const memberOf = (id: string | null) => (id ? members.find((m) => m.userId === id) ?? null : null);

  if (stages.length === 0 && !canEdit) {
    return <WorkspaceEmptyState icon={ListTodo} title={t("emptyTitle")} body={t("emptyBody")} />;
  }

  return (
    <div className="space-y-5">
      {/* Toolbar: what this is, how far along, whose tasks */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0 max-w-xl space-y-2">
          <p className="text-sm text-muted-foreground">{t("subtitle")}</p>
          {allTasks.length > 0 && (
            <div className="flex items-center gap-3">
              <div
                className="h-1.5 w-40 overflow-hidden rounded-full bg-muted"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={allTasks.length}
                aria-valuenow={doneCount}
                aria-label={t("progress", { done: doneCount, total: allTasks.length })}
              >
                <div
                  className="h-full rounded-full bg-ccm-sea transition-[width] duration-500"
                  style={{ width: `${Math.round((doneCount / allTasks.length) * 100)}%` }}
                />
              </div>
              <span className="text-xs font-medium tabular-nums text-muted-foreground">
                {t("progress", { done: doneCount, total: allTasks.length })}
              </span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          {isMember && allTasks.length > 0 && (
            <div role="group" aria-label={t("filterLabel")} className="flex rounded-lg border p-0.5 text-sm">
              {(["all", "mine"] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "flex items-center gap-1.5 rounded-md px-3 py-1 font-medium transition-colors",
                    filter === f ? "bg-ccm-midnight text-white" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {f === "all" ? t("filterEveryone") : t("filterMine")}
                  {f === "mine" && mineCount > 0 && (
                    <span className={cn("rounded-full px-1.5 text-[11px] tabular-nums", filter === f ? "bg-white/20" : "bg-muted")}>
                      {mineCount}
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
          {canEdit && stages.length > 0 && (
            <Button variant="outline" size="sm" className="gap-1.5" onClick={() => setAddingStage(true)}>
              <Plus className="size-4" aria-hidden />
              {t("addStageButton")}
            </Button>
          )}
        </div>
      </div>

      {stages.length === 0 && canEdit && (
        <WorkspaceEmptyState
          icon={ListTodo}
          title={t("emptyTitle")}
          body={t("emptyBody")}
          action={
            <Button variant="outline" className="gap-2" onClick={() => setAddingStage(true)}>
              <Plus className="size-4" />
              {t("addStageButton")}
            </Button>
          }
        />
      )}

      <DndContext
        // A stable id keeps dnd-kit's aria-describedby ids the same on the
        // server and the client (otherwise: hydration mismatch).
        id={`plan-${collaborationId}`}
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
        onDragCancel={() => setDraggingId(null)}
      >
        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:snap-none sm:px-0">
          {stages.map((stage, i) => {
            const visible = filter === "mine" ? stage.tasks.filter((tk) => tk.assigneeId === viewerId) : stage.tasks;
            const complete = stage.tasks.length > 0 && stage.tasks.every((tk) => tk.status === "DONE");
            return (
              <section
                key={stage.id}
                aria-label={stage.title}
                className="flex w-[85vw] max-w-sm shrink-0 snap-start flex-col rounded-xl border bg-muted/30 sm:w-72 lg:w-auto lg:min-w-60 lg:flex-1 lg:shrink"
              >
                <header className="flex items-center gap-2 px-3 pb-2 pt-3">
                  <span className="min-w-0 flex-1">
                    <InlineText
                      maxLength={LIMITS.collaboration.stage}
                      value={stage.title}
                      canEdit={canEdit}
                      as="h3"
                      placeholder={t("addStage")}
                      className={cn("truncate font-heading text-sm font-semibold text-ccm-midnight", complete && "text-ccm-sea")}
                      onCommit={(next) => onRenameStage(stage.id, next)}
                    />
                  </span>
                  {complete ? (
                    <CheckCircle2 className="size-4 shrink-0 text-ccm-sea" aria-label={t("stageComplete")} />
                  ) : (
                    <span className="shrink-0 rounded-full bg-background px-1.5 text-[11px] font-medium tabular-nums text-muted-foreground">
                      {stage.tasks.length}
                    </span>
                  )}
                  {canEdit && (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="size-7 shrink-0" aria-label={t("stageMenu", { title: stage.title })}>
                          <MoreHorizontal className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem disabled={i === 0} onSelect={() => onMoveStage(stage.id, -1)}>
                          <ArrowLeft className="me-2 size-4 rtl:-scale-x-100" aria-hidden />
                          {t("moveStageEarlier")}
                        </DropdownMenuItem>
                        <DropdownMenuItem disabled={i === stages.length - 1} onSelect={() => onMoveStage(stage.id, 1)}>
                          <ArrowRight className="me-2 size-4 rtl:-scale-x-100" aria-hidden />
                          {t("moveStageLater")}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={() => setConfirmStage(stage)}>
                          <Trash2 className="me-2 size-4" aria-hidden />
                          {t("deleteStage")}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </header>

                <StageDropArea stageId={stage.id} enabled={dragEnabled}>
                  <SortableContext items={visible.map((tk) => tk.id)} strategy={verticalListSortingStrategy}>
                    <ul className="flex min-h-12 flex-col gap-2 px-2">
                      {visible.map((task) => (
                        <SortableTaskCard
                          key={task.id}
                          task={task}
                          assignee={memberOf(task.assigneeId)}
                          active={task.id === openTaskId}
                          draggable={dragEnabled}
                          canEdit={canEdit}
                          onOpen={() => onOpenTask?.(task.id)}
                          onToggleDone={() => onStatus(task, task.status === "DONE" ? "TODO" : "DONE")}
                        />
                      ))}
                      {visible.length === 0 && (
                        <li className="rounded-lg border border-dashed px-3 py-4 text-center text-xs text-muted-foreground">
                          {filter === "mine" ? t("noMine") : canEdit ? t("dropHere") : t("noTasks")}
                        </li>
                      )}
                    </ul>
                  </SortableContext>
                </StageDropArea>

                {canEdit && <AddTask onAdd={(title) => onAddTask(stage.id, title)} />}
                {!canEdit && <div className="h-3" />}
              </section>
            );
          })}

          {canEdit && (addingStage || stages.length === 0) && (
            <AddStageColumn
              autoFocus={addingStage}
              onAdd={onAddStage}
              onClose={() => setAddingStage(false)}
            />
          )}
        </div>

        <DragOverlay dropAnimation={{ duration: 180, easing: "cubic-bezier(0.2, 0, 0, 1)" }}>
          {draggingTask ? (
            <TaskCardView task={draggingTask} assignee={memberOf(draggingTask.assigneeId)} lifted />
          ) : null}
        </DragOverlay>
      </DndContext>

      <TaskPanel
        collaborationId={collaborationId}
        task={located?.task ?? null}
        stage={located?.stage ?? null}
        missing={!!openTaskId && !located}
        stages={stages}
        members={members}
        viewerId={isMember ? viewerId : null}
        canEdit={canEdit}
        canComment={canComment && isMember}
        focusMessageId={focusMessageId}
        today={today}
        onClose={() => onOpenTask?.(null)}
        onStatus={onStatus}
        onAssign={onAssign}
        onDue={onDue}
        onCommentCount={(taskId, commentCount) => {
          if (allTasks.find((tk) => tk.id === taskId)?.commentCount !== commentCount) patchTask(taskId, { commentCount });
        }}
        onRename={onRenameTask}
        onDescribe={onDescribe}
        onMove={onMoveToStage}
        onDelete={onDeleteTask}
      />

      <ConfirmDialog
        open={!!confirmStage}
        onOpenChange={(o) => !o && setConfirmStage(null)}
        title={t("deleteStageTitle", { title: confirmStage?.title ?? "" })}
        body={t("deleteStageBody", { count: confirmStage?.tasks.length ?? 0 })}
        confirmLabel={t("deleteStage")}
        onConfirm={async () => {
          if (confirmStage) await onDeleteStage(confirmStage);
        }}
      />
    </div>
  );
}

// ─── Cards ────────────────────────────────────────────────────────────────────

function AssigneeAvatar({ member, className }: { member: Member; className?: string }) {
  return (
    <Avatar className={cn("size-6 border border-background", className)} title={member.name}>
      {member.image && <AvatarImage src={member.image} alt="" />}
      <AvatarFallback className="bg-ccm-water/15 text-[10px] font-semibold text-ccm-sea">
        {member.name.slice(0, 1).toUpperCase()}
      </AvatarFallback>
    </Avatar>
  );
}

/** What a card looks like (also the floating copy while dragging). */
function TaskCardView({
  task,
  assignee,
  lifted = false,
  handle,
  toggle,
  open,
}: {
  task: Task;
  assignee: Member | null;
  lifted?: boolean;
  handle?: ReactNode;
  toggle?: ReactNode;
  open?: ReactNode;
}) {
  const t = useTranslations("plan");
  const Icon = STATUS_ICON[task.status];
  const done = task.status === "DONE";
  const showMeta = !!task.description || task.status === "IN_PROGRESS" || !!assignee || !!task.dueDate || task.commentCount > 0;
  return (
    <div
      className={cn(
        "relative flex gap-2 rounded-lg border bg-background p-2.5 text-sm shadow-sm",
        lifted && "rotate-1 cursor-grabbing shadow-xl ring-2 ring-ccm-water/40"
      )}
    >
      {toggle ?? <Icon className={cn("mt-0.5 size-4 shrink-0", STATUS_TONE[task.status])} aria-hidden />}
      <div className="min-w-0 flex-1">
        {open ?? (
          <p className={cn("line-clamp-3 font-medium leading-snug", done && "text-muted-foreground line-through")}>
            <bdi>{task.title}</bdi>
          </p>
        )}
        {showMeta && (
          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
            {task.status === "IN_PROGRESS" && (
              <span className="rounded-full bg-ccm-amber/15 px-2 py-0.5 font-medium text-ccm-midnight">
                {t("status.IN_PROGRESS")}
              </span>
            )}
            {task.dueDate && <DueChip day={task.dueDate} done={done} />}
            {task.description && <AlignLeft className="size-3.5" aria-label={t("hasNotes")} />}
            {task.commentCount > 0 && (
              <span className="inline-flex items-center gap-0.5" aria-label={t("commentCount", { count: task.commentCount })}>
                <MessageSquare className="size-3.5" aria-hidden />
                <span aria-hidden>{task.commentCount}</span>
              </span>
            )}
            {assignee && <AssigneeAvatar member={assignee} className="ms-auto" />}
          </div>
        )}
      </div>
      {handle}
    </div>
  );
}

/** "Tomorrow", "Overdue · 2 Dec", "9 Dec" — how close, in words, on the viewer's calendar. */
function DueChip({
  day,
  done,
  className,
  relativeOnly = false,
}: {
  day: string;
  done: boolean;
  className?: string;
  /** Beside a date box: only say what the box can't (today, tomorrow, overdue). */
  relativeOnly?: boolean;
}) {
  const t = useTranslations("plan");
  const locale = useLocale();
  const today = useToday();
  const state = today && !done ? dueState(day, today) : null;
  if (relativeOnly && state !== "today" && state !== "tomorrow" && state !== "overdue") return null;
  const date = formatDueDay(day, locale, { year: !!today && day.slice(0, 4) !== today.slice(0, 4) });
  const words =
    state === "today" ? t("due.today") : state === "tomorrow" ? t("due.tomorrow") : state === "overdue" ? t("due.overdue", { date }) : date;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-1.5 py-0.5",
        state ? DUE_TONE[state] : "text-muted-foreground",
        done && "line-through",
        className
      )}
      title={t("due.title", { date: formatDueDay(day, locale, { weekday: true, year: true }) })}
    >
      <CalendarDays className="size-3.5" aria-hidden />
      <span className="sr-only">{t("dueLabel")}: </span>
      <time dateTime={day}>{words}</time>
    </span>
  );
}

function SortableTaskCard({
  task,
  assignee,
  active,
  draggable,
  canEdit,
  onOpen,
  onToggleDone,
}: {
  task: Task;
  assignee: Member | null;
  active: boolean;
  draggable: boolean;
  canEdit: boolean;
  onOpen: () => void;
  onToggleDone: () => void;
}) {
  const t = useTranslations("plan");
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
    disabled: !draggable,
  });
  const scrolled = useRef(false);
  const liRef = useRef<HTMLLIElement | null>(null);
  useEffect(() => {
    if (active && !scrolled.current && liRef.current) {
      scrolled.current = true;
      liRef.current.scrollIntoView({ block: "nearest", inline: "center" });
    }
    if (!active) scrolled.current = false;
  }, [active]);

  const Icon = STATUS_ICON[task.status];
  const done = task.status === "DONE";
  return (
    <li
      ref={(el) => {
        setNodeRef(el);
        liRef.current = el;
      }}
      id={`task-${task.id}`}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn(
        "group rounded-lg transition-shadow",
        active && "ring-2 ring-ccm-water/70",
        isDragging && "opacity-40"
      )}
    >
      <TaskCardView
        task={task}
        assignee={assignee}
        toggle={
          <button
            type="button"
            onClick={onToggleDone}
            disabled={!canEdit}
            aria-label={done ? t("markNotDone") : t("markDone")}
            aria-pressed={done}
            className={cn(
              "relative z-10 mt-0.5 shrink-0 rounded-full transition-colors",
              STATUS_TONE[task.status],
              canEdit && "hover:text-ccm-sea focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ccm-water/60"
            )}
          >
            <Icon className="size-4" />
          </button>
        }
        open={
          <button
            type="button"
            onClick={onOpen}
            aria-label={t("openTask", { title: task.title })}
            className={cn(
              "block w-full text-start font-medium leading-snug after:absolute after:inset-0 after:content-[''] focus-visible:outline-none",
              done && "text-muted-foreground line-through"
            )}
          >
            <span className="line-clamp-3">
              <bdi>{task.title}</bdi>
            </span>
          </button>
        }
        handle={
          draggable ? (
            <button
              ref={setActivatorNodeRef}
              type="button"
              {...attributes}
              {...listeners}
              aria-label={t("dragTask")}
              className="relative z-10 -me-1 self-start rounded p-0.5 text-muted-foreground/60 hover:text-foreground focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ccm-water/60 sm:opacity-0 sm:group-hover:opacity-100 touch-none cursor-grab"
            >
              <GripVertical className="size-4" />
            </button>
          ) : undefined
        }
      />
    </li>
  );
}

/** Droppable column body so tasks can be dropped on an (empty) stage itself. */
function StageDropArea({ stageId, enabled, children }: { stageId: string; enabled: boolean; children: ReactNode }) {
  const { setNodeRef, isOver } = useDroppable({ id: `stage:${stageId}`, disabled: !enabled });
  return (
    <div ref={setNodeRef} className={cn("flex-1 rounded-lg py-1 transition-colors", isOver && "bg-ccm-water/10")}>
      {children}
    </div>
  );
}

/** "+ Add a task" → a small box; Enter adds and stays open for the next one. */
function AddTask({ onAdd }: { onAdd: (title: string) => Promise<boolean> }) {
  const t = useTranslations("plan");
  const [open, setOpen] = useState(false);
  const [val, setVal] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async () => {
    const title = val.trim();
    if (!title || busy) return;
    setBusy(true);
    const ok = await onAdd(title);
    setBusy(false);
    if (ok) setVal("");
  };
  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="m-2 flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
      >
        <Plus className="size-4" aria-hidden />
        {t("addTask")}
      </button>
    );
  }
  return (
    <div className="m-2 space-y-2">
      <textarea
        autoFocus
        dir="auto"
        rows={2}
        value={val}
        maxLength={TASK_TITLE_MAX}
        placeholder={t("addTaskPlaceholder")}
        aria-label={t("addTask")}
        onChange={(e) => setVal(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            void submit();
          }
          if (e.key === "Escape") {
            setVal("");
            setOpen(false);
          }
        }}
        onBlur={() => !val.trim() && setOpen(false)}
        className="w-full resize-none rounded-lg border bg-background px-2.5 py-2 text-sm shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-ccm-water/40"
      />
      <div className="flex items-center gap-2">
        <Button size="sm" onClick={submit} disabled={busy || !val.trim()}>
          {t("addTask")}
        </Button>
        <span className="text-xs text-muted-foreground">{t("addTaskHint")}</span>
      </div>
    </div>
  );
}

function AddStageColumn({
  autoFocus,
  onAdd,
  onClose,
}: {
  autoFocus: boolean;
  onAdd: (title: string) => Promise<boolean>;
  onClose: () => void;
}) {
  const t = useTranslations("plan");
  const [val, setVal] = useState("");
  const submit = async () => {
    const title = val.trim();
    if (!title) return;
    if (await onAdd(title)) {
      setVal("");
      onClose();
    }
  };
  return (
    <div className="w-[85vw] max-w-sm shrink-0 snap-start space-y-2 rounded-xl border border-dashed p-3 sm:w-72">
      <input
        autoFocus={autoFocus}
        dir="auto"
        value={val}
        maxLength={STAGE_TITLE_MAX}
        placeholder={t("stagePlaceholder")}
        aria-label={t("addStage")}
        onChange={(e) => setVal(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") void submit();
          if (e.key === "Escape") onClose();
        }}
        className="h-9 w-full rounded-lg border bg-background px-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ccm-water/40"
      />
      <div className="flex gap-2">
        <Button size="sm" onClick={submit} disabled={!val.trim()}>
          {t("addStageButton")}
        </Button>
        <Button size="sm" variant="ghost" onClick={onClose}>
          {t("cancel")}
        </Button>
      </div>
    </div>
  );
}

// ─── Task panel ───────────────────────────────────────────────────────────────

function TaskPanel({
  collaborationId,
  task,
  stage,
  missing,
  stages,
  members,
  viewerId,
  canEdit,
  canComment,
  focusMessageId,
  today,
  onClose,
  onStatus,
  onAssign,
  onDue,
  onCommentCount,
  onRename,
  onDescribe,
  onMove,
  onDelete,
}: {
  collaborationId: string;
  task: Task | null;
  stage: Stage | null;
  missing: boolean;
  stages: Stage[];
  members: Member[];
  viewerId: string | null;
  canEdit: boolean;
  canComment: boolean;
  focusMessageId: string | null;
  today: string | null;
  onClose: () => void;
  onStatus: (task: Task, status: TaskStatus) => void;
  onAssign: (task: Task, assigneeId: string | null) => void;
  onDue: (task: Task, dueDate: string | null) => void;
  onCommentCount: (taskId: string, count: number) => void;
  onRename: (taskId: string, title: string) => Promise<void>;
  onDescribe: (taskId: string, description: string) => Promise<boolean>;
  onMove: (task: Task, stageId: string) => void;
  onDelete: (task: Task) => Promise<void>;
}) {
  const t = useTranslations("plan");
  const dir = useDirection();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const open = !!task || missing;

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent side={dir === "rtl" ? "left" : "right"} className="flex w-full flex-col gap-0 overflow-y-auto p-0 sm:max-w-lg">
        {!task ? (
          <div className="p-6">
            <SheetTitle className="text-base">{t("taskGoneTitle")}</SheetTitle>
            <SheetDescription className="mt-2">{t("taskGone")}</SheetDescription>
          </div>
        ) : (
          <>
            <div className="space-y-4 border-b p-6 pe-12">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                <bdi>{stage?.title}</bdi>
              </p>
              <SheetTitle asChild>
                <div>
                  <InlineText
                    maxLength={LIMITS.collaboration.task}
                    value={task.title}
                    canEdit={canEdit}
                    as="h2"
                    multiline
                    onCommit={(next) => onRename(task.id, next)}
                    className={cn(
                      "font-heading text-xl font-semibold leading-snug text-ccm-midnight",
                      task.status === "DONE" && "text-muted-foreground line-through"
                    )}
                    inputClassName="font-heading text-xl font-semibold"
                  />
                </div>
              </SheetTitle>
              <SheetDescription className="sr-only">{t("panelDescription")}</SheetDescription>

              {/* Status: three clear choices instead of a hidden cycle */}
              <div role="radiogroup" aria-label={t("statusLabel")} className="grid grid-cols-3 gap-1 rounded-lg bg-muted p-1">
                {STATUSES.map((s) => {
                  const Icon = STATUS_ICON[s];
                  const on = task.status === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      disabled={!canEdit}
                      onClick={() => onStatus(task, s)}
                      className={cn(
                        "flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-medium transition-colors disabled:cursor-default",
                        on ? "bg-background shadow-sm" : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <Icon className={cn("size-4", on && STATUS_TONE[s])} aria-hidden />
                      {t(`status.${s}`)}
                    </button>
                  );
                })}
              </div>
            </div>

            <dl className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-x-3 gap-y-4 border-b p-6 text-sm">
              <dt className="text-muted-foreground">{t("assigneeLabel")}</dt>
              <dd className="flex flex-wrap items-center gap-2">
                {canEdit ? (
                  <>
                    <Select value={task.assigneeId ?? "none"} onValueChange={(v) => onAssign(task, v === "none" ? null : v)} dir={dir}>
                      <SelectTrigger className="h-9 w-56 max-w-full" aria-label={t("assigneeLabel")}>
                        <SelectValue placeholder={t("unassigned")} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">
                          <span className="flex items-center gap-2 text-muted-foreground">
                            <UserRound className="size-4" aria-hidden /> {t("unassigned")}
                          </span>
                        </SelectItem>
                        {members.map((m) => (
                          <SelectItem key={m.userId} value={m.userId}>
                            <span className="flex items-center gap-2">
                              <AssigneeAvatar member={m} className="size-5" />
                              <bdi>{m.name}</bdi>
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {viewerId && task.assigneeId !== viewerId && (
                      <Button variant="link" size="sm" className="h-auto px-0" onClick={() => onAssign(task, viewerId)}>
                        {t("assignToMe")}
                      </Button>
                    )}
                  </>
                ) : (
                  <AssigneeName member={members.find((m) => m.userId === task.assigneeId) ?? null} />
                )}
              </dd>

              <dt className="text-muted-foreground">{t("stageLabel")}</dt>
              <dd>
                {canEdit ? (
                  <Select value={stage?.id} onValueChange={(v) => onMove(task, v)} dir={dir}>
                    <SelectTrigger className="h-9 w-56 max-w-full" aria-label={t("stageLabel")}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {stages.map((s) => (
                        <SelectItem key={s.id} value={s.id}>
                          <bdi>{s.title}</bdi>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : (
                  <bdi>{stage?.title}</bdi>
                )}
              </dd>

              <dt className={cn("text-muted-foreground", canEdit && "self-start pt-2")}>{t("dueLabel")}</dt>
              <dd className="flex flex-wrap items-center gap-x-3 gap-y-2">
                {canEdit ? (
                  <DuePicker task={task} today={today} onDue={(day) => onDue(task, day)} />
                ) : task.dueDate ? (
                  <DueChip day={task.dueDate} done={task.status === "DONE"} className="-ms-1.5 text-sm" />
                ) : (
                  <span className="text-muted-foreground">{t("due.none")}</span>
                )}
              </dd>
            </dl>

            <TaskNotes
              key={task.id}
              value={task.description ?? ""}
              canEdit={canEdit}
              onSave={(v) => onDescribe(task.id, v)}
            />

            <section aria-labelledby={`task-comments-${task.id}`} className="space-y-2 border-t px-6 pb-2 pt-6">
              <h3 id={`task-comments-${task.id}`} className="text-sm font-semibold text-ccm-midnight">
                {t("commentsLabel")}
                {task.commentCount > 0 && <span className="ms-1.5 font-normal text-muted-foreground">{task.commentCount}</span>}
              </h3>
              <ThreadChat
                key={task.id}
                collaborationId={collaborationId}
                threadId={task.id}
                targetType="collaborationTask"
                compact
                viewerId={viewerId}
                members={members}
                canPost={canComment}
                focusMessageId={focusMessageId}
                onCount={(n) => onCommentCount(task.id, n)}
              />
            </section>

            <div className="mt-auto flex items-center justify-between gap-2 border-t p-4">
              <Button
                variant="ghost"
                size="sm"
                className="gap-1.5"
                onClick={async () => {
                  const url = new URL(workspaceHref(collaborationId, "plan", { task: task.id }), window.location.origin);
                  try {
                    await navigator.clipboard.writeText(url.toString());
                    toast.success(t("linkCopied"));
                  } catch {
                    toast.error(t("linkCopyFailed"));
                  }
                }}
              >
                <Link2 className="size-4" aria-hidden />
                {t("copyLink")}
              </Button>
              {canEdit && (
                <Button variant="ghost" size="sm" className="gap-1.5 text-destructive hover:text-destructive" onClick={() => setConfirmDelete(true)}>
                  <Trash2 className="size-4" aria-hidden />
                  {t("deleteTask")}
                </Button>
              )}
            </div>

            <ConfirmDialog
              open={confirmDelete}
              onOpenChange={setConfirmDelete}
              title={t("deleteTaskTitle")}
              body={t("deleteTaskBody", { title: task.title })}
              confirmLabel={t("deleteTask")}
              onConfirm={() => onDelete(task)}
            />
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

/** A date box (the phone's own date picker), quick picks while it's empty, Clear once set. */
function DuePicker({ task, today, onDue }: { task: Task; today: string | null; onDue: (day: string | null) => void }) {
  const t = useTranslations("plan");
  const picks: [string, string][] = today
    ? [
        [t("due.pickToday"), today],
        [t("due.pickTomorrow"), addDays(today, 1)],
        [t("due.pickNextWeek"), addDays(today, 7)],
      ]
    : [];
  // Two calm lines: the date (and how close it is), then the quick choices.
  return (
    <div className="flex w-full flex-col gap-1.5">
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="date"
          value={task.dueDate ?? ""}
          onChange={(e) => onDue(e.target.value || null)}
          aria-label={t("dueLabel")}
          className="h-9 w-44 max-w-full rounded-md border bg-background px-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ccm-water/40"
        />
        {task.dueDate && <DueChip day={task.dueDate} done={task.status === "DONE"} relativeOnly />}
      </div>
      <div className="flex flex-wrap items-center gap-x-4">
        {task.dueDate ? (
          <Button variant="link" size="sm" className="h-auto px-0" onClick={() => onDue(null)}>
            {t("due.clear")}
          </Button>
        ) : (
          picks.map(([label, day]) => (
            <Button key={label} variant="link" size="sm" className="h-auto px-0" onClick={() => onDue(day)}>
              {label}
            </Button>
          ))
        )}
      </div>
    </div>
  );
}

function AssigneeName({ member }: { member: Member | null }) {
  const t = useTranslations("plan");
  if (!member) return <span className="text-muted-foreground">{t("unassigned")}</span>;
  return (
    <span className="flex items-center gap-2">
      <AssigneeAvatar member={member} className="size-5" />
      <bdi>{member.name}</bdi>
    </span>
  );
}

/** Notes save when you click away (or press ⌘/Ctrl+Enter). */
function TaskNotes({ value, canEdit, onSave }: { value: string; canEdit: boolean; onSave: (v: string) => Promise<boolean> }) {
  const t = useTranslations("plan");
  const [draft, setDraft] = useState(value);
  const [state, setState] = useState<"idle" | "saving" | "saved">("idle");
  const ref = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.max(el.scrollHeight, 120)}px`;
  }, [draft]);
  const save = async () => {
    if (draft.trim() === value.trim()) return;
    setState("saving");
    const ok = await onSave(draft);
    setState(ok ? "saved" : "idle");
  };

  return (
    <div className="space-y-2 p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-ccm-midnight">{t("notesLabel")}</h3>
        {state !== "idle" && (
          <span className="text-xs text-muted-foreground" aria-live="polite">
            {state === "saving" ? t("notesSaving") : t("notesSaved")}
          </span>
        )}
      </div>
      {canEdit ? (
        <>
          <textarea
            ref={ref}
            dir="auto"
            value={draft}
            maxLength={NOTES_MAX}
            placeholder={t("notesPlaceholder")}
            aria-label={t("notesLabel")}
            onChange={(e) => {
              setDraft(e.target.value);
              if (state === "saved") setState("idle");
            }}
            onBlur={() => void save()}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                void save();
              }
            }}
            className="w-full resize-none rounded-lg border bg-background px-3 py-2 text-sm leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-ccm-water/40"
          />
          <p className="text-xs text-muted-foreground">{t("notesHint")}</p>
        </>
      ) : value ? (
        <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">
          <bdi>{value}</bdi>
        </p>
      ) : (
        <p className="text-sm text-muted-foreground">{t("noNotes")}</p>
      )}
    </div>
  );
}
