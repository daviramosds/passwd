ALTER TABLE "passwords" ADD COLUMN "uris" jsonb DEFAULT '[]'::jsonb;--> statement-breakpoint
ALTER TABLE "passwords" ADD COLUMN "totp" text;