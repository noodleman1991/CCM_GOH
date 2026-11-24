import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

vi.mock("server-only", () => ({}));
vi.mock("@/i18n/navigation", () => ({ Link: ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href}>{children}</a> }));
// The enlarge dialog needs the app's message provider; these tests are about layout.
vi.mock("@/components/ui/zoomable-image", () => ({
  ZoomableImage: ({ src, alt }: { src: string; alt: string }) => <img src={src} alt={alt} />,
}));

import DataTable from "@/components/blocks/data/data-table";
import KeyFigures from "@/components/blocks/data/key-figures";
import ChartFigure from "@/components/blocks/data/chart-figure";
import PictureLayout from "@/components/blocks/picture-layout";
import TextSection from "@/components/blocks/text-section";

const html = (el: React.ReactElement) => renderToStaticMarkup(el);

describe("Data table on the site", () => {
  const data = "Region\tShare\tHouseholds\nSSA\t72%\t1,204\nLAC\t64%\t980";

  it("renders a header cell per column and every row", () => {
    const out = html(<DataTable data={data} locale="en" />);
    expect(out.match(/<th/g)?.length).toBeGreaterThanOrEqual(3);
    expect(out).toContain("SSA");
    expect(out).toContain("LAC");
  });

  it("marks the highlighted column on every one of its cells", () => {
    const out = html(<DataTable data={data} highlight="column:Share" locale="en" />);
    expect(out.match(/data-highlight="column"/g)?.length).toBe(3);
  });

  it("marks the highlighted row", () => {
    const out = html(<DataTable data={data} highlight="row:LAC" locale="en" />);
    expect(out.match(/data-highlight="row"/g)?.length).toBe(1);
  });

  it("keeps a first column of years as row names: not formatted, not lined up as numbers (review fix 2026-11-21)", () => {
    const out = html(<DataTable data={"Year\tHouseholds\n2019\t1,204\n2020\t980"} locale="en" />);
    expect(out).toContain("<bdi>2019</bdi>");
    expect(out).not.toContain("2,019");
    expect(out).not.toMatch(/class="[^"]*text-end[^"]*"[^>]*><bdi>2019<\/bdi>/);
  });

  it("formats numbers for the reader's language and lines them up at the end", () => {
    const out = html(<DataTable data={data} locale="en" />);
    expect(out).toContain("1,204");
    expect(out).toMatch(/class="[^"]*text-end[^"]*"[^>]*><bdi>1,204<\/bdi>/);
    expect(html(<DataTable data={data} locale="ar" />)).toContain(new Intl.NumberFormat("ar").format(1204));
  });

  it("names its source, linked when there is a link", () => {
    const out = html(<DataTable data={data} source="Survey 2023" sourceUrl="https://example.org/s" locale="en" />);
    expect(out).toContain('href="https://example.org/s"');
    expect(out).toContain("Survey 2023");
  });

  it("renders nothing for an empty paste", () => {
    expect(html(<DataTable data="" locale="en" />)).toBe("");
  });
});

describe("Key figures on the site", () => {
  it("gives screen readers the final figure as text, not as a label on a plain span (review fix 2026-11-21)", () => {
    const out = html(<KeyFigures items={[{ _key: "k1", value: "72%", label: "lost income" }]} locale="en" />);
    expect(out).toMatch(/<span class="sr-only">72%<\/span>/);
    expect(out).not.toContain("aria-label=");
  });

  it("shows each final figure in the server markup (no script needed to read it)", () => {
    const out = html(
      <KeyFigures
        locale="en"
        items={[
          { _key: "a", value: "72%", label: "lost income" },
          { _key: "b", value: "1,204", label: "households" },
        ]}
      />,
    );
    expect(out).toContain("72%");
    expect(out).toContain("1,204");
    expect(out).toContain("lost income");
  });
});

describe("Chart frame", () => {
  it("keeps the chart left-to-right even on Arabic pages, with its caption", () => {
    const out = html(<ChartFigure svg="<svg></svg>" caption="Income lost" source="Survey" locale="ar" />);
    expect(out).toContain('dir="ltr"');
    expect(out).toContain("Income lost");
  });

  it("on a phone, keeps its labels readable and says it slides sideways, in the page's language (2026-11-22)", () => {
    const out = html(<ChartFigure svg="<svg></svg>" locale="ar" />);
    expect(out).toContain("min-w-[520px]");
    expect(out).toContain("اسحب لرؤية الرسم البياني كاملًا");
    expect(html(<ChartFigure svg="<svg></svg>" locale="fr" />)).toContain("Faites glisser pour voir tout le graphique");
    expect(html(<ChartFigure svg="<svg></svg>" locale="xx" />)).toContain("Swipe to see the whole chart");
  });

  it("inside rich text, still shrinks to fit as members' charts always have", () => {
    const out = html(<ChartFigure embedded svg="<svg></svg>" locale="en" />);
    expect(out).not.toContain("min-w-[520px]");
    expect(out).not.toContain("Swipe to see the whole chart");
  });
});

describe("Picture layout", () => {
  const image = (id: string) => ({
    asset: { _id: id, url: `https://cdn.example.org/${id}.jpg`, metadata: { dimensions: { width: 1200, height: 800 } } },
    alt: `Picture ${id}`,
  });
  const items = ["a", "b", "c"].map((id) => ({ _key: id, image: image(id), caption: `Caption ${id}`, credit: null }));

  it("makes the first picture large in the feature layout", () => {
    const out = html(<PictureLayout layout="feature" items={items} locale="en" />);
    const first = out.indexOf("Caption a");
    expect(out.slice(0, first)).toContain("@content-md/page:row-span-2");
  });

  it("shows captions and credits", () => {
    const out = html(<PictureLayout layout="grid" items={[{ ...items[0], credit: "A. Person" }]} locale="en" />);
    expect(out).toContain("Caption a");
    expect(out).toContain("A. Person");
  });
});

describe("sections line up with the page's other sections", () => {
  // The section frame already pads the sides; padding again inside it pushed
  // the text ~30px in from the headings above and below (reported 2026-11-21).
  const sidePadding = (out: string) => out.match(/@content-lg\/page:px-8/g)?.length ?? 0;
  const body = [{ _type: "block", _key: "b1", style: "normal", markDefs: [], children: [{ _type: "span", _key: "s1", text: "Working alongside", marks: [] }] }];
  const pic = { asset: { _id: "a", url: "https://cdn.example.org/a.jpg", metadata: { dimensions: { width: 1200, height: 800 } } }, alt: "A" };

  it.each([
    ["text", () => <TextSection body={body as never} locale="en" />],
    ["wide text", () => <TextSection body={body as never} width="wide" locale="en" />],
    ["pictures", () => <PictureLayout layout="grid" items={[{ _key: "a", image: pic, caption: null, credit: null }] as never} />],
    ["data table", () => <DataTable data={"Region\tShare\nSSA\t72%"} locale="en" />],
    ["chart", () => <ChartFigure svg="<svg></svg>" caption="Income lost" locale="en" />],
  ])("the %s section pads its sides once", (_name, el) => {
    expect(sidePadding(html(el()))).toBe(1);
  });

  // A text column, chart or table centred in the page frame started on its
  // own edge, in from the page title, numbers and cards around it (2026-11-24).
  it.each([
    ["text", () => <TextSection body={body as never} locale="en" />],
    ["wide text", () => <TextSection body={body as never} width="wide" locale="en" />],
    ["data table", () => <DataTable data={"Region\tShare\nSSA\t72%"} locale="en" />],
    ["chart", () => <ChartFigure svg="<svg></svg>" caption="Income lost" locale="en" />],
  ])("the %s section starts on the page's edge", (_name, el) => {
    const columns = [...html(el()).matchAll(/class="([^"]*max-w-(?:prose|5xl|4xl)[^"]*)"/g)].map((m) => m[1]);
    expect(columns.length).toBeGreaterThan(0);
    for (const c of columns) expect(c.split(/\s+/)).not.toContain("mx-auto");
  });
});
