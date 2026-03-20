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
      className="font-mono font-normal text-xs text-text-tertiary hover:text-text-secondary transition-colors flex items-center gap-1"
    >
      showing top 3 of{' '}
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
      {' · view full leaderboard >>'}
    </Link>
  );
}
