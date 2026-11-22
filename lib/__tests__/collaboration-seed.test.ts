import { describe, it, expect, vi } from "vitest";
import { STARTER_STAGES, STARTER_DOC_TITLE, starterDocContent, seedWorkspace } from "@/lib/collaboration/seed";
import { isTiptapDoc } from "@/lib/collaboration/doc-content";
import { OUTPUT_TYPES } from "@/lib/collaboration/outputs";
import { STARTERS, STARTER_IDS, buildStarterSeed, isStarterId } from "@/lib/collaboration/starters";
import en from "@/messages/en.json";
import es from "@/messages/es.json";
import fr from "@/messages/fr.json";
import ar from "@/messages/ar.json";

describe("workspace seed", () => {
  it("defines the three starter stages in order", () => {
    expect(STARTER_STAGES).toEqual(["To do", "In progress", "Done"]);
  });

  it("starterDocContent is a non-empty editor doc with a to-do list", () => {
    const c = starterDocContent();
    expect(isTiptapDoc(c)).toBe(true);
    expect(c.content.length).toBeGreaterThan(0);
    expect(JSON.stringify(c)).toContain('"taskList"');
  });

  it("seedWorkspace creates a plan, its stages (ordered), and a starter doc", async () => {
    const stageCreate = vi.fn<(args: { data: { title: string; order: number; planId: string } }) => Promise<{ id: string }>>(
      async () => ({ id: "st" })
    );
    const tx = {
      plan: { create: vi.fn(async () => ({ id: "p1" })) },
      planStage: { create: stageCreate },
      collaborationDoc: { create: vi.fn(async () => ({ id: "d1" })) },
    };
    await seedWorkspace(tx as unknown as Parameters<typeof seedWorkspace>[0], "c1", "u1");

    expect(tx.plan.create).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ collaborationId: "c1" }) })
    );
    expect(stageCreate).toHaveBeenCalledTimes(3);
    expect(stageCreate.mock.calls[0][0].data).toEqual(
      expect.objectContaining({ title: "To do", order: 0 })
    );
    expect(stageCreate.mock.calls[2][0].data).toEqual(
      expect.objectContaining({ title: "Done", order: 2 })
    );
    expect(tx.collaborationDoc.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ collaborationId: "c1", createdById: "u1", title: STARTER_DOC_TITLE }),
      })
    );
  });
});

describe("workspace starters", () => {
  // Real copy, so a missing or renamed key fails here rather than seeding
  // "collabStarters.x.y" into someone's workspace.
  const messages: Record<"en" | "es" | "fr" | "ar", unknown> = { en, es, fr, ar };
  const translator = (locale: keyof typeof messages) => (key: string) => {
    const value = ["collabStarters", ...key.split(".")].reduce<unknown>(
      (node, part) => (node as Record<string, unknown> | undefined)?.[part],
      messages[locale]
    );
    if (typeof value !== "string" || !value.trim()) throw new Error(`${locale}: missing collabStarters.${key}`);
    return value;
  };

  it.each(["en", "es", "fr", "ar"] as const)("every starter has all its words in %s", (locale) => {
    const t = translator(locale);
    for (const id of STARTER_IDS) {
      expect(() => buildStarterSeed(id, t)).not.toThrow();
      t(`${id}.title`);
      t(`${id}.pitch`);
      t(`${id}.example`);
    }
  });

  it("each starter's first tasks point at one of its stages", () => {
    for (const id of STARTER_IDS) {
      for (const [stage] of STARTERS[id].tasks) {
        expect(stage).toBeGreaterThanOrEqual(0);
        expect(stage).toBeLessThan(STARTERS[id].stages);
      }
    }
  });

  it("a starter's doc follows its submission form: outline, care note, consent checklist", () => {
    const seed = buildStarterSeed("livedExperience", translator("en"));
    expect(seed.stages).toEqual(["Agree together", "Record", "Write it up", "Their final yes"]);
    expect(seed.tasks).toHaveLength(4);
    expect(seed.doc.title).toBe("Our story");
    expect(isTiptapDoc(seed.doc.content)).toBe(true);
    const json = JSON.stringify(seed.doc.content);
    expect(json).toContain('"infoBox"');
    expect(json).toContain("nothing is submitted without their yes");
    expect(json).toContain("The full story");
    expect(json).toContain('"taskList"');
    expect(json).toContain("They know they can ask for it to be taken down");
  });

  it("a starter without a care note or checklist leaves them out", () => {
    const json = JSON.stringify(buildStarterSeed("researchOutput", translator("en")).doc.content);
    expect(json).not.toContain('"infoBox"');
    expect(json).not.toContain('"taskList"');
    expect(json).toContain("Key findings");
  });

  it("starters are exactly the hub's output types", () => {
    expect([...STARTER_IDS].sort()).toEqual(OUTPUT_TYPES.map((o) => o.type).sort());
  });

  it("seedWorkspace puts each first task in its stage, in order", async () => {
    let n = 0;
    const tx = {
      plan: { create: vi.fn(async () => ({ id: "p1" })) },
      planStage: { create: vi.fn(async () => ({ id: `st${n++}` })) },
      task: { create: vi.fn(async () => ({ id: "t" })) },
      collaborationDoc: { create: vi.fn(async () => ({ id: "d1" })) },
    };
    const seed = buildStarterSeed("event", translator("ar"));
    await seedWorkspace(tx as unknown as Parameters<typeof seedWorkspace>[0], "c1", "u1", seed);

    expect(tx.planStage.create).toHaveBeenCalledTimes(4);
    const tasks = tx.task.create.mock.calls.map((c) => (c as unknown as [{ data: { stageId: string; order: number; title: string } }])[0].data);
    // Two tasks in the first stage (orders 0 and 1), then one each in stages 2 and 4.
    expect(tasks.map((t) => [t.stageId, t.order])).toEqual([["st0", 0], ["st0", 1], ["st1", 0], ["st3", 0]]);
    expect(tasks[0].title).toBe(seed.tasks[0].title);
    expect(tx.collaborationDoc.create).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ title: seed.doc.title }) })
    );
  });

  it("isStarterId accepts only known starters", () => {
    expect(isStarterId("caseStudy")).toBe(true);
    expect(isStarterId("policyBrief")).toBe(false);
    expect(isStarterId("nope")).toBe(false);
    expect(isStarterId(undefined)).toBe(false);
  });
});
