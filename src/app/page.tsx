import { CodeSubmissionForm } from '@/components/code-submission-form';
import { MetricsContainer } from '@/components/metrics';
import {
  LeaderboardCell,
  LeaderboardFooter,
  LeaderboardHeader,
  LeaderboardRow,
  LeaderboardTable,
} from '@/components/ui/leaderboard';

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
  },
  {
    rank: 3,
    score: 2.1,
    code: ['SELECT * FROM users WHERE 1=1', '-- TODO: add authentication'],
    lang: 'sql',
  },
];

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
            // drop your code below and we&apos;ll rate it — brutally honest or
            full roast mode
          </code>
        </div>

        <CodeSubmissionForm />

        <MetricsContainer />

        <div className="space-y-6 w-[960px]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-xl text-accent-green">
                //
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

          <LeaderboardTable>
            <LeaderboardHeader>
              <LeaderboardCell variant="rank">#</LeaderboardCell>
              <LeaderboardCell variant="score">score</LeaderboardCell>
              <LeaderboardCell variant="code">code</LeaderboardCell>
              <LeaderboardCell variant="lang">lang</LeaderboardCell>
            </LeaderboardHeader>

            {leaderboardData.map((item) => (
              <LeaderboardRow key={item.rank} rank={item.rank}>
                <LeaderboardCell variant="rank">{item.rank}</LeaderboardCell>
                <LeaderboardCell variant="score">{item.score}</LeaderboardCell>
                <LeaderboardCell variant="code">
                  {item.code.map((line, i) => (
                    <code
                      key={i}
                      className="font-mono font-normal text-xs text-foreground"
                    >
                      {line}
                    </code>
                  ))}
                </LeaderboardCell>
                <LeaderboardCell variant="lang">{item.lang}</LeaderboardCell>
              </LeaderboardRow>
            ))}
          </LeaderboardTable>

          <LeaderboardFooter>
            <a
              href="/leaderboard"
              className="font-mono font-normal text-xs text-text-tertiary hover:text-text-secondary transition-colors"
            >
              showing top 3 of 2,847 · view full leaderboard &gt;&gt;
            </a>
          </LeaderboardFooter>
        </div>
      </div>
    </div>
  );
}
