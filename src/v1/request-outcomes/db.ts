/**
 * One outcome row per /v1 inference request (chat completions, responses,
 * messages). Measures success rate, first-token latency and failures per key
 * and model. Holds no prompt, output or error message text: only classes,
 * codes, timings and the billed amount. Rows older than
 * V1_OUTCOME_RETENTION_DAYS are deleted by the cleanup cron.
 */

import {
  boolean,
  doublePrecision,
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import { users } from "next-vibe/identity/user/db";

import { userApiKeys } from "@/api-keys/db";

import { V1_OUTCOME_ENDPOINTS, V1_OUTCOME_STATUSES } from "./constants";

export const v1RequestOutcomes = pgTable(
  "v1_request_outcomes",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    apiKeyId: uuid("api_key_id").references(() => userApiKeys.id, {
      onDelete: "set null",
    }),
    userId: uuid("user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    endpoint: text("endpoint", { enum: V1_OUTCOME_ENDPOINTS }).notNull(),
    /** Resolved model id, or the requested string when resolution failed */
    model: text("model"),
    /** ApiProvider of the resolved route */
    apiProvider: text("api_provider"),
    stream: boolean("stream").notNull(),
    status: text("status", { enum: V1_OUTCOME_STATUSES }).notNull(),
    /** Where it failed, e.g. upstream_http_502, stream_cut, key_rate_limit */
    errorClass: text("error_class"),
    /** Wire error code the client received, e.g. model_overloaded */
    errorCode: text("error_code"),
    httpStatus: integer("http_status").notNull(),
    /** Request start to first streamed content event (streams only) */
    firstTokenMs: integer("first_token_ms"),
    /** Request start to last byte (streams) or response (non-streaming) */
    totalMs: integer("total_ms").notNull(),
    /** Extra upstream attempts behind this request */
    retries: integer("retries").notNull().default(0),
    creditsBilled: doublePrecision("credits_billed").notNull().default(0),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("v1_request_outcomes_created_idx").on(table.createdAt),
    index("v1_request_outcomes_key_created_idx").on(
      table.apiKeyId,
      table.createdAt,
    ),
    index("v1_request_outcomes_model_created_idx").on(
      table.model,
      table.createdAt,
    ),
  ],
);

export type V1RequestOutcomeRow = typeof v1RequestOutcomes.$inferSelect;
export type NewV1RequestOutcome = typeof v1RequestOutcomes.$inferInsert;
