/**
 * "Last edited by" on pages, projects, project pages and reader documents:
 * a save by a named editor stamps their name; a save with no name (a script,
 * a member's own submission) keeps the one already there.
 */
import { describe, it, expect } from "vitest";
import { displayNameOf, lastEditedByField } from "@/payload/fields/last-edited-by";

type Hook = (args: { req: { user: unknown }; value?: unknown; originalDoc?: Record<string, unknown> }) => unknown;
const hook = (lastEditedByField as { hooks: { beforeChange: Hook[] } }).hooks.beforeChange[0];

describe("last edited by", () => {
  it("reads a trimmed display name, or nothing", () => {
    expect(displayNameOf({ displayName: "  Ana Silva " })).toBe("Ana Silva");
    expect(displayNameOf({ displayName: "  " })).toBeNull();
    expect(displayNameOf({ email: "a@example.org" })).toBeNull();
    expect(displayNameOf(null)).toBeNull();
  });

  it("stamps the saving editor's name over whatever was sent", () => {
    expect(hook({ req: { user: { displayName: "Ana Silva" } }, value: "Someone else", originalDoc: { lastEditedBy: "Bo" } })).toBe("Ana Silva");
  });

  it("keeps the earlier name when the save has no named editor", () => {
    expect(hook({ req: { user: null }, value: undefined, originalDoc: { lastEditedBy: "Bo" } })).toBe("Bo");
    expect(hook({ req: { user: null }, value: undefined })).toBeNull();
  });

  it("is hidden in the form and kept from visitors", () => {
    expect(lastEditedByField).toMatchObject({ name: "lastEditedBy", type: "text", admin: { hidden: true } });
    const read = (lastEditedByField as { access: { read: (a: { req: { user: unknown } }) => boolean } }).access.read;
    expect(read({ req: { user: null } })).toBe(false);
    expect(read({ req: { user: { role: "team_editor" } } })).toBe(true);
  });
});
