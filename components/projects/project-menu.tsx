import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { ProjectMenuItem } from "@/lib/content/projects";

/**
 * The project's pages as a row of tabs under its header — the same look as a
 * region page's section menu. Sticks to the top while reading; slides
 * sideways on a phone. Not shown for a project with only its own page.
 */
export function ProjectMenu({
  projectSlug,
  items,
  current,
  overviewLabel,
  label,
}: {
  projectSlug: string;
  items: ProjectMenuItem[];
  /** The page being read: a page's address, or null for the project's own page. */
  current: string | null;
  overviewLabel: string;
  label: string;
}) {
  if (items.length < 2) return null;
  return (
    <nav
      aria-label={label}
      className={cn(
        "sticky top-0 z-20 border-b-[1.5px] border-border",
        "bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85",
      )}
    >
      <ul className="mx-auto flex max-w-6xl gap-0.5 overflow-x-auto px-2 @content-sm/page:px-4 @content-lg/page:px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((item) => {
          const active = item.slug === current;
          return (
            <li key={item.slug ?? "overview"} className="flex-none">
              <Link
                href={item.slug ? `/projects/${projectSlug}/${item.slug}` : `/projects/${projectSlug}`}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative inline-flex min-h-11 items-center whitespace-nowrap px-4",
                  "font-heading text-sm font-medium text-muted-foreground no-underline",
                  "hover:text-[var(--color-ccm-midnight)]",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-ccm-water)]",
                  "after:absolute after:inset-x-3.5 after:-bottom-[1.5px] after:h-[3px] after:rounded-t-full after:bg-[var(--color-ccm-water)]",
                  "after:origin-center after:scale-x-0 after:transition-transform after:duration-200 motion-reduce:after:transition-none",
                  active && "font-bold text-[var(--color-ccm-midnight)] after:scale-x-100",
                )}
              >
                <bdi>{item.label ?? overviewLabel}</bdi>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
