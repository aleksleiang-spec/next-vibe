/**
 * ID check consents (Max 2026-12-04): our AI assistant reviews the document
 * and decides automatically, so the upload needs two explicit consents (AI
 * review + automated decision, face comparison). Without either one the
 * server refuses the upload and stores nothing; with both it stores the
 * consent version and timestamps on the verification row. The same holds for
 * a document sent along with an appeal.
 */

import { eq } from "drizzle-orm";
import {
  createE2ECreditUser,
  type E2ECreditUser,
} from "next-vibe/agent/ai-stream/testing/e2e-credit-user";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { ErrorResponseTypes } from "next-vibe/core/route/response.schema";
import { db } from "next-vibe/database";
import { createEndpointLogger } from "next-vibe/logger/server";
import { resolveTestAdminUser } from "next-vibe/tooling/testing/testing-suite/resolve-test-user";
import { sendTestRequest } from "next-vibe/tooling/testing/testing-suite/send-test-request";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { paymentTransactions } from "@/payment/db";
import {
  CheckoutMode,
  PaymentProvider,
  PaymentStatus,
} from "@/payment/enum";

import {
  API_ID_CHECK_PRIVACY_PATH,
  API_UNLOCK_CONSENT_VERSION,
  missingIdCheckConsent,
} from "./consent";
import { apiUnlockVerifications } from "./db";
import unlockEndpoints from "./definition";
import {
  ApiVerificationDecision,
  ApiVerificationKind,
  ApiVerificationRejectReason,
  ApiVerificationStatus,
  IdDocumentType,
} from "./enum";
import { scopedTranslation } from "./i18n";
import { ApiUnlockRepository } from "./repository";
import {
  apiUnlockConfig,
  issueSelfieCode,
  resetApiUnlockCache,
} from "./status";

const logger = createEndpointLogger(false, defaultLocale);
const { t } = scopedTranslation.scopedT(defaultLocale);
const PNG_BASE64 =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGNgYGD4DwABBAEAwS2OUAAAAABJRU5ErkJggg==";

describe("required consents", () => {
  it("both consents given: nothing missing", () => {
    expect(
      missingIdCheckConsent({ consent: true, biometricConsent: true }),
    ).toBeNull();
  });

  it("no AI review consent: refused, whatever the face consent says", () => {
    expect(
      missingIdCheckConsent({ consent: false, biometricConsent: true }),
    ).toBe("submit.fields.consent.validation.required");
    expect(
      missingIdCheckConsent({ consent: undefined, biometricConsent: true }),
    ).toBe("submit.fields.consent.validation.required");
  });

  it("no face comparison consent: refused (the selfie is always part of the check)", () => {
    expect(
      missingIdCheckConsent({ consent: true, biometricConsent: false }),
    ).toBe("submit.fields.biometricConsent.validation.required");
    expect(
      missingIdCheckConsent({ consent: true, biometricConsent: undefined }),
    ).toBe("submit.fields.biometricConsent.validation.required");
  });

  it("the consent text links to the privacy policy section", () => {
    expect(API_ID_CHECK_PRIVACY_PATH).toBe(
      "story/privacy-policy#api-id-check",
    );
  });
});

describe("consent enforcement on the real DB", () => {
  let buyer: E2ECreditUser;
  let paymentId: string | undefined;
  const idCheckOn = (): ReturnType<typeof apiUnlockConfig> => ({
    ...apiUnlockConfig(),
    idCheckEnabled: true,
  });

  async function rowsOf(userId: string): Promise<
    (typeof apiUnlockVerifications.$inferSelect)[]
  > {
    return await db
      .select()
      .from(apiUnlockVerifications)
      .where(eq(apiUnlockVerifications.userId, userId));
  }

  beforeAll(async () => {
    buyer = await createE2ECreditUser("api-unlock-consent", 500);
    // A fresh card payment: the account is limited, so an ID check is allowed.
    const now = new Date();
    const [row] = await db
      .insert(paymentTransactions)
      .values({
        userId: buyer.user.id,
        amount: "20.00",
        currency: "USD",
        status: PaymentStatus.SUCCEEDED,
        provider: PaymentProvider.WHOP,
        mode: CheckoutMode.PAYMENT,
        createdAt: now,
        updatedAt: now,
      })
      .returning({ id: paymentTransactions.id });
    paymentId = row?.id;
    resetApiUnlockCache(buyer.user.id);
  }, 90_000);

  afterAll(async () => {
    resetApiUnlockCache();
    if (paymentId) {
      await db
        .delete(paymentTransactions)
        .where(eq(paymentTransactions.id, paymentId));
    }
    // Deleting the user cascades to its verification rows.
    await buyer?.remove();
  }, 90_000);

  it("the route refuses an upload without the AI review consent", async () => {
    const res = await sendTestRequest({
      endpoint: unlockEndpoints.POST,
      data: {
        documentType: IdDocumentType.PASSPORT,
        document: PNG_BASE64,
        selfie: PNG_BASE64,
        consent: false,
        biometricConsent: true,
      },
      user: buyer.user,
      toolExecutionContext: undefined,
    });
    expect(res.success).toBe(false);
    if (!res.success) {
      expect(res.errorType).toEqual(ErrorResponseTypes.VALIDATION_ERROR);
    }
    expect(await rowsOf(buyer.user.id)).toHaveLength(0);
  });

  it("the route refuses an upload without the face comparison consent", async () => {
    const res = await sendTestRequest({
      endpoint: unlockEndpoints.POST,
      data: {
        documentType: IdDocumentType.PASSPORT,
        document: PNG_BASE64,
        selfie: PNG_BASE64,
        consent: true,
        biometricConsent: false,
      },
      user: buyer.user,
      toolExecutionContext: undefined,
    });
    expect(res.success).toBe(false);
    if (!res.success) {
      expect(res.errorType).toEqual(ErrorResponseTypes.VALIDATION_ERROR);
    }
    expect(await rowsOf(buyer.user.id)).toHaveLength(0);
  });

  it("the repository refuses too when a caller skips the schema", async () => {
    await issueSelfieCode(buyer.user.id);
    const res = await ApiUnlockRepository.submit(
      buyer.user,
      {
        documentType: IdDocumentType.PASSPORT,
        document: PNG_BASE64,
        selfie: PNG_BASE64,
        consent: true,
        biometricConsent: false,
      },
      logger,
      t,
      idCheckOn(),
    );
    expect(res.success).toBe(false);
    if (!res.success) {
      expect(res.errorType).toEqual(ErrorResponseTypes.VALIDATION_ERROR);
      expect(res.message).toBe(
        t("submit.fields.biometricConsent.validation.required"),
      );
    }
    expect(await rowsOf(buyer.user.id)).toHaveLength(0);
  });

  it("with both consents: accepted, consent version and timestamps stored", async () => {
    const before = Date.now();
    await issueSelfieCode(buyer.user.id);
    const res = await ApiUnlockRepository.submit(
      buyer.user,
      {
        documentType: IdDocumentType.PASSPORT,
        document: PNG_BASE64,
        selfie: PNG_BASE64,
        consent: true,
        biometricConsent: true,
      },
      logger,
      t,
      idCheckOn(),
    );
    expect(res.success, JSON.stringify(res)).toBe(true);
    const rows = await rowsOf(buyer.user.id);
    expect(rows).toHaveLength(1);
    const [stored] = rows;
    expect(stored?.consentVersion).toBe(API_UNLOCK_CONSENT_VERSION);
    expect(stored?.consentedAt?.getTime()).toBeGreaterThanOrEqual(
      before - 1000,
    );
    expect(stored?.biometricConsentedAt?.getTime()).toBe(
      stored?.consentedAt?.getTime(),
    );
  });

  it("an appeal with a document needs both consents and records them", async () => {
    const [check] = await rowsOf(buyer.user.id);
    expect(check).toBeDefined();
    if (!check) {
      return;
    }
    const rejected = await ApiUnlockRepository.decide(
      await resolveTestAdminUser(),
      {
        verificationId: check.id,
        decision: ApiVerificationDecision.REJECT,
        rejectReason: ApiVerificationRejectReason.NAME_MISMATCH,
      },
      logger,
      undefined,
      t,
      () => Promise.resolve(true),
    );
    expect(rejected.success, JSON.stringify(rejected)).toBe(true);

    await issueSelfieCode(buyer.user.id);
    const appealData = {
      message: "The card belongs to my partner, here is my passport.",
      documentType: IdDocumentType.PASSPORT,
      document: PNG_BASE64,
      selfie: PNG_BASE64,
      consent: true,
    };
    const refused = await ApiUnlockRepository.appeal(
      buyer.user,
      { ...appealData, biometricConsent: false },
      logger,
      t,
      defaultLocale,
      idCheckOn(),
    );
    expect(refused.success).toBe(false);
    if (!refused.success) {
      expect(refused.message).toBe(
        t("submit.fields.biometricConsent.validation.required"),
      );
    }

    const sent = await ApiUnlockRepository.appeal(
      buyer.user,
      { ...appealData, biometricConsent: true },
      logger,
      t,
      defaultLocale,
      idCheckOn(),
    );
    expect(sent.success, JSON.stringify(sent)).toBe(true);
    const appeal = (await rowsOf(buyer.user.id)).find(
      (row) => row.kind === ApiVerificationKind.APPEAL,
    );
    expect(appeal?.status).toBe(ApiVerificationStatus.PENDING);
    expect(appeal?.consentVersion).toBe(API_UNLOCK_CONSENT_VERSION);
    expect(appeal?.biometricConsentedAt).not.toBeNull();
  });
});
