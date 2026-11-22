"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Menu, BookText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { GLOBAL_AGENDA, readerHref } from "@/lib/reader/resolve-path";

type Chapter = { slug: string; title: string; order: number };

function ChapterList({ chapters, currentSlug, doc }: { chapters: Chapter[]; currentSlug: string; doc: string }) {
  return (
    <nav className="space-y-0.5">
      {chapters.map((c, i) => (
        <Link
          key={c.slug}
          href={readerHref(doc, c.slug)}
          className={cn(
            "block rounded-md px-3 py-2 text-sm transition-colors",
            c.slug === currentSlug
              ? "bg-ccm-sky/20 font-medium text-ccm-sea"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
        >
          {/* Its place in the document: the editors' sort numbers can skip. */}
          <span className="me-2 tabular-nums text-xs text-ccm-water">{i + 1}</span>
          <bdi>{c.title}</bdi>
        </Link>
      ))}
    </nav>
  );
}

/** `doc` is the document's address; the Global Agenda's chapters sit at /reader/<chapter>. */
export function ReaderNav({ chapters, currentSlug, doc = GLOBAL_AGENDA }: { chapters: Chapter[]; currentSlug: string; doc?: string }) {
  const t = useTranslations("reader");

  return (
    <>
      {/* Mobile: chapters in a drawer */}
      <div className="lg:hidden">
        <Drawer>
          <DrawerTrigger asChild>
            <Button variant="outline" className="w-full justify-start gap-2">
              <Menu className="size-4" />
              {t("chapters")}
            </Button>
          </DrawerTrigger>
          <DrawerContent>
            <div className="max-h-[70dvh] overflow-y-auto p-4">
              <ChapterList chapters={chapters} currentSlug={currentSlug} doc={doc} />
            </div>
          </DrawerContent>
        </Drawer>
      </div>

      {/* Desktop: sticky sidebar; long chapter lists scroll within the viewport */}
      <aside className="hidden lg:block">
        <div className="sticky top-20">
          <p className="mb-3 flex items-center gap-2 px-3 text-xs font-semibold uppercase tracking-wider text-ccm-water">
            <BookText className="size-4" />
            {t("chapters")}
          </p>
          <ScrollArea className="h-[calc(100dvh-8rem)] pe-2">
            <ChapterList chapters={chapters} currentSlug={currentSlug} doc={doc} />
          </ScrollArea>
        </div>
      </aside>
    </>
  );
}
