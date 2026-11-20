import { describe, it, expect, vi, beforeEach } from "vitest";

const findMany = vi.hoisted(() => vi.fn(async (_args: unknown) => [] as unknown[]));
vi.mock("server-only", () => ({}));
vi.mock("@/lib/prisma", () => ({
  prisma: { comment: { findMany: (a: unknown) => findMany(a) } },
  safeQuery: async <T,>(fn: () => Promise<T>) => ({ success: true, data: await fn() }),
}));

import { listComments } from "@/lib/comments/queries";
import { encodeCursor } from "@/lib/comments/types";

type Where = { AND?: unknown[]; OR?: unknown[] };
const whereOf = () => (findMany.mock.calls[0][0] as { where: Where }).where;

beforeEach(() => findMany.mockClear());

describe("listComments paging keeps the visibility rule", () => {
  it("page 1: only visible comments (plus my own held ones)", async () => {
    await listComments({ targetType: "collaborationThread", targetId: "t1", viewerId: "u1" });
    const where = whereOf();
    expect(where.OR).toBeUndefined();
    expect(where.AND).toEqual([{ OR: [{ status: "VISIBLE" }, { status: "PENDING", authorId: "u1" }] }]);
  });

  it("page 2+: the cursor is added, never replacing the visibility rule", async () => {
    const cursor = encodeCursor(new Date("2026-11-20T10:00:00Z"), "c9");
    await listComments({ targetType: "collaborationThread", targetId: "t1", viewerId: null, cursor });
    const where = whereOf();
    expect(where.AND?.[0]).toEqual({ status: "VISIBLE" });
    expect(JSON.stringify(where.AND?.[1])).toContain("c9");
    expect(where.AND).toHaveLength(2);
  });
});
