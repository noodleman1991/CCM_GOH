import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

/**
 * The profile editor's private draft route: every read and write is the
 * signed-in member's own row, an empty draft is no draft, and a body that
 * isn't a draft never reaches the database.
 */
const { prisma, session, limiter } = vi.hoisted(() => ({
  prisma: {
    profileDraft: { findUnique: vi.fn(), upsert: vi.fn(), deleteMany: vi.fn() },
  },
  session: { userId: "user_1" as string | null },
  limiter: { response: null as Response | null },
}));
vi.mock("@/lib/prisma", () => ({ prisma }));
vi.mock("@/lib/rate-limit-route", () => ({ rateLimitRequest: vi.fn(async () => limiter.response) }));
vi.mock("@clerk/nextjs/server", () => ({ auth: vi.fn(async () => ({ userId: session.userId })) }));

import { DELETE, GET, PUT } from "@/app/api/profile/draft/route";

const put = (body: string) =>
  PUT(new NextRequest("http://localhost/api/profile/draft", { method: "PUT", body, headers: { "Content-Type": "application/json" } }));

beforeEach(() => {
  vi.clearAllMocks();
  session.userId = "user_1";
  limiter.response = null;
  prisma.profileDraft.upsert.mockResolvedValue({ updatedAt: new Date("2026-12-04T10:00:00Z") });
  prisma.profileDraft.deleteMany.mockResolvedValue({ count: 1 });
});

describe("GET /api/profile/draft", () => {
  it("returns the caller's own draft, never cached", async () => {
    prisma.profileDraft.findUnique.mockResolvedValue({ fields: { bio: "Hi" }, updatedAt: new Date("2026-12-04T10:00:00Z") });
    const res = await GET();
    expect(res.status).toBe(200);
    expect(res.headers.get("Cache-Control")).toBe("private, no-store");
    expect(prisma.profileDraft.findUnique).toHaveBeenCalledWith(expect.objectContaining({ where: { userId: "user_1" } }));
    expect((await res.json()).draft.fields).toEqual({ bio: "Hi" });
  });

  it("is null when there is none", async () => {
    prisma.profileDraft.findUnique.mockResolvedValue(null);
    expect(await (await GET()).json()).toEqual({ draft: null });
  });

  it("needs a signed-in member", async () => {
    session.userId = null;
    expect((await GET()).status).toBe(401);
    expect(prisma.profileDraft.findUnique).not.toHaveBeenCalled();
  });
});

describe("PUT /api/profile/draft (autosave)", () => {
  it("keeps the known fields as the caller's draft", async () => {
    const res = await put(JSON.stringify({ fields: { headline: "New", role: "admin" } }));
    expect(res.status).toBe(200);
    expect(prisma.profileDraft.upsert).toHaveBeenCalledWith({
      where: { userId: "user_1" },
      create: { userId: "user_1", fields: { headline: "New" } },
      update: { fields: { headline: "New" } },
      select: { updatedAt: true },
    });
    expect(await res.json()).toEqual({ savedAt: "2026-12-04T10:00:00.000Z" });
  });

  it("an empty draft removes the draft", async () => {
    const res = await put('{"fields":{}}');
    expect(res.status).toBe(200);
    expect(prisma.profileDraft.deleteMany).toHaveBeenCalledWith({ where: { userId: "user_1" } });
    expect(prisma.profileDraft.upsert).not.toHaveBeenCalled();
  });

  it("refuses what isn't a draft, and anything too large, before the database", async () => {
    expect((await put("not json")).status).toBe(400);
    expect((await put(JSON.stringify({ fields: { bio: "x".repeat(210 * 1024) } }))).status).toBe(413);
    expect(prisma.profileDraft.upsert).not.toHaveBeenCalled();
  });

  it("answers the rate limit's 429 as it is", async () => {
    limiter.response = new Response(null, { status: 429 });
    expect((await put('{"fields":{"bio":"a"}}')).status).toBe(429);
    expect(prisma.profileDraft.upsert).not.toHaveBeenCalled();
  });

  it("needs a signed-in member", async () => {
    session.userId = null;
    expect((await put('{"fields":{"bio":"a"}}')).status).toBe(401);
    expect(prisma.profileDraft.upsert).not.toHaveBeenCalled();
  });
});

describe("DELETE /api/profile/draft (discard)", () => {
  it("removes only the caller's draft", async () => {
    const res = await DELETE(new NextRequest("http://localhost/api/profile/draft", { method: "DELETE" }));
    expect(res.status).toBe(200);
    expect(prisma.profileDraft.deleteMany).toHaveBeenCalledWith({ where: { userId: "user_1" } });
  });
});
