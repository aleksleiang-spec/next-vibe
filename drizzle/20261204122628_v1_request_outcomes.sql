CREATE TABLE IF NOT EXISTS "provider_cap_alert_state" (
	"api_provider" text NOT NULL,
	"threshold" integer NOT NULL,
	"utc_day" date NOT NULL,
	CONSTRAINT "provider_cap_alert_state_api_provider_threshold_pk" PRIMARY KEY("api_provider","threshold")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "v1_request_outcomes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"api_key_id" uuid,
	"user_id" uuid,
	"endpoint" text NOT NULL,
	"model" text,
	"api_provider" text,
	"stream" boolean NOT NULL,
	"status" text NOT NULL,
	"error_class" text,
	"error_code" text,
	"http_status" integer NOT NULL,
	"first_token_ms" integer,
	"total_ms" integer NOT NULL,
	"retries" integer DEFAULT 0 NOT NULL,
	"credits_billed" double precision DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "v1_request_outcomes" ADD CONSTRAINT "v1_request_outcomes_api_key_id_user_api_keys_id_fk" FOREIGN KEY ("api_key_id") REFERENCES "public"."user_api_keys"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "v1_request_outcomes" ADD CONSTRAINT "v1_request_outcomes_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "v1_request_outcomes_created_idx" ON "v1_request_outcomes" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "v1_request_outcomes_key_created_idx" ON "v1_request_outcomes" USING btree ("api_key_id","created_at");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "v1_request_outcomes_model_created_idx" ON "v1_request_outcomes" USING btree ("model","created_at");