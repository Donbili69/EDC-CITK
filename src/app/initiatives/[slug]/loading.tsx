import { Skeleton } from "@/components/ui/Skeleton";

export default function InitiativeDetailLoading() {
  return (
    <div aria-busy="true">
      <Skeleton className="h-56" />
      <div className="container-page space-y-6 py-12">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-40 max-w-3xl" />
      </div>
    </div>
  );
}
