"use client";

import { useTranslations } from "next-intl";
import { useAuth } from "@clerk/nextjs";
import { FolderPlus, Search, UsersRound } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useSearchStore } from "@/stores/search-store";
import { useCollaboration } from "@/hooks/use-collaboration";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar";

/**
 * Sidebar quick actions (user revision 2026-07-05): the three doorways —
 * Search · Find people · Start a project — identical on the desktop rail and
 * the mobile sheet (one component, one design). Auth-aware: signed-out users
 * are routed to sign-in with a redirect back to their destination instead of
 * bouncing off a gated page.
 */
export function SidebarQuickActions() {
  const t = useTranslations("navigation");
  const { setOpenMobile } = useSidebar();
  const access = useCollaboration();
  // useAuth(), NOT useUser(): <ClerkProvider dynamic> populates the session on
  // the server, so this resolves during SSR and the hrefs come out correct in
  // the HTML. useUser() loads the User resource client-side only, so branching
  // render output on it produced a hydration mismatch on every page.
  const { isSignedIn } = useAuth();

  const gate = (target: string) => (isSignedIn ? target : `/sign-in?redirect=${encodeURIComponent(target)}`);
  const close = () => setOpenMobile(false);

  const item =
    "flex min-h-[52px] flex-1 flex-col items-center justify-center gap-1 rounded-xl bg-white/10 px-1 text-center text-[10.5px] font-bold leading-tight text-white transition-colors hover:bg-white/15 active:bg-white/20 group-data-[collapsible=icon]:hidden";

  const openSearch = () => {
    close();
    useSearchStore.getState().setOpen(true);
  };

  return (
    <>
    {/* Icon rail (workspace pages): the same three doorways as icons. */}
    <div className="hidden group-data-[collapsible=icon]:block">
      <SidebarMenu className="px-2">
        <SidebarMenuItem>
          <SidebarMenuButton tooltip={t("quickSearch")} aria-label={t("quickSearch")} onClick={openSearch}>
            <Search />
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton asChild tooltip={t("quickFindPeople")}>
            <Link href={gate("/collaborate?tab=people")} aria-label={t("quickFindPeople")}>
              <UsersRound />
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        {access.workspaces.create && (
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip={t("quickStartProject")}>
              <Link href={gate("/collaborations")} aria-label={t("quickStartProject")}>
                <FolderPlus />
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        )}
      </SidebarMenu>
      <SidebarSeparator className="mx-3 my-2 bg-white/15" />
    </div>
    <div className="mb-2 flex gap-1.5 px-2.5 group-data-[collapsible=icon]:hidden">
      <button type="button" className={item} onClick={openSearch}>
        <Search className="size-4" aria-hidden />
        {t("quickSearch")}
      </button>
      <Link href={gate("/collaborate?tab=people")} className={item} onClick={close}>
        <UsersRound className="size-4" aria-hidden />
        {t("quickFindPeople")}
      </Link>
      {/* Offered only to the workspace audience in Settings → Collaboration;
          for anyone else the page bounces to the homepage. */}
      {access.workspaces.create && (
        <Link href={gate("/collaborations")} className={item} onClick={close}>
          <FolderPlus className="size-4" aria-hidden />
          {t("quickStartProject")}
        </Link>
      )}
    </div>
    </>
  );
}
