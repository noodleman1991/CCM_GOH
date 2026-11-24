import Link from "next/link";
import { getPayload } from "payload";
import config from "@payload-config";
import { MODERATED_COLLECTIONS } from "@/payload/moderation/workflows";
import { latestChanges, type Change } from "./recent-changes";
import { countTagGaps, needsTagsRows, type NeedsTagsRow } from "./needs-tags";
import { CREATE_CARDS, UNPUBLISHED_KINDS, draftsSummary, unpublishedRows, type DraftsSummary, type UnpublishedKind } from "./unpublished";
import { reviewRows, reviewSummary, type ReviewSummary } from "./pending-review";
import { PendingPanels } from "./pending-panels";
import { ago } from "./ago";

/**
 * The first thing an editor sees in /admin (editor-experience spec §3.6):
 * what they can create, what is still pending, side by side: the team's drafts
 * and what members sent in for review (2026-11-24), shortcuts to what they
 * edit most, and the latest changes. Payload's own collection grid follows below.
 *
 * Styles: the hub's card / shortcut / button classes in app/(payload)/custom.scss.
 *
 * A server component (a `beforeDashboard` slot, which receives `user`), so it
 * may read through the Local API. It imports pure modules only — see
 * payload-admin-client-import-gotcha.
 */
const heading: React.CSSProperties = { margin: "0 0 0.75rem", font: "700 1.15rem/1.2 var(--ccm-font-heading)", color: "var(--ccm-midnight)" };
const hint: React.CSSProperties = { display: "block", marginTop: "0.3rem", font: "400 0.85rem/1.35 var(--ccm-font-body)", opacity: 0.75 };

type Row = Record<string, unknown>;
const str = (v: unknown) => (typeof v === "string" ? v : "");

async function recentChanges(payload: Awaited<ReturnType<typeof getPayload>>): Promise<Change[]> {
  const [pages, communities, homepage] = await Promise.all([
    payload
      .find({ collection: "pages", select: { title: true, updatedAt: true } as never, sort: "-updatedAt", limit: 5, draft: true, locale: "en", depth: 0, overrideAccess: true })
      .catch(() => ({ docs: [] })),
    payload
      .find({ collection: "regionalCommunities", select: { name: true, updatedAt: true } as never, sort: "-updatedAt", limit: 5, draft: true, locale: "en", depth: 0, overrideAccess: true })
      .catch(() => ({ docs: [] })),
    payload.findGlobal({ slug: "homepage", draft: true, depth: 0, overrideAccess: true }).catch(() => null),
  ]);
  const changes: Change[] = [
    ...(pages.docs as Row[]).map((d) => ({ kind: "Page", label: str(d.title) || "Untitled page", href: `/admin/collections/pages/${String(d.id)}`, updatedAt: str(d.updatedAt) })),
    ...(communities.docs as Row[]).map((d) => ({ kind: "Community", label: str(d.name) || "Community", href: `/admin/collections/regionalCommunities/${String(d.id)}`, updatedAt: str(d.updatedAt) })),
    ...(homepage?.updatedAt ? [{ kind: "Homepage", label: "Homepage", href: "/admin/globals/homepage", updatedAt: str(homepage.updatedAt) }] : []),
  ];
  return latestChanges(changes.filter((c) => c.updatedAt), 8);
}

/**
 * Pages, projects, project pages and reader documents whose newest version is
 * a draft — the "review before it goes live" list. `draft: true` reads each
 * one's newest version, all of them (drafts run to tens), so the counts are
 * exact; the second read says which already have a live one.
 */
async function notPublishedYet(payload: Awaited<ReturnType<typeof getPayload>>): Promise<DraftsSummary> {
  const lists = await Promise.all(
    (Object.keys(UNPUBLISHED_KINDS) as UnpublishedKind[]).map(async (kind) => {
      const [drafts, live] = await Promise.all([
        payload
          .find({
            collection: kind,
            where: { _status: { equals: "draft" } },
            select: { [UNPUBLISHED_KINDS[kind].name]: true, _status: true, updatedAt: true } as never,
            sort: "-updatedAt",
            pagination: false,
            draft: true,
            locale: "en",
            depth: 0,
            overrideAccess: true,
          })
          .catch(() => ({ docs: [] })),
        payload
          .find({ collection: kind, where: { _status: { equals: "published" } }, select: { _status: true } as never, pagination: false, depth: 0, overrideAccess: true })
          .catch(() => ({ docs: [] })),
      ]);
      return { kind, rows: unpublishedRows(drafts.docs as Row[], kind, new Set((live.docs as Row[]).map((d) => String(d.id)))) };
    }),
  );
  return draftsSummary(lists, 5);
}

/**
 * What members sent in that still needs a decision, per type, with the
 * longest-waiting few (2026-11-24).
 */
async function waitingForReview(payload: Awaited<ReturnType<typeof getPayload>>): Promise<ReviewSummary> {
  const now = Date.now();
  const lists = await Promise.all(
    MODERATED_COLLECTIONS.map(async (collection) => {
      const [[pending, revision], waitingLongest] = await Promise.all([
        Promise.all(
          (["pending", "revision"] as const).map((status) =>
            payload
              .count({ collection, where: { moderationStatus: { equals: status } }, overrideAccess: true })
              .then((r) => r.totalDocs)
              .catch(() => 0),
          ),
        ),
        // The longest-waiting few; titles in every language, so a member's own language shows.
        payload
          .find({
            collection,
            where: { moderationStatus: { equals: "pending" } },
            select: { title: true, createdAt: true } as never,
            sort: "createdAt",
            limit: 5,
            locale: "all",
            depth: 0,
            overrideAccess: true,
          })
          .catch(() => ({ docs: [] })),
      ]);
      return { collection, pending, revision, rows: reviewRows(waitingLongest.docs as Row[], collection, now) };
    }),
  );
  return reviewSummary(lists, 5);
}

/**
 * Content visitors filter by tags, each with the rule its site reader uses for
 * "visible" (lib/content/internal/payload/*). Events have no tags yet — they
 * arrive with the events project.
 */
const PUBLISHED = { _status: { equals: "published" } };
const APPROVED = { moderationStatus: { equals: "approved" } };
const TAGGED: Array<{ collection: "caseStudies" | "livedExperiences" | "newsPosts" | "researchOutputs" | "agendas"; label: string; where: Row }> = [
  { collection: "caseStudies", label: "Case studies", where: { and: [PUBLISHED, APPROVED] } },
  { collection: "livedExperiences", label: "Lived experiences", where: { and: [PUBLISHED, { or: [APPROVED, { moderationStatus: { exists: false } }] }] } },
  { collection: "newsPosts", label: "News", where: PUBLISHED },
  { collection: "researchOutputs", label: "Research outputs", where: APPROVED },
  { collection: "agendas", label: "Agendas", where: {} },
];

/** Per content type, how many items visitors can see have no Themes / no Communities tag. */
async function needsTags(payload: Awaited<ReturnType<typeof getPayload>>): Promise<NeedsTagsRow[]> {
  const tags = await payload
    .find({ collection: "tags", select: { category: true } as never, pagination: false, depth: 0, overrideAccess: true })
    .catch(() => ({ docs: [] }));
  const categories = new Map((tags.docs as Row[]).map((t) => [String(t.id), str(t.category)]));
  if (categories.size === 0) return [];
  const counts = await Promise.all(
    TAGGED.map(async ({ collection, label, where }) => {
      const res = await payload
        .find({
          collection,
          where: where as never,
          select: { tags: true } as never,
          pagination: false,
          sort: "createdAt",
          depth: 0,
          overrideAccess: true,
        })
        .catch(() => ({ docs: [] }));
      return { collection, label, ...countTagGaps(res.docs as Row[], categories) };
    }),
  );
  return needsTagsRows(counts);
}

/** A community lead's home: the communities they look after, with Edit and View on site. */
async function LeadHome({ clerkId }: { clerkId: string }) {
  const payload = await getPayload({ config });
  const res = await payload
    .find({
      collection: "regionalCommunities",
      where: { leadIds: { in: [clerkId] } },
      select: { name: true, slug: true, updatedAt: true } as never,
      draft: true,
      depth: 0,
      locale: "en",
      overrideAccess: true,
    })
    .catch(() => ({ docs: [] }));
  const communities = res.docs as Row[];
  return (
    <div className="ccm-card">
      <h2>{communities.length === 1 ? "Your community" : "Your communities"}</h2>
      {communities.length === 0 ? (
        <p style={{ margin: "0.75rem 0 0", opacity: 0.8 }}>You aren&apos;t a lead for any community yet — ask the team to add you.</p>
      ) : (
        <ul style={{ margin: "0.75rem 0 0", padding: 0, listStyle: "none", display: "grid", gap: "0.75rem" }}>
          {communities.map((c) => (
            <li key={String(c.id)} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.75rem 1.25rem" }}>
              <strong>{str(c.name) || "Community"}</strong>
              {str(c.updatedAt) && <span style={{ opacity: 0.7 }}>Last changed {ago(str(c.updatedAt))}</span>}
              <Link className="ccm-button" href={`/admin/collections/regionalCommunities/${String(c.id)}`}>Edit</Link>
              <a className="ccm-button ccm-button--secondary" href={`/en/communities/${str(c.slug)}`}>View on site</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export async function EditorDashboard({ user }: { user?: { role?: string | null; clerkId?: string | null } | null }) {
  if (user?.role === "community_editor") return user.clerkId ? <LeadHome clerkId={user.clerkId} /> : null;

  const payload = await getPayload({ config });
  const [review, changes, untagged, unpublished] = await Promise.all([
    waitingForReview(payload),
    recentChanges(payload),
    needsTags(payload),
    notPublishedYet(payload),
  ]);

  const shortcuts = [
    { href: "/admin/globals/homepage", label: "Edit the homepage" },
    { href: "/admin/collections/pages", label: "Pages" },
    { href: "/admin/collections/regionalCommunities", label: "Communities" },
  ];

  return (
    <div>
      <h2 style={heading}>Create</h2>
      <div className="ccm-shortcuts">
        {CREATE_CARDS.map((c) => (
          <Link key={c.href} href={c.href} className="ccm-shortcut">
            <span>
              <span style={{ display: "block" }}>{c.label}</span>
              <span style={hint}>{c.description}</span>
            </span>
            <span aria-hidden="true">+</span>
          </Link>
        ))}
      </div>

      <PendingPanels drafts={unpublished} review={review} />

      <div className="ccm-shortcuts">
        {shortcuts.map((s) => (
          <Link key={s.href} href={s.href} className="ccm-shortcut">
            <span>{s.label}</span>
            <span aria-hidden="true">→</span>
          </Link>
        ))}
      </div>

      {untagged.length > 0 && (
        <div className="ccm-card">
          <h2>Needs tags</h2>
          <p style={{ margin: "0.5rem 0 0", opacity: 0.8, fontSize: "0.9rem" }}>
            Visitors filter by Themes and Communities tags. These published items don&apos;t have them yet, so filters can&apos;t find them.
          </p>
          <ul style={{ margin: "0.75rem 0 0", padding: 0, listStyle: "none", display: "grid", gap: "0.4rem" }}>
            {untagged.map((r) => (
              <li key={r.collection}>
                <strong>{r.label}</strong> ({r.total}):{" "}
                {r.noThemes.href ? <Link href={r.noThemes.href}>{r.noThemes.count} without themes</Link> : <span style={{ opacity: 0.7 }}>all have themes</span>}
                {" · "}
                {r.noCommunities.href ? (
                  <Link href={r.noCommunities.href}>{r.noCommunities.count} without communities</Link>
                ) : (
                  <span style={{ opacity: 0.7 }}>all have communities</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {changes.length > 0 && (
        <div className="ccm-card">
          <h2>Recent changes</h2>
          <ul style={{ margin: "0.75rem 0 0", padding: 0, listStyle: "none", display: "grid", gap: "0.4rem" }}>
            {changes.map((c) => (
              <li key={`${c.href}-${c.updatedAt}`}>
                <span style={{ opacity: 0.7 }}>{c.kind} · </span>
                <Link href={c.href}>{c.label}</Link>
                <span style={{ opacity: 0.7 }}> — {ago(c.updatedAt)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default EditorDashboard;
