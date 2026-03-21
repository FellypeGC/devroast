import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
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
import { getVerdictByScore } from '@/lib/roast/analyze-code';
import { serverTrpc } from '@/trpc/rsc';

interface RoastResultView {
  score: number;
  verdict: string;
  title: string;
  language: string;
  lines: number;
  code: string;
  roastComment: string | null;
  issues: Array<{
    variant: 'critical' | 'warning' | 'success';
    label: string;
    title: string;
    description: string;
  }>;
  diff: Array<{
    variant: 'removed' | 'added' | 'context';
    code: string;
  }>;
}

function getVerdictBadgeVariant(
  score: number
): 'critical' | 'warning' | 'good' {
  if (score >= 8.5) return 'good';
  if (score >= 5) return 'warning';
  return 'critical';
}

function toIssueVariant(value: unknown): 'critical' | 'warning' | 'success' {
  if (value === 'critical' || value === 'warning' || value === 'success') {
    return value;
  }

  return 'warning';
}

function toDiffVariant(value: unknown): 'removed' | 'added' | 'context' {
  if (value === 'removed' || value === 'added' || value === 'context') {
    return value;
  }

  return 'context';
}

function normalizeAnalysisResult(analysis: {
  code: string;
  language: string;
  score: string | null;
  roastComment: string | null;
  analysisResult: unknown;
}): RoastResultView {
  const raw = (analysis.analysisResult ?? {}) as Record<string, unknown>;

  const rawIssues = Array.isArray(raw.issues)
    ? raw.issues
    : [
        {
          variant: 'warning',
          label: 'warning',
          title: 'analysis unavailable',
          description:
            'Detailed issue extraction is unavailable for this submission.',
        },
      ];

  const rawDiff = Array.isArray(raw.diff)
    ? raw.diff
    : [
        {
          variant: 'context',
          code: analysis.code.split('\n')[0] ?? analysis.code,
        },
      ];

  return {
    score: Number(analysis.score ?? 0),
    verdict: getVerdictByScore(Number(analysis.score ?? 0)),
    title:
      typeof raw.title === 'string'
        ? raw.title
        : 'analysis completed successfully.',
    language: analysis.language,
    lines: analysis.code.split('\n').length,
    code: analysis.code,
    roastComment: analysis.roastComment,
    issues: rawIssues
      .map((issue) => {
        const current = issue as Record<string, unknown>;
        return {
          variant: toIssueVariant(current.variant),
          label: typeof current.label === 'string' ? current.label : 'warning',
          title:
            typeof current.title === 'string'
              ? current.title
              : 'untitled issue',
          description:
            typeof current.description === 'string'
              ? current.description
              : 'No details provided.',
        };
      })
      .slice(0, 6),
    diff: rawDiff
      .map((line) => {
        const current = line as Record<string, unknown>;
        return {
          variant: toDiffVariant(current.variant),
          code: typeof current.code === 'string' ? current.code : '',
        };
      })
      .filter((line) => line.code.length > 0),
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const ogImagePath = `/roast/${id}/opengraph-image`;

  return {
    title: 'Roast Results | devroast',
    description: `Analysis for roast ${id}`,
    openGraph: {
      title: 'Roast Results | devroast',
      description: `Analysis for roast ${id}`,
      images: [
        {
          url: ogImagePath,
          width: 1200,
          height: 630,
          alt: 'Roast result preview image',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Roast Results | devroast',
      description: `Analysis for roast ${id}`,
      images: [ogImagePath],
    },
  };
}

async function RoastResultContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const analysis = await serverTrpc.analysis.getById({ id });

  if (!analysis) {
    notFound();
  }

  const roastData = normalizeAnalysisResult({
    code: analysis.code,
    language: analysis.language,
    score: analysis.score,
    roastComment: analysis.roastComment,
    analysisResult: analysis.analysisResult,
  });

  return (
    <div className="min-h-[calc(100vh-56px)] bg-background">
      <div className="mx-auto w-full max-w-[960px] space-y-10 px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-12">
          <ScoreRing score={roastData.score} />
          <div className="flex flex-1 flex-col gap-4">
            <Badge variant={getVerdictBadgeVariant(roastData.score)}>
              verdict: {roastData.verdict}
            </Badge>
            <p className="max-w-full font-mono text-lg text-foreground sm:text-xl lg:max-w-[500px]">
              &quot;{roastData.title}&quot;
            </p>
            {roastData.roastComment ? (
              <p className="max-w-full font-mono text-sm text-accent-red lg:max-w-[520px]">
                {roastData.roastComment}
              </p>
            ) : null}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <span className="font-mono font-normal text-xs text-text-tertiary">
                lang: {roastData.language}
              </span>
              <span className="text-text-tertiary">·</span>
              <span className="font-mono font-normal text-xs text-text-tertiary">
                {roastData.lines} lines
              </span>
            </div>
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
              language={roastData.language}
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
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {roastData.issues.map((issue, index) => (
              // biome-disable-next-line lint/suspicious/noArrayIndexKey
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
          <div className="overflow-hidden rounded-lg border border-border-primary bg-[#111111]">
            <div className="flex items-center h-10 px-4 border-b border-border-primary">
              <span className="font-mono font-medium text-xs text-text-secondary">
                your_code.{roastData.language} → improved_code.
                {roastData.language}
              </span>
            </div>
            <div className="flex flex-col py-1">
              {roastData.diff.map((line, index) => (
                // biome-disable-next-line lint/suspicious/noArrayIndexKey
                <DiffLine key={index} variant={line.variant} code={line.code} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function RoastResultLoadingFallback() {
  return (
    <div className="min-h-[calc(100vh-56px)] bg-background">
      <div className="max-w-[960px] mx-auto px-10 py-10">
        <p className="font-mono text-sm text-text-tertiary">loading roast...</p>
      </div>
    </div>
  );
}

export default function RoastResultPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<RoastResultLoadingFallback />}>
      <RoastResultContent params={params} />
    </Suspense>
  );
}
