import { Skeleton } from "@/components/ui/Skeleton";

export default function TeamLoading() {
  return (
    <div aria-busy="true">
      <Skeleton className="h-56" />
      <div className="container-page space-y-6 py-12">
        <Skeleton className="h-11 w-full" />
        <Skeleton className="h-64" />
        <Skeleton className="h-64" />
      </div>
    </div>
  );
}
