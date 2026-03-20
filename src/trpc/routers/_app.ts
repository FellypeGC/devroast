import { revalidateTag } from 'next/cache';
import { z } from 'zod';
import {
  createAnalysis,
  getAnalysisById,
  getAverageScore,
  getPaginatedShameLeaderboard,
  getShameLeaderboard,
  getTotalAnalysesCount,
} from '@/db/queries';
import {
  analyzeCodeSubmission,
  mergeAnalysisOutputs,
} from '@/lib/roast/analyze-code';
import { analyzeCodeWithGemini } from '@/lib/roast/gemini-analyze';
import { baseProcedure, createTRPCRouter } from '../init';

export const statsRouter = createTRPCRouter({
  getMetrics: baseProcedure.query(async () => {
    const [totalCount, avgScore] = await Promise.all([
      getTotalAnalysesCount(),
      getAverageScore(),
    ]);
    return { totalCount, avgScore };
  }),
});

export const leaderboardRouter = createTRPCRouter({
  getShameLeaderboard: baseProcedure.query(async () => {
    return getShameLeaderboard();
  }),
  getFullShameLeaderboard: baseProcedure.query(async () => {
    const [data, avgScore] = await Promise.all([
      getShameLeaderboard(20),
      getAverageScore(),
    ]);

    return {
      ...data,
      avgScore,
    };
  }),
  getPaginatedShameLeaderboard: baseProcedure
    .input(
      z
        .object({
          page: z.number().int().min(1).default(1),
          limit: z.number().int().min(1).max(20).default(20),
        })
        .optional()
    )
    .query(async ({ input }) => {
      const page = input?.page ?? 1;
      const limit = input?.limit ?? 20;

      const [data, avgScore] = await Promise.all([
        getPaginatedShameLeaderboard(limit, page),
        getAverageScore(),
      ]);

      return {
        ...data,
        avgScore,
      };
    }),
});

export const analysisRouter = createTRPCRouter({
  create: baseProcedure
    .input(
      z.object({
        code: z.string().min(1).max(2000),
        language: z.string().min(1).max(50),
        mode: z.enum(['serious', 'roast']).default('serious'),
      })
    )
    .mutation(async ({ input }) => {
      const fallbackAnalysis = analyzeCodeSubmission({
        code: input.code,
        language: input.language,
        mode: input.mode,
      });

      let analysis = fallbackAnalysis;

      if (process.env.GEMINI_API_KEY) {
        try {
          const geminiAnalysis = await analyzeCodeWithGemini({
            code: input.code,
            language: input.language,
            mode: input.mode,
          });

          analysis = mergeAnalysisOutputs({
            primary: geminiAnalysis,
            fallback: fallbackAnalysis,
            code: input.code,
            mode: input.mode,
          });

          console.info('[analysis.create] using_gemini', {
            score: analysis.score,
            issues: analysis.analysisResult.issues.length,
            diffLines: analysis.analysisResult.diff.length,
          });
        } catch (error) {
          console.warn('[analysis.create] Gemini unavailable, using fallback', {
            error: error instanceof Error ? error.message : 'unknown_error',
            codeLength: input.code.length,
          });

          analysis = fallbackAnalysis;
        }
      }

      const created = await createAnalysis({
        code: input.code,
        language: input.language,
        mode: input.mode,
        score: analysis.score.toFixed(1),
        analysisResult: analysis.analysisResult,
        roastComment: analysis.roastComment,
      });

      revalidateTag('leaderboard', 'max');

      return {
        id: created.id,
      };
    }),
  getById: baseProcedure
    .input(
      z.object({
        id: z.string().uuid(),
      })
    )
    .query(async ({ input }) => {
      return getAnalysisById(input.id);
    }),
});

export const appRouter = createTRPCRouter({
  stats: statsRouter,
  leaderboard: leaderboardRouter,
  analysis: analysisRouter,
});

export type AppRouter = typeof appRouter;
