import { Skeleton } from "@/components/ui/Skeleton";

export default function AlumniLoading() {
  return (
    <div aria-busy="true">
      <Skeleton className="h-56" />
      <div className="container-page space-y-6 py-12">
        <Skeleton className="h-11 w-full" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-56" />
          <Skeleton className="h-56" />
          <Skeleton className="h-56" />
        </div>
      </div>
    </div>
  );
}
