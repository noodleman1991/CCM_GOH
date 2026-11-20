import type { Field, TabsField } from "payload";

/**
 * The hub's form layout (2026-11-20): Content · Details · Search & sharing ·
 * Review. The tabs are unnamed, so they only change what the editor sees —
 * every field is stored exactly where it was, and no migration is needed.
 */
export function formTabs({
  content,
  details = [],
  sharing = [],
  review = [],
  contentLabel = "Content",
}: {
  content: Field[];
  details?: Field[];
  sharing?: Field[];
  review?: Field[];
  /** Pages call their first tab "Page", like projects. */
  contentLabel?: string;
}): TabsField {
  const tabs = [
    { label: contentLabel, fields: content },
    { label: "Details", fields: details },
    { label: "Search & sharing", fields: sharing },
    { label: "Review", fields: review },
  ].filter((tab) => tab.fields.length > 0);
  return { type: "tabs", tabs };
}

export interface FormLayout {
  /** Shown above the tabs, on every tab (the title; the review buttons). */
  top?: string[];
  content: string[];
  details?: string[];
  sharing?: string[];
  review?: string[];
  /** Moved to the sidebar (the address, publish date, featured…). */
  sidebar?: string[];
  contentLabel?: string;
}

const nameOf = (field: Field) => ("name" in field && typeof field.name === "string" ? field.name : null);
const isHidden = (field: Field) => Boolean((field.admin as { hidden?: unknown } | undefined)?.hidden === true);

/**
 * Lays a collection's fields out in tabs by name, leaving each field's
 * definition untouched. Hidden fields stay first (they show nowhere); every
 * other field must be placed exactly once — a layout that forgets one, names
 * one twice or names one that doesn't exist fails when the config loads, so a
 * field can't silently vanish from the form.
 */
export function arrangeForm(fields: Field[], layout: FormLayout): Field[] {
  const byName = new Map<string, Field>();
  for (const field of fields) {
    const name = nameOf(field);
    if (!name) throw new Error("arrangeForm: every top-level field needs a name to be placed.");
    byName.set(name, field);
  }
  const placed = new Set<string>();
  const take = (names: string[] = []) =>
    names.map((name) => {
      const field = byName.get(name);
      if (!field) throw new Error(`arrangeForm: there is no field "${name}".`);
      if (placed.has(name)) throw new Error(`arrangeForm: "${name}" is placed twice.`);
      placed.add(name);
      return field;
    });

  const top = take(layout.top);
  const tabs = formTabs({
    content: take(layout.content),
    details: take(layout.details),
    sharing: take(layout.sharing),
    review: take(layout.review),
    ...(layout.contentLabel ? { contentLabel: layout.contentLabel } : {}),
  });
  const sidebar = take(layout.sidebar).map((field) => ({ ...field, admin: { ...field.admin, position: "sidebar" } }) as Field);

  const hidden = fields.filter((field) => !placed.has(nameOf(field)!) && isHidden(field));
  const forgotten = fields.map(nameOf).filter((name): name is string => name !== null && !placed.has(name) && !isHidden(byName.get(name)!));
  if (forgotten.length > 0) throw new Error(`arrangeForm: place ${forgotten.map((n) => `"${n}"`).join(", ")} in a tab or the sidebar.`);

  return [...hidden, ...top, tabs, ...sidebar];
}
