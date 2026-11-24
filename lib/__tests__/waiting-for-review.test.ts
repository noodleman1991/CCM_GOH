import { describe, expect, it, vi } from "vitest";
import { waitingForReview } from "@/payload/components/waiting-for-review";

/**
 * A stand-in for Payload with drafts: a decision saved as a draft (sent back,
 * rejected) lands in the newest version only; the main row keeps the status it
 * had when it was last published or created. `draft: true` reads the newest
 * version, as the admin list and the moderation page do; `count` has no
 * `draft` option and reads the main row.
 */
const DAY = 86_400_000;
const NOW = Date.parse("2026-11-24T12:00:00.000Z");
type Doc = { id: string; title: string; createdAt: string; moderationStatus: string };
const doc = (id: string, moderationStatus: string, days: number): Doc => ({ id, title: id, moderationStatus, createdAt: new Date(NOW - days * DAY).toISOString() });

const mainRows: Record<string, Doc[]> = {
  caseStudies: [doc("sent-back", "pending", 30), doc("rejected", "pending", 20), doc("waiting", "pending", 3)],
};
const newestVersions: Record<string, Doc[]> = {
  caseStudies: [doc("sent-back", "revision", 30), doc("rejected", "rejected", 20), doc("waiting", "pending", 3)],
};

type Args = { collection: string; where?: { moderationStatus?: { equals?: string } }; draft?: boolean; limit?: number };
const matching = (rows: Record<string, Doc[]>, { collection, where }: Args) =>
  (rows[collection] ?? []).filter((d) => d.moderationStatus === where?.moderationStatus?.equals);

const payload = {
  find: async (args: Args) => {
    const docs = matching(args.draft ? newestVersions : mainRows, args).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    return { docs: docs.slice(0, args.limit ?? 10), totalDocs: docs.length };
  },
  count: async (args: Args) => ({ totalDocs: matching(mainRows, args).length }),
};

describe("what the admin home counts as waiting for review (review fix 2026-11-24)", () => {
  it("goes by each submission's newest version, as the moderation page does", async () => {
    const review = await waitingForReview(payload as never, NOW);
    expect(review).not.toBeNull();
    const caseStudies = review?.byType.find((t) => t.collection === "caseStudies");
    expect(caseStudies?.count).toBe(1);
    expect(review?.total).toBe(1);
    expect(review?.sentBack).toBe(1);
    expect(review?.rows.map((r) => r.label)).toEqual(["waiting"]);
  });
});

describe("when a read fails (2026-11-24)", () => {
  it("says so instead of showing nothing waiting, and logs why", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => {});
    const failing = {
      ...payload,
      find: async (args: Args) => {
        if (args.collection === "events") throw new Error("relation \"events\" does not exist");
        return payload.find(args);
      },
    };
    await expect(waitingForReview(failing as never, NOW)).resolves.toBeNull();
    expect(logged).toHaveBeenCalledWith(expect.stringContaining("[admin home]"), expect.any(Error));
    logged.mockRestore();
  });
});
