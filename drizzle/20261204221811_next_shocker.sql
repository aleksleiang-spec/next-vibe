CREATE TABLE IF NOT EXISTS "contact_thread_attachments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"contact_id" uuid NOT NULL,
	"thread_id" text NOT NULL,
	"root_folder_id" text NOT NULL,
	"title" text NOT NULL,
	"message_count" integer NOT NULL,
	"export_json" text NOT NULL,
	"expires_at" timestamp NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
DO $$ BEGIN IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'contact_thread_attachments_contact_id_contact_id_fk') THEN ALTER TABLE "contact_thread_attachments" ADD CONSTRAINT "contact_thread_attachments_contact_id_contact_id_fk" FOREIGN KEY ("contact_id") REFERENCES "public"."contact"("id") ON DELETE cascade ON UPDATE no action; END IF; END $$;--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "contact_thread_attachments_contact_id_idx" ON "contact_thread_attachments" USING btree ("contact_id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "contact_thread_attachments_expires_at_idx" ON "contact_thread_attachments" USING btree ("expires_at");