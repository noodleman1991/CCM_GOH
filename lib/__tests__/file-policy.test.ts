import { describe, it, expect } from "vitest";
import { ACCEPT_ATTR, fileKind, isAllowedUpload, opensInBrowser, resolveContentType } from "@/lib/file-policy";

describe("file policy", () => {
  it("accepts research formats beyond office documents", () => {
    for (const type of ["application/pdf", "text/csv", "audio/mpeg", "audio/mp4", "image/jpeg", "application/vnd.oasis.opendocument.text", "text/markdown"]) {
      expect(isAllowedUpload(type, 1000)).toEqual({ ok: true });
    }
  });
  it("refuses scriptable and unknown types, empty and oversized files", () => {
    expect(isAllowedUpload("image/svg+xml", 1000).ok).toBe(false);
    expect(isAllowedUpload("text/html", 1000).ok).toBe(false);
    expect(isAllowedUpload("application/x-msdownload", 1000).ok).toBe(false);
    expect(isAllowedUpload("application/pdf", 0).ok).toBe(false);
    expect(isAllowedUpload("application/pdf", 60_000_000).ok).toBe(false);
  });
  it("fills in a type the browser didn't report, from the extension", () => {
    expect(resolveContentType("interview-03.m4a", "")).toBe("audio/mp4");
    expect(resolveContentType("Notes.MD", "")).toBe("text/markdown");
    expect(resolveContentType("survey.csv", "text/csv")).toBe("text/csv");
    expect(resolveContentType("report.pdf", "application/pdf; charset=binary")).toBe("application/pdf");
    expect(resolveContentType("drawing.svg", "image/svg+xml")).toBeNull();
    expect(resolveContentType("setup.exe", "")).toBeNull();
  });
  it("knows what each file is and whether it opens in the browser", () => {
    expect(fileKind("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")).toBe("spreadsheet");
    expect(fileKind("audio/x-m4a")).toBe("audio");
    expect(opensInBrowser("image/png")).toBe(true);
    expect(opensInBrowser("application/msword")).toBe(false);
  });
  it("lists every extension for the picker", () => {
    expect(ACCEPT_ATTR.split(",")).toEqual(expect.arrayContaining([".pdf", ".docx", ".csv", ".m4a", ".jpeg", ".md"]));
    expect(ACCEPT_ATTR).not.toContain(".svg");
  });
});
