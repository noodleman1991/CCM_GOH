import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

/**
 * One section of the Collaborate page: a heading and a line on what's in
 * it, an optional "see all" link, then a handful of things. Sections
 * replace the old tabs, so everything is one scroll away.
 */
export function CollabSection({
  id,
  title,
  lede,
  more,
  action,
  children,
}: {
  id: string;
  title: string;
  lede?: string;
  more?: { href: string; label: string };
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h2 id={`${id}-title`} className="font-heading text-2xl font-bold text-ccm-midnight">
            {title}
          </h2>
          {lede && <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{lede}</p>}
        </div>
        {(more || action) && (
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            {action}
            {more && (
              <Link
                href={more.href}
                className="group inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-ccm-sea hover:underline"
              >
                {more.label}
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                  aria-hidden
                />
              </Link>
            )}
          </div>
        )}
      </div>
      {children}
    </section>
  );
}
