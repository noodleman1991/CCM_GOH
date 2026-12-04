import { describe, it, expect } from "vitest";
import { mapOpenAlexWork } from "../openalex";
import { mapOrcidWorks, mapOrcidAffiliations, currentAffiliations } from "../orcid";
import { mergeImportedWorks } from "../merge-works";

describe("mapOpenAlexWork", () => {
  it("maps an OpenAlex work to ImportedWork", () => {
    const w = mapOpenAlexWork({
      id: "https://openalex.org/W123",
      title: "Climate anxiety in youth",
      publication_year: 2024,
      doi: "https://doi.org/10.1/abc",
      primary_location: { source: { display_name: "The Lancet" } },
    });
    expect(w).toEqual({
      title: "Climate anxiety in youth",
      description: "The Lancet",
      link: "https://doi.org/10.1/abc",
      doi: "10.1/abc",
      year: 2024,
      sourceId: "https://openalex.org/W123",
    });
  });
  it("drops a work with no title", () => {
    expect(mapOpenAlexWork({ id: "x" })).toBeNull();
  });
  it("strips markup from titles (OpenAlex keeps <i>/<sub> tags)", () => {
    expect(mapOpenAlexWork({ id: "W1", title: "Heat and <i>Aedes</i> CO<sub>2</sub>" })?.title).toBe("Heat and Aedes CO2");
  });
});

describe("mapOrcidWorks", () => {
  it("maps an ORCID works group, building a DOI link", () => {
    const works = mapOrcidWorks({
      group: [
        {
          "work-summary": [
            {
              "put-code": 42,
              title: { title: { value: "Eco-grief and resilience" } },
              "journal-title": { value: "Nature Climate Change" },
              "publication-date": { year: { value: "2023" } },
              "external-ids": {
                "external-id": [{ "external-id-type": "doi", "external-id-value": "10.5/xyz" }],
              },
            },
          ],
        },
      ],
    });
    expect(works).toHaveLength(1);
    expect(works[0]).toMatchObject({
      title: "Eco-grief and resilience",
      description: "Nature Climate Change",
      year: 2023,
      link: "https://doi.org/10.5/xyz",
      doi: "10.5/xyz",
      sourceId: "42",
    });
  });
  it("uses only the work's own DOI, not the book it is part of", () => {
    const [w] = mapOrcidWorks({
      group: [{ "work-summary": [{
        "put-code": 7,
        title: { title: { value: "A chapter" } },
        "external-ids": { "external-id": [{ "external-id-type": "doi", "external-id-value": "10.9/book", "external-id-relationship": "part-of" }] },
        url: { value: "www.example.org/chapter" },
      }] }],
    });
    expect(w).toMatchObject({ doi: null, link: "https://www.example.org/chapter" });
  });
  it("handles an empty group", () => {
    expect(mapOrcidWorks({ group: [] })).toEqual([]);
    expect(mapOrcidWorks({})).toEqual([]);
  });
});

describe("mapOrcidAffiliations / currentAffiliations", () => {
  it("maps employment + education summaries with whether they are current", () => {
    const affs = mapOrcidAffiliations({
      "affiliation-group": [
        { summaries: [{ "employment-summary": { organization: { name: "WHO" }, "role-title": "Researcher", "start-date": { year: { value: "2020" } } } }] },
        { summaries: [{ "education-summary": { organization: { name: "Oxford" }, "end-date": { year: { value: "2012" } } } }] },
      ],
    });
    expect(affs).toEqual([
      { organization: "WHO", role: "Researcher", kind: "employment", current: true, startYear: 2020 },
      { organization: "Oxford", role: null, kind: "education", current: false, startYear: null },
    ]);
  });
  it("keeps only current ones: jobs before studies, newest first", () => {
    const a = (organization: string, kind: "employment" | "education", current: boolean, startYear: number | null) =>
      ({ organization, role: null, kind, current, startYear });
    expect(
      currentAffiliations([
        a("Past job", "employment", false, 2010),
        a("Uni (studying)", "education", true, 2022),
        a("Older job", "employment", true, 2015),
        a("Newer job", "employment", true, 2021),
      ]).map((x) => x.organization),
    ).toEqual(["Newer job", "Older job", "Uni (studying)"]);
  });
});

describe("mergeImportedWorks", () => {
  const w = (title: string, year: number | null, doi: string | null = null) =>
    ({ title, description: "", link: null, doi, year, sourceId: title });
  it("puts the member's ORCID works first (newest first, undated last), then OpenAlex extras", () => {
    const merged = mergeImportedWorks(
      [w("Old", 2010), w("Undated", null), w("New", 2020)],
      [w("OA newest", 2026), w("OA older", 2015)],
    );
    expect(merged.map((x) => x.title)).toEqual(["New", "Old", "Undated", "OA newest", "OA older"]);
  });
  it("drops OpenAlex repeats by DOI or by title ignoring case, punctuation and markup", () => {
    const merged = mergeImportedWorks(
      [w("Eco-grief and resilience", 2023, "10.5/xyz"), w("Heat and mind", 2019)],
      [w("A different title", 2023, "10.5/XYZ"), w("Heat and Mind.", 2019), w("Heat & mind!", 2019), w("New one", 2022), w("New one", 2022)],
    );
    expect(merged.map((x) => x.title)).toEqual(["Eco-grief and resilience", "Heat and mind", "New one", "Heat & mind!"]);
  });
  it("caps the list", () => {
    expect(mergeImportedWorks(Array.from({ length: 40 }, (_, i) => w(`T${i}`, 2000 + i)), [], 30)).toHaveLength(30);
  });
});
