import type { Metadata } from 'next';
import { FullShameLeaderboard } from '@/components/leaderboard';

export const metadata: Metadata = {
  title: 'Shame Leaderboard | devroast',
  description:
    'The most roasted code on the internet. See the worst submissions ranked by shame.',
};

export default async function LeaderboardPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const pageParam = Number(resolvedSearchParams.page ?? '1');
  const safePage = Number.isFinite(pageParam)
    ? Math.max(1, Math.floor(pageParam))
    : 1;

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

        <FullShameLeaderboard page={safePage} />
      </div>
    </div>
  );
}
