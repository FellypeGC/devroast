'use client';

import NumberFlow from '@number-flow/react';
import { useEffect, useState } from 'react';
import { trpc } from '@/trpc/client';

export function MetricsContainer() {
  const { data } = trpc.stats.getMetrics.useQuery(undefined, {
    staleTime: 30 * 1000,
  });

  const [displayCount, setDisplayCount] = useState(0);
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    if (data) {
      setDisplayCount(data.totalCount ?? 0);
      setDisplayScore(data.avgScore ?? 0);
    }
  }, [data]);

  return (
    <div className="flex items-center justify-center gap-6">
      <div className="flex items-center gap-2">
        <span className="font-mono font-normal text-xs text-text-tertiary">
          <NumberFlow
            value={displayCount}
            format={{ useGrouping: true }}
            transformTiming={{
              duration: 4000,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            spinTiming={{
              duration: 4000,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            isolate
          />
        </span>
        <span className="font-mono font-normal text-xs text-text-tertiary">
          codes roasted
        </span>
      </div>
      <span className="text-text-tertiary">·</span>
      <div className="flex items-center gap-2">
        <span className="font-mono font-normal text-xs text-text-tertiary">
          avg score:
        </span>
        <span className="font-mono font-normal text-xs text-text-tertiary">
          <NumberFlow
            value={displayScore}
            format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }}
            transformTiming={{
              duration: 4000,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            spinTiming={{
              duration: 4000,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            isolate
          />
          /10
        </span>
      </div>
    </div>
  );
}
