/**
 * Mails of the API unlock ID check:
 *  - the review mail to Thea's mailbox: the document photo (and selfie) as
 *    attachments, the account, and the card holder names from our Whop
 *    payments, plus the exact commands to approve or reject. The mail is the
 *    ONLY copy of the images; the review endpoint deletes it after the
 *    decision.
 *  - the decision mail to the user, in their own locale.
 * Internal review mail text is English (ops audience, like the cancellation
 * alert); the user mail is translated.
 */

import "server-only";

import { and, desc, eq, inArray } from "drizzle-orm";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { db } from "next-vibe/database";
import type { EndpointLogger } from "next-vibe/logger/types";
import { createElement } from "react";

import { paymentTransactions } from "@/payment/db";
import { PaymentProvider, PaymentStatus } from "@/payment/enum";
import { getWhopPayment } from "@/payment/providers/whop/api";

import { API_UNLOCK_REVIEW_RECIPIENT } from "./constants";
import {
  ApiVerificationKind,
  type ApiVerificationKindValue,
  ApiVerificationStatus,
  type IdDocumentTypeValue,
} from "./enum";
import type { ApiUnlockT } from "./i18n";

/** Card payments we look up for the holder name (newest first). */
const MAX_PAYMENTS_LOOKED_UP = 5;

export interface UnlockUpload {
  bytes: Buffer;
  mime: string;
  extension: string;
}

export interface CardPaymentDetail {
  provider: string;
  status: string;
  amount: string;
  currency: string;
  createdAt: Date;
  /** Name on the card / billing address from Whop; null = unknown. */
  holderName: string | null;
  card: string | null;
  checks: string | null;
}

/**
 * The account's card payments with the holder name Whop recorded. Whop API
 * failures degrade to "unknown" (the reviewer still sees the payment).
 */
export async function loadCardPaymentDetails(
  userId: string,
  logger: EndpointLogger,
): Promise<CardPaymentDetail[]> {
  const rows = await db
    .select({
      provider: paymentTransactions.provider,
      status: paymentTransactions.status,
      amount: paymentTransactions.amount,
      currency: paymentTransactions.currency,
      createdAt: paymentTransactions.createdAt,
      paymentId: paymentTransactions.providerPaymentIntentId,
    })
    .from(paymentTransactions)
    .where(
      and(
        eq(paymentTransactions.userId, userId),
        inArray(paymentTransactions.provider, [
          PaymentProvider.WHOP,
          PaymentProvider.STRIPE,
        ]),
        inArray(paymentTransactions.status, [
          PaymentStatus.SUCCEEDED,
          PaymentStatus.REFUNDED,
          PaymentStatus.FAILED,
        ]),
      ),
    )
    .orderBy(desc(paymentTransactions.createdAt))
    .limit(MAX_PAYMENTS_LOOKED_UP);

  return Promise.all(
    rows.map(async (row): Promise<CardPaymentDetail> => {
      const base: CardPaymentDetail = {
        provider: row.provider.split(".").pop() ?? row.provider,
        status: row.status.split(".").pop() ?? row.status,
        amount: String(row.amount),
        currency: row.currency,
        createdAt: row.createdAt,
        holderName: null,
        card: null,
        checks: null,
      };
      if (
        row.provider !== PaymentProvider.WHOP ||
        !row.paymentId?.startsWith("pay_")
      ) {
        return base;
      }
      const payment = await getWhopPayment(row.paymentId);
      if (!payment.ok) {
        // Logged without the payment payload: only the status and reason.
        logger.warn("Whop payment lookup for ID review failed", {
          status: payment.status,
          message: payment.message.slice(0, 200),
        });
        return base;
      }
      const card = payment.data.payment_instrument?.card;
      return {
        ...base,
        holderName: payment.data.billing_address?.name ?? null,
        card: card
          ? `${card.brand ?? "card"} ****${card.last4 ?? "?"} (issued in ${card.issuing_country ?? "?"}, billing country ${payment.data.billing_address?.country ?? "?"})`
          : null,
        checks: [
          `3-D Secure ${payment.data.three_ds_verified ? "passed" : "not done"}`,
          `holder name check ${payment.data.verification_checks?.card_holder_name ?? "n/a"}`,
          payment.data.dispute_alerted_at
            ? `DISPUTE ALERT ${payment.data.dispute_alerted_at}`
            : null,
        ]
          .filter((part): part is string => part !== null)
          .join(", "),
      };
    }),
  );
}

export interface ReviewMailParams {
  verificationId: string;
  kind: typeof ApiVerificationKindValue;
  userId: string;
  email: string;
  accountName: string;
  accountCreatedAt: Date;
  documentType: typeof IdDocumentTypeValue | null;
  /** Null = an appeal without a document. */
  document: UnlockUpload | null;
  selfie: UnlockUpload | null;
  sameDocumentAccounts: number;
  payments: CardPaymentDetail[];
  /** Appeals: the user's message and the reason of the last rejection. */
  appealMessage: string | null;
  lastRejectReason: string | null;
  /** The one-time code the selfie must show; null = no document. */
  selfieCode: string | null;
}

/** Text of the review mail (pure, so the code line is testable). */
export function buildReviewMailLines(params: ReviewMailParams): string[] {
  const short = params.verificationId;
  const appeal = params.kind === ApiVerificationKind.APPEAL;
  return [
    appeal
      ? `Appeal ${short} against a rejected API unlock ID check. Read the message, compare any new document with the card holder names below, then decide.`
      : `ID check ${short} for API unlock. Compare the name on the document with the card holder names below, then decide.`,
    `Account: ${params.email} (name on account: ${params.accountName}), created ${params.accountCreatedAt.toISOString().slice(0, 10)}, user ${params.userId}`,
    ...(appeal
      ? [
          `Last rejection reason: ${params.lastRejectReason?.split(".").pop() ?? "unknown"}`,
          `Message from the user: ${params.appealMessage ?? ""}`,
        ]
      : []),
    params.document
      ? `Document: ${params.documentType?.split(".").pop() ?? "unknown"}${params.selfie ? ", selfie with document and code slip attached" : ", no selfie"}`
      : "Document: none attached",
    ...(params.selfieCode
      ? [
          `Expected code on the handwritten slip: ${params.selfieCode}. The selfie must show the user's face, the document and this exact code; reject (other) if any is missing or the code differs.`,
        ]
      : []),
    ...(params.document
      ? [
          params.sameDocumentAccounts > 0
            ? `WARNING: the same document file was already submitted by ${params.sameDocumentAccounts} other account(s).`
            : "This document file was not submitted by any other account.",
        ]
      : []),
    "Card payments (newest first):",
    ...(params.payments.length === 0
      ? ["  none found"]
      : params.payments.map(
          (p) =>
            `  ${p.createdAt.toISOString().slice(0, 16)} ${p.provider} ${p.status} ${p.amount} ${p.currency}: holder ${p.holderName ?? "unknown"}${p.card ? `, ${p.card}` : ""}${p.checks ? `, ${p.checks}` : ""}`,
        )),
    `Approve: vibe --hermes --thea api-unlock-decide --verificationId=${short} --decision=enums.decision.approve`,
    appeal
      ? `Reject (account stays limited, next appeal possible in 7 days): vibe --hermes --thea api-unlock-decide --verificationId=${short} --decision=enums.decision.reject [--rejectReason=enums.rejectReason.other]`
      : `Reject: vibe --hermes --thea api-unlock-decide --verificationId=${short} --decision=enums.decision.reject --rejectReason=enums.rejectReason.nameMismatch (or unreadable, notAnId, expired, other)`,
    params.document
      ? "Deciding deletes this mail from every folder of this mailbox. Do not forward it or save the attachments anywhere."
      : "Deciding deletes this mail from every folder of this mailbox.",
  ];
}

export async function sendReviewMail(
  params: ReviewMailParams,
  logger: EndpointLogger,
): Promise<{ ok: true; messageId: string } | { ok: false; message: string }> {
  const short = params.verificationId;
  const appeal = params.kind === ApiVerificationKind.APPEAL;
  const lines = buildReviewMailLines(params);
  const { EmailSendingRepository } =
    await import("@/messenger/providers/email/smtp-client/email-sending/repository");
  const { CampaignType } = await import("@/messenger/accounts/enum");
  const attachments = [
    ...(params.document
      ? [
          {
            filename: `id-${short}.${params.document.extension}`,
            content: params.document.bytes,
            contentType: params.document.mime,
          },
        ]
      : []),
    ...(params.selfie
      ? [
          {
            filename: `selfie-${short}.${params.selfie.extension}`,
            content: params.selfie.bytes,
            contentType: params.selfie.mime,
          },
        ]
      : []),
  ];
  const sent = await EmailSendingRepository.sendEmail(
    {
      jsx: createElement(
        "div",
        { style: { fontFamily: "sans-serif", lineHeight: "1.6" } },
        ...lines.map((line, index) =>
          createElement("p", { key: String(index) }, line),
        ),
      ),
      text: lines.join("\n\n"),
      subject: appeal
        ? `API unlock appeal ${short}`
        : `API unlock ID check ${short}`,
      toEmail: API_UNLOCK_REVIEW_RECIPIENT,
      toName: API_UNLOCK_REVIEW_RECIPIENT,
      locale: defaultLocale,
      campaignType: CampaignType.SYSTEM,
      skipRateLimitCheck: true,
      attachments,
    },
    logger,
    defaultLocale,
  );
  if (!sent.success) {
    return { ok: false, message: sent.message };
  }
  return { ok: true, messageId: sent.data.result.messageId };
}

/** Tells the user how their ID check or appeal was decided, in their locale. */
export async function sendDecisionMail(
  params: {
    email: string;
    name: string;
    locale: CountryLanguage;
    kind: typeof ApiVerificationKindValue;
    status:
      | typeof ApiVerificationStatus.APPROVED
      | typeof ApiVerificationStatus.REJECTED;
    reason: string | null;
    /** A document was part of it (and is deleted now). */
    hadDocument: boolean;
    /** Rejected appeals: when the next appeal is possible, formatted. */
    nextAppealAt: string | null;
    url: string;
  },
  t: ApiUnlockT,
  logger: EndpointLogger,
): Promise<void> {
  const approved = params.status === ApiVerificationStatus.APPROVED;
  const appeal = params.kind === ApiVerificationKind.APPEAL;
  const deleted = params.hadDocument ? [t("mail.deleted")] : [];
  const link = t("mail.link", { url: params.url });
  const lines = appeal
    ? approved
      ? [
          t("mail.appealApproved.greeting", { name: params.name }),
          t("mail.appealApproved.body"),
          ...deleted,
          link,
        ]
      : [
          t("mail.appealRejected.greeting", { name: params.name }),
          t("mail.appealRejected.body"),
          ...(params.reason
            ? [t("mail.appealRejected.reason", { reason: params.reason })]
            : []),
          t("mail.appealRejected.next", { date: params.nextAppealAt ?? "" }),
          ...deleted,
          link,
        ]
    : approved
      ? [
          t("mail.approved.greeting", { name: params.name }),
          t("mail.approved.body"),
          ...deleted,
          link,
        ]
      : [
          t("mail.rejected.greeting", { name: params.name }),
          t("mail.rejected.body", { reason: params.reason ?? "" }),
          t("mail.rejected.next"),
          ...deleted,
          link,
        ];
  const subject = appeal
    ? approved
      ? t("mail.appealApproved.subject")
      : t("mail.appealRejected.subject")
    : approved
      ? t("mail.approved.subject")
      : t("mail.rejected.subject");
  const { EmailSendingRepository } =
    await import("@/messenger/providers/email/smtp-client/email-sending/repository");
  const { CampaignType } = await import("@/messenger/accounts/enum");
  const sent = await EmailSendingRepository.sendEmail(
    {
      jsx: createElement(
        "div",
        { style: { fontFamily: "sans-serif", lineHeight: "1.6" } },
        ...lines.map((line, index) =>
          createElement("p", { key: String(index) }, line),
        ),
      ),
      text: lines.join("\n\n"),
      subject,
      toEmail: params.email,
      toName: params.name,
      locale: params.locale,
      campaignType: CampaignType.SYSTEM,
      skipRateLimitCheck: true,
    },
    logger,
    params.locale,
  );
  if (!sent.success) {
    logger.error("API unlock decision mail failed", { error: sent.message });
  }
}
