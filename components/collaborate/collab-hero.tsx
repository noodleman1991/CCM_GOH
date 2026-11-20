import { getTranslations } from "next-intl/server";
import { ArrowRight, FolderKanban, Lightbulb, Users, type LucideIcon } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { HeaderIllustration } from "@/components/ui/header-illustration";
import type { HubIllustration } from "@/lib/content/illustrations";
import { cn } from "@/lib/utils";

/** The anchor the tab panels sit under; paths link to `?tab=…#collab-tabs`. */
export const COLLAB_TABS_ID = "collab-tabs";
/** The ideas section on the Projects tab. */
export const STARTERS_ID = "start-something";

/**
 * Top of Collaborate: what the space is for, in one line, and the three ways
 * in: find people, join a project, start something. Counts are live so the
 * page never promises people or projects that aren't there.
 */
export async function CollabHero({
  openCount,
  projectCount,
  canCreate,
  showPeople,
  illustration,
}: {
  openCount: number;
  projectCount: number;
  canCreate: boolean;
  /** People-matching is on for the team (Settings → Collaboration). */
  showPeople: boolean;
  illustration?: HubIllustration;
}) {
  const t = await getTranslations("collabSpace");

  const paths: { key: string; href: string; icon: LucideIcon; title: string; body: string }[] = [
    {
      key: "people",
      href: `/collaborate?tab=people#${COLLAB_TABS_ID}`,
      icon: Users,
      title: t("pathPeopleTitle"),
      body: t("pathPeopleBody", { count: showPeople ? openCount : 0 }),
    },
    {
      key: "projects",
      href: `/collaborate?tab=projects#${COLLAB_TABS_ID}`,
      icon: FolderKanban,
      title: t("pathProjectsTitle"),
      body: t("pathProjectsBody", { count: projectCount }),
    },
  ];
  if (canCreate) {
    paths.push({
      key: "start",
      href: `/collaborate?tab=projects#${STARTERS_ID}`,
      icon: Lightbulb,
      title: t("pathStartTitle"),
      body: t("pathStartBody"),
    });
  }

  return (
    <section aria-labelledby="collab-hero-title" className="mb-8 space-y-6">
      <div className={cn("relative", illustration && "pe-24 sm:pe-36 lg:pe-48")}>
        <h1 id="collab-hero-title" className="font-heading text-3xl font-bold text-balance text-ccm-midnight md:text-4xl">
          {t("heroTitle")}
        </h1>
        <p className="mt-2 max-w-2xl text-pretty text-muted-foreground md:text-lg">{t("heroLede")}</p>
        <HeaderIllustration image={illustration} />
      </div>
      <ul className={cn("grid grid-cols-1 gap-3", paths.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2")}>
        {paths.map(({ key, href, icon: Icon, title, body }) => (
          <li key={key}>
            <Link
              href={href}
              className="group flex h-full items-start gap-3 rounded-xl border bg-card p-4 transition-colors hover:border-ccm-sea/40 hover:bg-ccm-sky/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ccm-sky/20 text-ccm-sea">
                <Icon className="size-5" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1 font-heading font-semibold text-ccm-midnight group-hover:text-ccm-sea">
                  {title}
                  <ArrowRight
                    className="size-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100 rtl:-scale-x-100"
                    aria-hidden
                  />
                </span>
                <span className="mt-0.5 block text-sm text-muted-foreground">{body}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
