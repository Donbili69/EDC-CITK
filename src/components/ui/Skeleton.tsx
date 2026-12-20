interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div className={className}>
      <div aria-hidden="true" className="h-full w-full bg-line" />
    </div>
  );
}
