"use client";

import { ArrowRight, BookText, CheckCircle2, FileText, MessagesSquare, Package, UserPlus, type LucideIcon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useBrowserTimeZone } from "@/components/events/local-when";
import { dueState, formatDueDay, todayIn } from "@/lib/collaboration/due";
import { useNotificationVerb } from "@/components/notifications/notification-feed";
import { parseStructuredSnippet } from "@/lib/notifications/structured";
import { SectionHeader } from "@/components/ui/section-header";
import { RelativeTime } from "@/components/ui/relative-time";
import { Link } from "@/i18n/navigation";
import { markNotificationRead } from "@/lib/actions/notifications";
import type { WorkspaceFocus, WorkspaceTab } from "@/lib/collaboration/links";
import type { ActivityItem } from "@/lib/collaboration/service";
import { OutputCard, type WorkspaceOutput } from "./output-card";

type Stage = { id: string; title: string; tasks: { status: string }[] };
type Attention = {
  kind: "task" | "output" | "notification";
  id: string;
  title: string;
  detail: string | null;
  tab: string;
  href: string;
  dueDate?: string | null;
};

const ATTENTION_DOT: Record<Attention["kind"], string> = {
  output: "bg-ccm-amber",
  task: "bg-ccm-water",
  notification: "bg-ccm-sea",
};

const ACTIVITY_ICON: Record<ActivityItem["kind"], LucideIcon> = {
  doc: BookText,
  output: Package,
  taskDone: CheckCircle2,
  thread: MessagesSquare,
  file: FileText,
  member: UserPlus,
};

/** Split a workspace href back into tab + focus for in-place navigation. */
function parseHref(href: string): { tab: WorkspaceTab; focus: WorkspaceFocus } {
  const sp = new URL(href, "http://x").searchParams;
  const focus: WorkspaceFocus = {};
  for (const k of ["doc", "thread", "task", "file"] as const) {
    const v = sp.get(k);
    if (v) focus[k] = v;
  }
  return { tab: (sp.get("tab") as WorkspaceTab) ?? "overview", focus };
}

export default function WorkspaceHome({
  collaborationId,
  outputs,
  planStages,
  activity,
  memberCount,
  attention = [],
  canEdit = true,
  hrefFor,
  onNavigate,
}: {
  collaborationId: string;
  outputs: WorkspaceOutput[];
  planStages: Stage[];
  activity: ActivityItem[];
  memberCount: number;
  attention?: Attention[];
  /** Read-only viewers (VIEWER role, public visitors) get no add affordance. */
  canEdit?: boolean;
  hrefFor: (tab: WorkspaceTab, focus?: WorkspaceFocus) => string;
  onNavigate: (tab: WorkspaceTab, focus?: WorkspaceFocus) => void;
}) {
  const t = useTranslations("outputs");
  const tCollab = useTranslations("collaboration");
  const tNotif = useTranslations("notifications");
  const tPlan = useTranslations("plan");
  const locale = useLocale();
  const zone = useBrowserTimeZone();
  const today = zone ? todayIn(zone) : null;
  const verb = useNotificationVerb();

  // The strip stores raw tokens server-side (locale-agnostic) and localizes
  // here: task status enums become words, notification types become verbs, and
  // structured snippets ({"k":…}) resolve instead of printing as JSON.
  const attentionDetail = (item: Attention): string | null => {
    if (item.kind === "task") {
      const status = item.detail ? tCollab(`taskStatus.${item.detail}`) : null;
      const state = item.dueDate && today ? dueState(item.dueDate, today) : null;
      const due =
        state === "overdue" && item.dueDate
          ? tPlan("due.overdue", { date: formatDueDay(item.dueDate, locale) })
          : state === "today"
            ? tPlan("due.today")
            : state === "tomorrow"
              ? tPlan("due.tomorrow")
              : null;
      return [status, due].filter(Boolean).join(" · ") || null;
    }
    if (item.kind === "notification") return item.detail ? verb(item.detail) : null;
    return item.detail ? t(`status${item.detail[0].toUpperCase()}${item.detail.slice(1)}`) : null;
  };
  const attentionTitle = (item: Attention): string => {
    if (item.kind !== "notification") return item.title;
    const parsed = parseStructuredSnippet(item.title);
    if (!parsed) return item.title;
    const params: Record<string, string> = { ...(parsed.p ?? {}) };
    if (params.day && /^\d{4}-\d{2}-\d{2}$/.test(params.day)) params.day = formatDueDay(params.day, locale, { weekday: true });
    try {
      return tNotif(`snippets.${parsed.k}`, params);
    } catch {
      return item.title;
    }
  };
  const activityText = (a: ActivityItem): string => {
    const untitled = !a.title.trim() || a.title.trim().toLowerCase() === "untitled";
    const title = untitled ? tCollab(`activity.untitledKind.${a.kind}`) : a.title;
    if (a.kind === "output") return tCollab(`activity.outputStatus.${a.status ?? "draft"}`, { title });
    return tCollab(`activity.${a.kind}`, { title });
  };

  const allTasks = planStages.flatMap((s) => s.tasks);
  const done = allTasks.filter((x) => x.status === "DONE").length;
  const total = allTasks.length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  const linkProps = (href: string, onBefore?: () => void) => {
    const { tab, focus } = parseHref(href);
    return {
      href: hrefFor(tab, focus),
      onClick: (e: React.MouseEvent) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        onBefore?.();
        onNavigate(tab, focus);
      },
    };
  };

  return (
    <div className="space-y-8">
      {/* "What needs me?" — the attention strip (X4). Pull side of the same
          rows the notification spine writes; empty = a quiet day, no section. */}
      {attention.length > 0 && (
        <section>
          <SectionHeader title={tCollab("attention.title")} subtitle={tCollab("attention.subtitle")} />
          <div className="mt-3 space-y-2">
            {attention.map((a) => (
              <Link
                key={`${a.kind}-${a.id}`}
                {...linkProps(a.href, () => {
                  if (a.kind === "notification") void markNotificationRead(a.id);
                })}
                className="flex w-full items-start gap-2.5 rounded-xl border border-border p-3 text-start text-sm transition-colors hover:border-ccm-sea/40 hover:bg-ccm-sky/5"
              >
                <span aria-hidden className={`mt-1.5 size-2 flex-none rounded-full ${ATTENTION_DOT[a.kind]}`} />
                <span className="min-w-0 flex-1 text-ccm-midnight">
                  <bdi>{attentionTitle(a)}</bdi>
                  {attentionDetail(a) && (
                    <span className="ms-2 text-xs text-muted-foreground">
                      {tCollab(`attention.${a.kind}`, { detail: attentionDetail(a) as string })}
                    </span>
                  )}
                </span>
                <span className="flex-none text-xs font-bold text-ccm-sea">{tCollab("attention.open")}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section>
        <SectionHeader title={t("title")} subtitle={t("subtitle")} />
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {outputs.map((o) => (
            <OutputCard key={o.id} output={o} collaborationId={collaborationId} canEdit={canEdit} />
          ))}
          {canEdit && (
            <Link
              {...linkProps(hrefFor("outputs"))}
              className="flex min-h-28 items-center justify-center rounded-lg border border-dashed border-ccm-sea/40 p-4 text-sm font-semibold text-ccm-sea transition-colors hover:bg-ccm-sky/5"
            >
              + {t("addOutput")}
            </Link>
          )}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <section>
          <SectionHeader title={tCollab("planProgress", { done, total })} />
          <div
            className="mt-2 h-2 overflow-hidden rounded bg-muted"
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={tCollab("planProgress", { done, total })}
          >
            <div className="h-full bg-ccm-sea transition-[width] duration-500" style={{ width: `${pct}%` }} />
          </div>
          <div className="mt-3 space-y-1 text-sm">
            {planStages.length === 0 ? (
              <Link {...linkProps(hrefFor("plan"))} className="text-ccm-sea hover:underline">
                {tCollab("startPlan")}
              </Link>
            ) : (
              planStages.map((s) => {
                const d = s.tasks.filter((x) => x.status === "DONE").length;
                return (
                  <Link
                    key={s.id}
                    {...linkProps(hrefFor("plan"))}
                    className="flex justify-between gap-3 border-b py-1.5 text-muted-foreground hover:text-foreground"
                  >
                    <span className="min-w-0 flex-1 truncate" title={s.title}>{s.title}</span>
                    <span className="shrink-0 tabular-nums">
                      {d}/{s.tasks.length}
                    </span>
                  </Link>
                );
              })
            )}
          </div>
        </section>

        <section>
          <SectionHeader title={tCollab("recentActivity")} />
          <div className="mt-2 text-sm">
            {activity.length === 0 ? (
              <p className="text-muted-foreground">{tCollab("activity.none")}</p>
            ) : (
              <ul className="space-y-0.5">
                {activity.map((a, i) => {
                  const Icon = ACTIVITY_ICON[a.kind];
                  return (
                    <li key={`${a.kind}-${i}`}>
                      <Link
                        {...linkProps(hrefFor(a.tab, a.focus))}
                        className="flex items-start gap-2 rounded-md px-1 py-1.5 text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                      >
                        <Icon className="mt-0.5 size-4 shrink-0 text-ccm-sea" aria-hidden />
                        <span className="min-w-0 flex-1">
                          <bdi>{activityText(a)}</bdi>
                        </span>
                        <span className="shrink-0 text-xs">
                          <RelativeTime date={a.at} />
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
          <Link {...linkProps(hrefFor("members"))} className="mt-4 inline-flex items-center text-sm text-ccm-sea">
            {tCollab("membersCount", { count: memberCount })}
            <ArrowRight className="ms-1 inline size-4 rtl:-scale-x-100" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </div>
  );
}
