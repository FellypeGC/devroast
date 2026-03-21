import { FullShameLeaderboardSkeleton } from '@/components/leaderboard';

export default function LeaderboardLoading() {
  return (
    <div className="min-h-[calc(100vh-56px)] bg-background">
      <div className="mx-auto w-full max-w-[960px] space-y-10 px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="font-mono font-bold text-[24px] text-accent-green sm:text-[32px]">
              &gt;
            </span>
            <span className="font-mono font-bold text-[22px] text-foreground sm:text-[28px]">
              shame_leaderboard
            </span>
          </div>
          <code className="font-mono font-normal text-sm text-text-secondary block">
            // top 20 worst code snippets ranked by shame
          </code>
        </div>

        <FullShameLeaderboardSkeleton />
      </div>
    </div>
  );
}
