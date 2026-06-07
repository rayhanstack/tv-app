// src/components/ui/LoadingSkeleton.tsx

interface SkeletonProps {
  className?: string;
}

function Skeleton({ className = '' }: SkeletonProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-lg bg-surface-700 ${className}`}
    >
      <div
        className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/5 to-transparent"
        style={{ backgroundSize: '200% 100%', animationDuration: '1.8s' }}
      />
    </div>
  );
}

export function ChannelCardSkeleton() {
  return (
    <div className="flex flex-col gap-3 rounded-2xl bg-surface-800 p-3">
      <Skeleton className="aspect-video w-full" />
      <div className="flex items-center gap-3 px-1 pb-1">
        <Skeleton className="h-10 w-10 flex-shrink-0 rounded-xl" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-3 w-3/4" />
          <Skeleton className="h-2.5 w-1/2" />
        </div>
      </div>
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <div className="relative h-[70vh] w-full overflow-hidden bg-surface-900">
      <Skeleton className="h-full w-full rounded-none" />
      <div className="absolute bottom-16 left-12 space-y-4">
        <Skeleton className="h-4 w-24 rounded-full" />
        <Skeleton className="h-12 w-72" />
        <Skeleton className="h-4 w-96" />
        <Skeleton className="mt-2 h-12 w-36 rounded-full" />
      </div>
    </div>
  );
}

export function RowSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-6 w-48" />
      <div className="flex gap-4 overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="w-44 flex-shrink-0">
            <ChannelCardSkeleton />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skeleton;
