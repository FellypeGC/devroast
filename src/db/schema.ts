import {
  decimal,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';

export const analysisModeEnum = pgEnum('analysis_mode', ['serious', 'roast']);

export const analyses = pgTable('analyses', {
  id: uuid('id').defaultRandom().primaryKey(),
  code: text('code').notNull(),
  language: varchar('language', { length: 50 }).notNull(),
  mode: analysisModeEnum('mode').notNull().default('serious'),
  score: decimal('score', { precision: 3, scale: 1 }),
  analysisResult: jsonb('analysis_result'),
  roastComment: text('roast_comment'),
  createdAt: timestamp('created_at').defaultNow(),
});

export type Analysis = typeof analyses.$inferSelect;
export type NewAnalysis = typeof analyses.$inferInsert;
