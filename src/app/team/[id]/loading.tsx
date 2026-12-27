import { Skeleton } from "@/components/ui/Skeleton";

export default function TeamMemberLoading() {
  return (
    <div
      aria-busy="true"
      className="container-page grid gap-8 py-12 md:grid-cols-[minmax(0,1fr)_2fr]"
    >
      <Skeleton className="h-96 max-w-sm" />
      <Skeleton className="h-72" />
    </div>
  );
}
