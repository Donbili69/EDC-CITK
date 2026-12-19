interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div aria-busy="true" className={className}>
      <div aria-hidden="true" className="h-full w-full bg-paper-dim" />
    </div>
  );
}
