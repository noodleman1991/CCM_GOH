"use server";

import { z } from "zod";
import { getActor } from "@/lib/authz";
import { getCollaborationAccessFor } from "@/lib/collaboration/access-server";
import { getPeopleDirectory, PEOPLE_PAGE, type DirectoryPerson } from "@/lib/collaborate/people-directory";
import { getContactStatuses } from "@/lib/requests/contact-status";
import { assertRateLimit, RateLimitError } from "@/lib/rate-limit";
import { routing } from "@/i18n/routing";
import type { RequestStatus } from "@/generated/prisma";

const values = z.array(z.string().max(100)).max(50).default([]);
const schema = z.object({
  locale: z.enum(routing.locales),
  search: z.string().max(200).optional(),
  workTypes: values,
  expertiseAreas: values,
  communities: values,
  open: z.boolean().default(false),
  offset: z.number().int().min(0).max(5000),
});

/** Collaborate → People, "Show more": the next people in the viewer's ranked list. */
export async function loadMorePeople(
  input: z.input<typeof schema>
): Promise<
  | { ok: true; people: DirectoryPerson[]; total: number; contactStatuses: Record<string, RequestStatus> }
  | { ok: false; error: string }
> {
  const actor = await getActor();
  if (!actor) return { ok: false, error: "Sign in first." };
  const parsed = schema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Invalid request." };
  try {
    await assertRateLimit(actor.id, "collaborate:people", { limit: 60, windowSeconds: 300 });
  } catch (e) {
    if (e instanceof RateLimitError) return { ok: false, error: "Too many requests. Try again in a few minutes." };
    throw e;
  }
  const { locale, offset, ...q } = parsed.data;
  const access = await getCollaborationAccessFor(actor);
  const dir = await getPeopleDirectory(actor.id, locale, q, { offset, limit: PEOPLE_PAGE, openFirst: access.people });
  const contactStatuses = await getContactStatuses(
    actor.id,
    dir.people.map((p) => p.id)
  ).catch(() => ({}));
  return { ok: true, people: dir.people, total: dir.total, contactStatuses };
}
