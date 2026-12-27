import { Skeleton } from "@/components/ui/Skeleton";

export default function ResourcesLoading() {
  return (
    <div aria-busy="true">
      <Skeleton className="h-56" />
      <div className="container-page space-y-6 py-12">
        <Skeleton className="h-11 w-72" />
        <Skeleton className="h-11 w-full" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
        </div>
      </div>
    </div>
  );
}
