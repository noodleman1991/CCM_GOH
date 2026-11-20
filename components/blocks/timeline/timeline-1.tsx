"use client";
import PortableTextRenderer from "@/components/portable-text-renderer";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import type { PortableTextBlock } from "@portabletext/types";

/** Fields one timeline entry carries. Exported so timeline-row.tsx (the array
 *  owner) can type its `timelines` prop against the same shape rather than
 *  redeclaring it. */
export interface Timeline1Fields {
  title?: string | null;
  tagLine?: string | null;
  body?: PortableTextBlock[] | null;
}

interface Timeline1Props extends Timeline1Fields {
  locale?: string;
}

export default function Timeline1({
  title,
  tagLine,
  body,
  locale = "en",
}: Timeline1Props) {
  const ref = useRef(null);
  const isInView = useInView(ref);

  // Entrance (fade/rise) is handled once by the shared BlockReveal wrapper;
  // the timeline keeps only its internal rail-dot fill animation.
  return (
    <div ref={ref} className="relative border-s-2 ps-12 @content-lg/page:ps-28 py-8">
      <motion.div
        className="absolute w-8 h-8 rounded-full top-[3.5rem] @content-lg/page:top-[3.75rem] start-[-1.1rem] border-8"
        initial={{
          backgroundColor: "hsl(var(--background))",
          opacity: 0.3,
        }}
        animate={
          isInView && {
            backgroundColor: "hsl(var(--muted-foreground))",
            opacity: 1,
          }
        }
        transition={{
          duration: 1,
          ease: "easeInOut",
          delay: 0.6,
        }}
      />
      <div>
        {/* The tag line (a date, or a label like "What we heard") sits above
            the title as a small kicker; side by side, at heading size, it read
            as a second competing title. */}
        {tagLine && (
          <p className="mb-1.5 text-xs font-bold uppercase tracking-[0.14em] text-ccm-water">
            <bdi>{tagLine}</bdi>
          </p>
        )}
        <h3 className="mb-3 font-heading text-xl font-semibold text-balance text-ccm-midnight @content-md/page:text-2xl">
          <bdi>{title}</bdi>
        </h3>
        {body && <PortableTextRenderer value={body} locale={locale} />}
      </div>
    </div>
  );
}
