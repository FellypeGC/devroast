import { CodeBlock } from '@/components/ui/code-block';
import { LeaderboardFooter } from '@/components/ui/leaderboard';
import type { Analysis } from '@/db/schema';
import { CollapsibleCodePreview } from './collapsible-code-preview';
import { ShameLeaderboardFooterLink } from './shame-leaderboard-footer-link';

export interface ShameLeaderboardProps {
  items: Analysis[];
  totalCount: number;
  showFooter?: boolean;
  rankOffset?: number;
}

async function ShameLeaderboardCodeCell({
  rank,
  score,
  code,
  language,
}: {
  rank: number;
  score: number | string | null;
  code: string;
  language: string;
}) {
  const lineCount = code.split('\n').length;

  return (
    <div className="rounded-lg border border-border-primary overflow-hidden">
      <div className="flex min-h-10 flex-wrap items-center gap-x-4 gap-y-1 border-b border-border-primary bg-surface px-3 py-2 sm:h-10 sm:flex-nowrap sm:py-0">
        <div className="min-w-[44px] shrink-0 pt-0.5">
          <span className="font-mono text-xs text-text-secondary">#</span>
          <span className="font-mono text-xs text-accent-amber">{rank}</span>
        </div>
        <div className="min-w-[120px] shrink-0 pt-0.5">
          <span className="font-mono text-xs text-text-secondary">score: </span>
          <span className="font-mono text-xs font-bold text-accent-red">
            {Number(score ?? 0).toFixed(1)}
          </span>
        </div>
        <div className="hidden flex-1 min-w-0 sm:block" />
        <div className="min-w-[90px] shrink-0 pt-0.5 sm:text-right">
          <span className="font-mono text-xs text-text-secondary">
            {language}
          </span>
        </div>
      </div>

      <CollapsibleCodePreview lineCount={lineCount} className="bg-[#111111]">
        <CodeBlock
          code={code}
          language={language}
          showLineNumbers
          className="bg-[#111111]"
        />
      </CollapsibleCodePreview>
    </div>
  );
}

export async function ShameLeaderboard({
  items,
  totalCount,
  showFooter = true,
  rankOffset = 0,
}: ShameLeaderboardProps) {
  return (
    <>
      <div className="space-y-4">
        {items.length > 0 ? (
          items.map((item, index) => (
            <ShameLeaderboardCodeCell
              key={item.id}
              rank={rankOffset + index + 1}
              score={item.score}
              code={item.code}
              language={item.language}
            />
          ))
        ) : (
          <div className="flex items-center justify-center py-8">
            <span className="font-mono text-xs text-text-tertiary">
              no roasts yet. be the first to be shamed.
            </span>
          </div>
        )}
      </div>

      {showFooter ? (
        <LeaderboardFooter>
          <ShameLeaderboardFooterLink totalCount={totalCount} />
        </LeaderboardFooter>
      ) : null}
    </>
  );
}
