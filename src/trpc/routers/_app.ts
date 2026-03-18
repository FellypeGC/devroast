import { getAverageScore, getTotalAnalysesCount } from '@/db/queries';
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

export const appRouter = createTRPCRouter({
  stats: statsRouter,
});

export type AppRouter = typeof appRouter;
