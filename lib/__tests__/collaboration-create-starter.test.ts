import { describe, it, expect, vi, beforeEach } from "vitest";
import en from "@/messages/en.json";
import ar from "@/messages/ar.json";

/**
 * Creating a workspace from an idea: the workspace starts with that idea's
 * plan, in the creator's language. Without one, the general seed is used.
 */

const { prisma, seedWorkspace } = vi.hoisted(() => ({
  prisma: { collaboration: { create: vi.fn(async () => ({ id: "c1" })) } },
  seedWorkspace: vi.fn(async () => undefined),
}));

vi.mock("@/lib/prisma", () => ({ prisma }));
vi.mock("@/lib/collaboration/seed", () => ({ seedWorkspace }));
vi.mock("@/lib/collaboration/access-server", () => ({
  getCollaborationAccessFor: vi.fn(async () => ({ workspaces: { see: true, create: true } })),
}));
vi.mock("@/lib/authz", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/authz")>();
  return { ...actual, getActor: vi.fn(async () => ({ id: "u1", role: "USER" })) };
});
vi.mock("@/lib/analytics/server", () => ({ captureAfterResponse: vi.fn() }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/lib/content/discovery", () => ({}));
vi.mock("@/lib/actions/workspace-outputs", () => ({ addOutput: vi.fn() }));
vi.mock("@/lib/notifications/service", () => ({ createNotification: vi.fn() }));
vi.mock("@/lib/notifications/emit", () => ({ emitLifecycle: vi.fn() }));
vi.mock("@/lib/rate-limit", () => ({ assertRateLimit: vi.fn(async () => undefined), RateLimitError: class extends Error {} }));
vi.mock("@clerk/nextjs/server", () => ({ auth: vi.fn(async () => ({ userId: "clerk_1" })) }));
vi.mock("next-intl/server", () => ({
  getTranslations: vi.fn(async ({ locale, namespace }: { locale: string; namespace: string }) => {
    const root = ({ en, ar } as Record<string, unknown>)[locale] as Record<string, unknown>;
    return (key: string) =>
      [namespace, ...key.split(".")].reduce<unknown>((node, part) => (node as Record<string, unknown>)[part], root);
  }),
}));

import { createCollaboration } from "@/lib/actions/collaboration";
import { captureAfterResponse } from "@/lib/analytics/server";

type SeedArg = { stages: string[]; tasks: { stage: number; title: string }[]; doc: { title: string } } | undefined;
const seedOf = () => (seedWorkspace.mock.calls[0] as unknown as [unknown, string, string, SeedArg])[3];

describe("createCollaboration with an idea to start from", () => {
  beforeEach(() => vi.clearAllMocks());

  it("seeds the idea's plan in the creator's language", async () => {
    const res = await createCollaboration({ title: "قصة", visibility: "MEMBERS", starter: "livedExperience", locale: "ar" });
    expect(res).toEqual({ ok: true, id: "c1" });
    const seed = seedOf();
    expect(seed?.stages).toEqual(["الاتفاق معًا", "التسجيل", "الكتابة", "موافقته الأخيرة"]);
    expect(seed?.tasks).toHaveLength(4);
    expect(seed?.doc.title).toBe("القصة");
  });

  it("falls back to English when no language is given", async () => {
    await createCollaboration({ title: "Report", visibility: "MEMBERS", starter: "researchOutput" });
    expect(seedOf()?.stages[0]).toBe("Scope it");
  });

  it("uses the general seed without an idea", async () => {
    await createCollaboration({ title: "Plain", visibility: "MEMBERS" });
    expect(seedOf()).toBeUndefined();
  });

  it("says in analytics which kind of work the workspace started for", async () => {
    await createCollaboration({ title: "Story", visibility: "MEMBERS", starter: "livedExperience" });
    await createCollaboration({ title: "Plain", visibility: "PUBLIC" });
    expect(vi.mocked(captureAfterResponse).mock.calls.map(([e]) => e.properties)).toEqual([
      { visibility: "MEMBERS", starter: "livedExperience" },
      { visibility: "PUBLIC", starter: "none" },
    ]);
  });

  it("refuses an unknown idea before creating anything", async () => {
    const res = await createCollaboration({ title: "X", visibility: "MEMBERS", starter: "nope" as never });
    expect(res.ok).toBe(false);
    expect(prisma.collaboration.create).not.toHaveBeenCalled();
  });
});
