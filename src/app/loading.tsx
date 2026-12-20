// Next.js App Router convention: shown automatically while a page's async
// server component (e.g. page.tsx's data fetching) is in flight. Every
// route segment can have its own loading.tsx — add one inside app/events/
// once that page fetches real data with noticeable latency.
import { Skeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div aria-busy="true" className="container-page py-24">
      <Skeleton className="h-6 w-40" />
      <Skeleton className="mt-4 h-10 w-80 max-w-full" />
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        <Skeleton className="h-48" />
        <Skeleton className="h-48" />
        <Skeleton className="h-48" />
      </div>
    </div>
  );
}
