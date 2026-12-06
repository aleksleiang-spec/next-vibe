CREATE TABLE IF NOT EXISTS "api_unlock_codes" (
	"user_id" uuid PRIMARY KEY NOT NULL,
	"code" text NOT NULL,
	"expires_at" timestamp NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "api_unlock_verifications" ALTER COLUMN "document_type" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "api_unlock_verifications" ALTER COLUMN "document_sha256" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "api_unlock_verifications" ADD COLUMN IF NOT EXISTS "kind" text DEFAULT 'enums.verificationKind.idCheck' NOT NULL;--> statement-breakpoint
ALTER TABLE "api_unlock_verifications" ADD COLUMN IF NOT EXISTS "appeal_message" text;--> statement-breakpoint
ALTER TABLE "api_unlock_verifications" ADD COLUMN IF NOT EXISTS "selfie_code" text;--> statement-breakpoint
DO $$ BEGIN IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'api_unlock_codes_user_id_users_id_fk') THEN ALTER TABLE "api_unlock_codes" ADD CONSTRAINT "api_unlock_codes_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action; END IF; END $$;
