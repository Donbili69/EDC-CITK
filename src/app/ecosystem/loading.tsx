import { Skeleton } from "@/components/ui/Skeleton";

export default function EcosystemLoading() {
  return (
    <div aria-busy="true">
      <Skeleton className="h-56" />
      <div className="container-page space-y-8 py-12">
        <Skeleton className="h-11 w-full" />
        <Skeleton className="h-32" />
      </div>
    </div>
  );
}
