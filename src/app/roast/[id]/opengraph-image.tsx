import { ImageResponse } from '@takumi-rs/image-response';
import { getAnalysisById } from '@/db/queries';
import { getVerdictByScore } from '@/lib/roast/analyze-code';

export const alt = 'Roast result preview image';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function toIssueVariant(value: unknown): 'critical' | 'warning' | 'success' {
  if (value === 'critical' || value === 'warning' || value === 'success') {
    return value;
  }

  return 'warning';
}

function normalizeAnalysisResult(analysis: {
  code: string;
  language: string;
  score: string | null;
  roastComment: string | null;
  analysisResult: unknown;
}) {
  const raw = (analysis.analysisResult ?? {}) as Record<string, unknown>;

  return {
    score: Number(analysis.score ?? 0),
    verdict: getVerdictByScore(Number(analysis.score ?? 0)),
    title:
      typeof raw.title === 'string'
        ? raw.title
        : 'analysis completed successfully.',
    language: analysis.language,
    lines: analysis.code.split('\n').length,
    roastComment: analysis.roastComment,
    issues: Array.isArray(raw.issues)
      ? raw.issues
          .map((issue) => {
            const current = issue as Record<string, unknown>;
            return {
              variant: toIssueVariant(current.variant),
            };
          })
          .slice(0, 1)
      : [],
  };
}

function getVerdictColor(variant?: 'critical' | 'warning' | 'success') {
  if (variant === 'critical') {
    return '#EA435A';
  }

  if (variant === 'success') {
    return '#48C774';
  }

  return '#F2A922';
}

export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const analysis = await getAnalysisById(id);

  if (!analysis) {
    return new ImageResponse(
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#040507',
          color: '#F7F8FA',
          fontFamily: 'Geist Mono',
          fontSize: 38,
        }}
      >
        roast not found
      </div>,
      {
        ...size,
      }
    );
  }

  const roastData = normalizeAnalysisResult({
    code: analysis.code,
    language: analysis.language,
    score: analysis.score,
    roastComment: analysis.roastComment,
    analysisResult: analysis.analysisResult,
  });

  const issueVariant = roastData.issues[0]?.variant;
  const verdictColor = getVerdictColor(issueVariant);
  const quoteContent = roastData.roastComment ?? roastData.title;

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        backgroundColor: '#040507',
        border: '1px solid #222733',
        color: '#F7F8FA',
        fontFamily: 'Geist Mono',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 28,
          padding: 64,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          <span
            style={{
              color: '#48C774',
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            {'>'}
          </span>
          <span
            style={{
              color: '#F7F8FA',
              fontSize: 20,
              fontWeight: 500,
            }}
          >
            devroast
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            gap: 4,
            lineHeight: 1,
          }}
        >
          <span
            style={{
              color: '#F2A922',
              fontSize: 160,
              fontWeight: 900,
            }}
          >
            {roastData.score.toFixed(1)}
          </span>
          <span
            style={{
              color: '#677184',
              fontSize: 56,
              fontWeight: 400,
            }}
          >
            /10
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              backgroundColor: verdictColor,
            }}
          />
          <span
            style={{
              color: verdictColor,
              fontSize: 20,
              fontWeight: 400,
            }}
          >
            {roastData.verdict}
          </span>
        </div>

        <span
          style={{
            color: '#677184',
            fontSize: 16,
            fontWeight: 400,
          }}
        >
          {`lang: ${roastData.language} · ${roastData.lines} lines`}
        </span>

        <span
          style={{
            color: '#F7F8FA',
            fontSize: 22,
            fontFamily: 'Geist',
            fontWeight: 400,
            lineHeight: 1.5,
            textAlign: 'center',
            maxWidth: 900,
          }}
        >
          {`“${quoteContent}”`}
        </span>
      </div>
    </div>,
    {
      ...size,
    }
  );
}
