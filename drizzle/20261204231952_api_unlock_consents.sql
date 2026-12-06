ALTER TABLE "api_unlock_verifications" ADD COLUMN "consent_version" text;--> statement-breakpoint
ALTER TABLE "api_unlock_verifications" ADD COLUMN "consented_at" timestamp;--> statement-breakpoint
ALTER TABLE "api_unlock_verifications" ADD COLUMN "biometric_consented_at" timestamp;