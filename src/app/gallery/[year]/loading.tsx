import { Skeleton } from "@/components/ui/Skeleton";

export default function GalleryYearLoading() {
  return (
    <div aria-busy="true">
      <Skeleton className="h-56" />
      <div className="container-page grid gap-5 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <Skeleton className="h-64" />
        <Skeleton className="h-64" />
        <Skeleton className="h-64" />
      </div>
    </div>
  );
}
