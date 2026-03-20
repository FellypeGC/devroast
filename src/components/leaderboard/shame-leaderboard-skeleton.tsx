import { Skeleton } from '@/components/ui/skeleton';

export function ShameLeaderboardSkeleton() {
  return (
    <div className="border border-border-primary rounded-lg overflow-hidden">
      <div className="flex items-center h-10 px-5 bg-surface border-b border-border-primary">
        <Skeleton className="h-3 w-[50px]" />
        <Skeleton className="h-3 w-[70px] ml-5" />
        <Skeleton className="h-3 flex-1 ml-5" />
        <Skeleton className="h-3 w-[100px] ml-5" />
      </div>
      <div className="flex items-start px-5 py-4 border-b border-border-primary">
        <Skeleton className="h-3 w-[50px]" />
        <Skeleton className="h-3 w-[70px] ml-5" />
        <div className="flex-1 ml-5 space-y-1">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-3/4" />
        </div>
        <Skeleton className="h-3 w-[100px] ml-5" />
      </div>
      <div className="flex items-start px-5 py-4 border-b border-border-primary">
        <Skeleton className="h-3 w-[50px]" />
        <Skeleton className="h-3 w-[70px] ml-5" />
        <div className="flex-1 ml-5 space-y-1">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-1/2" />
        </div>
        <Skeleton className="h-3 w-[100px] ml-5" />
      </div>
      <div className="flex items-start px-5 py-4">
        <Skeleton className="h-3 w-[50px]" />
        <Skeleton className="h-3 w-[70px] ml-5" />
        <div className="flex-1 ml-5 space-y-1">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-2/3" />
        </div>
        <Skeleton className="h-3 w-[100px] ml-5" />
      </div>
    </div>
  );
}
