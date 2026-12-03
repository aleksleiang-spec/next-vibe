CREATE TABLE "finance_openuncensored_balance_snapshots" (
	"day" timestamp PRIMARY KEY NOT NULL,
	"captured_at" timestamp NOT NULL,
	"credential_fingerprint" text NOT NULL,
	"remaining_usd" double precision
);
