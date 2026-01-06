
import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

const defaultUrl = "postgresql://postgres:postgres@localhost:5432/passwd_db";
// FORCE override for debugging
const url = defaultUrl;
console.log('Using forced URL:', url);

export default defineConfig({
  out: './drizzle',
  schema: './db/schema.ts',
  dialect: 'postgresql',
  dbCredentials: {
    url,
  },
});


