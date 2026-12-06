/**
 * API unlock rules (Max, 2026-12-04, after card fraud through /v1).
 *
 * The rule that the API needs a purchase or an admin grant (../paid.ts) is
 * unchanged. On top of it, credits bought by CARD on a new account do not
 * unlock unlimited /v1 use right away:
 *  - no card payment on the account (crypto, admin grants): unlocked, crypto
 *    cannot be charged back and grants cost nobody's card;
 *  - the waiting period after the first card payment is over: unlocked (this
 *    also grandfathers every old account with earlier legitimate payments);
 *  - after a refund or dispute, the waiting period starts again with the next
 *    card payment (like a new buyer); until that payment the account stays
 *    locked;
 *  - an approved ID check or appeal: unlocked at any time;
 *  - otherwise LOCKED: the chat app keeps working, /v1 runs under a daily
 *    credit cap plus whatever crypto-paid or granted credits the account
 *    holds ("trusted" credits are usable on the API in full).
 * A rejected ID check is the only permanent block: the waiting period never
 * unlocks that account. The user may appeal (one open appeal at a time, a
 * further one only API_UNLOCK_APPEAL_COOLDOWN_DAYS after the last decided
 * appeal); an approved appeal unlocks the account.
 *
 * Pure: no DB, no clock. ./status.ts gathers the facts.
 */

import {
  ApiUnlockHold,
  type ApiUnlockHoldValue,
  ApiUnlockSource,
  type ApiUnlockSourceValue,
  ApiVerificationStatus,
  type ApiVerificationStatusValue,
} from "./enum";

const DAY_MS = 86_400_000;
const HOUR_MS = 3_600_000;

export interface ApiUnlockFacts {
  isAdmin: boolean;
  /** Earliest succeeded (or later refunded) card payment; null = none. */
  firstCardPaymentAt: Date | null;
  /** Newest refund or dispute on the account's card payments; null = none. */
  lastRefundOrDisputeAt: Date | null;
  /** First succeeded card payment after lastRefundOrDisputeAt; null = none. */
  firstCardPaymentAfterRefundAt: Date | null;
  /** Status of the newest ID check or appeal; null = never submitted. */
  latestVerification: typeof ApiVerificationStatusValue | null;
  /** Any ID check or appeal of the account was ever rejected. */
  hasRejectedVerification: boolean;
  /** Credits from crypto payments and admin grants (lifetime). */
  trustedCredits: number;
  /** Credits billed through all of the account's keys, lifetime. */
  apiSpentTotal: number;
  /** Credits billed through all of the account's keys today (UTC). */
  apiSpentToday: number;
}

export interface ApiUnlockConfig {
  cardWaitDays: number;
  lockedDailyCredits: number;
  /** Document uploads (ID check, appeal attachment) are accepted. */
  idCheckEnabled: boolean;
}

export type ApiUnlockDecision =
  | {
      unlocked: true;
      source: Exclude<
        typeof ApiUnlockSourceValue,
        typeof ApiUnlockSource.LOCKED
      >;
    }
  | {
      unlocked: false;
      source: typeof ApiUnlockSource.LOCKED;
      /**
       * When the waiting period unlocks the account on its own; null when no
       * waiting period runs (see hold).
       */
      unlocksAt: Date | null;
      /** Why no waiting period runs; null = it runs (unlocksAt is set). */
      hold: typeof ApiUnlockHoldValue | null;
      /** Credits /v1 may still bill today: daily cap left + trusted left. */
      remainingToday: number;
      dailyCapLeft: number;
      trustedCreditsLeft: number;
    };

/** When the waiting period ends for a card purchase at `at`. */
export function waitingPeriodEndsAt(at: Date, cardWaitDays: number): Date {
  return new Date(at.getTime() + cardWaitDays * DAY_MS);
}

/** The card payment the waiting period counts from; null = none yet. */
export function waitingPeriodStart(facts: ApiUnlockFacts): Date | null {
  return facts.lastRefundOrDisputeAt === null
    ? facts.firstCardPaymentAt
    : facts.firstCardPaymentAfterRefundAt;
}

export function decideApiUnlock(
  facts: ApiUnlockFacts,
  config: ApiUnlockConfig,
  now: Date,
): ApiUnlockDecision {
  if (facts.isAdmin) {
    return { unlocked: true, source: ApiUnlockSource.ADMIN };
  }
  if (facts.latestVerification === ApiVerificationStatus.APPROVED) {
    return { unlocked: true, source: ApiUnlockSource.VERIFIED };
  }
  if (facts.firstCardPaymentAt === null) {
    return { unlocked: true, source: ApiUnlockSource.NO_CARD_PAYMENT };
  }
  const start = waitingPeriodStart(facts);
  const hold = facts.hasRejectedVerification
    ? ApiUnlockHold.REJECTED_CHECK
    : start === null
      ? ApiUnlockHold.AWAITING_CARD_PAYMENT
      : null;
  const endsAt =
    hold === null && start !== null
      ? waitingPeriodEndsAt(start, config.cardWaitDays)
      : null;
  if (endsAt !== null && endsAt.getTime() <= now.getTime()) {
    return { unlocked: true, source: ApiUnlockSource.WAITING_PERIOD };
  }
  // Daily spend also draws on trusted credits, so a trusted balance is used
  // up a little faster than it would be alone: conservative on purpose.
  const dailyCapLeft = Math.max(
    0,
    config.lockedDailyCredits - facts.apiSpentToday,
  );
  const trustedCreditsLeft = Math.max(
    0,
    facts.trustedCredits - facts.apiSpentTotal,
  );
  return {
    unlocked: false,
    source: ApiUnlockSource.LOCKED,
    unlocksAt: endsAt,
    hold,
    remainingToday: dailyCapLeft + trustedCreditsLeft,
    dailyCapLeft,
    trustedCreditsLeft,
  };
}

export interface AppealFacts {
  unlocked: boolean;
  hasRejectedVerification: boolean;
  /** An ID check or appeal of the account waits for a decision. */
  hasPending: boolean;
  /** Decision time of the newest decided appeal; null = no appeal yet. */
  lastAppealDecidedAt: Date | null;
}

export type AppealBlock = "unlocked" | "notRejected" | "pending" | "cooldown";

export type AppealDecision =
  | { allowed: true }
  | {
      allowed: false;
      reason: AppealBlock;
      /** When an appeal becomes possible again (cooldown only). */
      availableAt: Date | null;
    };

/**
 * May the account appeal now? Only after a rejection, one open review at a
 * time, and a further appeal only `cooldownDays` after the last decided one.
 */
export function decideAppeal(
  facts: AppealFacts,
  cooldownDays: number,
  now: Date,
): AppealDecision {
  if (facts.unlocked) {
    return { allowed: false, reason: "unlocked", availableAt: null };
  }
  if (!facts.hasRejectedVerification) {
    return { allowed: false, reason: "notRejected", availableAt: null };
  }
  if (facts.hasPending) {
    return { allowed: false, reason: "pending", availableAt: null };
  }
  if (facts.lastAppealDecidedAt !== null) {
    const availableAt = new Date(
      facts.lastAppealDecidedAt.getTime() + cooldownDays * DAY_MS,
    );
    if (availableAt.getTime() > now.getTime()) {
      return { allowed: false, reason: "cooldown", availableAt };
    }
  }
  return { allowed: true };
}

/**
 * A selfie code: prefix plus four digits, from a uniform draw in [0, 9999].
 * `draw` is injectable for tests; production passes crypto.randomInt.
 */
export function createSelfieCode(
  prefix: string,
  draw: (maxExclusive: number) => number,
): string {
  return `${prefix}${String(draw(10_000)).padStart(4, "0")}`;
}

/** When a code issued at `issuedAt` stops being accepted. */
export function selfieCodeExpiresAt(issuedAt: Date, ttlHours: number): Date {
  return new Date(issuedAt.getTime() + ttlHours * HOUR_MS);
}

/** A code is accepted until (not including) its expiry. */
export function isSelfieCodeLive(expiresAt: Date, now: Date): boolean {
  return expiresAt.getTime() > now.getTime();
}
