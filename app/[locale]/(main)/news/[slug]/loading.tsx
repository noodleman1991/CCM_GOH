import { Skeleton } from "@/components/ui/skeleton";
import { ReadingLayout } from "@/components/reading/reading-layout";

/** The article's own shape in the reading column, so nothing jumps when it arrives. */
export default function Loading() {
  return (
    <ReadingLayout>
      <Skeleton className="h-4 w-28" />
      <div className="space-y-4">
        <div className="flex gap-2">
          <Skeleton className="h-6 w-24 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="h-5 w-5/6" />
        <Skeleton className="h-4 w-64" />
      </div>
      <Skeleton className="aspect-video w-full rounded-lg" />
      <div className="space-y-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className={i % 3 === 2 ? "h-4 w-3/4" : "h-4 w-full"} />
        ))}
      </div>
    </ReadingLayout>
  );
}
