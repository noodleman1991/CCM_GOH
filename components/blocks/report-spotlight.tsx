import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { BookOpen, Download, FileText } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { getReportSpotlight, type ReportKind } from "@/lib/content/reports";
import { imageUrl } from "@/lib/content/images";
import { heading as headingScale, spacingY } from "@/lib/design-tokens";
import type { Locale } from "@/lib/content/types";
import { cn } from "@/lib/utils";

const LOCALES: readonly Locale[] = ["en", "es", "fr", "ar"];

/** A language's own name in the page's language ("English", "anglais"…). */
function languageName(lang: string, locale: string): string {
  try {
    return new Intl.DisplayNames([locale], { type: "language" }).of(lang) ?? lang;
  } catch {
    return lang;
  }
}

/**
 * The Report section (2026-11-20): one report, featured — its cover, why to
 * read it, and the ways to read it: online in the reader, its own page, its
 * PDF. Read when the page renders, so an unpublished report shows nothing.
 */
export default async function ReportSpotlight({
  kind,
  id,
  heading,
  blurb,
  padding,
  locale,
}: {
  _type?: "report-spotlight";
  _key?: string;
  kind: ReportKind;
  id: string;
  heading?: string | null;
  blurb?: string | null;
  padding?: { top?: boolean | null; bottom?: boolean | null } | null;
  locale: string;
}) {
  const pageLocale = LOCALES.includes(locale as Locale) ? (locale as Locale) : "en";
  const [report, t] = await Promise.all([getReportSpotlight(kind, id, pageLocale), getTranslations({ locale: pageLocale, namespace: "reportSection" })]);
  if (!report || (!report.readOnline && !report.href)) return null;

  const cover = report.cover ? imageUrl(report.cover, { width: 560 }) : "";
  const file = report.versions[0];
  const TitleTag = heading ? "h3" : "h2";
  const pad = cn(padding?.top && "pt-8 @content-lg/page:pt-12", padding?.bottom && "pb-8 @content-lg/page:pb-12");

  return (
    <section className={cn(spacingY("md"), pad)}>
      <div className="mx-auto max-w-6xl px-4 @content-sm/page:px-6 @content-lg/page:px-8">
        {heading && <h2 className={cn("mb-6 text-balance font-heading font-bold text-ccm-midnight", headingScale("md"))}>{heading}</h2>}
        <div className="grid items-center gap-6 rounded-2xl bg-ccm-sky/10 p-5 @content-md/page:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] @content-md/page:gap-10 @content-md/page:p-8">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[176px] overflow-hidden rounded-xl bg-ccm-sea shadow-lg ring-1 ring-black/5 @content-md/page:max-w-[260px]">
            {cover ? (
              <Image src={cover} alt="" fill sizes="260px" className="object-cover" />
            ) : (
              <div className="flex h-full flex-col justify-between p-5 text-white">
                <FileText className="size-8 opacity-80" aria-hidden />
                <p className="text-balance font-heading text-xl font-bold leading-tight">
                  <bdi>{report.title}</bdi>
                </p>
              </div>
            )}
          </div>
          <div className="min-w-0">
            {!heading && <p className="text-xs font-semibold uppercase tracking-wider text-ccm-water">{t("eyebrow")}</p>}
            <TitleTag className={cn("mt-1 text-balance font-heading font-bold text-ccm-midnight", headingScale("md"))}>
              <bdi>{report.title}</bdi>
            </TitleTag>
            {report.project && (
              <p className="mt-2 text-sm text-muted-foreground">
                <Link href={`/projects/${report.project.slug}`} className="underline-offset-4 hover:text-ccm-sea hover:underline">
                  {t("partOf", { project: report.project.name })}
                </Link>
              </p>
            )}
            {(blurb ?? report.summary) && <p className="mt-4 text-pretty text-base leading-relaxed text-foreground/80 @content-md/page:text-lg">{blurb ?? report.summary}</p>}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {report.readOnline && (
                <Button asChild>
                  <Link href={report.readOnline} className="gap-2">
                    <BookOpen className="size-4" aria-hidden />
                    {t("readOnline")}
                  </Link>
                </Button>
              )}
              {report.href && (
                <Button asChild variant={report.readOnline ? "outline" : "default"}>
                  <Link href={report.href}>{t("about")}</Link>
                </Button>
              )}
              {file && (
                <Button asChild variant="ghost">
                  <a href={file.url} target="_blank" rel="noopener noreferrer" className="gap-2">
                    <Download className="size-4" aria-hidden />
                    {file.lang && file.lang !== pageLocale ? t("downloadIn", { language: languageName(file.lang, pageLocale) }) : t("download")}
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
