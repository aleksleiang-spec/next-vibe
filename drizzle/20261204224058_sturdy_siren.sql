CREATE TABLE IF NOT EXISTS "api_unlock_verifications" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"status" text DEFAULT 'enums.verificationStatus.pending' NOT NULL,
	"document_type" text NOT NULL,
	"has_selfie" boolean DEFAULT false NOT NULL,
	"document_sha256" text NOT NULL,
	"review_mail_id" text,
	"document_deleted_at" timestamp,
	"decided_at" timestamp,
	"decided_by" uuid,
	"reject_reason" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "user_api_keys" ADD COLUMN IF NOT EXISTS "spend_day" text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE "user_api_keys" ADD COLUMN IF NOT EXISTS "spend_in_day" double precision DEFAULT 0 NOT NULL;--> statement-breakpoint
DO $$ BEGIN IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'api_unlock_verifications_user_id_users_id_fk') THEN ALTER TABLE "api_unlock_verifications" ADD CONSTRAINT "api_unlock_verifications_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action; END IF; END $$;--> statement-breakpoint
DO $$ BEGIN IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'api_unlock_verifications_decided_by_users_id_fk') THEN ALTER TABLE "api_unlock_verifications" ADD CONSTRAINT "api_unlock_verifications_decided_by_users_id_fk" FOREIGN KEY ("decided_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action; END IF; END $$;--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "api_unlock_verifications_user_idx" ON "api_unlock_verifications" USING btree ("user_id","created_at");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "api_unlock_verifications_status_idx" ON "api_unlock_verifications" USING btree ("status","created_at");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "api_unlock_verifications_sha_idx" ON "api_unlock_verifications" USING btree ("document_sha256");