/**
 * Referral system database schema
 */

import { isNotNull, relations } from "drizzle-orm";
import {
  boolean,
  index,
  integer,
  pgTable,
  text,
  timestamp,
  unique,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { leads } from "next-vibe/identity/lead/db";
import { users } from "next-vibe/identity/user/db";

import { paymentTransactions } from "../payment/db";
import {
  PayoutCurrencyDB,
  PayoutStatus,
  PayoutStatusDB,
  ReferralEarningStatus,
  ReferralEarningStatusDB,
} from "./enum";

/**
 * Referral Codes Table
 * Stores user-created referral codes
 */
export const referralCodes = pgTable("referral_codes", {
  id: uuid("id").primaryKey().defaultRandom(),
  code: text("code").notNull().unique(),
  ownerUserId: uuid("owner_user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  label: text("label"),
  /**
   * One-time bonus credits for a user referred by this code, granted when
   * they start their first paid subscription (never on free signup). 0 = none.
   * Admin-set per code (referral/admin/code-bonus).
   */
  subscriptionBonusCredits: integer("subscription_bonus_credits")
    .notNull()
    .default(0),
  currentUses: integer("current_uses").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

/**
 * Lead Referrals Table (Phase 1: Pre-signup)
 * Tracks which lead used which referral code - temporary tracking before signup
 * Multiple referral codes can be linked to a lead (user may click multiple referral links)
 * On signup, the latest referral is used and copied to user_referrals for permanent storage
 */
export const leadReferrals = pgTable(
  "lead_referrals",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    referralCodeId: uuid("referral_code_id")
      .notNull()
      .references(() => referralCodes.id, { onDelete: "cascade" }),
    leadId: uuid("lead_id")
      .notNull()
      // No unique constraint - leads can have multiple referral codes (history)
      .references(() => leads.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [index("idx_lead_referrals_lead").on(table.leadId)],
);

/**
 * User Referrals Table (Phase 2: Post-signup)
 * Permanent referral chain based on userId - survives even if leadId disappears
 * This is the source of truth for payment payout chain resolution
 */
export const userReferrals = pgTable("user_referrals", {
  id: uuid("id").primaryKey().defaultRandom(),
  referrerUserId: uuid("referrer_user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  referredUserId: uuid("referred_user_id")
    .notNull()
    .unique() // Each user can only have one referrer
    .references(() => users.id, { onDelete: "cascade" }),
  referralCodeId: uuid("referral_code_id")
    .notNull()
    .references(() => referralCodes.id, { onDelete: "cascade" }),
  /**
   * Optional: the skill creator who gets inserted at Level 1 in the commission chain.
   * Set when a user signs up via a skill landing page owned by someone other than their referrer.
   */
  skillCreatorUserId: uuid("skill_creator_user_id").references(() => users.id, {
    onDelete: "set null",
  }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/**
 * Referral Earnings Table
 * Per-transaction payouts per level
 */
export const referralEarnings = pgTable(
  "referral_earnings",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    earnerUserId: uuid("earner_user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    /**
     * The referred buyer. Null once their account is deleted: the earner keeps
     * the commission record (it backs credits/payouts already granted).
     */
    sourceUserId: uuid("source_user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    transactionId: uuid("transaction_id")
      .notNull()
      .references(() => paymentTransactions.id, { onDelete: "cascade" }),
    level: integer("level").notNull(),
    amountCents: integer("amount_cents").notNull(),
    /** Credits the source purchase granted (informational; null on legacy rows) */
    baseCredits: integer("base_credits"),
    /**
     * Revenue the commission was computed from: the amount actually paid,
     * converted to USD cents (null on legacy rows, which used baseCredits).
     */
    baseAmountUsdCents: integer("base_amount_usd_cents"),
    /**
     * Commission before any refund/dispute reduced it. Set on the first partial
     * reversal; null means amountCents is still the original commission.
     */
    originalAmountCents: integer("original_amount_cents"),
    currency: text("currency").notNull(),
    status: text("status", { enum: ReferralEarningStatusDB })
      .notNull()
      .default(ReferralEarningStatus.PENDING),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => ({
    // Ensure idempotency: one earning per transaction per earner per level
    uniqueEarning: unique().on(
      table.transactionId,
      table.earnerUserId,
      table.level,
    ),
  }),
);

/**
 * Payout Requests Table
 * Tracks requests and completed manual withdrawals of earned credits
 */
export const payoutRequests = pgTable(
  "payout_requests",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    /** Null once the account is deleted: payouts are bookkeeping records. */
    userId: uuid("user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    amountCents: integer("amount_cents").notNull(),
    currency: text("currency", { enum: PayoutCurrencyDB }).notNull(),
    status: text("status", { enum: PayoutStatusDB })
      .notNull()
      .default(PayoutStatus.PENDING),
    walletAddress: text("wallet_address"), // For BTC/USDC payouts
    externalReference: text("external_reference"), // For a completed manual payout
    adminNotes: text("admin_notes"),
    rejectionReason: text("rejection_reason"),
    processedAt: timestamp("processed_at"),
    processedByUserId: uuid("processed_by_user_id").references(() => users.id),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("payout_requests_external_reference_idx")
      .on(table.userId, table.currency, table.externalReference)
      .where(isNotNull(table.externalReference)),
  ],
);

/**
 * Relations
 */
export const referralCodesRelations = relations(
  referralCodes,
  ({ one, many }) => ({
    owner: one(users, {
      fields: [referralCodes.ownerUserId],
      references: [users.id],
    }),
    leadReferrals: many(leadReferrals),
    userReferrals: many(userReferrals),
  }),
);

export const leadReferralsRelations = relations(leadReferrals, ({ one }) => ({
  lead: one(leads, {
    fields: [leadReferrals.leadId],
    references: [leads.id],
  }),
  referralCode: one(referralCodes, {
    fields: [leadReferrals.referralCodeId],
    references: [referralCodes.id],
  }),
}));

export const userReferralsRelations = relations(userReferrals, ({ one }) => ({
  referrer: one(users, {
    fields: [userReferrals.referrerUserId],
    references: [users.id],
    relationName: "referrer",
  }),
  referred: one(users, {
    fields: [userReferrals.referredUserId],
    references: [users.id],
    relationName: "referred",
  }),
  referralCode: one(referralCodes, {
    fields: [userReferrals.referralCodeId],
    references: [referralCodes.id],
  }),
}));

export const referralEarningsRelations = relations(
  referralEarnings,
  ({ one }) => ({
    earner: one(users, {
      fields: [referralEarnings.earnerUserId],
      references: [users.id],
      relationName: "earner",
    }),
    source: one(users, {
      fields: [referralEarnings.sourceUserId],
      references: [users.id],
      relationName: "source",
    }),
    transaction: one(paymentTransactions, {
      fields: [referralEarnings.transactionId],
      references: [paymentTransactions.id],
    }),
  }),
);

/**
 * Schemas for validation
 */
export const selectReferralCodeSchema = createSelectSchema(referralCodes);
export const insertReferralCodeSchema = createInsertSchema(referralCodes);

export const selectLeadReferralSchema = createSelectSchema(leadReferrals);
export const insertLeadReferralSchema = createInsertSchema(leadReferrals);

export const selectUserReferralSchema = createSelectSchema(userReferrals);
export const insertUserReferralSchema = createInsertSchema(userReferrals);

export const selectReferralEarningSchema = createSelectSchema(referralEarnings);
export const insertReferralEarningSchema = createInsertSchema(referralEarnings);

export const selectPayoutRequestSchema = createSelectSchema(payoutRequests);
export const insertPayoutRequestSchema = createInsertSchema(payoutRequests);

/**
 * Payout Request Relations
 */
export const payoutRequestsRelations = relations(payoutRequests, ({ one }) => ({
  user: one(users, {
    fields: [payoutRequests.userId],
    references: [users.id],
    relationName: "payoutUser",
  }),
  processedBy: one(users, {
    fields: [payoutRequests.processedByUserId],
    references: [users.id],
    relationName: "payoutProcessor",
  }),
}));
