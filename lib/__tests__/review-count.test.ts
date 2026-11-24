import { beforeEach, describe, expect, it, vi } from "vitest";

/**
 * The staff menu's "waiting for review" badge (review fix 2026-11-24): it must
 * agree with the moderation page and the admin home, which go by each
 * submission's newest version. On case studies and lived experiences a
 * send-back or reject is saved as a draft, so the main row (what `count`
 * reads) keeps saying "pending".
 */
type Doc = { id: string; moderationStatus: string };
const mainRows: Record<string, Doc[]> = {
  caseStudies: [
    { id: "sent-back", moderationStatus: "pending" },
    { id: "rejected", moderationStatus: "pending" },
    { id: "waiting", moderationStatus: "pending" },
  ],
};
const newestVersions: Record<string, Doc[]> = {
  caseStudies: [
    { id: "sent-back", moderationStatus: "revision" },
    { id: "rejected", moderationStatus: "rejected" },
    { id: "waiting", moderationStatus: "pending" },
  ],
};
type Args = { collection: string; where?: { moderationStatus?: { equals?: string } }; draft?: boolean };
const matching = (rows: Record<string, Doc[]>, { collection, where }: Args) =>
  (rows[collection] ?? []).filter((d) => d.moderationStatus === where?.moderationStatus?.equals);

vi.mock("server-only", () => ({}));
vi.mock("@payload-config", () => ({ default: {} }));
vi.mock("payload", () => ({
  getPayload: async () => ({
    find: async (args: Args) => {
      const docs = matching(args.draft ? newestVersions : mainRows, args);
      return { docs: docs.slice(0, 1), totalDocs: docs.length };
    },
    count: async (args: Args) => ({ totalDocs: matching(mainRows, args).length }),
  }),
}));
vi.mock("@/lib/comments/moderation-queue", () => ({
  getQueue: async () => [],
  getQueueCounts: async () => ({ pending: 1, flagged: 1 }),
}));

import { getReviewCount } from "@/lib/moderation/review-queue";

describe("the staff menu's review badge", () => {
  beforeEach(() => vi.clearAllMocks());

  it("counts submissions by their newest version, plus held and flagged comments", async () => {
    await expect(getReviewCount()).resolves.toBe(1 + 2);
  });
});
