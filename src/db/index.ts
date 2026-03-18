import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

const connectionString =
  process.env.DATABASE_URL ||
  'postgres://postgres:postgres@127.0.0.1:5433/nlw_operator';

const client = postgres(connectionString, { max: 1 });

export const db = drizzle(client, { schema });

export type Database = typeof db;
