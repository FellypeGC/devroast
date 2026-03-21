import { Skeleton } from '@/components/ui/skeleton';

export default function RoastResultLoading() {
  return (
    <div className="min-h-[calc(100vh-56px)] bg-background">
      <div className="mx-auto w-full max-w-[960px] space-y-10 px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-12">
          <Skeleton className="h-[140px] w-[140px] rounded-full sm:h-[180px] sm:w-[180px]" />
          <div className="space-y-4 flex-1">
            <Skeleton className="h-4 w-44" />
            <Skeleton className="h-7 w-full max-w-[520px]" />
            <Skeleton className="h-4 w-full max-w-[420px]" />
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
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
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
