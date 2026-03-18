import type { Metadata } from 'next';
import {
  AnalysisCardDescription,
  AnalysisCardLabel,
  AnalysisCardRoot,
  AnalysisCardTitle,
} from '@/components/ui/analysis-card';
import { Badge } from '@/components/ui/badge';
import { CodeBlock } from '@/components/ui/code-block';
import { DiffLine } from '@/components/ui/diff-line';
import { ScoreRing } from '@/components/ui/score-ring';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `Roast Results | devroast`,
    description: `Analysis for roast ${id}`,
  };
}

const roastData = {
  score: 3.5,
  verdict: 'needs_serious_help',
  title:
    'this code looks like it was written during a power outage... in 2005.',
  lang: 'javascript',
  lines: 16,
  code: `function calculateTotal(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total = total + items[i].price;
  }
  
  if (total > 100) {
    console.log("discount applied");
    total = total * 0.9;
  }
  
  // TODO: handle tax calculation
  // TODO: handle currency conversion
  
  return total;
}`,
  issues: [
    {
      variant: 'critical' as const,
      label: 'critical',
      title: 'using var instead of const/let',
      description:
        'var is function-scoped and leads to hoisting bugs. use const by default, let when reassignment is needed.',
    },
    {
      variant: 'warning' as const,
      label: 'warning',
      title: 'imperative loop pattern',
      description:
        'for loops are verbose and error-prone. use .reduce() or .map() for cleaner, functional transformations.',
    },
    {
      variant: 'success' as const,
      label: 'good',
      title: 'clear naming conventions',
      description:
        'calculateTotal and items are descriptive, self-documenting names that communicate intent without comments.',
    },
    {
      variant: 'success' as const,
      label: 'good',
      title: 'single responsibility',
      description:
        'the function does one thing well — calculates a total. no side effects, no mixed concerns, no hidden complexity.',
    },
  ],
  diff: [
    { variant: 'context' as const, code: 'function calculateTotal(items) {' },
    { variant: 'removed' as const, code: '  var total = 0;' },
    {
      variant: 'removed' as const,
      code: '  for (var i = 0; i < items.length; i++) {',
    },
    {
      variant: 'removed' as const,
      code: '    total = total + items[i].price;',
    },
    { variant: 'removed' as const, code: '  }' },
    { variant: 'removed' as const, code: '  return total;' },
    {
      variant: 'added' as const,
      code: '  return items.reduce((sum, item) => sum + item.price, 0);',
    },
    { variant: 'context' as const, code: '}' },
  ],
};

export default async function RoastResultPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="min-h-[calc(100vh-56px)] bg-background">
      <div className="max-w-[960px] mx-auto px-10 py-10 space-y-10">
        <div className="flex items-center gap-12">
          <ScoreRing score={roastData.score} />
          <div className="flex flex-col gap-4">
            <Badge variant="verdict">verdict: {roastData.verdict}</Badge>
            <p className="font-mono font-normal text-xl text-foreground max-w-[500px]">
              &quot;{roastData.title}&quot;
            </p>
            <div className="flex items-center gap-4">
              <span className="font-mono font-normal text-xs text-text-tertiary">
                lang: {roastData.lang}
              </span>
              <span className="text-text-tertiary">·</span>
              <span className="font-mono font-normal text-xs text-text-tertiary">
                {roastData.lines} lines
              </span>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 border border-border-primary rounded hover:bg-border-primary/10 transition-colors w-fit">
              <span className="font-mono font-normal text-xs text-foreground">
                $ share_roast
              </span>
            </button>
          </div>
        </div>

        <div className="h-px bg-border-primary" />

        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-sm text-accent-green">
              //
            </span>
            <span className="font-mono font-bold text-sm text-foreground">
              your_submission
            </span>
          </div>
          <div className="overflow-hidden rounded-lg border border-border-primary bg-input">
            <CodeBlock
              code={roastData.code}
              language={roastData.lang}
              showLineNumbers
            />
          </div>
        </section>

        <div className="h-px bg-border-primary" />

        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-sm text-accent-green">
              //
            </span>
            <span className="font-mono font-bold text-sm text-foreground">
              detailed_analysis
            </span>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {roastData.issues.map((issue, index) => (
              <AnalysisCardRoot key={index} variant={issue.variant}>
                <AnalysisCardLabel>{issue.label}</AnalysisCardLabel>
                <AnalysisCardTitle>{issue.title}</AnalysisCardTitle>
                <AnalysisCardDescription>
                  {issue.description}
                </AnalysisCardDescription>
              </AnalysisCardRoot>
            ))}
          </div>
        </section>

        <div className="h-px bg-border-primary" />

        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-sm text-accent-green">
              //
            </span>
            <span className="font-mono font-bold text-sm text-foreground">
              suggested_fix
            </span>
          </div>
          <div className="overflow-hidden rounded-lg border border-border-primary bg-input">
            <div className="flex items-center h-10 px-4 border-b border-border-primary">
              <span className="font-mono font-medium text-xs text-text-secondary">
                your_code.ts → improved_code.ts
              </span>
            </div>
            <div className="flex flex-col py-1">
              {roastData.diff.map((line, index) => (
                <DiffLine key={index} variant={line.variant} code={line.code} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
