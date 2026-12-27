import { Skeleton } from "@/components/ui/Skeleton";

export default function GalleryEventLoading() {
  return (
    <div aria-busy="true">
      <Skeleton className="h-56" />
      <div className="container-page grid grid-cols-2 gap-3 py-12 sm:grid-cols-3 lg:grid-cols-4">
        <Skeleton className="h-40" />
        <Skeleton className="h-40" />
        <Skeleton className="h-40" />
        <Skeleton className="h-40" />
      </div>
    </div>
  );
}
