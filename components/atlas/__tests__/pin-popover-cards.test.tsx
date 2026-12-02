// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import en from "@/messages/en.json";
import type { PinItem } from "@/lib/maps/cluster-pins";

const push = vi.hoisted(() => vi.fn());
vi.mock("@/i18n/navigation", () => ({ useRouter: () => ({ push }) }));
import { PinPopoverCards, orderedPinItems } from "@/components/atlas/pin-popover-cards";

const item = (id: string, type: PinItem["type"]): PinItem => ({ id, title: `Title ${id}`, type, slug: id, countryCode3: null });
const items = [item("n1", "newsPost"), item("c1", "caseStudy"), item("c2", "caseStudy")];
const cluster = (list: PinItem[]) => ({
  x: 0, y: 0, count: list.length, items: list, types: [], approx: false,
  typeCounts: { caseStudy: list.filter((i) => i.type === "caseStudy").length, newsPost: list.filter((i) => i.type === "newsPost").length },
});
const show = (list: PinItem[], onClose = vi.fn()) => {
  render(
    <NextIntlClientProvider locale="en" messages={en} onError={(e) => { throw e; }}>
      <PinPopoverCards cluster={cluster(list)} onClose={onClose} />
    </NextIntlClientProvider>,
  );
  return onClose;
};
afterEach(() => { cleanup(); push.mockClear(); });

describe("the Atlas pin popover", () => {
  it("shows the most common type first", () => {
    expect(orderedPinItems(cluster(items)).map((i) => i.id)).toEqual(["c1", "c2", "n1"]);
  });
  it("has arrows and a counter when a pin holds several, every label translated", () => {
    show(items);
    expect(screen.getByText("1 / 3")).toBeTruthy();
    expect((screen.getByLabelText("Scroll back") as HTMLButtonElement).disabled).toBe(true);
    expect((screen.getByLabelText("Scroll forward") as HTMLButtonElement).disabled).toBe(false);
  });
  it("is a plain card when a pin holds one", () => {
    show([items[1]]);
    expect(screen.queryByLabelText("Scroll forward")).toBeNull();
  });
  it("opens the item when its cards aren't on the page", () => {
    const onClose = show([items[1]]);
    fireEvent.click(screen.getByText("Title c1"));
    expect(onClose).toHaveBeenCalled();
    expect(push).toHaveBeenCalledWith("/research-and-action/case-studies/c1");
  });
});
