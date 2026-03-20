import { FullShameLeaderboardSkeleton } from '@/components/leaderboard';

export default function LeaderboardLoading() {
  return (
    <div className="min-h-[calc(100vh-56px)] bg-background">
      <div className="max-w-[960px] mx-auto px-10 py-10 space-y-10">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="font-mono font-bold text-[32px] text-accent-green">
              &gt;
            </span>
            <span className="font-mono font-bold text-[28px] text-foreground">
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
