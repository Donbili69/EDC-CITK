import { Skeleton } from "@/components/ui/Skeleton";

export default function ArticleLoading() {
  return (
    <div aria-busy="true">
      <Skeleton className="h-64" />
      <div className="container-page space-y-6 py-12">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-96 max-w-4xl" />
      </div>
    </div>
  );
}
