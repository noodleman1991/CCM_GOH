import type { RelationshipField } from "payload";

/**
 * "Part of project" on hub content (2026-11-20): a case study, research
 * output, news post, event, lived experience or agenda can belong to one or
 * more projects, and then shows up in that project's pages — a Content feed
 * section set to "this project" lists it.
 */
export function projectsField(): RelationshipField {
  return {
    name: "projects",
    type: "relationship",
    relationTo: "projects",
    hasMany: true,
    index: true,
    label: "Part of project",
    admin: {
      position: "sidebar",
      description: "Pick the project(s) this belongs to. It then appears in that project's lists.",
    },
  };
}
