"use client"

import * as React from "react"
import { ChevronRight, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Link } from "@/i18n/navigation"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@/components/ui/sidebar"

export function NavMain({
  items,
  label,
  openAccordion,
  setOpenAccordionAction,
}: {
  items: {
    title: string
    url: string
    icon: LucideIcon
    isActive?: boolean
    /** Render as a call-to-action affordance (e.g. "Start or find a project"). */
    isAction?: boolean
    /** Optional trailing badge (e.g. unread count). */
    badge?: React.ReactNode
    items?: {
      title: string
      url: string
      icon?: LucideIcon
      isActive?: boolean
    }[]
    onToggle?: () => void
  }[]
  /** Optional section heading rendered above the group (e.g. "Explore"). */
  label?: string
  openAccordion?: string | null
  setOpenAccordionAction?: (value: string | null) => void
}) {
  const { state, isMobile, isRtl } = useSidebar()
  // The icon rail can't open an accordion in place (its sub-list is hidden
  // there), so a group's links pop out beside the rail instead.
  const rail = state === "collapsed" && !isMobile
  return (
    <SidebarGroup>
      {label && <SidebarGroupLabel>{label}</SidebarGroupLabel>}
      <SidebarMenu>
        {items.map((item) => {
          if (item.items?.length && rail) {
            return (
              <SidebarMenuItem key={item.title}>
                <DropdownMenu dir={isRtl ? "rtl" : "ltr"}>
                  <DropdownMenuTrigger asChild>
                    <SidebarMenuButton
                      tooltip={item.title}
                      isActive={item.items.some((s) => s.isActive)}
                      aria-label={item.title}
                    >
                      <item.icon />
                    </SidebarMenuButton>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    side={isRtl ? "left" : "right"}
                    align="start"
                    sideOffset={10}
                    className="w-64"
                  >
                    <DropdownMenuLabel className="text-xs text-muted-foreground">{item.title}</DropdownMenuLabel>
                    {item.items.map((subItem) => (
                      <DropdownMenuItem key={subItem.url} asChild>
                        <Link
                          href={subItem.url}
                          aria-current={subItem.isActive ? "page" : undefined}
                          className={cn("min-h-9", subItem.isActive && "font-semibold")}
                        >
                          {subItem.icon && <subItem.icon className="me-2 size-4" aria-hidden />}
                          <span className="leading-tight">{subItem.title}</span>
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </SidebarMenuItem>
            )
          }

          // If item has items, it's an accordion
          if (item.items?.length) {
            return (
              <Collapsible
                key={item.title}
                asChild
                open={item.isActive}
                onOpenChange={item.onToggle}
              >
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton tooltip={item.title}>
                      <item.icon />
                      {/* Collapsed rail: hide the label and chevron outright
                          rather than lean on truncate/shrink to squeeze them
                          away — with the icon centered (not flex-start), any
                          sibling that keeps even a few px of layout width
                          skews the centering instead of being clipped clean. */}
                      <span className="truncate group-data-[collapsible=icon]:hidden">{item.title}</span>
                      <ChevronRight className="ms-auto shrink-0 transition-transform duration-200 data-[state=open]:rotate-90 rtl:-scale-x-100 group-data-[collapsible=icon]:hidden" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {item.items?.map((subItem, index) => (
                        <SidebarMenuSubItem key={subItem.title}>
                          <SidebarMenuSubButton
                            asChild
                            isActive={subItem.isActive}
                            className="h-auto py-1 [&>span:last-child]:whitespace-normal [&>span:last-child]:break-words [&>span:last-child]:truncate-none [&>span:last-child]:hyphens-auto"
                          >
                            <Link href={subItem.url}>
                              {subItem.icon && <subItem.icon />}
                              <span className="leading-tight">
                                {subItem.title}
                              </span>
                            </Link>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
            )
          }

          // Regular menu item
          return (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                tooltip={item.title}
                isActive={item.isActive}
                className={cn(
                  item.isAction &&
                    // CTA affordance on the navy sidebar: cyan accent + dashed
                    // outline so it reads as "do something", not just navigate.
                    "text-secondary [&>svg]:text-secondary border border-dashed border-sidebar-border/60 hover:border-secondary/60"
                )}
              >
                <Link href={item.url}>
                  <item.icon />
                  <span className="group-data-[collapsible=icon]:hidden">{item.title}</span>
                  {item.badge != null && (
                    <span className="ms-auto group-data-[collapsible=icon]:hidden">{item.badge}</span>
                  )}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )
        })}
      </SidebarMenu>
    </SidebarGroup>
  )
}
