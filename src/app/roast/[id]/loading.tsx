import { Skeleton } from '@/components/ui/skeleton';

export default function RoastResultLoading() {
  return (
    <div className="min-h-[calc(100vh-56px)] bg-background">
      <div className="max-w-[960px] mx-auto px-10 py-10 space-y-10">
        <div className="flex items-center gap-12">
          <Skeleton className="h-[180px] w-[180px] rounded-full" />
          <div className="space-y-4 flex-1">
            <Skeleton className="h-4 w-44" />
            <Skeleton className="h-7 w-[520px]" />
            <Skeleton className="h-4 w-[420px]" />
            <div className="flex items-center gap-4">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-3 w-2" />
              <Skeleton className="h-3 w-16" />
            </div>
          </div>
        </div>

        <div className="h-px bg-border-primary" />

        <div className="space-y-4">
          <Skeleton className="h-4 w-40" />
          <div className="rounded-lg border border-border-primary p-4 space-y-2">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-11/12" />
            <Skeleton className="h-3 w-10/12" />
          </div>
        </div>

        <div className="h-px bg-border-primary" />

        <div className="space-y-6">
          <Skeleton className="h-4 w-44" />
          <div className="grid grid-cols-2 gap-5">
            {Array.from({ length: 4 }).map((_, index) => (
              // biome-disable-next-line lint/suspicious/noArrayIndexKey
              <div
                key={index}
                className="rounded-lg border border-border-primary p-5 space-y-3"
              >
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-4 w-56" />
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-11/12" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
