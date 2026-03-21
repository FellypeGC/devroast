'use client';

import NumberFlow from '@number-flow/react';
import Link from 'next/link';

export interface ShameLeaderboardFooterLinkProps {
  totalCount: number;
}

export function ShameLeaderboardFooterLink({
  totalCount,
}: ShameLeaderboardFooterLinkProps) {
  return (
    <Link
      href="/leaderboard"
      className="flex flex-col items-center gap-1 px-3 py-2 text-center font-mono text-xs text-text-tertiary transition-colors hover:text-text-secondary sm:flex-row sm:gap-2 sm:text-left"
    >
      <span className="inline-flex items-center gap-1">
        <span>showing top 3 of</span>
        <span className="inline-block">
          <NumberFlow
            value={totalCount}
            format={{ useGrouping: true }}
            transformTiming={{
              duration: 2000,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            spinTiming={{
              duration: 2000,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            isolate
          />
        </span>
      </span>
      <span className="hidden sm:inline">·</span>
      <span>view full leaderboard &gt;&gt;</span>
    </Link>
  );
}
