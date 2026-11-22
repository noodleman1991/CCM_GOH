import { describe, expect, it } from "vitest";
import { isStandInPhoto, personPhoto } from "@/lib/people/photo";

describe("personPhoto", () => {
  it("treats Gravatar's mystery person with no account as no photo", () => {
    expect(personPhoto("https://www.gravatar.com/avatar?d=mp")).toBeNull();
    expect(personPhoto("https://gravatar.com/avatar/?d=mp&s=200")).toBeNull();
  });

  it("treats a forced Gravatar default as no photo", () => {
    expect(isStandInPhoto("https://www.gravatar.com/avatar/abc123?d=mp&f=y")).toBe(true);
  });

  it("keeps a real Gravatar picture", () => {
    expect(personPhoto("https://www.gravatar.com/avatar/205e460b479e2e5b48aec07710c08d50?d=mp")).toBe(
      "https://www.gravatar.com/avatar/205e460b479e2e5b48aec07710c08d50?d=mp"
    );
  });

  it("treats Clerk's generated default as no photo", () => {
    expect(personPhoto("https://img.clerk.com/eyJ0eXBlIjoiZGVmYXVsdCIsImlpZCI6Imluc18yIn0")).toBeNull();
  });

  it("keeps uploaded and LinkedIn photos", () => {
    expect(personPhoto("https://img.clerk.com/eyJ0eXBlIjoicHJveHkiLCJzcmMiOiJ4In0")).not.toBeNull();
    expect(personPhoto("https://images.clerk.dev/oauth_linkedin_oidc/img_38KhAX")).not.toBeNull();
  });

  it("passes nothing through as nothing, and leaves odd strings alone", () => {
    expect(personPhoto(null)).toBeNull();
    expect(personPhoto("")).toBeNull();
    expect(isStandInPhoto("/avatars/me.png")).toBe(false);
  });
});
