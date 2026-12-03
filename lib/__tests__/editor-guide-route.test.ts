import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { guideBucket, guideFile, singleRange } from "@/lib/editor-guide/files";

const actor = vi.fn();
vi.mock("@/lib/authz", () => ({
  getActor: () => actor(),
  isStaff: (a: { role: string } | null) => !!a && ["team_editor", "admin"].includes(a.role),
}));
import { GET } from "@/app/api/editor-guide/[...path]/route";

const get = (file: string, headers: Record<string, string> = {}) =>
  GET(new Request(`http://hub.test/api/editor-guide/${file}`, { headers }), { params: Promise.resolve({ path: file.split("/") }) });

beforeEach(() => {
  const dir = mkdtempSync(path.join(tmpdir(), "guide-"));
  mkdirSync(path.join(dir, "v"));
  writeFileSync(path.join(dir, "index.html"), "<p>guide</p>");
  writeFileSync(path.join(dir, "v/tour.mp4"), "0123456789");
  vi.stubEnv("EDITOR_GUIDE_DIR", dir);
});
afterEach(() => vi.unstubAllEnvs());

describe("editor guide route", () => {
  it("sends a signed-out reader to sign-in, and gives no video", async () => {
    actor.mockResolvedValue(null);
    const page = await get("index.html");
    expect(page.status).toBe(307);
    expect(page.headers.get("location")).toContain("/sign-in?redirect_url=%2Fapi%2Feditor-guide%2Findex.html");
    expect((await get("v/tour.mp4")).status).toBe(401);
  });

  it("refuses a member who is not staff", async () => {
    actor.mockResolvedValue({ id: "u", role: "member" });
    expect((await get("index.html")).status).toBe(403);
    expect((await get("v/tour.mp4")).status).toBe(403);
  });

  it("serves staff the page, and a video in parts so it can start and seek", async () => {
    actor.mockResolvedValue({ id: "u", role: "team_editor" });
    expect(await (await get("index.html")).text()).toBe("<p>guide</p>");
    const part = await get("v/tour.mp4", { range: "bytes=2-4" });
    expect(part.status).toBe(206);
    expect(part.headers.get("content-range")).toBe("bytes 2-4/10");
    expect(part.headers.get("cache-control")).toBe("private, no-store");
    expect(await part.text()).toBe("234");
    expect((await get("v/tour.mp4", { range: "bytes=99-" })).status).toBe(416);
  });

  it("stays closed in production until its own bucket is set", async () => {
    actor.mockResolvedValue({ id: "u", role: "admin" });
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("EDITOR_GUIDE_R2_BUCKET", "");
    expect((await get("index.html")).status).toBe(503);
  });

  it("reads only guide files", () => {
    for (const bad of ["../.env", "v/../index.html", "members/x.pdf", "s/a/1.jpg", "guide.json"]) expect(guideFile(bad.split("/"))).toBeNull();
    expect(guideFile(["s", "news-post", "04.jpg"])).toEqual({ key: "s/news-post/04.jpg", type: "image/jpeg" });
  });

  it("never uses a bucket the hub shares", () => {
    expect(guideBucket({ EDITOR_GUIDE_R2_BUCKET: "media", PAYLOAD_R2_BUCKET: "media" })).toBeNull();
    expect(guideBucket({ EDITOR_GUIDE_R2_BUCKET: "ccm-collab" })).toBeNull();
    expect(guideBucket({ EDITOR_GUIDE_R2_BUCKET: "ccm-editor-guide" })).toBe("ccm-editor-guide");
  });

  it("takes one range only", () => {
    expect(singleRange("bytes=0-")).toBe("bytes=0-");
    expect(singleRange("bytes=-500")).toBe("bytes=-500");
    expect(singleRange("bytes=0-1,5-6")).toBeUndefined();
  });
});
