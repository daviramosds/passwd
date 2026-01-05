import dotenv from 'dotenv';

dotenv.config();

// Prisma 7 configuration
// The database URL is now configured via environment variables
// and passed directly to PrismaClient in database.ts

export const config = {
  database: {
    url: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/passwd_db?schema=public',
  },
};
