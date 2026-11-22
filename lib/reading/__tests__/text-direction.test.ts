import { describe, expect, it } from "vitest";
import { textDirection } from "@/lib/reading/text-direction";

describe("textDirection", () => {
  it("reads English left to right and Arabic right to left", () => {
    expect(textDirection("From sharp rises in heat related deaths.")).toBe("ltr");
    expect(textDirection("تواجه إندونيسيا بعض التهديدات البيئية.")).toBe("rtl");
  });
  it("goes by most of the letters, not the first one", () => {
    expect(textDirection("ASRI هي منظمة للصحة الكوكبية في غرب كاليمانتان")).toBe("rtl");
    expect(textDirection("The word صحة means health.")).toBe("ltr");
  });
  it("leaves text with no letters to the page", () => {
    expect(textDirection("2008 – 2018")).toBeUndefined();
    expect(textDirection("")).toBeUndefined();
    expect(textDirection(undefined)).toBeUndefined();
  });
});
