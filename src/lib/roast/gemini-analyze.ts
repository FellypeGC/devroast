import { GoogleGenAI } from '@google/genai';
import { z } from 'zod';
import type { NewAnalysis } from '@/db/schema';
import type { AnalyzeCodeOutput } from './analyze-code';

const ai = new GoogleGenAI({});

const geminiResponseSchema = z.object({
  score: z.number(),
  verdict: z.string(),
  title: z.string(),
  issues: z
    .array(
      z.object({
        variant: z.enum(['critical', 'warning', 'success']),
        label: z.string(),
        title: z.string(),
        description: z.string(),
      })
    )
    .default([]),
  diff: z
    .array(
      z.object({
        variant: z.enum(['removed', 'added', 'context']),
        code: z.string(),
      })
    )
    .default([]),
  roastComment: z.string().nullable().optional(),
});

function stripMarkdownCodeFence(input: string) {
  const trimmed = input.trim();

  if (!trimmed.startsWith('```')) {
    return trimmed;
  }

  return trimmed
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/, '')
    .trim();
}

function normalizeScore(value: unknown) {
  if (typeof value !== 'number' || Number.isNaN(value)) return 5;
  return Math.max(0, Math.min(10, Number(value.toFixed(1))));
}

function normalizeIssueVariant(
  value: unknown
): 'critical' | 'warning' | 'success' {
  if (value === 'critical' || value === 'warning' || value === 'success') {
    return value;
  }
  return 'warning';
}

function normalizeDiffVariant(value: unknown): 'removed' | 'added' | 'context' {
  if (value === 'removed' || value === 'added' || value === 'context') {
    return value;
  }
  return 'context';
}

function normalizeResponse(
  payload: Record<string, unknown>,
  mode: NewAnalysis['mode']
): AnalyzeCodeOutput {
  const qualityScore = normalizeScore(payload.score);

  const issuesRaw = Array.isArray(payload.issues) ? payload.issues : [];
  const diffRaw = Array.isArray(payload.diff) ? payload.diff : [];

  return {
    score: qualityScore,
    analysisResult: {
      verdict:
        typeof payload.verdict === 'string' && payload.verdict.length > 0
          ? payload.verdict
          : 'analysis_completed',
      title:
        typeof payload.title === 'string' && payload.title.length > 0
          ? payload.title
          : 'analysis completed successfully.',
      issues: issuesRaw
        .map((issue) => {
          const current = issue as Record<string, unknown>;
          return {
            variant: normalizeIssueVariant(current.variant),
            label:
              typeof current.label === 'string' && current.label.length > 0
                ? current.label
                : 'warning',
            title:
              typeof current.title === 'string' && current.title.length > 0
                ? current.title
                : 'untitled issue',
            description:
              typeof current.description === 'string' &&
              current.description.length > 0
                ? current.description
                : 'No details provided.',
          };
        })
        .slice(0, 6),
      diff: diffRaw
        .map((line) => {
          const current = line as Record<string, unknown>;
          return {
            variant: normalizeDiffVariant(current.variant),
            code: typeof current.code === 'string' ? current.code : '',
          };
        })
        .filter((line) => line.code.length > 0),
    },
    roastComment:
      mode === 'roast' && typeof payload.roastComment === 'string'
        ? payload.roastComment
        : null,
  };
}

function hasMinimumQuality(analysis: AnalyzeCodeOutput) {
  return (
    analysis.analysisResult.issues.length >= 4 &&
    analysis.analysisResult.diff.some((line) => line.variant === 'removed') &&
    analysis.analysisResult.diff.some((line) => line.variant === 'added')
  );
}

export async function analyzeCodeWithGemini({
  code,
  language,
  mode,
}: {
  code: string;
  language: string;
  mode: NewAnalysis['mode'];
}): Promise<AnalyzeCodeOutput> {
  const modeInstruction =
    mode === 'roast'
      ? 'Use sarcasm only in roastComment. Keep technical analysis objective.'
      : 'Do not use sarcasm. roastComment must be null.';

  const prompt = `
You are a strict senior code reviewer.
Return ONLY valid JSON with this exact shape:
{
  "score": number,
  "verdict": string,
  "title": string,
  "issues": [{"variant":"critical|warning|success","label":string,"title":string,"description":string}],
  "diff": [{"variant":"removed|added|context","code":string}],
  "roastComment": string | null
}

Rules:
- score range: 0 to 10 with one decimal.
- include 4 to 6 detailed issues.
- keep issues concise and actionable.
- diff must be directly based on lines from the submitted code.
- language: ${language}
- ${modeInstruction}

Code:
${code}
`;

  const model = process.env.GEMINI_MODEL ?? 'gemini-2.0-flash';

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      temperature: 0.35,
      responseMimeType: 'application/json',
    },
  });

  const text = stripMarkdownCodeFence(response.text ?? '{}');
  const parsed = geminiResponseSchema.parse(JSON.parse(text));
  const normalized = normalizeResponse(parsed as Record<string, unknown>, mode);

  if (!hasMinimumQuality(normalized)) {
    throw new Error('Gemini response quality below required threshold');
  }

  return normalized;
}
