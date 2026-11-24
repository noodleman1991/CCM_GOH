import type { ModeratedCollection } from "@/payload/moderation/workflows";

/**
 * The admin home's "Waiting for review" panel (2026-11-24): what members sent
 * in that still needs a decision, longest-waiting first. Pure, safe for any
 * admin component (payload-admin-client-import-gotcha).
 */
type Row = Record<string, unknown>;

/** A member waiting this many days or more is shown in amber. */
export const REVIEW_OVERDUE_DAYS = 7;

export const REVIEW_KINDS: Record<ModeratedCollection, { kind: string; plural: string }> = {
  caseStudies: { kind: "Case study", plural: "Case studies" },
  events: { kind: "Event", plural: "Events" },
  livedExperiences: { kind: "Lived experience", plural: "Lived experiences" },
  researchOutputs: { kind: "Research output", plural: "Research outputs" },
};

export type ReviewRow = {
  kind: string;
  label: string;
  href: string;
  /** When it was sent in. Only case studies record later reviews, so a resubmission counts from the first time. */
  sentAt: string;
  waitingDays: number;
  overdue: boolean;
};

const DAY = 86_400_000;

/** A title as sent in: plain text, or one per language (read with `locale: "all"`), English first. */
function titleOf(value: unknown): string {
  if (typeof value === "string") return value.trim();
  if (value && typeof value === "object") {
    const byLocale = value as Record<string, unknown>;
    const texts = [byLocale.en, ...Object.values(byLocale)].filter((v): v is string => typeof v === "string" && v.trim() !== "");
    return texts[0]?.trim() ?? "";
  }
  return "";
}

export function reviewRows(docs: Row[], collection: ModeratedCollection, now: number): ReviewRow[] {
  return docs.map((d) => {
    const sentAt = typeof d.createdAt === "string" ? d.createdAt : "";
    const waitingDays = sentAt ? Math.max(0, Math.floor((now - Date.parse(sentAt)) / DAY)) : 0;
    return {
      kind: REVIEW_KINDS[collection].kind,
      label: titleOf(d.title) || "Untitled submission",
      href: `/admin/collections/${collection}/${String(d.id)}`,
      sentAt,
      waitingDays,
      overdue: waitingDays >= REVIEW_OVERDUE_DAYS,
    };
  });
}

export type ReviewSummary = {
  /** Submissions waiting for a decision. */
  total: number;
  /** Submissions sent back to members for changes: waiting on them, not on editors. */
  sentBack: number;
  /** Each type read, in the order given, said as "2 case studies"; `href` opens that type's waiting list, or is null when none wait. */
  byType: Array<{ collection: ModeratedCollection; text: string; count: number; href: string | null }>;
  /** The longest-waiting `n`, oldest first. */
  rows: ReviewRow[];
};

export function reviewSummary(
  lists: ReadonlyArray<{ collection: ModeratedCollection; pending: number; revision: number; rows: ReviewRow[] }>,
  n: number,
): ReviewSummary {
  const rows = lists
    .flatMap((l) => l.rows)
    .sort((a, b) => (a.sentAt < b.sentAt ? -1 : a.sentAt > b.sentAt ? 1 : 0))
    .slice(0, n);
  return {
    total: lists.reduce((sum, l) => sum + l.pending, 0),
    sentBack: lists.reduce((sum, l) => sum + l.revision, 0),
    byType: lists.map(({ collection, pending }) => ({
      collection,
      text: `${pending} ${(pending === 1 ? REVIEW_KINDS[collection].kind : REVIEW_KINDS[collection].plural).toLowerCase()}`,
      count: pending,
      href: pending > 0 ? `/admin/collections/${collection}?where[moderationStatus][equals]=pending` : null,
    })),
    rows,
  };
}
