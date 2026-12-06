CREATE TABLE IF NOT EXISTS "deleted_thread_namespaces" (
	"thread_id" uuid PRIMARY KEY NOT NULL,
	"deleted_at" timestamp DEFAULT now() NOT NULL
);
