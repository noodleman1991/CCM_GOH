import type { PrismaClient } from "@/generated/prisma";

/** Default kanban columns every new workspace starts with. */
export const STARTER_STAGES = ["To do", "In progress", "Done"] as const;

export const STARTER_DOC_TITLE = "Welcome";

const text = (t: string, marks?: { type: string }[]) => ({ type: "text", text: t, ...(marks ? { marks } : {}) });
const para = (...parts: ReturnType<typeof text>[]) => ({ type: "paragraph", content: parts });
const todo = (...parts: ReturnType<typeof text>[]) => ({
  type: "taskItem",
  attrs: { checked: false },
  content: [para(...parts)],
});

/** The starter doc (editor JSON): what the doc can do, as a to-do list the
 *  team ticks off while trying it. */
export function starterDocContent(): { type: "doc"; content: unknown[] } {
  const b = [{ type: "bold" }];
  return {
    type: "doc",
    content: [
      { type: "heading", attrs: { level: 2 }, content: [text("Start here")] },
      para(text("This doc is shared by everyone in the workspace and saves as you type. Try these:")),
      {
        type: "taskList",
        content: [
          todo(text("Type "), text("/", b), text(" on an empty line to add a heading, a to-do list, a table or a callout.")),
          todo(text("Select any words and choose "), text("Comment", b), text(" to discuss them right beside the text.")),
          todo(text("Type "), text("@", b), text(" and a name to bring a teammate in. They get a notification.")),
          todo(text("Write down what this collaboration is for, who it helps, and what you will make together.")),
        ],
      },
    ],
  };
}

/** What a new workspace starts with: plan stages, first tasks, a first doc. */
export type WorkspaceSeed = {
  stages: string[];
  /** `stage` is an index into `stages`. */
  tasks: { stage: number; title: string }[];
  doc: { title: string; content: { type: "doc"; content: unknown[] } };
};

/** The general-purpose seed (no starter chosen). */
export function defaultSeed(): WorkspaceSeed {
  return { stages: [...STARTER_STAGES], tasks: [], doc: { title: STARTER_DOC_TITLE, content: starterDocContent() } };
}

/**
 * Seed a freshly-created workspace so it is never empty: a plan with its
 * stages (and any first tasks) and one starter document. Accepts a Prisma
 * client OR a transaction client so the caller controls the transaction
 * boundary. Best-effort: the caller wraps this so a seed failure never blocks
 * creation.
 */
export async function seedWorkspace(
  db: Pick<PrismaClient, "plan" | "planStage" | "task" | "collaborationDoc">,
  collaborationId: string,
  actorId: string,
  seed: WorkspaceSeed = defaultSeed()
): Promise<void> {
  const plan = await db.plan.create({ data: { collaborationId }, select: { id: true } });
  const stageIds: string[] = [];
  for (let i = 0; i < seed.stages.length; i++) {
    const stage = await db.planStage.create({ data: { planId: plan.id, title: seed.stages[i], order: i }, select: { id: true } });
    stageIds.push(stage.id);
  }
  const nextOrder = new Map<number, number>();
  for (const task of seed.tasks) {
    const stageId = stageIds[task.stage];
    if (!stageId) continue;
    const order = nextOrder.get(task.stage) ?? 0;
    nextOrder.set(task.stage, order + 1);
    await db.task.create({ data: { stageId, title: task.title, order } });
  }
  await db.collaborationDoc.create({
    data: {
      collaborationId,
      createdById: actorId,
      title: seed.doc.title,
      order: 0,
      content: seed.doc.content as never,
    },
  });
}
