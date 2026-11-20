import SectionContainer, { type SectionPadding } from "@/components/ui/section-container";
import { ZoomableImage } from "@/components/ui/zoomable-image";
import { imageUrl } from "@/lib/content/images";
import { heading as headingScale } from "@/lib/design-tokens";
import { cn } from "@/lib/utils";

interface Picture {
  _key: string;
  image: {
    asset?: { url?: string; metadata?: { lqip?: string; dimensions?: { width?: number; height?: number } } } | null;
    alt?: string | null;
  };
  caption?: string | null;
  credit?: string | null;
}

interface PictureLayoutProps {
  heading?: string | null;
  layout?: "grid" | "feature" | "pair" | "full" | null;
  items?: Picture[] | null;
  padding?: SectionPadding | null;
  locale?: string;
}

const GRID: Record<string, string> = {
  grid: "grid-cols-2 @content-md/page:grid-cols-3",
  feature: "grid-cols-2 @content-md/page:grid-cols-3",
  pair: "grid-cols-1 @content-md/page:grid-cols-2",
  full: "grid-cols-1",
};

/**
 * Pictures in one of four layouts. Every picture opens full-size on click;
 * captions and credits sit under each one. In "Feature" the first picture
 * takes two columns and two rows beside the rest.
 */
export default function PictureLayout({ heading, layout = "grid", items, padding }: PictureLayoutProps) {
  const pictures = (items ?? []).filter((p) => p.image?.asset?.url);
  if (pictures.length === 0) return null;
  const kind = layout && GRID[layout] ? layout : "grid";

  return (
    <SectionContainer padding={padding}>
      <div className={cn("mx-auto px-4 @content-sm/page:px-6 @content-lg/page:px-8", kind === "full" ? "max-w-5xl" : "max-w-6xl")}>
        {heading && <h2 className={cn("mb-5 font-heading font-bold text-ccm-midnight text-balance", headingScale("md"))}>{heading}</h2>}
        <div className={cn("grid gap-3 @content-md/page:gap-5", GRID[kind])}>
          {pictures.map((picture, index) => {
            const dims = picture.image.asset?.metadata?.dimensions;
            const width = dims?.width || 1200;
            const height = dims?.height || 800;
            const big = kind === "feature" && index === 0;
            const src = imageUrl(picture.image, { width: kind === "full" || big ? 1600 : 900 }) || picture.image.asset!.url!;
            const alt = picture.image.alt || picture.caption || "";
            return (
              <figure key={picture._key} className={cn("flex min-w-0 flex-col", big && "col-span-2 @content-md/page:row-span-2")}>
                {/* The feature picture stretches to the height of the two pictures beside it. */}
                <div
                  className={cn(
                    "overflow-hidden rounded-xl bg-muted",
                    kind !== "full" && "[&_img]:aspect-[4/3] [&_img]:w-full [&_img]:object-cover",
                    big && "@content-md/page:flex-1 @content-md/page:[&>*]:h-full @content-md/page:[&_img]:aspect-auto @content-md/page:[&_img]:h-full",
                  )}
                >
                  <ZoomableImage
                    src={src}
                    alt={alt}
                    width={width}
                    height={height}
                    blurDataURL={picture.image.asset?.metadata?.lqip}
                    className="h-auto w-full"
                  />
                </div>
                {(picture.caption || picture.credit) && (
                  <figcaption className="mt-2 text-start text-[13px] leading-relaxed text-muted-foreground">
                    {picture.caption && <span className="text-foreground/80">{picture.caption}</span>}
                    {picture.caption && picture.credit && " · "}
                    {picture.credit && <span>{picture.credit}</span>}
                  </figcaption>
                )}
              </figure>
            );
          })}
        </div>
      </div>
    </SectionContainer>
  );
}
