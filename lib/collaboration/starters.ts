/**
 * What a workspace can start from: the things this hub publishes. People
 * here collaborate to make a case study, a research output, a lived-
 * experience story or an event, and each of those already has a submission
 * form. A starter seeds the new workspace with a plan for making that thing
 * (stages + first tasks) and a first doc whose outline follows that form's
 * own sections, so what the group writes together can go straight into the
 * submission from Outputs.
 *
 * Structure lives here; every word lives in messages/<locale>.json under
 * `collabStarters.<id>` so the seed is translated, not hardcoded. Pure: used
 * by the collaborate page (client) and the create action (server).
 */

import type { WorkspaceSeed } from "./seed";

/** Ids match the hub output types (lib/collaboration/outputs.ts). */
export const STARTER_IDS = ["caseStudy", "researchOutput", "livedExperience", "event"] as const;
export type StarterId = (typeof STARTER_IDS)[number];

type StarterShape = {
  /** Stage keys s1… in order. */
  stages: number;
  /** First tasks: [stage index, task key]. */
  tasks: [number, string][];
  /** Outline sections s1… (a heading and a one-line hint each). */
  sections: number;
  /** A care note at the top of the doc (consent, wellbeing). */
  note: boolean;
  /** A checklist c1… after the outline (e.g. the storyteller's consent). */
  checklist: number;
};

export const STARTERS: Record<StarterId, StarterShape> = {
  caseStudy: { stages: 4, tasks: [[0, "t1"], [1, "t2"], [2, "t3"], [3, "t4"]], sections: 6, note: true, checklist: 0 },
  researchOutput: { stages: 4, tasks: [[0, "t1"], [1, "t2"], [2, "t3"], [3, "t4"]], sections: 5, note: false, checklist: 0 },
  livedExperience: { stages: 4, tasks: [[0, "t1"], [1, "t2"], [2, "t3"], [3, "t4"]], sections: 4, note: true, checklist: 3 },
  event: { stages: 4, tasks: [[0, "t1"], [0, "t2"], [1, "t3"], [3, "t4"]], sections: 5, note: true, checklist: 0 },
};

export function isStarterId(v: unknown): v is StarterId {
  return typeof v === "string" && (STARTER_IDS as readonly string[]).includes(v);
}

/** The stage names a starter's plan begins with (for previews). */
export function starterStageKeys(id: StarterId): string[] {
  return Array.from({ length: STARTERS[id].stages }, (_, i) => `${id}.stages.s${i + 1}`);
}

type Translate = (key: string) => string;

const text = (t: string, marks?: { type: string }[]) => ({ type: "text", text: t, ...(marks ? { marks } : {}) });
const para = (...parts: ReturnType<typeof text>[]) => ({ type: "paragraph", content: parts });
const checklist = (items: string[]) => ({
  type: "taskList",
  content: items.map((p) => ({ type: "taskItem", attrs: { checked: false }, content: [para(text(p))] })),
});

/**
 * The seed for a starter, in the language `t` speaks. `t` is a translator
 * scoped to the `collabStarters` namespace.
 */
export function buildStarterSeed(id: StarterId, t: Translate): WorkspaceSeed {
  const shape = STARTERS[id];
  const stages = starterStageKeys(id).map((key) => t(key));
  const tasks = shape.tasks.map(([stage, key]) => ({ stage, title: t(`${id}.tasks.${key}`) }));

  // The doc's title is its name (shown above the text), so no heading repeats it.
  const content: unknown[] = [];
  if (shape.note) {
    content.push({ type: "infoBox", attrs: { variant: "info" }, content: [para(text(t(`${id}.note`)))] });
  }
  for (let i = 1; i <= shape.sections; i++) {
    content.push(
      { type: "heading", attrs: { level: 3 }, content: [text(t(`${id}.sections.s${i}.heading`))] },
      para(text(t(`${id}.sections.s${i}.hint`), [{ type: "italic" }]))
    );
  }
  if (shape.checklist > 0) {
    content.push(
      { type: "heading", attrs: { level: 3 }, content: [text(t(`${id}.checklistHeading`))] },
      checklist(Array.from({ length: shape.checklist }, (_, i) => t(`${id}.checklist.c${i + 1}`)))
    );
  }
  content.push(para(text(t(`${id}.whenReady`))), para(text(t("doc.tip"))));

  return { stages, tasks, doc: { title: t(`${id}.docTitle`), content: { type: "doc", content } } };
}
