CREATE TABLE IF NOT EXISTS "operational_outcome_hourly" (
	"hour" timestamp with time zone NOT NULL,
	"outcome" text NOT NULL,
	"occurrences" integer NOT NULL,
	CONSTRAINT "operational_outcome_hourly_hour_outcome_pk" PRIMARY KEY("hour","outcome")
);
