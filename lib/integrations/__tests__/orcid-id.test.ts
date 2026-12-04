import { describe, it, expect } from "vitest";
import { parseOrcidId, canonicalOrcidId, orcidUrl, orcidIdSchema } from "../orcid-id";

// Real, checksum-valid iDs: ORCID's own test record, two researchers, and one
// whose check character is X.
const CARBERRY = "0000-0002-1825-0097";
const CLAYTON = "0000-0002-2343-6865";
const ENDS_IN_X = "0000-0002-1694-233X";

describe("parseOrcidId: every way a person pastes their iD", () => {
  it.each([
    [CARBERRY, CARBERRY],
    [`https://orcid.org/${CARBERRY}`, CARBERRY],
    [`http://orcid.org/${CARBERRY}`, CARBERRY],
    [`https://www.orcid.org/${CARBERRY}/`, CARBERRY],
    [`orcid.org/${CARBERRY}`, CARBERRY],
    [`ORCID: ${CLAYTON}`, CLAYTON],
    [`  ${CLAYTON}  `, CLAYTON],
    ["0000000218250097", CARBERRY],
    ["0000 0002 1825 0097", CARBERRY],
    ["0000-0002-1694-233x", ENDS_IN_X],
  ])("%s → %s", (input, id) => {
    expect(parseOrcidId(input)).toEqual({ ok: true, id });
  });

  it("an empty box is not an error, just nothing", () => {
    expect(parseOrcidId("")).toEqual({ ok: false, reason: "empty" });
    expect(parseOrcidId("   ")).toEqual({ ok: false, reason: "empty" });
  });

  it("text that isn't 16 digits is a format problem", () => {
    for (const input of ["garbage", "0000-0002-1825", "0000-0002-1825-00977", "https://example.org/0000-0002-1825-0097", "my orcid is 0000-0002-1825-0097"]) {
      expect(parseOrcidId(input)).toEqual({ ok: false, reason: "format" });
    }
  });

  it("a mistyped digit fails the check character (ISO 7064 MOD 11-2)", () => {
    expect(parseOrcidId("0000-0002-1825-0098")).toEqual({ ok: false, reason: "checksum" });
    expect(parseOrcidId("0000-0002-1852-0097")).toEqual({ ok: false, reason: "checksum" });
    expect(parseOrcidId("0000-0002-1694-2330")).toEqual({ ok: false, reason: "checksum" });
  });
});

describe("canonicalOrcidId / orcidUrl", () => {
  it("give the stored form and the public address, or null", () => {
    expect(canonicalOrcidId(`https://orcid.org/${ENDS_IN_X.toLowerCase()}`)).toBe(ENDS_IN_X);
    expect(canonicalOrcidId("0000-0002-1825-0098")).toBeNull();
    expect(canonicalOrcidId(null)).toBeNull();
    expect(orcidUrl(CLAYTON)).toBe(`https://orcid.org/${CLAYTON}`);
    expect(orcidUrl("nope")).toBeNull();
  });
});

describe("orcidIdSchema (the profile field)", () => {
  const schema = orcidIdSchema({ tooLong: "LONG", format: "FORMAT", checksum: "CHECKSUM" });
  const message = (v: string) => {
    const r = schema.safeParse(v);
    return r.success ? null : r.error.issues[0].message;
  };
  it("accepts empty and any honest paste, rejects with the matching message", () => {
    expect(message("")).toBeNull();
    expect(message("https://www.orcid.org/0000-0002-1825-0097/")).toBeNull();
    expect(message("not an id")).toBe("FORMAT");
    expect(message("0000-0002-1825-0098")).toBe("CHECKSUM");
    expect(message("x".repeat(61))).toBe("LONG");
  });
});
