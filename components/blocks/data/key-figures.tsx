"use client";

import { useEffect, useRef, useState } from "react";
import { formatFigure, parseFigure } from "@/lib/data/figures";
import { heading as headingScale, spacingY } from "@/lib/design-tokens";
import { cn } from "@/lib/utils";
import { dataLabels } from "@/lib/data/labels";

export interface KeyFigure {
  _key: string;
  value: string;
  label: string;
  note?: string | null;
}

interface KeyFiguresProps {
  items?: KeyFigure[] | null;
  heading?: string | null;
  source?: string | null;
  locale?: string;
  padding?: { top?: boolean | null; bottom?: boolean | null } | null;
  embedded?: boolean;
}

const DURATION = 1100;

/** One figure: counts up from zero the first time it scrolls into view. The
 *  server markup — and anyone who prefers reduced motion — gets the final figure. */
function Figure({ item, locale }: { item: KeyFigure; locale: string }) {
  const figure = parseFigure(item.value);
  const final = formatFigure(figure, figure.number ?? 0, locale);
  const [shown, setShown] = useState(final);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || figure.number === null || figure.number === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / DURATION);
          const eased = 1 - Math.pow(1 - t, 3);
          setShown(formatFigure(figure, (figure.number ?? 0) * eased, locale));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        setShown(formatFigure(figure, 0, locale));
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
    // The figure text is the only input; re-run only if it changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.value, locale]);

  return (
    <div className="flex flex-col gap-1.5 border-s-[3px] border-ccm-sky ps-4">
      <span ref={ref} className={cn("font-heading font-bold text-ccm-sea tabular-nums", headingScale("xl"))}>
        {/* Screen readers get the final figure as text; the counting digits are for the eye only. */}
        <span className="sr-only">{final}</span>
        <span aria-hidden="true">{shown}</span>
      </span>
      <span className="text-base font-semibold text-ccm-midnight text-pretty">{item.label}</span>
      {item.note && <span className="text-sm text-muted-foreground text-pretty">{item.note}</span>}
    </div>
  );
}

/** Two to six big numbers in a row (two per row on phones). */
export default function KeyFigures({ items, heading, source, locale = "en", padding, embedded = false }: KeyFiguresProps) {
  const list = (items ?? []).filter((i) => i?.value && i?.label);
  if (list.length === 0) return null;
  const columns = list.length >= 4 ? "@content-lg/page:grid-cols-4" : list.length === 3 ? "@content-md/page:grid-cols-3" : "";
  const body = (
    <div>
      {heading && <h2 className={cn("mb-6 font-heading font-bold text-ccm-midnight text-balance", headingScale("md"))}>{heading}</h2>}
      <div className={cn("grid grid-cols-2 gap-x-6 gap-y-8", columns)}>
        {list.map((item) => (
          <Figure key={item._key} item={item} locale={locale} />
        ))}
      </div>
      {source && (
        <p className="mt-5 text-[13px] text-muted-foreground">
          <span className="font-bold text-foreground/80">{dataLabels(locale).source}: </span>
          <bdi>{source}</bdi>
        </p>
      )}
    </div>
  );
  if (embedded) return <div className="my-8">{body}</div>;
  const pad = cn(padding?.top && "pt-8 @content-lg/page:pt-12", padding?.bottom && "pb-8 @content-lg/page:pb-12");
  return (
    <section className={cn(spacingY("md"), pad)}>
      <div className="mx-auto max-w-6xl px-4 @content-sm/page:px-6 @content-lg/page:px-8">{body}</div>
    </section>
  );
}
