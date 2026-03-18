import type { Metadata } from 'next';
import { CodeBlock } from '@/components/ui/code-block';

export const metadata: Metadata = {
  title: 'Shame Leaderboard | devroast',
  description:
    'The most roasted code on the internet. See the worst submissions ranked by shame.',
};

const leaderboardData = [
  {
    rank: 1,
    score: 1.2,
    code: [
      'eval(prompt("enter code"))',
      'document.write(response)',
      '// trust the user lol',
    ],
    lang: 'javascript',
    lines: 3,
  },
  {
    rank: 2,
    score: 1.8,
    code: [
      'if (x == true) { return true; }',
      'else if (x == false) { return false; }',
      'else { return !false; }',
    ],
    lang: 'typescript',
    lines: 3,
  },
  {
    rank: 3,
    score: 2.1,
    code: ['SELECT * FROM users WHERE 1=1', '-- TODO: add authentication'],
    lang: 'sql',
    lines: 2,
  },
  {
    rank: 4,
    score: 2.4,
    code: ['try {}', 'catch {}', '// no idea what went wrong'],
    lang: 'javascript',
    lines: 3,
  },
  {
    rank: 5,
    score: 2.8,
    code: ['sudo rm -rf / --no-preserve-root', '# I am the admin now'],
    lang: 'bash',
    lines: 2,
  },
];

function LeaderboardEntry({
  rank,
  score,
  code,
  lang,
  lines,
}: {
  rank: number;
  score: number;
  code: string[];
  lang: string;
  lines: number;
}) {
  const codeText = code.join('\n');

  return (
    <div className="border border-border-primary rounded-lg overflow-hidden">
      <div className="flex items-center justify-between h-12 px-5 border-b border-border-primary">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="font-mono font-bold text-sm text-text-tertiary">
              #
            </span>
            <span className="font-mono font-bold text-sm text-text-tertiary">
              {rank}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-mono font-bold text-sm text-accent-red">
              {score}
            </span>
            <span className="font-mono font-normal text-xs text-text-tertiary">
              /10
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono font-normal text-xs text-text-secondary">
            {lang}
          </span>
          <span className="font-mono font-normal text-xs text-text-tertiary">
            {lines} lines
          </span>
        </div>
      </div>
      <div className="bg-input">
        <CodeBlock code={codeText} language={lang} showLineNumbers={false} />
      </div>
    </div>
  );
}

export default function LeaderboardPage() {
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
            // the most roasted code on the internet
          </code>
          <div className="flex items-center gap-2">
            <span className="font-mono font-normal text-xs text-text-tertiary">
              2,847 submissions
            </span>
            <span className="text-text-tertiary">·</span>
            <span className="font-mono font-normal text-xs text-text-tertiary">
              avg score: 4.2/10
            </span>
          </div>
        </div>

        <div className="space-y-5">
          {leaderboardData.map((entry) => (
            <LeaderboardEntry
              key={entry.rank}
              rank={entry.rank}
              score={entry.score}
              code={entry.code}
              lang={entry.lang}
              lines={entry.lines}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
