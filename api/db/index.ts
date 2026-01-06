
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';
import 'dotenv/config';

const defaultUrl = "postgresql://postgres:postgres@localhost:5432/passwd_db";
let connectionString = process.env.DATABASE_URL;

if (connectionString?.startsWith('DATABASE_URL=')) {
  connectionString = connectionString.replace('DATABASE_URL=', '');
}

if (!connectionString || connectionString.includes('@base')) {
  connectionString = defaultUrl;
}

if (process.env.NODE_ENV === 'development' && !connectionString.includes('localhost')) {
  connectionString = defaultUrl;
}

const pool = new Pool({
  connectionString,
});

export const db = drizzle(pool, { schema });
