"use client";

import useSWR from "swr";
import { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { markNotificationsRead } from "@/lib/actions/notifications";
import { respondToJoinByTarget, respondToInviteByTarget, respondToContactByTarget } from "@/lib/actions/requests";
import { cn } from "@/lib/utils";
import { parseStructuredSnippet } from "@/lib/notifications/structured";
import { RelativeTime } from "@/components/ui/relative-time";
import { jsonFetcher } from "@/lib/swr";
import { Link } from "@/i18n/navigation";
import { Bell } from "lucide-react";
import { REGION_I18N_KEY, slugToShortCode } from "@/lib/maps/region-codes";
import { formatDueDay } from "@/lib/collaboration/due";

export type Notif = {
  id: string;
  type: string;
  actorId: string | null;
  actorName: string | null;
  actorImage: string | null;
  entityType: string | null;
  entityId: string | null;
  snippet: string | null;
  readAt: string | null;
  createdAt: string;
  /** Server-resolved destination (workspace tab/doc/thread, event, …). */
  href?: string | null;
};

/** An actionable, still-open request notification (Accept/Decline shown). */
const ACTIONABLE_ENTITY = new Set(["joinRequest", "contactRequest", "collaborationInvite"]);
function isActionableRequest(n: Notif): boolean {
  return n.type === "REQUEST" && !!n.entityType && ACTIONABLE_ENTITY.has(n.entityType);
}


/** Human verb for a notification type (shared by the bell + the inbox tab). */
export function useNotificationVerb() {
  const t = useTranslations("notifications");
  return (type: string) => {
    switch (type) {
      case "COMMENT_REPLY": return t("repliedToYou");
      case "MENTION": return t("mentionedYou");
      case "REACTION": return t("reactedToYou");
      case "COMMENT_APPROVED": return t("commentApproved");
      case "MESSAGE": return t("sentMessage");
      case "REQUEST": return t("sentRequest");
      // Lifecycle spine (X3)
      case "TASK_ASSIGNED": return t("assignedYouTask");
      case "TASK_DUE": return t("taskDue");
      case "TASK_COMMENT": return t("taskComment");
      case "OUTPUT_STATUS": return t("outputStatus");
      case "THREAD_REPLY": return t("threadReply");
      case "MEMBER_JOINED": return t("memberJoined");
      case "FOLLOWED_PUBLISH": return t("followedPublish");
      case "EVENT_REMINDER": return t("eventReminder");
      default: return t("activity");
    }
  };
}

/**
 * The notifications list, shared between the bell dropdown and the Inbox's
 * Notifications tab. In the inbox it marks everything read on mount; in the
 * compact bell that's handled on open.
 */
export function NotificationFeed({
  markReadOnMount = false,
  className,
}: {
  markReadOnMount?: boolean;
  className?: string;
}) {
  const t = useTranslations("notifications");
  const tRegions = useTranslations("navigation.regions");
  const locale = useLocale();
  const verb = useNotificationVerb();
  // Structured snippets ({"k":...,"p":{...}} JSON from prose emitters) render
  // localized; plain strings (comment/message excerpts) render verbatim.
  const renderSnippet = (snippet: string) => {
    const parsed = parseStructuredSnippet(snippet);
    if (!parsed) return snippet;
    const params: Record<string, string> = { ...(parsed.p ?? {}) };
    // A task's due day is a calendar day: format it as itself, never shifted by the zone.
    if (params.day && /^\d{4}-\d{2}-\d{2}$/.test(params.day)) params.day = formatDueDay(params.day, locale, { weekday: true });
    if (params.when) {
      const d = new Date(params.when);
      params.when = isNaN(d.getTime())
        ? params.when
        : new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(d);
    }
    // A followed region's name in the reader's language (the snippet stores its slug).
    if (parsed.k === "newEventInRegion" && params.region) {
      const code = slugToShortCode(params.region);
      if (code) params.region = tRegions(REGION_I18N_KEY[code]);
    }
    try {
      return t(`snippets.${parsed.k}`, params);
    } catch {
      return snippet;
    }
  };
  const { data, mutate } = useSWR<{ unread: number; notifications: Notif[] }>("/api/notifications", jsonFetcher, {
    refreshInterval: 60_000,
    refreshWhenHidden: false,
  });
  const items = data?.notifications ?? [];
  // Requests acted on this session — hide their Accept/Decline immediately.
  const [resolved, setResolved] = useState<Record<string, "ACCEPTED" | "DECLINED">>({});

  useEffect(() => {
    if (markReadOnMount && (data?.unread ?? 0) > 0) {
      markNotificationsRead().then(() => mutate());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [markReadOnMount, data?.unread]);

  if (items.length === 0) {
    return <p className={cn("p-6 text-center text-sm text-muted-foreground", className)}>{t("empty")}</p>;
  }

  // Three groups (spec §4.16): actionable Requests first, then recency buckets.
  const requests = items.filter(isActionableRequest);
  const rest = items.filter((n) => !isActionableRequest(n));
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const today: Notif[] = [];
  const earlier: Notif[] = [];
  for (const n of rest) {
    (new Date(n.createdAt) >= startOfToday ? today : earlier).push(n);
  }
  const groups: { key: string; label: string; items: Notif[] }[] = [
    { key: "requests", label: t("requests"), items: requests },
    { key: "today", label: t("today"), items: today },
    { key: "earlier", label: t("earlier"), items: earlier },
  ].filter((g) => g.items.length > 0);

  const respond = async (n: Notif, accept: boolean) => {
    const res =
      n.entityType === "joinRequest" && n.entityId && n.actorId
        ? await respondToJoinByTarget(n.entityId, n.actorId, accept)
        : n.entityType === "contactRequest" && n.actorId
          ? await respondToContactByTarget(n.actorId, accept)
          : n.entityType === "collaborationInvite" && n.entityId
            ? await respondToInviteByTarget(n.entityId, accept)
            : ({ ok: false, error: "Can't act on this request." } as const);
    if (res.ok) {
      setResolved((r) => ({ ...r, [n.id]: accept ? "ACCEPTED" : "DECLINED" }));
    } else {
      toast.error(res.error);
    }
    // Always refetch: on success to pick up the now-resolved row, and on error
    // (e.g. "Already resolved.") to drop a stale row the server has since closed.
    mutate();
  };

  const row = (n: Notif) => {
    const actionable = isActionableRequest(n);
    // From the hub, not a person (an outcome, a new event): the sentence leads, no "?" avatar.
    const fromHub = !n.actorName && (n.entityType === "contribution" || n.entityType === "event" || n.type === "TASK_DUE");
    const decided = resolved[n.id];
    return (
      <li key={n.id} className={n.readAt ? "" : "bg-ccm-sky/10"}>
        <div className="flex items-start gap-3 p-4">
          {fromHub ? (
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ccm-sky/25 text-ccm-sea" aria-hidden>
              <Bell className="size-4" />
            </span>
          ) : (
            <Avatar className="size-9 shrink-0">
              {n.actorImage && <AvatarImage src={n.actorImage} alt="" />}
              <AvatarFallback>{(n.actorName ?? "?").slice(0, 1)}</AvatarFallback>
            </Avatar>
          )}
          <div className="min-w-0 flex-1">
            {fromHub ? (
              n.snippet && <p className="text-sm"><bdi>{renderSnippet(n.snippet)}</bdi></p>
            ) : (
              <>
                <p className="text-sm">
                  {n.actorName && <span className="font-medium"><bdi>{n.actorName}</bdi></span>}{" "}
                  {verb(n.type)}
                </p>
                {n.snippet && <p className="truncate text-xs text-muted-foreground"><bdi>{renderSnippet(n.snippet)}</bdi></p>}
              </>
            )}
            {/* Where it happened: an outcome, a new event, or the exact workspace
                tab / doc / thread (resolved server-side, lib/notifications/links). */}
            {n.href && (
              <Link
                href={n.href}
                className="mt-0.5 inline-flex min-h-11 items-center text-xs font-bold text-ccm-sea hover:underline"
              >
                {t("view")}
              </Link>
            )}
            <p className="mt-0.5 text-xs text-muted-foreground">
              <RelativeTime date={n.createdAt} />
            </p>
            {actionable && (
              decided ? (
                <p className="mt-2 text-xs font-medium text-muted-foreground">
                  {decided === "ACCEPTED" ? t("accepted") : t("declined")}
                </p>
              ) : (
                <div className="mt-2 flex gap-2">
                  <Button size="sm" onClick={() => respond(n, true)}>{t("accept")}</Button>
                  <Button size="sm" variant="outline" onClick={() => respond(n, false)}>{t("decline")}</Button>
                </div>
              )
            )}
          </div>
        </div>
      </li>
    );
  };

  return (
    <div className={className}>
      {groups.map((g) => (
        <section key={g.key}>
          <h3 className="bg-muted/40 px-4 py-1.5 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {g.label}
          </h3>
          <ul className="divide-y">{g.items.map(row)}</ul>
        </section>
      ))}
    </div>
  );
}
