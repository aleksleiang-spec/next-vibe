/**
 * Admin revoke-credits enums.
 */

import { createEnumOptions } from "next-vibe/unified-ui/_shared/enum";

import { scopedTranslation } from "./i18n";

/**
 * Why an admin took credits back. Stored on the REFUND ledger row
 * (metadata.revokeReason) and in credit_grant_audit.grant_reason.
 */
export const {
  enum: CreditRevokeReason,
  options: CreditRevokeReasonOptions,
  Value: CreditRevokeReasonValue,
} = createEnumOptions(scopedTranslation, {
  FRAUD_REFUND: "enums.revokeReason.fraudRefund",
  CHARGEBACK: "enums.revokeReason.chargeback",
  DUPLICATE_GRANT: "enums.revokeReason.duplicateGrant",
  CORRECTION: "enums.revokeReason.correction",
});

export const CreditRevokeReasonDB = [
  CreditRevokeReason.FRAUD_REFUND,
  CreditRevokeReason.CHARGEBACK,
  CreditRevokeReason.DUPLICATE_GRANT,
  CreditRevokeReason.CORRECTION,
] as const;
