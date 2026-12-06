/**
 * ID checks that unlock the /v1 API for card buyers before the waiting period
 * ends. Privacy: the document images are NEVER stored here. They travel only
 * inside the review mail to Thea's mailbox, and that mail is deleted when the
 * reviewer decides (reviewMailId is the handle for the deletion and is
 * cleared with it). The SHA-256 of the files stays, so the same document
 * submitted from another account is flagged; a hash cannot be turned back
 * into the image.
 *
 * Appeals after a rejection are rows of kind APPEAL in the same table: the
 * user's message is stored (it is shown to the reviewer), a document is
 * optional and handled exactly like an ID check (mail only, hash kept).
 */

import {
  boolean,
  index,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import { users } from "next-vibe/identity/user/db";

import {
  ApiVerificationKind,
  ApiVerificationKindDB,
  ApiVerificationRejectReasonDB,
  ApiVerificationStatus,
  ApiVerificationStatusDB,
  IdDocumentTypeDB,
} from "./enum";

export const apiUnlockVerifications = pgTable(
  "api_unlock_verifications",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    kind: text("kind", { enum: ApiVerificationKindDB })
      .notNull()
      .default(ApiVerificationKind.ID_CHECK),
    status: text("status", { enum: ApiVerificationStatusDB })
      .notNull()
      .default(ApiVerificationStatus.PENDING),
    /** Null = an appeal without a document. */
    documentType: text("document_type", { enum: IdDocumentTypeDB }),
    /** A selfie holding the document was attached. */
    hasSelfie: boolean("has_selfie").notNull().default(false),
    /**
     * SHA-256 hex of the document file (duplicate detection, not the image).
     * Null = an appeal without a document.
     */
    documentSha256: text("document_sha256"),
    /** The user's appeal message (appeals only). */
    appealMessage: text("appeal_message"),
    /**
     * The one-time code the selfie had to show (compared by the reviewer).
     * Null = no document (an appeal with a message only).
     */
    selfieCode: text("selfie_code"),
    /**
     * Message-ID of the review mail that carries the images. Cleared once the
     * mail is deleted after the decision; null = nothing left to delete.
     */
    reviewMailId: text("review_mail_id"),
    /** When the review mail (and with it the images) was deleted. */
    documentDeletedAt: timestamp("document_deleted_at"),
    decidedAt: timestamp("decided_at"),
    decidedBy: uuid("decided_by").references(() => users.id, {
      onDelete: "set null",
    }),
    rejectReason: text("reject_reason", {
      enum: ApiVerificationRejectReasonDB,
    }),
    /**
     * Version of the consent texts the user agreed to (API_UNLOCK_CONSENT_VERSION).
     * Null = a row created before consents were recorded.
     */
    consentVersion: text("consent_version"),
    /** When the user consented to the AI review and the automated decision. */
    consentedAt: timestamp("consented_at"),
    /** When the user consented to the face comparison (biometric data). */
    biometricConsentedAt: timestamp("biometric_consented_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    index("api_unlock_verifications_user_idx").on(
      table.userId,
      table.createdAt,
    ),
    index("api_unlock_verifications_status_idx").on(
      table.status,
      table.createdAt,
    ),
    index("api_unlock_verifications_sha_idx").on(table.documentSha256),
  ],
);

export type ApiUnlockVerification = typeof apiUnlockVerifications.$inferSelect;

/**
 * The selfie code currently shown to an account (one per account). Issued by
 * the status lookup, copied onto the verification it was used for, then
 * deleted so the next attempt gets a fresh code.
 */
export const apiUnlockCodes = pgTable("api_unlock_codes", {
  userId: uuid("user_id")
    .primaryKey()
    .references(() => users.id, { onDelete: "cascade" }),
  code: text("code").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
