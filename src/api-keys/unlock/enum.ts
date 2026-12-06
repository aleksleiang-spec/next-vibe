/**
 * API unlock enums: how an account's /v1 access got unlocked, and the ID
 * check a card buyer can submit to skip the waiting period.
 */

import { createEnumOptions } from "next-vibe/unified-ui/_shared/enum";

import { scopedTranslation } from "./i18n";

/** Why the API is fully unlocked (or that it is still limited). */
export const {
  enum: ApiUnlockSource,
  options: ApiUnlockSourceOptions,
  Value: ApiUnlockSourceValue,
} = createEnumOptions(scopedTranslation, {
  /** No card payment on the account: crypto, admin grants, or nothing at risk. */
  NO_CARD_PAYMENT: "enums.unlockSource.noCardPayment",
  /** The first card purchase is older than the waiting period, no dispute. */
  WAITING_PERIOD: "enums.unlockSource.waitingPeriod",
  /** An ID check was approved. */
  VERIFIED: "enums.unlockSource.verified",
  /** Admin accounts are never limited. */
  ADMIN: "enums.unlockSource.admin",
  /** Not unlocked yet: /v1 runs under the daily cap. */
  LOCKED: "enums.unlockSource.locked",
});

export const ApiUnlockSourceDB = [
  ApiUnlockSource.NO_CARD_PAYMENT,
  ApiUnlockSource.WAITING_PERIOD,
  ApiUnlockSource.VERIFIED,
  ApiUnlockSource.ADMIN,
  ApiUnlockSource.LOCKED,
] as const;

/** Lifecycle of one ID check submission. */
export const {
  enum: ApiVerificationStatus,
  options: ApiVerificationStatusOptions,
  Value: ApiVerificationStatusValue,
} = createEnumOptions(scopedTranslation, {
  PENDING: "enums.verificationStatus.pending",
  APPROVED: "enums.verificationStatus.approved",
  REJECTED: "enums.verificationStatus.rejected",
});

export const ApiVerificationStatusDB = [
  ApiVerificationStatus.PENDING,
  ApiVerificationStatus.APPROVED,
  ApiVerificationStatus.REJECTED,
] as const;

/** What a review row is: a first ID check or an appeal after a rejection. */
export const {
  enum: ApiVerificationKind,
  options: ApiVerificationKindOptions,
  Value: ApiVerificationKindValue,
} = createEnumOptions(scopedTranslation, {
  ID_CHECK: "enums.verificationKind.idCheck",
  APPEAL: "enums.verificationKind.appeal",
});

export const ApiVerificationKindDB = [
  ApiVerificationKind.ID_CHECK,
  ApiVerificationKind.APPEAL,
] as const;

/**
 * Why a locked account does not unlock on its own (no waiting period runs):
 * a rejected ID check (only an approved appeal unlocks it), or a refund or
 * dispute with no card payment since (the next card payment starts a fresh
 * waiting period).
 */
export const {
  enum: ApiUnlockHold,
  options: ApiUnlockHoldOptions,
  Value: ApiUnlockHoldValue,
} = createEnumOptions(scopedTranslation, {
  REJECTED_CHECK: "enums.unlockHold.rejectedCheck",
  AWAITING_CARD_PAYMENT: "enums.unlockHold.awaitingCardPayment",
});

export const ApiUnlockHoldDB = [
  ApiUnlockHold.REJECTED_CHECK,
  ApiUnlockHold.AWAITING_CARD_PAYMENT,
] as const;

/** Which ID document the user uploaded. */
export const {
  enum: IdDocumentType,
  options: IdDocumentTypeOptions,
  Value: IdDocumentTypeValue,
} = createEnumOptions(scopedTranslation, {
  PASSPORT: "enums.documentType.passport",
  ID_CARD: "enums.documentType.idCard",
  DRIVING_LICENCE: "enums.documentType.drivingLicence",
});

export const IdDocumentTypeDB = [
  IdDocumentType.PASSPORT,
  IdDocumentType.ID_CARD,
  IdDocumentType.DRIVING_LICENCE,
] as const;

/** Why a reviewer rejected an ID check (shown to the user). */
export const {
  enum: ApiVerificationRejectReason,
  options: ApiVerificationRejectReasonOptions,
  Value: ApiVerificationRejectReasonValue,
} = createEnumOptions(scopedTranslation, {
  NAME_MISMATCH: "enums.rejectReason.nameMismatch",
  UNREADABLE: "enums.rejectReason.unreadable",
  NOT_AN_ID: "enums.rejectReason.notAnId",
  EXPIRED: "enums.rejectReason.expired",
  OTHER: "enums.rejectReason.other",
});

export const ApiVerificationRejectReasonDB = [
  ApiVerificationRejectReason.NAME_MISMATCH,
  ApiVerificationRejectReason.UNREADABLE,
  ApiVerificationRejectReason.NOT_AN_ID,
  ApiVerificationRejectReason.EXPIRED,
  ApiVerificationRejectReason.OTHER,
] as const;

/** Reviewer decision on a pending ID check. */
export const {
  enum: ApiVerificationDecision,
  options: ApiVerificationDecisionOptions,
  Value: ApiVerificationDecisionValue,
} = createEnumOptions(scopedTranslation, {
  APPROVE: "enums.decision.approve",
  REJECT: "enums.decision.reject",
});

export const ApiVerificationDecisionDB = [
  ApiVerificationDecision.APPROVE,
  ApiVerificationDecision.REJECT,
] as const;
