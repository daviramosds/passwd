ALTER TABLE "passwords" ALTER COLUMN "id" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "passwords" ALTER COLUMN "id" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "passwords" ALTER COLUMN "userId" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "passwords" ALTER COLUMN "createdAt" SET DATA TYPE timestamp(3);--> statement-breakpoint
ALTER TABLE "passwords" ALTER COLUMN "createdAt" SET DEFAULT CURRENT_TIMESTAMP;--> statement-breakpoint
ALTER TABLE "passwords" ALTER COLUMN "updatedAt" SET DATA TYPE timestamp(3);--> statement-breakpoint
ALTER TABLE "passwords" ALTER COLUMN "updatedAt" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "sessions" ALTER COLUMN "id" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "sessions" ALTER COLUMN "id" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "sessions" ALTER COLUMN "userId" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "sessions" ALTER COLUMN "expiresAt" SET DATA TYPE timestamp(3);--> statement-breakpoint
ALTER TABLE "sessions" ALTER COLUMN "createdAt" SET DATA TYPE timestamp(3);--> statement-breakpoint
ALTER TABLE "sessions" ALTER COLUMN "createdAt" SET DEFAULT CURRENT_TIMESTAMP;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "id" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "id" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "createdAt" SET DATA TYPE timestamp(3);--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "createdAt" SET DEFAULT CURRENT_TIMESTAMP;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "updatedAt" SET DATA TYPE timestamp(3);--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "updatedAt" DROP DEFAULT;