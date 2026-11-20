import { describe, expect, it } from "vitest";
import { readerHref, resolveReaderPath } from "@/lib/reader/resolve-path";

const docs = ["climate-report"];

describe("resolveReaderPath — which document and chapter a /reader address means", () => {
  it("is the Global Agenda's first chapter at /reader", () => {
    expect(resolveReaderPath(undefined, docs)).toEqual({ doc: "global-agenda", chapter: null });
    expect(resolveReaderPath([], docs)).toEqual({ doc: "global-agenda", chapter: null });
  });

  it("keeps the Global Agenda's chapter addresses as they were", () => {
    expect(resolveReaderPath(["introduction"], docs)).toEqual({ doc: "global-agenda", chapter: "introduction" });
  });

  it("opens another document at its own address", () => {
    expect(resolveReaderPath(["climate-report"], docs)).toEqual({ doc: "climate-report", chapter: null });
  });

  it("opens one of that document's chapters", () => {
    expect(resolveReaderPath(["climate-report", "methods"], docs)).toEqual({ doc: "climate-report", chapter: "methods" });
  });

  it("has one address for the Global Agenda, even once it has a record", () => {
    expect(resolveReaderPath(["global-agenda"], ["global-agenda", ...docs])).toBeNull();
    expect(resolveReaderPath(["introduction"], ["global-agenda", ...docs])).toEqual({ doc: "global-agenda", chapter: "introduction" });
  });

  it("means nothing deeper than a document's chapter", () => {
    expect(resolveReaderPath(["climate-report", "methods", "x"], docs)).toBeNull();
    expect(resolveReaderPath(["introduction", "x"], docs)).toBeNull();
  });
});

describe("readerHref — the address of a document or one of its chapters", () => {
  it("keeps the Global Agenda at /reader", () => {
    expect(readerHref("global-agenda")).toBe("/reader");
    expect(readerHref("global-agenda", "introduction")).toBe("/reader/introduction");
  });

  it("puts other documents' chapters under the document", () => {
    expect(readerHref("climate-report")).toBe("/reader/climate-report");
    expect(readerHref("climate-report", "methods")).toBe("/reader/climate-report/methods");
  });
});
