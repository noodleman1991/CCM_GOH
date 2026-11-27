// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, render, cleanup, fireEvent } from "@testing-library/react";
import { renderHook } from "@testing-library/react";

/**
 * Slice 11, the second wiring pass: the events that were declared in
 * lib/analytics/events.ts but never emitted. Each test pins the property
 * contract (ids and counts only — never titles, full URLs or typed text).
 */
const { capture } = vi.hoisted(() => ({ capture: vi.fn() }));
vi.mock("@/lib/analytics/client", () => ({
  getPostHog: () => ({ capture }),
  captureOrQueue: (event: string, props: unknown) => capture(event, props),
}));
vi.mock("next/navigation", () => ({
  usePathname: () => "/fr/research-and-action/case-studies/flood-mapping",
  useSearchParams: () => new URLSearchParams(),
}));

import { contentKindForPath, unlocalizedPath } from "@/lib/analytics/content-kind";
import { useSubmissionStarted } from "@/lib/analytics/use-submission-started";
import { PostHogPageview } from "@/components/analytics/posthog-pageview";
import { ReaderAnalytics, newBuckets } from "@/components/reader/reader-analytics";
import { ContentViewed } from "@/components/analytics/content-viewed";

/** track() lazy-imports the client; let that settle. */
const settle = () => act(async () => { await new Promise((r) => setTimeout(r, 0)); });
const events = (name: string) => capture.mock.calls.filter(([e]) => e === name).map(([, p]) => p);

beforeEach(() => capture.mockClear());
afterEach(cleanup);

describe("contentKindForPath", () => {
  it("maps detail routes to their kind and everything else to page", () => {
    expect(contentKindForPath("/research-and-action/case-studies/x")).toBe("case_study");
    expect(contentKindForPath("/research-and-action/research-outputs/x")).toBe("research_output");
    expect(contentKindForPath("/lived-experiences/x")).toBe("lived_experience");
    expect(contentKindForPath("/events/x")).toBe("event");
    expect(contentKindForPath("/news/x")).toBe("news");
    expect(contentKindForPath("/reader/intro")).toBe("agenda");
    expect(contentKindForPath("/news")).toBe("page");
    expect(contentKindForPath("/")).toBe("page");
  });
  it("strips only a leading locale segment", () => {
    expect(unlocalizedPath("/ar/news/x")).toBe("/news/x");
    expect(unlocalizedPath("/en")).toBe("/");
    expect(unlocalizedPath("/english-notes")).toBe("/english-notes");
  });
});

describe("external_link_clicked", () => {
  function clickLink(href: string, init: MouseEventInit & { type?: string } = {}) {
    const a = document.createElement("a");
    a.href = href;
    a.innerHTML = "<span>label</span>";
    document.body.appendChild(a);
    a.addEventListener("click", (e) => e.preventDefault());
    const { type = "click", ...rest } = init;
    a.firstElementChild!.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, ...rest }));
    a.remove();
  }

  it("sends the host alone and where it was clicked from", async () => {
    render(<PostHogPageview />);
    clickLink("https://doi.org/10.1000/xyz?token=secret");
    await settle();
    expect(events("external_link_clicked")).toEqual([{ host: "doi.org", from_kind: "page" }]);
  });

  it("ignores same-site links, non-http links and right-clicks; counts middle-clicks", async () => {
    render(<PostHogPageview />);
    clickLink(`${window.location.origin}/news`);
    clickLink("mailto:someone@example.org");
    clickLink("https://example.org/a", { type: "auxclick", button: 2 });
    clickLink("https://example.org/b", { type: "auxclick", button: 1 });
    await settle();
    expect(events("external_link_clicked")).toEqual([{ host: "example.org", from_kind: "page" }]);
  });
});

describe("useSubmissionStarted", () => {
  it("fires once per mount, on the first input", async () => {
    const { result } = renderHook(() => useSubmissionStarted("event", false));
    result.current();
    result.current();
    await settle();
    expect(events("submission_started")).toEqual([{ kind: "event" }]);
  });
  it("stays silent when editing an existing submission", async () => {
    const { result } = renderHook(() => useSubmissionStarted("case_study", true));
    result.current();
    await settle();
    expect(events("submission_started")).toEqual([]);
  });
  it("is triggered by typing inside a form that wires it to onInputCapture", async () => {
    function Form() {
      const mark = useSubmissionStarted("lived_experience", false);
      return <form onInputCapture={mark}><input aria-label="t" /></form>;
    }
    const { getByLabelText } = render(<Form />);
    fireEvent.input(getByLabelText("t"), { target: { value: "a" } });
    fireEvent.input(getByLabelText("t"), { target: { value: "ab" } });
    await settle();
    expect(events("submission_started")).toEqual([{ kind: "lived_experience" }]);
  });
});

describe("reader", () => {
  it("reports reader_opened once per chapter", async () => {
    render(<ReaderAnalytics targetId="missing" contentId="global-agenda/intro" language="es" />);
    await settle();
    expect(events("reader_opened")).toEqual([{ kind: "agenda", content_id: "global-agenda/intro", file_language: "es" }]);
  });

  it("buckets scroll depth, each bucket once", () => {
    const reached = new Set<number>();
    expect(newBuckets(500, 1000, reached)).toEqual([25, 50]);
    reached.add(25).add(50);
    expect(newBuckets(600, 1000, reached)).toEqual([]);
    expect(newBuckets(1100, 1000, reached)).toEqual([75, 100]);
    expect(newBuckets(-50, 1000, new Set())).toEqual([]);
    expect(newBuckets(10, 0, new Set())).toEqual([]);
  });
});

describe("content_viewed", () => {
  it("sends kind, id and backend; nothing without an id", async () => {
    render(<ContentViewed kind="news" contentId="abc123" backend="payload" />);
    render(<ContentViewed kind="news" contentId="" backend="payload" />);
    await settle();
    expect(events("content_viewed")).toEqual([{ kind: "news", content_id: "abc123", backend: "payload" }]);
  });
});
