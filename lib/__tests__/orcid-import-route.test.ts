/**
 * `app/api/profile/import/orcid/route.ts` — what a member gets back after
 * pasting their ORCID iD and pressing Import.
 *
 * The contract the profile editor reads: a 400 says what is wrong with the iD
 * (format / mistyped digit), a 404 says ORCID has no such record, a 503 says
 * ORCID didn't answer, and a 200 lists works with the member's own ORCID record
 * first and OpenAlex only filling in behind it. Before this, a mistyped iD and
 * an ORCID outage both came back as "no new works", and OpenAlex's newer —
 * sometimes misattributed — papers sorted above the member's own.
 */
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { NextRequest } from "next/server";

const report = vi.hoisted(() => ({ reportError: vi.fn() }));
vi.mock("@/lib/errors/report", () => report);
vi.mock("@clerk/nextjs/server", () => ({
  auth: async () => ({ userId: "user_1" }),
}));

import { GET } from "@/app/api/profile/import/orcid/route";

const ORCID = "0000-0002-1825-0097";
const TIMEOUT = () => new DOMException("The operation was aborted due to timeout", "TimeoutError");

function req(orcid = ORCID): NextRequest {
  return new NextRequest(`http://localhost/api/profile/import/orcid?orcid=${encodeURIComponent(orcid)}`);
}

function okJson(body: unknown): Response {
  return { ok: true, status: 200, json: async () => body } as unknown as Response;
}
function status(code: number): Response {
  return { ok: false, status: code, json: async () => ({}) } as unknown as Response;
}

const ORCID_WORKS = {
  group: [{ "work-summary": [{ "put-code": 1, title: { title: { value: "Heat and mind" } }, "publication-date": { year: { value: "2019" } } }] }],
};

type Body = {
  code?: string;
  works: { title: string; year: number | null }[];
  affiliations: { organization: string; role: string | null }[];
};

beforeEach(() => {
  vi.clearAllMocks();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("GET /api/profile/import/orcid", () => {
  it("text that isn't an iD → 400 'invalid', and nothing is fetched", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const res = await GET(req("my orcid"));
    expect(res.status).toBe(400);
    expect(await res.json()).toMatchObject({ code: "invalid" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("a mistyped digit → 400 'checksum', and nothing is fetched", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const res = await GET(req("0000-0002-1825-0098"));
    expect(res.status).toBe(400);
    expect(await res.json()).toMatchObject({ code: "checksum" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("a pasted orcid.org link is read as the bare iD", async () => {
    const fetchMock = vi.fn(async (url: string) => {
      if (url.includes("openalex.org")) return okJson({ results: [] });
      if (url.endsWith("/works")) return okJson(ORCID_WORKS);
      return okJson({ "affiliation-group": [] });
    });
    vi.stubGlobal("fetch", fetchMock);
    const res = await GET(req(`https://orcid.org/${ORCID}`));
    expect(res.status).toBe(200);
    const urls = fetchMock.mock.calls.map((c) => String(c[0]));
    expect(urls).toContain(`https://pub.orcid.org/v3.0/${ORCID}/works`);
  });

  it("ORCID has no such record → 404 'not_found' (a typo, not an outage: not reported)", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string) => (url.includes("openalex.org") ? okJson({ results: [] }) : status(404)))
    );
    const res = await GET(req());
    expect(res.status).toBe(404);
    expect(await res.json()).toMatchObject({ code: "not_found" });
    expect(report.reportError).not.toHaveBeenCalled();
  });

  it("ORCID answers with an error → 503 'unavailable', reported with the route", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string) => (url.includes("openalex.org") ? okJson({ results: [] }) : status(503)))
    );
    const res = await GET(req());
    expect(res.status).toBe(503);
    expect(await res.json()).toMatchObject({ code: "unavailable" });
    expect(report.reportError).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({ route: "profile/import/orcid" }));
  });

  it("ORCID timeout → 503 'unavailable', reported with the route", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string) => {
        if (url.includes("orcid.org")) throw TIMEOUT();
        return okJson({ results: [] });
      })
    );

    const res = await GET(req());
    expect(res.status).toBe(503);
    expect(await res.json()).toMatchObject({ code: "unavailable" });
    const ctx = report.reportError.mock.calls.find((c) => (c[1] as { tags?: { source?: string } })?.tags?.source !== "openalex")?.[1];
    expect(ctx).toMatchObject({ route: "profile/import/orcid" });
  });

  it("OpenAlex timeout → 200 with ORCID works only, and the OpenAlex failure is reported", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string) => {
        if (url.includes("openalex.org")) throw TIMEOUT();
        if (url.endsWith("/works")) return okJson(ORCID_WORKS);
        return okJson({ "affiliation-group": [] });
      })
    );

    const res = await GET(req());
    expect(res.status).toBe(200);
    const body = (await res.json()) as Body;
    expect(body.works.map((w) => w.title)).toEqual(["Heat and mind"]);
    expect(report.reportError).toHaveBeenCalledTimes(1);
    const [err, ctx] = report.reportError.mock.calls[0];
    expect((err as DOMException).name).toBe("TimeoutError");
    expect(ctx).toMatchObject({ route: "profile/import/orcid", tags: { source: "openalex" } });
  });

  it("OpenAlex refusing (e.g. its shared daily budget is spent) is reported, not silently empty", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string) => {
        if (url.includes("openalex.org")) return status(429);
        if (url.endsWith("/works")) return okJson(ORCID_WORKS);
        return okJson({ "affiliation-group": [] });
      })
    );
    const res = await GET(req());
    expect(res.status).toBe(200);
    expect(((await res.json()) as Body).works.map((w) => w.title)).toEqual(["Heat and mind"]);
    expect(report.reportError).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({ tags: { source: "openalex" } }));
  });

  it("the member's own ORCID works come first; newer OpenAlex papers only fill in behind, without repeats", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string) => {
        if (url.includes("openalex.org"))
          return okJson({
            results: [
              { id: "W9", title: "Someone else's 2026 paper", publication_year: 2026 },
              { id: "W1", title: "Heat and Mind.", publication_year: 2019 },
              { id: "W2", title: "Flood grief", publication_year: 2023 },
            ],
          });
        if (url.endsWith("/works")) return okJson(ORCID_WORKS);
        return okJson({ "affiliation-group": [] });
      })
    );

    const res = await GET(req());
    expect(res.status).toBe(200);
    const body = (await res.json()) as Body;
    expect(body.works.map((w) => w.title)).toEqual(["Heat and mind", "Someone else's 2026 paper", "Flood grief"]);
    expect(report.reportError).not.toHaveBeenCalled();
  });

  it("organisation/role come from a current job, never a past one", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string) => {
        if (url.includes("openalex.org")) return okJson({ results: [] });
        if (url.endsWith("/works")) return okJson({ group: [] });
        if (url.endsWith("/employments"))
          return okJson({
            "affiliation-group": [
              { summaries: [{ "employment-summary": { organization: { name: "Old Lab" }, "role-title": "Postdoc", "start-date": { year: { value: "2015" } }, "end-date": { year: { value: "2018" } } } }] },
              { summaries: [{ "employment-summary": { organization: { name: "Climate Uni" }, "role-title": "Lecturer", "start-date": { year: { value: "2019" } } } }] },
            ],
          });
        return okJson({ "affiliation-group": [] });
      })
    );
    const body = (await (await GET(req())).json()) as Body;
    expect(body.affiliations[0]).toMatchObject({ organization: "Climate Uni", role: "Lecturer" });
    expect(body.affiliations.map((a) => a.organization)).not.toContain("Old Lab");
  });
});
