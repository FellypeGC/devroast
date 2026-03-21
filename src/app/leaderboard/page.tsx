import type { Metadata } from 'next';
import { connection } from 'next/server';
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
  await connection();

  const resolvedSearchParams = await searchParams;
  const pageParam = Number(resolvedSearchParams.page ?? '1');
  const safePage = Number.isFinite(pageParam)
    ? Math.max(1, Math.floor(pageParam))
    : 1;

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

        <FullShameLeaderboard page={safePage} />
      </div>
    </div>
  );
}
