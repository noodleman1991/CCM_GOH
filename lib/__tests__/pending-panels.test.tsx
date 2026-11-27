import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { PendingPanels } from "@/payload/components/pending-panels";
import { draftsSummary, unpublishedRows } from "@/payload/components/unpublished";
import { reviewRows, reviewSummary } from "@/payload/components/pending-review";

const DAY = 86_400_000;
const NOW = Date.now();
const daysAgo = (d: number) => new Date(NOW - d * DAY).toISOString();

const drafts = (n: number, live = 0) =>
  draftsSummary(
    [
      {
        kind: "pages",
        rows: unpublishedRows(
          Array.from({ length: n }, (_, i) => ({ id: `p${i}`, title: `Page ${i}`, _status: "draft", updatedAt: daysAgo(i) })),
          "pages",
          new Set(Array.from({ length: live }, (_, i) => `p${i}`)),
        ),
      },
    ],
    5,
  );

const review = (pending: number, revision: number, docs: Array<{ title: string; days: number }> = []) =>
  reviewSummary(
    [
      {
        collection: "researchOutputs",
        pending,
        revision,
        rows: reviewRows(docs.map((d, i) => ({ id: `r${i}`, title: d.title, createdAt: daysAgo(d.days) })), "researchOutputs", NOW),
      },
    ],
    5,
  );

const render = (d = drafts(6, 4), r = review(7, 3, [{ title: "Heat and sleep", days: 9 }, { title: "Lagos floods", days: 2 }])) =>
  renderToStaticMarkup(<PendingPanels drafts={d} review={r} />);

const itemWith = (html: string, text: string) => html.split("<li").find((li) => li.includes(text)) ?? "";

describe("drafts and submissions side by side on the admin home (2026-11-24)", () => {
  it("puts both panels in one row", () => {
    const html = render();
    const row = html.slice(html.indexOf('class="ccm-pending"'));
    expect(html).toContain('class="ccm-pending"');
    expect(row).toContain(">Drafts</h2>");
    expect(row).toContain(">Waiting for review</h2>");
  });

  it("gives each panel its totals and a count per type", () => {
    const html = render();
    expect(html).toContain("6 drafts");
    expect(html).toContain("2 never published");
    expect(html).toContain("4 with changes not live");
    expect(html).toContain('<a href="/admin/collections/pages?where[_status][equals]=draft">6 pages</a>');
    expect(html).toContain("0 project pages");
    expect(html).not.toMatch(/<a[^>]*>0 project pages<\/a>/);
    expect(html).toContain("7 submissions");
    // The sent-back ones are not among the 7, so the line must not read as "3 of the 7" (review fix).
    expect(html).toContain("3 more back with members for changes");
    expect(html).not.toContain("sent back to members");
    expect(html).toContain('<a href="/admin/collections/researchOutputs?where[moderationStatus][equals]=pending">7 research outputs</a>');
  });

  it("says 1 draft and 1 submission", () => {
    const html = render(drafts(1), review(1, 0, [{ title: "Only one", days: 1 }]));
    expect(html).toContain("1 draft<");
    expect(html).not.toContain("1 drafts");
    expect(html).toContain("1 submission<");
    expect(html).not.toContain("1 submissions");
  });

  it("lists submissions longest-waiting first, and marks a week or more", () => {
    const html = render();
    expect(html.indexOf("Heat and sleep")).toBeLessThan(html.indexOf("Lagos floods"));
    expect(itemWith(html, "Heat and sleep")).toContain("sent in 9 days ago");
    expect(itemWith(html, "Heat and sleep")).toContain("#78350F");
    expect(itemWith(html, "Lagos floods")).toContain("sent in 2 days ago");
    expect(itemWith(html, "Lagos floods")).not.toContain("#78350F");
  });

  it("leaves a zero out of both totals lines", () => {
    const allLive = render(drafts(3, 3), review(2, 0, [{ title: "A", days: 1 }]));
    expect(allLive).toContain("3 with changes not live");
    expect(allLive).not.toContain("never published");
    expect(allLive).not.toContain("back with members");
    const noneLive = render(drafts(3, 0));
    expect(noneLive).toContain("3 never published");
    expect(noneLive).not.toContain("with changes not live");
  });

  it("says where the decision buttons are, and names the decisions only there", () => {
    const html = render();
    expect(html).toContain("Sent in by members, waiting for a decision.");
    expect(html).toContain("Approve, Request Revision and Reject are at the top of each submission");
    expect(html).not.toContain("send it back for changes, or reject it");
  });

  it("reads as good news when nothing is pending", () => {
    const html = render(drafts(0), review(0, 0));
    expect(html).toContain("Nothing waiting to be published.");
    expect(html).toContain("Nothing waiting for review.");
    expect(html).not.toContain("0 drafts");
  });
});

describe("when the admin home couldn't read what's pending (2026-11-24)", () => {
  it("says it couldn't check, never that nothing is waiting", () => {
    const html = renderToStaticMarkup(<PendingPanels drafts={null} review={null} />);
    expect(html).toContain("Couldn’t check drafts just now");
    expect(html).toContain("Couldn’t check what’s waiting for review just now");
    expect(html).not.toContain("Nothing waiting");
    expect(html).toContain('href="/en/moderation"');
  });
});

describe("who saved each draft (2026-11-27)", () => {
  const one = (doc: Record<string, unknown>) =>
    renderToStaticMarkup(
      <PendingPanels drafts={draftsSummary([{ kind: "pages", rows: unpublishedRows([{ id: "p1", title: "Our team", _status: "draft", ...doc }], "pages") }], 5)} review={review(0, 0)} />,
    );

  it("names the editor after when it was saved", () => {
    const li = itemWith(one({ updatedAt: daysAgo(2), lastEditedBy: "Ana Silva" }), "Our team");
    expect(li).toMatch(/not live yet, saved .+ by Ana Silva/);
  });

  it("reads cleanly with only a name, or with neither", () => {
    expect(itemWith(one({ lastEditedBy: "Ana Silva" }), "Our team")).toContain("not live yet, saved by Ana Silva");
    const bare = itemWith(one({}), "Our team");
    expect(bare).toContain("not live yet");
    expect(bare).not.toContain("saved");
  });
});
