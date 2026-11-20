import { getTranslations } from "next-intl/server";
import { ArrowRight, ListTodo, Users } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { RelativeTime } from "@/components/ui/relative-time";
import type { MyWorkspaceCard } from "@/lib/collaboration/public-list";

/** "Your workspaces": back into what you're already working on, before
 *  looking for anything new. Renders nothing when the member has none. */
export async function MyWorkspaces({ workspaces }: { workspaces: MyWorkspaceCard[] }) {
  if (workspaces.length === 0) return null;
  const t = await getTranslations("collabSpace");
  return (
    <section aria-labelledby="my-workspaces-title" className="mb-8 space-y-3">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="my-workspaces-title" className="font-heading text-lg font-semibold text-ccm-midnight">
          {t("yourWorkspaces")}
        </h2>
        <Link href="/collaborations" className="flex items-center gap-1 text-sm font-medium text-ccm-sea hover:underline">
          {t("allWorkspaces")}
          <ArrowRight className="size-3.5 rtl:-scale-x-100" aria-hidden />
        </Link>
      </div>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {workspaces.map((w) => (
          <li key={w.id}>
            <Link
              href={`/collaborations/${w.id}`}
              className="group flex h-full flex-col gap-2 rounded-xl border bg-card p-4 transition-colors hover:border-ccm-sea/40 hover:bg-ccm-sky/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="line-clamp-2 break-words font-heading font-semibold text-ccm-midnight group-hover:text-ccm-sea">
                <bdi>{w.title}</bdi>
              </span>
              <span className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <ListTodo className="size-3.5" aria-hidden />
                  {t("openTasks", { count: w.openTasks })}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="size-3.5" aria-hidden />
                  {t("memberCount", { count: w.memberCount })}
                </span>
                <span>
                  {t("active")} <RelativeTime date={w.activeAt} />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
