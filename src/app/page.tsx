import { Suspense } from 'react';
import { CodeSubmissionForm } from '@/components/code-submission-form';
import { HomeShameLeaderboard } from '@/components/leaderboard/home-shame-leaderboard';
import { ShameLeaderboardSkeleton } from '@/components/leaderboard/shame-leaderboard-skeleton';
import { MetricsContainer } from '@/components/metrics';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-[960px] mx-auto px-10 py-20 space-y-8">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="font-mono font-bold text-[36px] text-accent-green">
              $
            </span>
            <span className="font-mono font-bold text-[36px] text-foreground">
              paste your code. get roasted.
            </span>
          </div>
          <code className="font-mono font-normal text-sm text-text-secondary block w-[780px]">
            {
              "// drop your code below and we'll rate it — brutally honest or full roast mode"
            }
          </code>
        </div>

        <CodeSubmissionForm />

        <MetricsContainer />

        <div className="space-y-6 w-[960px]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-xl text-accent-green">
                {'//'}
              </span>
              <span className="font-mono font-bold text-xl text-foreground">
                leaderboard
              </span>
            </div>
            <a
              href="/leaderboard"
              className="px-3 py-1.5 border border-border-primary rounded hover:bg-border-primary/10 transition-colors"
            >
              <span className="font-mono font-normal text-xs text-text-secondary">
                view all &gt;&gt;
              </span>
            </a>
          </div>

          <p className="font-mono font-normal text-sm text-text-tertiary">
            the worst code on the internet, ranked by shame
          </p>

          <Suspense fallback={<ShameLeaderboardSkeleton />}>
            <HomeShameLeaderboard />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
