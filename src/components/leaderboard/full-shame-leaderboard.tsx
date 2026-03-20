import { cacheLife, cacheTag } from 'next/cache';
import Link from 'next/link';
import { serverTrpc } from '@/trpc/rsc';
import { ShameLeaderboard } from './shame-leaderboard';

interface FullShameLeaderboardProps {
  page?: number;
}

async function getFullShameLeaderboardData(page: number) {
  'use cache';
  cacheLife('hours');
  cacheTag('leaderboard');

  return serverTrpc.leaderboard.getPaginatedShameLeaderboard({
    page,
    limit: 20,
  });
}

export async function FullShameLeaderboard({
  page = 1,
}: FullShameLeaderboardProps) {
  const data = await getFullShameLeaderboardData(page);

  const prevPageHref = `/leaderboard?page=${Math.max(1, data.page - 1)}`;
  const nextPageHref = `/leaderboard?page=${data.page + 1}`;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="font-mono font-normal text-xs text-text-tertiary">
            {data.totalCount.toLocaleString('en-US')} submissions
          </span>
          <span className="text-text-tertiary">·</span>
          <span className="font-mono font-normal text-xs text-text-tertiary">
            avg score: {(data.avgScore ?? 0).toFixed(1)}/10
          </span>
        </div>

        <span className="font-mono text-xs text-text-secondary">
          page {data.page} / {data.totalPages}
        </span>
      </div>

      <ShameLeaderboard
        items={data.items}
        totalCount={data.totalCount}
        showFooter={false}
      />

      <div className="flex items-center justify-end gap-2">
        <Link
          href={prevPageHref}
          aria-disabled={!data.hasPreviousPage}
          className="inline-flex h-9 min-w-24 items-center justify-center border border-border-primary px-3 font-mono text-xs text-text-secondary transition-colors hover:bg-border-primary/10 aria-disabled:pointer-events-none aria-disabled:opacity-40"
        >
          previous
        </Link>
        <Link
          href={nextPageHref}
          aria-disabled={!data.hasNextPage}
          className="inline-flex h-9 min-w-24 items-center justify-center border border-border-primary px-3 font-mono text-xs text-text-secondary transition-colors hover:bg-border-primary/10 aria-disabled:pointer-events-none aria-disabled:opacity-40"
        >
          next
        </Link>
      </div>
    </div>
  );
}
