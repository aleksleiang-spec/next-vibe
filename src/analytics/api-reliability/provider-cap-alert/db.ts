import { date, integer, pgTable, primaryKey, text } from "drizzle-orm/pg-core";

/**
 * Last UTC day a provider daily-cap alert was claimed, per provider and
 * threshold. The claim commits before the mail goes out, so a restart or the
 * other production node never sends the same alert twice.
 */
export const providerCapAlertState = pgTable(
  "provider_cap_alert_state",
  {
    apiProvider: text("api_provider").notNull(),
    threshold: integer("threshold").notNull(),
    utcDay: date("utc_day").notNull(),
  },
  (table) => [primaryKey({ columns: [table.apiProvider, table.threshold] })],
);
