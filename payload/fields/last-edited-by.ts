import type { Field } from "payload";
import { staffOnlyField } from "@/payload/access";

/**
 * Who last saved a document, by name, for the admin home's "Not published yet"
 * list (2026-11-27). CMS accounts hold only an email, which never goes on
 * screen, so the sign-in step carries the editor's name from their member
 * record (`displayName` on `req.user`, payload/auth/clerk-strategy.ts) and
 * each save stamps it here. A save with no named editor (a script, a member's
 * own submission) keeps the name already there.
 *
 * Hidden in the form and readable by staff only: an editor's name is nothing
 * a visitor reading the page through the API needs.
 */
export const displayNameOf = (user: unknown): string | null => {
  const name = (user as { displayName?: unknown } | null)?.displayName;
  return typeof name === "string" && name.trim() ? name.trim() : null;
};

export const lastEditedByField: Field = {
  name: "lastEditedBy",
  type: "text",
  admin: { hidden: true },
  // No create/update gate: the hook below decides the value on every save, so
  // a named editor can't set someone else's name.
  access: { read: staffOnlyField },
  hooks: {
    beforeChange: [({ req, value, originalDoc }) => displayNameOf(req.user) ?? value ?? originalDoc?.lastEditedBy ?? null],
  },
};
