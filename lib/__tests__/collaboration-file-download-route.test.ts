import { describe, it, expect, vi, beforeEach } from "vitest";

const authorizeCollab = vi.hoisted(() => vi.fn());
vi.mock("@/lib/collaboration/service", () => ({ authorizeCollab }));
const findUnique = vi.hoisted(() => vi.fn());
vi.mock("@/lib/prisma", () => ({ prisma: { collaborationFile: { findUnique } } }));
vi.mock("@/lib/r2", () => ({
  r2Configured: () => true,
  fileUrl: vi.fn(async (key: string, ttl: number) => `https://r2.example/${key}?ttl=${ttl}`),
}));

import { GET } from "@/app/api/collaborations/[id]/files/[fileId]/route";

const call = (id: string, fileId: string) => GET({} as never, { params: Promise.resolve({ id, fileId }) });

beforeEach(() => {
  vi.clearAllMocks();
  authorizeCollab.mockResolvedValue({ actorId: "u1", role: "VIEWER" });
  findUnique.mockResolvedValue({ collaborationId: "c1", r2Key: "members/c1/abc/report.pdf" });
});

describe("file download route", () => {
  it("redirects members to a freshly signed, short-lived link", async () => {
    const res = await call("c1", "f1");
    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toBe("https://r2.example/members/c1/abc/report.pdf?ttl=60");
    expect(res.headers.get("cache-control")).toContain("no-store");
    expect(authorizeCollab).toHaveBeenCalledWith("c1", "collab:readFiles");
  });
  it("refuses people who can't read the workspace's files", async () => {
    authorizeCollab.mockRejectedValueOnce(new Error("Forbidden"));
    expect((await call("c1", "f1")).status).toBe(403);
    expect(findUnique).not.toHaveBeenCalled();
  });
  it("won't serve another workspace's file through this one", async () => {
    findUnique.mockResolvedValueOnce({ collaborationId: "other", r2Key: "members/other/x/secret.pdf" });
    expect((await call("c1", "f1")).status).toBe(404);
  });
});
