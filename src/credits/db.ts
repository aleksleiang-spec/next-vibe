/**
 * Credits Database Schema
 * Drizzle ORM schema definitions for credit system
 *
 * wallet-based architecture:
 * - credit_wallets: Single wallet per user or lead
 * - credit_packs: Purchased/subscription credit packs
 * - credit_transactions: Immutable audit log
 */

import { relations, sql } from "drizzle-orm";
import {
  customType,
  index,
  jsonb,
  pgTable,
  text,
  timestamp,
  unique,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { createRelationalDb } from "next-vibe/database/relational";
import { leads } from "next-vibe/identity/lead/db";
import { users } from "next-vibe/identity/user/db";
import type { z } from "zod";

import type { ImageUpscaleModelId } from "../vibe/agent/image-upscale/models";
import type {
  AnyModelId,
  ApiProvider,
  EmbeddingModelId,
} from "../vibe/agent/models/models";
import type { SoundEffectModelId } from "../vibe/agent/sound-effects/models";
import type { VoiceCloneModelId } from "../vibe/agent/text-to-speech/voices/clone-models";
import { CreditRevokeReasonDB } from "./admin-revoke/enum";
import {
  CreditFundingTypeDB,
  CreditGrantReasonDB,
  CreditGrantSurfaceDB,
  CreditPackTypeDB,
  CreditTransactionTypeDB,
} from "./enum";
import type { ToolChargeAttribution } from "./tool-cost-providers";

/**
 * Custom numeric type that returns numbers instead of strings
 * Database: numeric(16, 6) - supports up to 9,999,999,999 credits
 * TypeScript: number - for calculations and type safety
 */
const numericNumber = customType<{
  data: number;
  driverData: string;
}>({
  dataType() {
    return "numeric(16, 6)";
  },
  toDriver(value: number): string {
    return value.toString();
  },
  fromDriver(value: string): number {
    return Number(value);
  },
});

/**
 * Typed Metadata for Credit Transactions
 * Each transaction type has specific metadata requirements
 */
export interface FreeGrantMetadata {
  reason: "initial_grant" | "admin_grant" | "monthly_reset" | "allowance_topup";
  freeCreditsRemaining: number;
  totalPoolFreeCredits?: number;
  /**
   * Set on every grant made under the current free tiers (see
   * FREE_GRANT_TIER_VERSION). Grants without it predate the 2026-11 tier cut.
   */
  tierVersion?: number;
  /** Pool tier when granted: "guest" | "account" | "accountNewsletter" */
  tier?: string;
  /**
   * Idempotency key, unique across transactions (uq_transactions_grant_key):
   * free:<pool>:<YYYY-MM>:<monthly|initial|topup-<cap>|recorded>
   */
  grantKey?: string;
  /**
   * Credits actually added to the wallets. A tier top-up's row states the full
   * tier step; linked devices may already hold part of it (history nets it out).
   */
  creditedAmount?: number;
}

export interface FreeResetMetadata {
  previousFreeCredits: number;
  newFreeCredits: number;
  daysSinceLastReset: number;
  previousPeriodStart?: string;
  newPeriodStart?: string;
  /**
   * Why the free credits were zeroed outside a monthly reset, e.g.
   * "anti_farming_revoke" (admin cleanup of a signup farm, 2026-11-27).
   */
  reason?: string;
  /** Account whose pool was revoked */
  userId?: string;
  /** Idempotency key (uq_transactions_grant_key) */
  grantKey?: string;
}

export interface PurchaseMetadata {
  /** Durable receipt for a paid subscription invoice (uq_transactions_grant_key). */
  grantKey?: string;
  bonusGrant?: true;
  sessionId?: string;
  /** Set (instead of sessionId) on a duplicate grant neutralised by the uq_packs_session_id migration */
  duplicateOfSessionId?: string;
  stripePaymentIntentId?: string;
  packQuantity?: number;
  totalPaid?: number;
  currency?: string;
}

export interface SubscriptionMetadata {
  subscriptionId: string;
  periodStart?: string;
  periodEnd?: string;
}

/**
 * How a model-usage charge was priced:
 * - upstream_cost: the provider's REAL per-step cost (OpenRouter usage.cost) x markup
 * - mixed: upstream cost for most steps, listed token price for steps that
 *   reported no cost (stream cut, provider omitted it)
 * - token_price: all steps were estimated from token counts and tariffs
 */
export type UsageBillingBasis = "upstream_cost" | "mixed" | "token_price";

export type UsageRequestType =
  | "chat-turn"
  | "headless-turn"
  | "cron-turn"
  | "compacting"
  | "gap-fill-bridge"
  | "describe-image"
  | "describe-video"
  | "v1";

/** Unmarked-up cost evidence for one HTTP attempt within a ledger debit. */
export interface UsageProviderRequest {
  id: string | null;
  host: string | null;
  usd: number;
  /** Position within one SDK call. Greater than one denotes a transport resend. */
  attempt: number;
  billingBasis:
    | "reported-cost"
    | "host-tariff"
    | "estimate"
    | "no-charge-evidence";
  status: number | null;
  endedBy:
    | "body"
    | "body-error"
    | "cancelled"
    | "transport-error"
    | "settlement";
  toolOutput: boolean;
  abortReason?: string;
  readErrorName?: string;
  upstreamModel?: string;
  startedAt?: number;
  endedAt?: number;
  settlementMultiplier?: number;
  /** Tokens and USD-per-million rates used to price this attempt. */
  tokens?: {
    input: number;
    output: number;
    reportedInput: number | null;
    reportedOutput: number | null;
    reportedTotal: number | null;
    reasoning: number | null;
    cacheRead: number;
    cacheWrite: number;
    estimatedInput: boolean;
    estimatedOutput: boolean;
  };
  tariff?: {
    input: number;
    output: number;
    cacheRead: number;
    cacheWrite: number;
  };
}

/** Upstream cost of a model-usage charge, stored for finance reconciliation. */
export interface UsageUpstreamCost {
  /** Real upstream cost in USD reported by the provider (no markup). */
  upstreamCostUsd: number;
  /** Listed-token-price USD for steps that reported no real cost (no markup). */
  fallbackCostUsd: number;
  /** Upstream endpoint that served the last step (e.g. "Parasail"). */
  upstreamProvider: string | null;
  billingBasis: UsageBillingBasis;
  requestType?: UsageRequestType;
  providerRequests?: UsageProviderRequest[];
}

export interface UsageAttribution {
  modelId:
    | AnyModelId
    | EmbeddingModelId
    | VoiceCloneModelId
    | SoundEffectModelId
    | ImageUpscaleModelId
    | ToolChargeAttribution["modelId"];
  /** API that billed the instance, as distinct from an API's upstream endpoint. */
  apiProvider: ApiProvider | ToolChargeAttribution["apiProvider"];
  /** Provider request/job/generation ID for matching provider dashboard charges. */
  providerJobId?: string;
  /** All provider request/job IDs when one ledger debit spans multiple calls (e.g. multi-step chat, multi-chunk STT). */
  providerJobIds?: string[];
}

export interface UsageCacheTokens {
  cachedInputTokens: number;
  cacheWriteTokens: number;
}

export interface UsageMetadata
  extends Partial<UsageUpstreamCost>, Partial<UsageCacheTokens> {
  cost: number;
  apiProvider?: UsageAttribution["apiProvider"];
  messageId?: string;
  freeCreditsUsed?: number;
  packCreditsUsed?: number;
  /**
   * Lead (device) that spent the credits. Free credits are drawn from whichever
   * pool wallet holds them, so walletId alone does not say who used them.
   */
  actorLeadId?: string;
  /** Pool and account ids at the time this free debit counted toward the public cap. */
  publicCapPoolKey?: string;
  publicCapUserId?: string;
  /** Shared allowance keys and the simulated or enforced covered portion of this debit. */
  clusterPrefix?: string | null;
  clusterFingerprint?: string | null;
  clusterCredits?: number;
  /** Guest spend from the signup IP before signup, counted once against the account */
  signupCarryover?: boolean;
  /** ISO time up to which guest spend at the IP was carried (the account's createdAt) */
  carriedUntil?: string;
  /** Idempotency key (uq_transactions_grant_key), e.g. free:user:<id>:signup-carryover */
  grantKey?: string;
  /** Provider request/job/generation IDs when one debit spans multiple upstream calls. */
  providerJobIds?: string[];
}

export interface ExpiryMetadata {
  sessionId?: string;
  expiredPackId: string;
  expiredAmount: number;
  packType?: "subscription" | "permanent" | "bonus" | "earned";
  originalAmount: number;
  expiresAt?: string | null;
  expiredAt?: string | null;
}

export interface RefundMetadata {
  reason: string;
  originalTransactionId?: string;
  adminId?: string;
  /** Clawback: credits this revocation was meant to remove */
  revokedCredits?: number;
  /** Clawback: part of revokedCredits already spent — could not be removed (flag for review) */
  unrecoveredCredits?: number;
  /** Admin revoke-credits: why the credits were taken back (CreditRevokeReason) */
  revokeReason?: string;
  /** Admin revoke-credits: free-text context from the admin (refund id, ticket) */
  note?: string;
}

export interface TransferMetadata {
  fromLeadWallet: string;
  fromLeadId: string;
  mergedFreeCredits: number;
  mergedPackCredits?: number;
  reason: "lead_to_user_merge";
}

export interface ReferralEarningMetadata {
  /** Absent once the referred buyer deleted their account. */
  sourceUserId?: string;
  sourceUserEmail?: string;
  transactionId: string;
  commissionPercent: number;
  originalAmountCents: number;
}

export interface ReferralPayoutMetadata {
  payoutRequestId: string;
  currency: "BTC" | "USDC" | "CREDITS" | "PAYPAL";
  amountCents: number;
}

export interface TransferredUsageMetadata extends UsageMetadata {
  transferredFrom: string;
  reason: "wallet_merge" | "orphaned_wallet_cleanup";
}

/**
 * Union type for all possible transaction metadata
 * STRICT: No fallback - each transaction must use correct typed metadata
 */
export type CreditTransactionMetadata =
  | FreeGrantMetadata
  | FreeResetMetadata
  | PurchaseMetadata
  | SubscriptionMetadata
  | UsageMetadata
  | ExpiryMetadata
  | RefundMetadata
  | TransferMetadata
  | TransferredUsageMetadata
  | ReferralEarningMetadata
  | ReferralPayoutMetadata;

/**
 * Pack metadata for tracking source
 */
export interface CreditPackMetadata {
  /** Grant idempotency key, unique across packs (uq_packs_session_id) */
  sessionId?: string;
  /** Duplicate grant neutralised by the uq_packs_session_id migration */
  duplicateOfSessionId?: string;
  subscriptionId?: string;
  adminId?: string;
  reason?: string;
  // For earned credits from referrals
  sourceUserId?: string;
  transactionId?: string;
}

/**
 * Credit Wallets Table
 * Single wallet per user OR lead (not both)
 *
 * ARCHITECTURE RULES:
 * 1. User wallets: ONLY paid credits (balance field)
 *    - freeCreditsRemaining always 0
 *    - Only authenticated users can purchase credits
 *
 * 2. Lead wallets: ONLY free credits
 *    - freeCreditsRemaining holds the pool's monthly free allowance (see free-allowance.ts)
 *    - balance always 0
 *    - Leads cannot purchase credits
 *
 * 3. Wallet Linking:
 *    - Lead-to-lead: via leadLeadLinks table
 *    - Lead-to-user: via userLeadLinks table
 *
 * 4. Free Credit Pool:
 *    - Monthly cap per pool: see FREE_CREDIT_ALLOWANCE / computeFreeAllowance (guest, account, account + confirmed newsletter)
 *      (FREE_CREDIT_ALLOWANCE in products, math in credits/free-allowance.ts)
 *    - Enforced at deduction time by tracking spending
 *
 * 5. Credit Deduction Priority:
 *    - Free credits from lead wallets (up to the pool allowance per period)
 *    - Paid credits from user wallet (expiring first, then permanent)
 */
export const creditWallets = pgTable(
  "credit_wallets",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    // Owner: Either user OR lead (not both)
    // One of these must be set, but not both
    userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }),
    leadId: uuid("lead_id").references(() => leads.id, { onDelete: "cascade" }),

    // Total balance from credit packs (subscription + permanent + bonus)
    // Both user and lead wallets can have paid credits
    balance: numericNumber("balance").notNull().default(0),

    // Free tier tracking (monthly allowance SHARED across the pool's linked leads)
    // CRITICAL: User wallets MUST have freeCreditsRemaining = 0 (enforced in repository)
    // CRITICAL: Lead wallets share ONE pool allowance across ALL linked leads
    freeCreditsRemaining: numericNumber("free_credits_remaining")
      .notNull()
      .default(20),
    freePeriodStart: timestamp("free_period_start").defaultNow().notNull(),
    freePeriodId: text("free_period_id")
      .notNull()
      .default(sql`to_char(NOW(), 'YYYY-MM')`),

    // Metadata
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    // Ensure one wallet per user
    unique("uq_wallet_user").on(table.userId),
    // Ensure one wallet per lead
    unique("uq_wallet_lead").on(table.leadId),
    // Fast lookups by user
    index("idx_wallet_user").on(table.userId),
    // Fast lookups by lead
    index("idx_wallet_lead").on(table.leadId),
  ],
);

/**
 * Credit Packs Table
 * Purchased or subscription credit packs tied to wallets
 */
export const creditPacks = pgTable(
  "credit_packs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    walletId: uuid("wallet_id")
      .notNull()
      .references(() => creditWallets.id, { onDelete: "cascade" }),

    // Pack details
    originalAmount: numericNumber("original_amount").notNull(), // Initial amount purchased
    remaining: numericNumber("remaining").notNull(), // Current remaining credits
    type: text("type", { enum: CreditPackTypeDB }).notNull(),

    // Expiration (NULL = never expires)
    expiresAt: timestamp("expires_at"),

    // Source tracking
    source: text("source"), // 'stripe_subscription', 'stripe_purchase', 'admin_grant', etc.
    // Why an admin granted this pack (admin-add only, null elsewhere).
    grantReason: text("grant_reason", { enum: CreditGrantReasonDB }),

    // Metadata (typed)
    metadata: jsonb("metadata")
      .$type<CreditPackMetadata>()
      .notNull()
      .default({}),

    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    // Priority deduction: expiring soonest first (NULLS LAST for permanent)
    index("idx_packs_wallet_priority").on(table.walletId, table.expiresAt),
    // Fast lookup by wallet
    index("idx_packs_wallet").on(table.walletId),
    // Idempotency: one pack per grant key (Stripe/NOWPayments session,
    // renewal_<sub>_<periodEnd>, dispute-won:<id>, payout_<request>).
    // addUserCredits inserts with ON CONFLICT DO NOTHING against this index.
    uniqueIndex("uq_packs_session_id")
      .on(sql`(${table.metadata}->>'sessionId')`)
      .where(sql`(${table.metadata}->>'sessionId') IS NOT NULL`),
  ],
);

/**
 * Credit Transactions Table
 * Immutable audit log of all credit movements
 */
export const creditTransactions = pgTable(
  "credit_transactions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    walletId: uuid("wallet_id")
      .notNull()
      .references(() => creditWallets.id, { onDelete: "cascade" }),

    // Transaction details
    amount: numericNumber("amount").notNull(), // Positive for additions, negative for usage
    balanceAfter: numericNumber("balance_after").notNull(), // Total balance after transaction
    type: text("type", {
      enum: CreditTransactionTypeDB,
    }).notNull(),

    // Context for usage transactions
    modelId: text("model_id").$type<UsageAttribution["modelId"]>(),
    feature: text("feature"),
    messageId: uuid("message_id"),
    // Provider request/job/generation ID (OpenRouter gen-*, ModelsLab id, Venice queue_id, fal request_id, etc.)
    providerJobId: text("provider_job_id"),

    // Reference to credit pack (for pack-specific transactions)
    packId: uuid("pack_id").references(() => creditPacks.id, {
      onDelete: "set null",
    }),

    // Period tracking for free credit transactions
    freePeriodId: text("free_period_id"),

    // Usage rows: which funding bucket paid this debit, stamped at write time
    // (the pack row can be deleted later, so pack_id alone is not enough).
    fundingType: text("funding_type", { enum: CreditFundingTypeDB }),
    // Admin grant reason: on the grant row and on usage paid from that pack,
    // so spend of refunds/compensation splits from gifts after the pack is gone.
    grantReason: text("grant_reason", { enum: CreditGrantReasonDB }),

    // Journal entry reference (set after accounting entry is posted)
    journalEntryId: uuid("journal_entry_id"),

    // Rich metadata (typed per transaction type)
    metadata: jsonb("metadata")
      .$type<CreditTransactionMetadata>()
      .notNull()
      .default({}),

    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    // Fast transaction history queries
    index("idx_transactions_wallet").on(table.walletId, table.createdAt),
    // Query by transaction type
    index("idx_transactions_type").on(table.type, table.createdAt),
    // FK lookups when a pack is deleted (ON DELETE SET NULL)
    index("idx_transactions_pack").on(table.packId),
    // Match provider dashboard charges back to our ledger rows
    index("idx_transactions_provider_job_id")
      .on(table.providerJobId)
      .where(sql`${table.providerJobId} IS NOT NULL`),
    // Free grants are idempotent per pool + month + kind (metadata.grantKey):
    // concurrent reads can never mint the same monthly grant twice.
    uniqueIndex("uq_transactions_grant_key")
      .on(sql`(${table.metadata}->>'grantKey')`)
      .where(sql`(${table.metadata}->>'grantKey') IS NOT NULL`),
  ],
);

/**
 * Credit Holds Table
 * In-flight reservations of a pool's spendable credits, one row per model
 * request. A turn bills its model usage once at the end, so without a hold
 * every concurrent request (parallel steps, parallel turns, sub-agents) saw
 * the same balance and the later settlement was capped (prod 2026-11-27: two
 * turns of one free pool, 13 + 26 against 27.54).
 *
 * - Reserve (CreditRepository.reserveModelRequest): under the pool's advisory
 *   lock, grants at most spendable - live holds, before the provider call.
 * - Settle: the next request of the same turn shrinks the previous hold to
 *   that request's actual cost; the turn's model debit deletes its holds in
 *   the debit's own transaction (no gap where neither covers the credits).
 * - Release: a turn that ends without billing deletes its holds; a crashed
 *   process frees them at expiresAt.
 * Not ledger rows: holds never move credits, they only bound later grants.
 */
export const creditHolds = pgTable(
  "credit_holds",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    // Stable pool key (freeTierPoolKey): all wallets of one pool share holds
    poolKey: text("pool_key").notNull(),
    amount: numericNumber("amount").notNull(),
    modelId: text("model_id").$type<UsageAttribution["modelId"]>(),
    expiresAt: timestamp("expires_at").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("idx_credit_holds_pool").on(table.poolKey, table.expiresAt),
    index("idx_credit_holds_expires").on(table.expiresAt),
  ],
);

/**
 * Credit Grant Audit
 * One row per ADMIN credit grant (grant-credits from web, CLI, MCP, a remote
 * instance or any other surface): who granted, from where, for whom. Written
 * in the grant's own transaction, so a grant without an actor never commits.
 * revoke-credits writes one row per pack it drained, with a negative amount.
 * Survives the wallet and the ledger row (no cascades): the actor and target
 * ids are plain columns, the ledger link turns NULL if that row is removed.
 */
export const creditGrantAudit = pgTable(
  "credit_grant_audit",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    transactionId: uuid("transaction_id").references(
      () => creditTransactions.id,
      { onDelete: "set null" },
    ),
    packId: uuid("pack_id"),
    targetUserId: uuid("target_user_id").notNull(),
    amount: numericNumber("amount").notNull(),
    // Grant reason, or for an admin revocation (negative amount) the
    // revoke reason (admin-revoke/enum.ts)
    grantReason: text("grant_reason", {
      enum: [...CreditGrantReasonDB, ...CreditRevokeReasonDB],
    }).notNull(),
    // Granting actor: the authenticated account (or its lead when signed out)
    actorUserId: uuid("actor_user_id"),
    actorLeadId: uuid("actor_lead_id"),
    actorRoles: jsonb("actor_roles").$type<string[]>().notNull().default([]),
    surface: text("surface", { enum: CreditGrantSurfaceDB }).notNull(),
    platform: text("platform").notNull(),
    // Remote calls (vibe --remote/--thea): the calling instance and the
    // account on that instance the connection belongs to
    remoteInstanceId: text("remote_instance_id"),
    remoteUserId: text("remote_user_id"),
    // AI / chat context when a tool call issued the grant
    threadId: uuid("thread_id"),
    toolCallId: text("tool_call_id"),
    aiMessageId: text("ai_message_id"),
    cronTaskId: text("cron_task_id"),
    requestId: text("request_id"),
    ip: text("ip"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("idx_credit_grant_audit_target").on(
      table.targetUserId,
      table.createdAt,
    ),
    index("idx_credit_grant_audit_actor").on(
      table.actorUserId,
      table.createdAt,
    ),
    index("idx_credit_grant_audit_transaction").on(table.transactionId),
  ],
);

/**
 * Relations
 */
export const creditWalletsRelations = relations(
  creditWallets,
  ({ one, many }) => ({
    user: one(users, {
      fields: [creditWallets.userId],
      references: [users.id],
    }),
    lead: one(leads, {
      fields: [creditWallets.leadId],
      references: [leads.id],
    }),
    packs: many(creditPacks),
    transactions: many(creditTransactions),
  }),
);

export const creditPacksRelations = relations(creditPacks, ({ one, many }) => ({
  wallet: one(creditWallets, {
    fields: [creditPacks.walletId],
    references: [creditWallets.id],
  }),
  transactions: many(creditTransactions),
}));

export const creditTransactionsRelations = relations(
  creditTransactions,
  ({ one }) => ({
    wallet: one(creditWallets, {
      fields: [creditTransactions.walletId],
      references: [creditWallets.id],
    }),
    pack: one(creditPacks, {
      fields: [creditTransactions.packId],
      references: [creditPacks.id],
    }),
  }),
);

/**
 * Zod Schemas
 */
export const selectCreditWalletSchema = createSelectSchema(creditWallets);
export const insertCreditWalletSchema = createInsertSchema(creditWallets);
export const selectCreditPackSchema = createSelectSchema(creditPacks);
export const insertCreditPackSchema = createInsertSchema(creditPacks);
export const selectCreditTransactionSchema =
  createSelectSchema(creditTransactions);
export const insertCreditTransactionSchema =
  createInsertSchema(creditTransactions);

/**
 * Types
 */
export type CreditWallet = z.infer<typeof selectCreditWalletSchema>;
export type NewCreditWallet = z.infer<typeof insertCreditWalletSchema>;
export type CreditPack = z.infer<typeof selectCreditPackSchema>;
export type NewCreditPack = z.infer<typeof insertCreditPackSchema>;
export type CreditTransaction = z.infer<typeof selectCreditTransactionSchema>;
export type NewCreditTransaction = z.infer<
  typeof insertCreditTransactionSchema
>;
export type CreditGrantAuditRow = typeof creditGrantAudit.$inferSelect;

/**
 * Credits relational client — the only client carrying the credit schema, so
 * the one that serves `db.query.creditWallets` / relational credit queries.
 * The default `db` from `next-vibe/database` has no schema and cannot. Use
 * `creditsDb.query.*` for relational reads; keep using `db.select()` elsewhere.
 */
export const creditsDb = createRelationalDb({
  creditWallets,
  creditPacks,
  creditTransactions,
  creditWalletsRelations,
  creditPacksRelations,
  creditTransactionsRelations,
});
