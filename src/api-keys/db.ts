/**
 * User API keys - programmatic access to the OpenAI-compatible /v1 API.
 * Only the SHA-256 hash of a key is stored. The plaintext is shown once at creation.
 */

import {
  doublePrecision,
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import { users } from "next-vibe/identity/user/db";

export const userApiKeys = pgTable(
  "user_api_keys",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    /** Display prefix (first characters of the key) - safe to show in lists. */
    keyPrefix: text("key_prefix").notNull(),
    /** SHA-256 hex of the full key. Unique: lookup column for auth. */
    hashedKey: text("hashed_key").notNull().unique(),
    lastUsedAt: timestamp("last_used_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    revokedAt: timestamp("revoked_at"),
    /** Per-key request limit (requests per minute). */
    rateLimitPerMinute: integer("rate_limit_per_minute").notNull().default(60),
    /**
     * Monthly spend cap in credits (UTC calendar month). null = no cap: the
     * account balance is the only limit. Checked before every billable call.
     */
    monthlySpendLimit: doublePrecision("monthly_spend_limit"),
    /** UTC month ("YYYY-MM") that spendInPeriod counts. "" = never billed. */
    spendPeriod: text("spend_period").notNull().default(""),
    /** Credits billed through this key during spendPeriod. */
    spendInPeriod: doublePrecision("spend_in_period").notNull().default(0),
    /** Credits billed through this key since it was created. */
    spentTotal: doublePrecision("spent_total").notNull().default(0),
    /**
     * UTC day ("YYYY-MM-DD") that spendInDay counts. "" = never billed. The
     * daily /v1 cap of a not-yet-unlocked account sums this over its keys.
     */
    spendDay: text("spend_day").notNull().default(""),
    /** Credits billed through this key during spendDay. */
    spendInDay: doublePrecision("spend_in_day").notNull().default(0),
    /**
     * When the creator accepted the model providers' usage policies (no
     * training of competing models). null = key created before 2026-12-08.
     */
    providerPoliciesAcceptedAt: timestamp("provider_policies_accepted_at"),
    /** Terms version of that acceptance (API_KEY_PROVIDER_POLICIES_VERSION). */
    providerPoliciesVersion: text("provider_policies_version"),
  },
  (table) => [index("user_api_keys_user_id_idx").on(table.userId)],
);

export type UserApiKey = typeof userApiKeys.$inferSelect;
export type NewUserApiKey = typeof userApiKeys.$inferInsert;
