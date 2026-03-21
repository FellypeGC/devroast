import { sql } from 'drizzle-orm';
import { db } from './index';
import type { Analysis, NewAnalysis } from './schema';

export async function createAnalysis(data: NewAnalysis) {
  const result = await db.execute<Analysis>(
    sql`INSERT INTO analyses (code, language, mode, score, analysis_result, roast_comment) VALUES (${data.code}, ${data.language}, ${data.mode ?? 'serious'}, ${data.score ?? null}, ${data.analysisResult ? JSON.stringify(data.analysisResult) : null}::jsonb, ${data.roastComment ?? null}) RETURNING *`
  );
  return result[0];
}

export async function getAnalyses(limit = 10, offset = 0) {
  const result = await db.execute<Analysis>(
    sql`SELECT * FROM analyses ORDER BY created_at DESC LIMIT ${limit} OFFSET ${offset}`
  );
  return result;
}

export async function getAnalysisById(id: string) {
  const result = await db.execute<Analysis>(
    sql`SELECT id, code, language, mode, score, analysis_result as "analysisResult", roast_comment as "roastComment", created_at as "createdAt" FROM analyses WHERE id = ${id}`
  );
  return result[0];
}

export async function getLeaderboard(limit = 10) {
  const result = await db.execute<Analysis>(
    sql`SELECT * FROM analyses ORDER BY score DESC NULLS LAST LIMIT ${limit}`
  );
  return result;
}

export async function getTotalAnalysesCount() {
  const result = await db.execute<{ count: string }>(
    sql`SELECT COUNT(*) as count FROM analyses`
  );
  return parseInt(result[0]?.count ?? '0', 10);
}

export async function getAverageScore() {
  const result = await db.execute<{ avg: string | null }>(
    sql`SELECT AVG(score) as avg FROM analyses WHERE score IS NOT NULL`
  );
  return result[0]?.avg ? parseFloat(result[0].avg) : null;
}

export async function getShameLeaderboard(limit = 3) {
  const [topThree, totalResult] = await Promise.all([
    db.execute<Analysis>(
      sql`SELECT id, code, language, score FROM analyses WHERE score IS NOT NULL ORDER BY score ASC NULLS LAST, created_at DESC, id DESC LIMIT ${limit}`
    ),
    db.execute<{ count: string }>(sql`SELECT COUNT(*) as count FROM analyses`),
  ]);

  return {
    items: topThree,
    totalCount: parseInt(totalResult[0]?.count ?? '0', 10),
  };
}

export async function getPaginatedShameLeaderboard(limit = 20, page = 1) {
  const safeLimit = Math.max(1, Math.min(limit, 20));
  const safePage = Math.max(1, page);
  const offset = (safePage - 1) * safeLimit;

  const [items, totalResult] = await Promise.all([
    db.execute<Analysis>(
      sql`SELECT id, code, language, score FROM analyses WHERE score IS NOT NULL ORDER BY score ASC NULLS LAST, created_at DESC, id DESC LIMIT ${safeLimit} OFFSET ${offset}`
    ),
    db.execute<{ count: string }>(
      sql`SELECT COUNT(*) as count FROM analyses WHERE score IS NOT NULL`
    ),
  ]);

  const totalCount = parseInt(totalResult[0]?.count ?? '0', 10);
  const totalPages = Math.max(1, Math.ceil(totalCount / safeLimit));

  return {
    items,
    totalCount,
    page: safePage,
    totalPages,
    hasPreviousPage: safePage > 1,
    hasNextPage: safePage < totalPages,
  };
}
