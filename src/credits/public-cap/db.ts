/**
 * Public Free-Tier Daily Cap Database Schema
 * Single-row table tracking the global daily spend cap for non-paying users
 */

import {
  customType,
  index,
  integer,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import type { z } from "zod";

/**
 * Custom numeric type that returns numbers instead of strings
 */
const numericNumber = customType<{
  data: number;
  driverData: string;
}>({
  dataType() {
    return "numeric(10, 6)";
  },
  toDriver(value: number): string {
    return value.toString();
  },
  fromDriver(value: string): number {
    return Number(value);
  },
});

/**
 * Public Free-Tier Daily Cap Table
 *
 * ARCHITECTURE: Single row, always upserted on app start via seed.
 * - spendToday: incremented on every free-tier credit deduction
 * - capAmount: admin-configurable limit; a new row starts at 500 credits
 * - lastResetAt: timestamp of last midnight reset (done lazily or by cron)
 *
 * "Free-tier user" = pool where ALL wallets have balance === 0 (no paid credits).
 * The gate and the spend increment are both atomic single-statement SQL; overshoot is
 * bounded to the generations already in flight when the cap is crossed.
 */
export const publicFreeTierDailyCap = pgTable("public_free_tier_daily_cap", {
  id: uuid("id").primaryKey().defaultRandom(),

  // Running spend since lastResetAt - zeroed at midnight
  spendToday: numericNumber("spend_today").notNull().default(0),

  // Configurable daily limit (updated via POST endpoint)
  capAmount: numericNumber("cap_amount").notNull().default(500),

  // Per-lead / per-IP daily sub-caps (credits) - stop one abuser eating the pool
  perLeadCap: numericNumber("per_lead_cap").notNull().default(70),
  perIpCap: numericNumber("per_ip_cap").notNull().default(130),

  // When spendToday was last zeroed (midnight server time)
  lastResetAt: timestamp("last_reset_at").defaultNow().notNull(),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

/**
 * Per-day free spend by key. kind = "lead" | "ip" (ip keys are hashed).
 */
export const publicCapSpenders = pgTable(
  "public_cap_spenders",
  {
    day: text("day").notNull(),
    kind: text("kind").notNull(),
    key: text("key").notNull(),
    spend: numericNumber("spend").notNull().default(0),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => [
    primaryKey({ columns: [t.day, t.kind, t.key] }),
    index("public_cap_spenders_day_spend_idx").on(t.day, t.spend),
  ],
);

/**
 * Recent cap-hit / abuse / threshold events for the admin widget.
 */
export const publicCapEvents = pgTable(
  "public_cap_events",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    // "global-cap" | "lead-cap" | "ip-cap" | "single-request" | "taper" | "newcomer-only" | "fail-closed" | "threshold-80"
    kind: text("kind").notNull(),
    leadId: text("lead_id"),
    ipHash: text("ip_hash"),
    model: text("model"),
    cost: numericNumber("cost").notNull().default(0),
    spendToday: numericNumber("spend_today").notNull().default(0),
    capAmount: numericNumber("cap_amount").notNull().default(0),
    hits: integer("hits").notNull().default(1),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("public_cap_events_created_idx").on(t.createdAt)],
);

/**
 * In-flight free-tier reservations. The pre-generation gate reserves the
 * request's expected cost under one advisory lock, so parallel requests from
 * one pool / lead / IP see each other before any spend is recorded. The first
 * model-usage deduction of the pool releases its oldest reservation; a request
 * that dies before billing frees its reservation at expiresAt.
 */
export const publicCapReservations = pgTable(
  "public_cap_reservations",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    poolKey: text("pool_key").notNull(),
    leadId: text("lead_id"),
    ipHash: text("ip_hash"),
    amount: numericNumber("amount").notNull(),
    expiresAt: timestamp("expires_at").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [
    index("public_cap_reservations_pool_idx").on(t.poolKey, t.createdAt),
    index("public_cap_reservations_expires_idx").on(t.expiresAt),
  ],
);

export const selectPublicCapSchema = createSelectSchema(publicFreeTierDailyCap);
export const insertPublicCapSchema = createInsertSchema(publicFreeTierDailyCap);

export type PublicFreeTierDailyCap = z.infer<typeof selectPublicCapSchema>;
export type NewPublicFreeTierDailyCap = z.infer<typeof insertPublicCapSchema>;
