-- API key creators accept the model providers' usage policies (2026-12-08).
-- Existing keys keep NULL: no forced re-accept.
ALTER TABLE "user_api_keys" ADD COLUMN "provider_policies_accepted_at" timestamp;--> statement-breakpoint
ALTER TABLE "user_api_keys" ADD COLUMN "provider_policies_version" text;