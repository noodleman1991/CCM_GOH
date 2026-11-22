import { describe, expect, it, vi } from "vitest";
import { freeOfAgendaChapters, freeOfDocuments } from "@/payload/lib/reader-addresses";

type Call = Record<string, unknown>;
const args = (find: (a: Call) => Promise<{ docs: unknown[] }>, data: Call = {}, findByID?: (a: Call) => Promise<unknown>) =>
  ({ data, id: "self", req: { payload: { find: vi.fn(find), findByID: vi.fn(findByID ?? (async () => null)) } } }) as never;

/**
 * /reader/<x> opens the document at x, else the Global Agenda chapter at x,
 * so neither may take the other's address (2026-11-22).
 */
describe("a reader document's address", () => {
  it("can't be a Global Agenda chapter's", async () => {
    const result = await freeOfAgendaChapters("introduction", args(async () => ({ docs: [{ id: "c1" }] })));
    expect(result).toBe("A Global Agenda chapter already has the address /reader/introduction. Choose another, so both can still be found.");
  });

  it("is fine when no Agenda chapter has it", async () => {
    const find = vi.fn(async () => ({ docs: [] }));
    expect(await freeOfAgendaChapters("climate-report", args(find))).toBe(true);
  });

  it("only looks at the Global Agenda's chapters, drafts included", async () => {
    let seen: Call = {};
    await freeOfAgendaChapters("methods", args(async (a) => ((seen = a), { docs: [] })));
    expect(seen).toMatchObject({ collection: "docsChapters", draft: true });
    expect(JSON.stringify(seen.where)).toContain('"global-agenda"');
    expect(JSON.stringify(seen.where)).toContain('"methods"');
  });

  it("leaves the Global Agenda's own record and empty addresses alone", async () => {
    const find = vi.fn(async () => ({ docs: [{ id: "c1" }] }));
    expect(await freeOfAgendaChapters("global-agenda", args(find))).toBe(true);
    expect(await freeOfAgendaChapters("", args(find))).toBe(true);
  });
});

describe("a Global Agenda chapter's address", () => {
  const taken = async () => ({ docs: [{ id: "d9" }] });

  it("can't be another document's, when the chapter has no document", async () => {
    expect(await freeOfDocuments("climate-report", args(taken, { document: null }))).toBe(
      "A reader document already has the address /reader/climate-report. Choose another for this chapter, so both can still be found.",
    );
  });

  it("can't be another document's, when its document is the Global Agenda", async () => {
    const result = await freeOfDocuments("climate-report", args(taken, { document: "ga" }, async () => ({ slug: "global-agenda" })));
    expect(result).not.toBe(true);
  });

  it("may match a document's address when the chapter belongs to another document", async () => {
    const find = vi.fn(taken);
    expect(await freeOfDocuments("climate-report", args(find, { document: "d1" }, async () => ({ slug: "coastal-study" })))).toBe(true);
  });
});
