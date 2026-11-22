import { beforeEach, describe, expect, it, vi } from "vitest";
vi.mock("server-only", () => ({}));
const q = vi.fn();
vi.mock("@/lib/content/internal/payload-source", () => ({ query: (d: unknown) => q(d), queryPreviewable: (d: unknown) => q(d) }));
import { listSpecialCommunities } from "@/lib/content/internal/payload/special-community";

beforeEach(() => q.mockReset());

describe("listSpecialCommunities", () => {
  it("carries each community's card picture from the CMS", async () => {
    q.mockResolvedValue({
      docs: [
        { slug: "youth", name: "Youth", tagline: "Young people", cardImage: { asset: { id: "m1", url: "/media/youth.png", width: 800, height: 600 }, alt: "Youth cover" } },
        { slug: "indigenous", name: "Indigenous communities", tagline: null, cardImage: null },
      ],
    });
    const list = await listSpecialCommunities("en");
    expect(list.map((c) => c.slug)).toEqual(["youth", "indigenous"]);
    expect(list[0].image).toMatchObject({ alt: "Youth cover" });
    expect(list[1].image).toBeNull();
    const descriptor = q.mock.calls[0][0] as { select: Record<string, true>; depth: number };
    expect(descriptor.select).toMatchObject({ cardImage: true });
    expect(descriptor.depth).toBe(1);
  });

  it("skips a community without an address or a name", async () => {
    q.mockResolvedValue({ docs: [{ slug: "", name: "No address" }, { slug: "x", name: "" }] });
    expect(await listSpecialCommunities("en")).toEqual([]);
  });
});
