import Link from "next/link";
import type { DraftsSummary } from "./unpublished";
import type { ReviewSummary } from "./pending-review";
import { ago, daysAgo } from "./ago";

/**
 * The admin home's two "what's still pending" panels, side by side
 * (2026-11-24): the team's drafts, and what members sent in for review.
 * Presentational only; the admin home reads the numbers. Styles: `.ccm-pending`
 * and `.ccm-card` in app/(payload)/custom.scss.
 */

const note: React.CSSProperties = { margin: "0.5rem 0 0", opacity: 0.8, fontSize: "0.9rem" };
const totals: React.CSSProperties = { margin: "0.85rem 0 0" };
const counts: React.CSSProperties = { display: "flex", flexWrap: "wrap", gap: "0.35rem 1.25rem", margin: "0.6rem 0 0", padding: 0, listStyle: "none", fontSize: "0.9rem" };
const items: React.CSSProperties = { display: "grid", gap: "0.4rem", margin: "0.85rem 0 0", padding: 0, listStyle: "none" };
const quiet: React.CSSProperties = { opacity: 0.7 };
const overdue: React.CSSProperties = { padding: "0.05rem 0.4rem", borderRadius: "0.35rem", background: "#FEF3C7", color: "#78350F", fontWeight: 700 };

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** "6 pages · 0 project pages …": a count with items links to them; a zero stays quiet. */
function Counts({ entries }: { entries: ReadonlyArray<{ text: string; href: string | null }> }) {
  return (
    <ul style={counts}>
      {entries.map((e) => (
        <li key={e.text}>{e.href ? <Link href={e.href}>{e.text}</Link> : <span style={quiet}>{e.text}</span>}</li>
      ))}
    </ul>
  );
}

function DraftsPanel({ drafts }: { drafts: DraftsSummary | null }) {
  return (
    <section className="ccm-card" aria-labelledby="ccm-drafts">
      <h2 id="ccm-drafts">Drafts</h2>
      {drafts === null ? (
        <p style={note}>Couldn’t check drafts just now. Refresh the page to try again.</p>
      ) : drafts.total === 0 ? (
        <p style={note}>Nothing waiting to be published. Visitors see the newest version of every page, project and reader document.</p>
      ) : (
        <>
          <p style={note}>Saved but not published: visitors don&apos;t see these until someone opens one and presses Publish.</p>
          <p style={totals}>
            <strong>{count(drafts.total, "draft", "drafts")}</strong>
            {drafts.neverPublished > 0 ? ` · ${drafts.neverPublished} never published` : ""}
            {drafts.changesNotLive > 0 ? ` · ${drafts.changesNotLive} with changes not live` : ""}
          </p>
          <Counts entries={drafts.byKind} />
          <ul style={items}>
            {drafts.rows.map((r) => (
              <li key={r.href}>
                <span style={quiet}>{r.kind} · </span>
                <Link href={r.href}>{r.label}</Link>
                <span style={quiet}>
                  {" "}
                  — {r.neverPublished ? "not live yet" : "changes not live"}
                  {r.updatedAt || r.by ? ", saved" : ""}
                  {r.updatedAt ? ` ${ago(r.updatedAt)}` : ""}
                  {r.by ? ` by ${r.by}` : ""}
                </span>
              </li>
            ))}
          </ul>
          {drafts.total > drafts.rows.length && (
            <p style={note}>
              The {drafts.rows.length} most recent of {drafts.total}.
            </p>
          )}
        </>
      )}
    </section>
  );
}

function ReviewPanel({ review }: { review: ReviewSummary | null }) {
  return (
    <section className="ccm-card" aria-labelledby="ccm-review">
      <h2 id="ccm-review">Waiting for review</h2>
      {review === null ? (
        <p style={note}>Couldn’t check what’s waiting for review just now. Refresh the page, or open the moderation page below.</p>
      ) : review.total === 0 ? (
        <p style={note}>
          Nothing waiting for review. New submissions from members appear here.
          {review.sentBack > 0 ? ` ${count(review.sentBack, "submission is", "submissions are")} back with members for changes.` : ""}
        </p>
      ) : (
        <>
          <p style={note}>Sent in by members, waiting for a decision.</p>
          <p style={totals}>
            <strong>{count(review.total, "submission", "submissions")}</strong>
            {review.sentBack > 0 ? ` · ${review.sentBack} more back with members for changes` : ""}
          </p>
          <Counts entries={review.byType} />
          <ul style={items}>
            {review.rows.map((r) => (
              <li key={r.href}>
                <span style={quiet}>{r.kind} · </span>
                <Link href={r.href}>{r.label}</Link>
                <span style={quiet}> — </span>
                <span style={r.overdue ? overdue : quiet}>sent in {daysAgo(r.waitingDays)}</span>
              </li>
            ))}
          </ul>
          <p style={note}>Open one to decide: Approve, Request Revision and Reject are at the top of each submission.</p>
        </>
      )}
      <p style={note}>
        <Link href="/en/moderation">Open the moderation page →</Link>
      </p>
    </section>
  );
}

/** A null summary means its read failed: that panel says it couldn’t check. */
export function PendingPanels({ drafts, review }: { drafts: DraftsSummary | null; review: ReviewSummary | null }) {
  return (
    <div className="ccm-pending">
      <DraftsPanel drafts={drafts} />
      <ReviewPanel review={review} />
    </div>
  );
}
