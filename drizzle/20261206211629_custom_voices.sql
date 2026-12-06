CREATE TABLE "custom_voices" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"lead_id" uuid,
	"name" text NOT NULL,
	"sample_url" text NOT NULL,
	"sample_file_id" text NOT NULL,
	"sample_mime_type" text NOT NULL,
	"sample_bytes" integer NOT NULL,
	"sample_seconds" real NOT NULL,
	"transcript" text,
	"consent_id" uuid NOT NULL,
	"read_aloud" boolean DEFAULT false NOT NULL,
	"blocked_at" timestamp,
	"blocked_reason" text,
	"blocked_by" uuid,
	"last_used_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "voice_clone_consents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid,
	"lead_id" uuid,
	"text_version" integer NOT NULL,
	"locale" text NOT NULL,
	"ip_address" text,
	"user_agent" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "custom_voices" ADD CONSTRAINT "custom_voices_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "custom_voices" ADD CONSTRAINT "custom_voices_consent_id_voice_clone_consents_id_fk" FOREIGN KEY ("consent_id") REFERENCES "public"."voice_clone_consents"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "voice_clone_consents" ADD CONSTRAINT "voice_clone_consents_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "custom_voices_user_idx" ON "custom_voices" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "voice_clone_consents_user_idx" ON "voice_clone_consents" USING btree ("user_id");