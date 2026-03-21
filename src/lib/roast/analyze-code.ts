import type { NewAnalysis } from '@/db/schema';

export type AnalysisIssueVariant = 'critical' | 'warning' | 'success';

export interface AnalysisIssue {
  variant: AnalysisIssueVariant;
  label: string;
  title: string;
  description: string;
}

export type AnalysisDiffVariant = 'removed' | 'added' | 'context';

export interface AnalysisDiffLine {
  variant: AnalysisDiffVariant;
  code: string;
}

export interface AnalysisResultPayload {
  verdict: string;
  title: string;
  issues: AnalysisIssue[];
  diff: AnalysisDiffLine[];
}

export interface AnalyzeCodeInput {
  code: string;
  language: string;
  mode: NewAnalysis['mode'];
}

export interface AnalyzeCodeOutput {
  score: number;
  analysisResult: AnalysisResultPayload;
  roastComment: string | null;
}

interface MergeAnalysisInput {
  primary: AnalyzeCodeOutput;
  fallback: AnalyzeCodeOutput;
  code: string;
  mode: NewAnalysis['mode'];
}

const ISSUE_PATTERNS: Array<{
  test: RegExp;
  penalty: number;
  issue: AnalysisIssue;
}> = [
  {
    test: /eval\s*\(/i,
    penalty: 2.4,
    issue: {
      variant: 'critical',
      label: 'critical',
      title: 'runtime code execution detected',
      description:
        'Using eval creates a severe security and maintainability risk. Replace it with explicit parsing or safe mapping.',
    },
  },
  {
    test: /document\.write\s*\(/i,
    penalty: 1.5,
    issue: {
      variant: 'critical',
      label: 'critical',
      title: 'document.write usage',
      description:
        'document.write is brittle and can break the page lifecycle. Prefer DOM APIs or framework rendering.',
    },
  },
  {
    test: /\bvar\b/i,
    penalty: 1.1,
    issue: {
      variant: 'warning',
      label: 'warning',
      title: 'legacy var declaration',
      description:
        'Use const by default and let for reassignment to avoid scope leaks and hoisting surprises.',
    },
  },
  {
    test: /\bany\b/i,
    penalty: 1,
    issue: {
      variant: 'warning',
      label: 'warning',
      title: 'overly permissive typing',
      description:
        'Avoid any in TypeScript when possible. Narrow types improve reliability and editor guidance.',
    },
  },
  {
    test: /SELECT\s+\*/i,
    penalty: 1.2,
    issue: {
      variant: 'warning',
      label: 'warning',
      title: 'select * query pattern',
      description:
        'Selecting all columns hurts performance and clarity. Project only the fields you need.',
    },
  },
  {
    test: /TODO|FIXME/i,
    penalty: 0.7,
    issue: {
      variant: 'warning',
      label: 'warning',
      title: 'unfinished logic markers',
      description:
        'TODO/FIXME markers are useful, but shipping too many often hides missing behavior in production paths.',
    },
  },
  {
    test: /==[^=]/,
    penalty: 0.8,
    issue: {
      variant: 'warning',
      label: 'warning',
      title: 'loose equality checks',
      description:
        'Prefer strict equality to avoid implicit coercion and hard-to-debug branching behavior.',
    },
  },
  {
    test: /console\.log\s*\(/i,
    penalty: 0.6,
    issue: {
      variant: 'warning',
      label: 'warning',
      title: 'debug logging in submitted code',
      description:
        'Debug logs in core logic can leak internal state and add noise. Use structured logging with environment guards.',
    },
  },
  {
    test: /try\s*\{|catch\s*\(/i,
    penalty: -0.2,
    issue: {
      variant: 'success',
      label: 'good',
      title: 'explicit error handling present',
      description:
        'Using try/catch demonstrates awareness of failure paths and improves runtime resilience.',
    },
  },
];

const ROAST_LINES = [
  'This code has strong "it works on my machine" energy.',
  'Your debugger deserves hazard pay after this one.',
  'I have seen spaghetti with cleaner architecture.',
  'Even the linter looked away politely.',
];

function pickRoastLine(seed: string) {
  const index = seed.length % ROAST_LINES.length;
  return ROAST_LINES[index];
}

export function getVerdictByScore(score: number) {
  if (score >= 8.5) return 'excellent';
  if (score >= 5) return 'solid';
  if (score >= 3.5) return 'needs_improvement';
  if (score >= 2) return 'poor';
  return 'critical';
}

function buildTitle(score: number, mode: NewAnalysis['mode']) {
  if (mode === 'roast') {
    if (score >= 8.5)
      return 'this code actually survived review without setting off alarms.';
    if (score >= 7)
      return 'solid effort. still a few spicy corners, but nothing catastrophic.';
    if (score >= 5)
      return 'this can ship with guardrails, but there is cleanup debt pending.';
    if (score >= 3)
      return 'this feels one bad edge case away from a production incident.';
    return 'this code is a chaos engine pretending to be a function.';
  }

  if (score >= 8.5)
    return 'strong implementation with only minor improvements suggested.';
  if (score >= 7)
    return 'solid baseline with moderate opportunities to improve.';
  if (score >= 5)
    return 'mixed quality: acceptable core logic with clear risk points.';
  if (score >= 3)
    return 'low-quality implementation with significant refactoring needed.';
  return 'high-risk implementation with critical issues.';
}

function normalizeCodeLine(line: string) {
  return line.trim().replace(/\s+/g, ' ');
}

function hasMeaningfulDiff(diff: AnalysisDiffLine[]) {
  const removed = diff
    .filter((line) => line.variant === 'removed')
    .map((line) => normalizeCodeLine(line.code));
  const added = diff
    .filter((line) => line.variant === 'added')
    .map((line) => normalizeCodeLine(line.code));

  if (removed.length === 0 && added.length === 0) return false;

  if (removed.length === 0 || added.length === 0) {
    return true;
  }

  return removed.some((removedLine) => !added.includes(removedLine));
}

function hasCodeReference(diff: AnalysisDiffLine[], code: string) {
  const normalizedSource = code
    .split('\n')
    .map((line) => normalizeCodeLine(line))
    .filter(Boolean);

  if (normalizedSource.length === 0) return false;

  return diff.some((line) => {
    if (line.variant === 'added') return false;
    const normalizedLine = normalizeCodeLine(line.code);
    return normalizedSource.some((sourceLine) =>
      sourceLine.includes(normalizedLine)
    );
  });
}

function dedupeIssues(issues: AnalysisIssue[]) {
  const map = new Map<string, AnalysisIssue>();

  for (const issue of issues) {
    const key = `${issue.variant}:${issue.title.toLowerCase()}`;
    if (!map.has(key)) {
      map.set(key, issue);
    }
  }

  return Array.from(map.values());
}

function scoreFromIssues(issues: AnalysisIssue[]) {
  let severityScore = 1.5;
  let criticalCount = 0;
  let warningCount = 0;
  let successCount = 0;

  for (const issue of issues) {
    if (issue.variant === 'critical') {
      criticalCount += 1;
      severityScore += 2.4;
    }

    if (issue.variant === 'warning') {
      warningCount += 1;
      severityScore += 1.05;
    }

    if (issue.variant === 'success') {
      successCount += 1;
      severityScore -= 0.35;
    }
  }

  if (criticalCount >= 2) {
    severityScore = Math.max(severityScore, 8.2);
  } else if (criticalCount === 1) {
    severityScore = Math.max(severityScore, 6.4);
  } else if (warningCount >= 4) {
    severityScore = Math.max(severityScore, 5.8);
  }

  if (criticalCount === 0 && warningCount <= 1 && successCount >= 2) {
    severityScore = Math.min(severityScore, 4.2);
  }

  return Math.max(0, Math.min(10, Number(severityScore.toFixed(1))));
}

function scoreFromComplexity(code: string) {
  const lines = code.split('\n').filter((line) => line.trim().length > 0);
  const lineCount = lines.length;
  const longLineCount = lines.filter((line) => line.length > 120).length;
  const nestedBlockCount = (code.match(/\{[^{}]*\{/g) ?? []).length;

  let complexityScore = 0;

  if (lineCount > 30) complexityScore += 0.8;
  if (lineCount > 60) complexityScore += 0.7;
  if (longLineCount > 2) complexityScore += 0.4;
  if (nestedBlockCount > 2) complexityScore += 0.5;

  return Number(complexityScore.toFixed(1));
}

export function mergeAnalysisOutputs({
  primary,
  fallback,
  code,
  mode,
}: MergeAnalysisInput): AnalyzeCodeOutput {
  const mergedIssues = dedupeIssues([
    ...primary.analysisResult.issues,
    ...fallback.analysisResult.issues,
  ]).slice(0, 6);

  const issues =
    mergedIssues.length >= 4
      ? mergedIssues
      : dedupeIssues([
          ...mergedIssues,
          ...fallback.analysisResult.issues,
        ]).slice(0, 6);

  const sourceAwareDiff =
    primary.analysisResult.diff.length >= 6 &&
    hasCodeReference(primary.analysisResult.diff, code) &&
    hasMeaningfulDiff(primary.analysisResult.diff)
      ? primary.analysisResult.diff
      : fallback.analysisResult.diff;

  const severityScore = scoreFromIssues(issues);
  const complexityScore = scoreFromComplexity(code);
  const blendedScore = Math.max(
    0,
    Math.min(
      10,
      Number(
        (primary.score * 0.75 + severityScore * 0.25 + complexityScore).toFixed(
          1
        )
      )
    )
  );

  const qualityScore = Number((10 - blendedScore).toFixed(1));

  return {
    score: qualityScore,
    analysisResult: {
      verdict: getVerdictByScore(qualityScore),
      title: buildTitle(qualityScore, mode),
      issues,
      diff: sourceAwareDiff,
    },
    roastComment:
      mode === 'roast' ? (primary.roastComment ?? fallback.roastComment) : null,
  };
}

function buildDiff(code: string): AnalysisDiffLine[] {
  const lines = code
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
  const firstLine = lines[0] || '/* submitted code */';

  const diff: AnalysisDiffLine[] = [{ variant: 'context', code: firstLine }];
  const pushContextualChange = (removed: string, added: string) => {
    if (removed.trim() === added.trim()) return;
    diff.push({ variant: 'removed', code: removed });
    diff.push({ variant: 'added', code: added });
  };

  let appliedChanges = 0;

  for (const line of lines) {
    if (appliedChanges >= 5) break;

    if (/console\.log\s*\(/i.test(line)) {
      pushContextualChange(
        line,
        line.replace(/console\.log\s*\((.*)\)/i, 'logger.debug($1)')
      );
      appliedChanges += 1;
      continue;
    }

    if (/eval\s*\(/i.test(line)) {
      pushContextualChange(
        line,
        line.replace(/eval\s*\((.*)\)/i, 'safeExpressionParser($1)')
      );
      appliedChanges += 1;
      continue;
    }

    if (/SELECT\s+\*/i.test(line)) {
      pushContextualChange(
        line,
        line.replace(/SELECT\s+\*/i, 'SELECT id, name')
      );
      appliedChanges += 1;
      continue;
    }

    if (/\bvar\b/.test(line)) {
      pushContextualChange(line, line.replace(/\bvar\b/g, 'const'));
      appliedChanges += 1;
      continue;
    }

    if (/==[^=]/.test(line)) {
      pushContextualChange(line, line.replace(/==/g, '==='));
      appliedChanges += 1;
    }
  }

  if (
    !/try\s*\{/.test(code) &&
    /(async\s+function|await\s|fetch\s*\()/i.test(code)
  ) {
    diff.push({
      variant: 'added',
      code: 'try {',
    });
    diff.push({
      variant: 'added',
      code: '  // execute async operation',
    });
    diff.push({
      variant: 'added',
      code: '} catch (error) {',
    });
    diff.push({
      variant: 'added',
      code: "  throw new Error('operation failed safely');",
    });
    diff.push({
      variant: 'added',
      code: '}',
    });
  }

  if (!/if\s*\(!?[a-zA-Z_$][\w$]*\)/.test(code)) {
    diff.push({
      variant: 'added',
      code: 'if (!input) {',
    });
    diff.push({
      variant: 'added',
      code: "  throw new Error('input is required');",
    });
    diff.push({
      variant: 'added',
      code: '}',
    });
  }

  if (diff.filter((line) => line.variant === 'removed').length === 0) {
    const lineToImprove = lines.find((line) => line.length > 0) ?? firstLine;
    pushContextualChange(
      lineToImprove,
      `${lineToImprove} // improve naming, validation and error handling`
    );
  }

  if (diff.filter((line) => line.variant === 'added').length < 4) {
    diff.push({
      variant: 'added',
      code: '// suggestion: extract repeated logic into a pure helper function',
    });
    diff.push({
      variant: 'added',
      code: '// suggestion: add typed return values for safer refactors',
    });
  }

  return diff.slice(0, 16);
}

export function analyzeCodeSubmission({
  code,
  mode,
}: AnalyzeCodeInput): AnalyzeCodeOutput {
  const normalizedCode = code.trim();
  const issues: AnalysisIssue[] = [];
  let score = 2.5;

  for (const pattern of ISSUE_PATTERNS) {
    if (pattern.test.test(normalizedCode)) {
      score += pattern.penalty;
      issues.push(pattern.issue);
    }
  }

  if (/\bconst\b|\blet\b/.test(normalizedCode)) {
    issues.push({
      variant: 'success',
      label: 'good',
      title: 'modern declaration patterns',
      description:
        'Using const/let improves block scoping and reduces accidental global or function-scoped leakage.',
    });
    score -= 0.5;
  }

  if (normalizedCode.split('\n').length > 80) {
    issues.push({
      variant: 'warning',
      label: 'warning',
      title: 'large snippet submitted',
      description:
        'Large code blocks are harder to review quickly. Consider isolating the problematic function for analysis.',
    });
    score += 0.8;
  }

  if (issues.length < 3) {
    issues.push(
      {
        variant: 'warning',
        label: 'warning',
        title: 'limited input validation detected',
        description:
          'The snippet does not clearly validate incoming data or guard invalid states. Add explicit checks for safer behavior.',
      },
      {
        variant: 'warning',
        label: 'warning',
        title: 'testability can be improved',
        description:
          'Extract side effects and isolate pure transformations so this logic is easier to unit test and maintain.',
      }
    );
  }

  const boundedScore = Math.max(0, Math.min(10, Number(score.toFixed(1))));
  const qualityScore = Number((10 - boundedScore).toFixed(1));

  return {
    score: qualityScore,
    analysisResult: {
      verdict: getVerdictByScore(qualityScore),
      title: buildTitle(qualityScore, mode),
      issues: issues.slice(0, 6),
      diff: buildDiff(normalizedCode),
    },
    roastComment: mode === 'roast' ? pickRoastLine(normalizedCode) : null,
  };
}
