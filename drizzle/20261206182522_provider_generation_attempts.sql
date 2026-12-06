CREATE TABLE "provider_generation_attempts" (
	"id" uuid PRIMARY KEY NOT NULL,
	"api_provider" text NOT NULL,
	"generation_id" text,
	"model_id" text,
	"provider_model" text,
	"upstream_provider" text,
	"thread_id" uuid,
	"message_id" uuid,
	"attempt" integer DEFAULT 1 NOT NULL,
	"http_status" integer,
	"ended_by" text,
	"finish_reason" text,
	"reported_cost_usd" double precision,
	"provider_cost_usd" double precision,
	"cost_source" text,
	"lookup_state" text DEFAULT 'pending' NOT NULL,
	"lookup_attempts" integer DEFAULT 0 NOT NULL,
	"next_lookup_at" timestamp DEFAULT now() NOT NULL,
	"last_lookup_failure" text,
	"ledgered" boolean,
	"started_at" timestamp NOT NULL,
	"ended_at" timestamp,
	"settled_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "idx_provider_attempts_generation" ON "provider_generation_attempts" USING btree ("generation_id");--> statement-breakpoint
CREATE INDEX "idx_provider_attempts_pending" ON "provider_generation_attempts" USING btree ("lookup_state","next_lookup_at");--> statement-breakpoint
CREATE INDEX "idx_provider_attempts_created" ON "provider_generation_attempts" USING btree ("api_provider","created_at");