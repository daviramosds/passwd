
import { defineConfig } from 'drizzle-kit';

const url = "postgresql://postgres:postgres@localhost:5432/passwd_db";

export default defineConfig({
  out: './drizzle-introspect',
  schema: './db/schema-introspect.ts',
  dialect: 'postgresql',
  dbCredentials: {
    url,
  },
});
