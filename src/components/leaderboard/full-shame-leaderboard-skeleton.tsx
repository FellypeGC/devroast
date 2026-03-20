import { Skeleton } from '@/components/ui/skeleton';

export function FullShameLeaderboardSkeleton() {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2">
        <Skeleton className="h-3 w-28" />
        <Skeleton className="h-3 w-2" />
        <Skeleton className="h-3 w-32" />
      </div>

      <div className="space-y-4">
        {Array.from({ length: 6 }).map((_, index) => (
          // biome-disable-next-line lint/suspicious/noArrayIndexKey
          <div key={index} className="rounded-lg border border-border-primary">
            <div className="flex items-center h-10 border-b border-border-primary px-3 bg-surface">
              <Skeleton className="h-3 w-8" />
              <Skeleton className="h-3 w-16 ml-4" />
              <Skeleton className="h-3 flex-1 ml-4" />
              <Skeleton className="h-3 w-16 ml-4" />
            </div>
            <div className="p-3 space-y-2">
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-3 w-11/12" />
              <Skeleton className="h-3 w-9/12" />
            </div>
            <div className="h-9 border-t border-border-primary px-3 flex items-center justify-center">
              <Skeleton className="h-3 w-16" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
