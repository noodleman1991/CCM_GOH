/**
 * Ideas to start a workspace from: the kinds of collaboration that happen at
 * the meeting point of climate action and mental health. Each starter seeds
 * a new workspace with a plan shaped for that work (stages + first tasks)
 * and a first doc with the questions worth answering together, in the
 * creator's language.
 *
 * Structure lives here; every word lives in messages/<locale>.json under
 * `collabStarters.<id>` so the seed is translated, not hardcoded. Pure: used
 * by the collaborate page (client) and the create action (server).
 */

import type { WorkspaceSeed } from "./seed";

export const STARTER_IDS = [
  "codesignStudy",
  "emotionsCircle",
  "policyBrief",
  "toolkit",
  "translateAdapt",
  "climateEvent",
] as const;
export type StarterId = (typeof STARTER_IDS)[number];

type StarterShape = {
  /** Stage keys s1… in order. */
  stages: number;
  /** First tasks: [stage index, task key]. */
  tasks: [number, string][];
  /** Doc prompt keys p1… */
  prompts: number;
  /** A care note at the top of the doc (wellbeing, consent, safety). */
  note: boolean;
};

export const STARTERS: Record<StarterId, StarterShape> = {
  codesignStudy: { stages: 4, tasks: [[0, "t1"], [1, "t2"], [3, "t3"]], prompts: 3, note: true },
  emotionsCircle: { stages: 4, tasks: [[0, "t1"], [0, "t2"], [1, "t3"]], prompts: 3, note: true },
  policyBrief: { stages: 4, tasks: [[0, "t1"], [2, "t2"], [3, "t3"]], prompts: 3, note: true },
  toolkit: { stages: 4, tasks: [[0, "t1"], [2, "t2"], [3, "t3"]], prompts: 3, note: false },
  translateAdapt: { stages: 4, tasks: [[0, "t1"], [2, "t2"], [3, "t3"]], prompts: 3, note: false },
  climateEvent: { stages: 4, tasks: [[0, "t1"], [1, "t2"], [3, "t3"]], prompts: 3, note: true },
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

/**
 * The seed for a starter, in the language `t` speaks. `t` is a translator
 * scoped to the `collabStarters` namespace.
 */
export function buildStarterSeed(id: StarterId, t: Translate): WorkspaceSeed {
  const shape = STARTERS[id];
  const stages = starterStageKeys(id).map((key) => t(key));
  const tasks = shape.tasks.map(([stage, key]) => ({ stage, title: t(`${id}.tasks.${key}`) }));
  const prompts = Array.from({ length: shape.prompts }, (_, i) => t(`${id}.prompts.p${i + 1}`));

  const content: unknown[] = [{ type: "heading", attrs: { level: 2 }, content: [text(t(`${id}.title`))] }];
  if (shape.note) {
    content.push({ type: "infoBox", attrs: { variant: "info" }, content: [para(text(t(`${id}.note`)))] });
  }
  content.push(
    { type: "heading", attrs: { level: 3 }, content: [text(t("doc.purposeHeading"))] },
    para(text(t(`${id}.purpose`), [{ type: "italic" }])),
    { type: "heading", attrs: { level: 3 }, content: [text(t("doc.questionsHeading"))] },
    {
      type: "taskList",
      content: prompts.map((p) => ({ type: "taskItem", attrs: { checked: false }, content: [para(text(p))] })),
    },
    para(text(t("doc.tip")))
  );

  return { stages, tasks, doc: { title: t("doc.title"), content: { type: "doc", content } } };
}
