/**
 * API unlock rules (card fraud, 2026-12-04): pure decisions for every case,
 * then the real chain on the real DB: payment records -> status -> /v1 gate
 * (402 api_unlock_required at the daily cap) -> ID check upload -> admin
 * decision. Inference runs through a fake runner; review mails go to the
 * test mail sink; mailbox deletion is stubbed.
 */

import { eq, inArray } from "drizzle-orm";
import {
  createE2ECreditUser,
  type E2ECreditUser,
} from "next-vibe/agent/ai-stream/testing/e2e-credit-user";
import { getEnvAvailability } from "next-vibe/agent/env-availability";
import { isUncensoredContent } from "next-vibe/agent/models/uncensored-consent/constants";
import { rootlessToolExecutionContext } from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { db } from "next-vibe/database";
import type { JwtPrivatePayloadType } from "next-vibe/identity/auth/types";
import { createEndpointLogger } from "next-vibe/logger/server";
import { resolveTestAdminUser } from "next-vibe/tooling/testing/testing-suite/resolve-test-user";
import { sendTestRequest } from "next-vibe/tooling/testing/testing-suite/send-test-request";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { z } from "zod";

import { paymentRefunds, paymentTransactions } from "@/payment/db";
import {
  CheckoutMode,
  PaymentProvider,
  PaymentStatus,
  RefundStatus,
} from "@/payment/enum";

import { V1ChatCompletionsRepository } from "../../v1/chat/completions/repository";
import { scopedTranslation as v1ScopedTranslation } from "../../v1/i18n";
import type { InferenceRunner } from "../../v1/shared/inference";
import { listUserChatModels } from "../../v1/shared/models";
import { mockV1Providers } from "../../v1/test-providers";
import { ApiKeyAuth } from "../auth";
import apiKeysEndpoints from "../definition";
import { resetRateLimit } from "../keys";
import { recordKeySpend } from "../spend";
import appealEndpoints from "./appeal/definition";
import { apiUnlockCodes, apiUnlockVerifications } from "./db";
import unlockEndpoints from "./definition";
import {
  ApiUnlockHold,
  ApiUnlockSource,
  ApiVerificationDecision,
  ApiVerificationKind,
  ApiVerificationRejectReason,
  ApiVerificationStatus,
  IdDocumentType,
} from "./enum";
import { ApiUnlockRepository, decodeUpload, sniffUpload } from "./repository";
import { scopedTranslation } from "./i18n";
import { buildReviewMailLines } from "./review-mail";
import {
  type ApiUnlockFacts,
  createSelfieCode,
  decideApiUnlock,
  decideAppeal,
  isSelfieCodeLive,
  selfieCodeExpiresAt,
} from "./rules";
import {
  apiUnlockConfig,
  getApiUnlockStatus,
  getLiveSelfieCode,
  issueSelfieCode,
  resetApiUnlockCache,
} from "./status";

const DAY = 86_400_000;
const NOW = new Date("2026-12-04T12:00:00Z");
const CONFIG = {
  cardWaitDays: 7,
  lockedDailyCredits: 800,
  idCheckEnabled: true,
};

function facts(overrides: Partial<ApiUnlockFacts>): ApiUnlockFacts {
  return {
    isAdmin: false,
    firstCardPaymentAt: null,
    lastRefundOrDisputeAt: null,
    firstCardPaymentAfterRefundAt: null,
    latestVerification: null,
    hasRejectedVerification: false,
    trustedCredits: 0,
    apiSpentTotal: 0,
    apiSpentToday: 0,
    ...overrides,
  };
}

describe("unlock rules", () => {
  it("card, new account: locked until the waiting period ends, daily cap left", () => {
    const first = new Date(NOW.getTime() - 2 * DAY);
    const decision = decideApiUnlock(
      facts({ firstCardPaymentAt: first, apiSpentToday: 50 }),
      CONFIG,
      NOW,
    );
    expect(decision.unlocked).toBe(false);
    if (decision.unlocked) {
      return;
    }
    expect(decision.unlocksAt?.getTime()).toBe(first.getTime() + 7 * DAY);
    expect(decision.hold).toBeNull();
    expect(decision.dailyCapLeft).toBe(750);
    expect(decision.remainingToday).toBe(750);
  });

  it("card, old account (grandfathered): unlocked by the waiting period", () => {
    expect(
      decideApiUnlock(
        facts({ firstCardPaymentAt: new Date(NOW.getTime() - 30 * DAY) }),
        CONFIG,
        NOW,
      ),
    ).toEqual({ unlocked: true, source: ApiUnlockSource.WAITING_PERIOD });
  });

  it("crypto only or gifted only (no card payment): unlocked at once", () => {
    expect(
      decideApiUnlock(facts({ trustedCredits: 1000 }), CONFIG, NOW),
    ).toEqual({ unlocked: true, source: ApiUnlockSource.NO_CARD_PAYMENT });
  });

  it("card plus crypto/gifted credits: trusted credits stay usable in full", () => {
    const decision = decideApiUnlock(
      facts({
        firstCardPaymentAt: NOW,
        trustedCredits: 1000,
        apiSpentTotal: 300,
        apiSpentToday: 800,
      }),
      CONFIG,
      NOW,
    );
    expect(decision.unlocked).toBe(false);
    if (!decision.unlocked) {
      expect(decision.dailyCapLeft).toBe(0);
      expect(decision.trustedCreditsLeft).toBe(700);
      expect(decision.remainingToday).toBe(700);
    }
  });

  it("approved ID check: unlocked even right after the first card payment", () => {
    expect(
      decideApiUnlock(
        facts({
          firstCardPaymentAt: NOW,
          latestVerification: ApiVerificationStatus.APPROVED,
        }),
        CONFIG,
        NOW,
      ),
    ).toEqual({ unlocked: true, source: ApiUnlockSource.VERIFIED });
  });

  it("rejected ID check: the waiting period never unlocks the account", () => {
    const decision = decideApiUnlock(
      facts({
        firstCardPaymentAt: new Date(NOW.getTime() - 30 * DAY),
        latestVerification: ApiVerificationStatus.REJECTED,
        hasRejectedVerification: true,
      }),
      CONFIG,
      NOW,
    );
    expect(decision.unlocked).toBe(false);
    if (!decision.unlocked) {
      expect(decision.unlocksAt).toBeNull();
      expect(decision.hold).toBe(ApiUnlockHold.REJECTED_CHECK);
    }
  });

  it("a pending appeal after a rejection does not restart the waiting period", () => {
    const decision = decideApiUnlock(
      facts({
        firstCardPaymentAt: new Date(NOW.getTime() - 30 * DAY),
        latestVerification: ApiVerificationStatus.PENDING,
        hasRejectedVerification: true,
      }),
      CONFIG,
      NOW,
    );
    expect(decision.unlocked).toBe(false);
  });

  it("an approved appeal unlocks despite the earlier rejection", () => {
    expect(
      decideApiUnlock(
        facts({
          firstCardPaymentAt: NOW,
          latestVerification: ApiVerificationStatus.APPROVED,
          hasRejectedVerification: true,
        }),
        CONFIG,
        NOW,
      ),
    ).toEqual({ unlocked: true, source: ApiUnlockSource.VERIFIED });
  });

  it("refund or dispute: locked until the next card payment, no automatic unlock", () => {
    const decision = decideApiUnlock(
      facts({
        firstCardPaymentAt: new Date(NOW.getTime() - 30 * DAY),
        lastRefundOrDisputeAt: new Date(NOW.getTime() - 2 * DAY),
      }),
      CONFIG,
      NOW,
    );
    expect(decision.unlocked).toBe(false);
    if (!decision.unlocked) {
      expect(decision.unlocksAt).toBeNull();
      expect(decision.hold).toBe(ApiUnlockHold.AWAITING_CARD_PAYMENT);
      expect(decision.dailyCapLeft).toBe(800);
    }
  });

  it("a card payment after a refund starts a fresh waiting period", () => {
    const again = new Date(NOW.getTime() - DAY);
    const decision = decideApiUnlock(
      facts({
        firstCardPaymentAt: new Date(NOW.getTime() - 30 * DAY),
        lastRefundOrDisputeAt: new Date(NOW.getTime() - 2 * DAY),
        firstCardPaymentAfterRefundAt: again,
      }),
      CONFIG,
      NOW,
    );
    expect(decision.unlocked).toBe(false);
    if (!decision.unlocked) {
      expect(decision.unlocksAt?.getTime()).toBe(again.getTime() + 7 * DAY);
      expect(decision.hold).toBeNull();
    }
    expect(
      decideApiUnlock(
        facts({
          firstCardPaymentAt: new Date(NOW.getTime() - 30 * DAY),
          lastRefundOrDisputeAt: new Date(NOW.getTime() - 20 * DAY),
          firstCardPaymentAfterRefundAt: new Date(NOW.getTime() - 8 * DAY),
        }),
        CONFIG,
        NOW,
      ),
    ).toEqual({ unlocked: true, source: ApiUnlockSource.WAITING_PERIOD });
  });

  it("refund plus crypto credits: crypto stays usable on the API in full", () => {
    const decision = decideApiUnlock(
      facts({
        firstCardPaymentAt: new Date(NOW.getTime() - 30 * DAY),
        lastRefundOrDisputeAt: NOW,
        trustedCredits: 500,
      }),
      CONFIG,
      NOW,
    );
    expect(decision.unlocked).toBe(false);
    if (!decision.unlocked) {
      expect(decision.trustedCreditsLeft).toBe(500);
    }
  });

  it("an approved ID check unlocks after a refund too", () => {
    expect(
      decideApiUnlock(
        facts({
          firstCardPaymentAt: NOW,
          lastRefundOrDisputeAt: NOW,
          latestVerification: ApiVerificationStatus.APPROVED,
        }),
        CONFIG,
        NOW,
      ),
    ).toEqual({ unlocked: true, source: ApiUnlockSource.VERIFIED });
  });

  it("admins are never limited", () => {
    expect(
      decideApiUnlock(facts({ isAdmin: true, firstCardPaymentAt: NOW }), CONFIG, NOW),
    ).toEqual({ unlocked: true, source: ApiUnlockSource.ADMIN });
  });
});

describe("appeal rules", () => {
  const base = {
    unlocked: false,
    hasRejectedVerification: true,
    hasPending: false,
    lastAppealDecidedAt: null,
  };

  it("the first appeal is possible right after the rejection", () => {
    expect(decideAppeal(base, 7, NOW)).toEqual({ allowed: true });
  });

  it("no appeal without a rejection or when already unlocked", () => {
    expect(
      decideAppeal({ ...base, hasRejectedVerification: false }, 7, NOW),
    ).toEqual({ allowed: false, reason: "notRejected", availableAt: null });
    expect(decideAppeal({ ...base, unlocked: true }, 7, NOW)).toEqual({
      allowed: false,
      reason: "unlocked",
      availableAt: null,
    });
  });

  it("at most one open appeal", () => {
    expect(decideAppeal({ ...base, hasPending: true }, 7, NOW)).toEqual({
      allowed: false,
      reason: "pending",
      availableAt: null,
    });
  });

  it("a further appeal only 7 days after the last decision", () => {
    const decided = new Date(NOW.getTime() - 3 * DAY);
    expect(
      decideAppeal({ ...base, lastAppealDecidedAt: decided }, 7, NOW),
    ).toEqual({
      allowed: false,
      reason: "cooldown",
      availableAt: new Date(decided.getTime() + 7 * DAY),
    });
    expect(
      decideAppeal(
        { ...base, lastAppealDecidedAt: new Date(NOW.getTime() - 7 * DAY) },
        7,
        NOW,
      ),
    ).toEqual({ allowed: true });
  });
});

describe("selfie code", () => {
  it("is the prefix plus four digits, zero padded", () => {
    expect(createSelfieCode("UB-", () => 7)).toBe("UB-0007");
    expect(createSelfieCode("UB-", () => 4821)).toBe("UB-4821");
    for (let i = 0; i < 50; i++) {
      expect(
        createSelfieCode("UB-", (max) => Math.floor(Math.random() * max)),
      ).toMatch(/^UB-\d{4}$/);
    }
  });

  it("expires 24 hours after it was issued", () => {
    const expires = selfieCodeExpiresAt(NOW, 24);
    expect(expires.getTime()).toBe(NOW.getTime() + DAY);
    expect(isSelfieCodeLive(expires, new Date(expires.getTime() - 1))).toBe(
      true,
    );
    expect(isSelfieCodeLive(expires, expires)).toBe(false);
  });

  it("is in the review mail so the reviewer can compare it", () => {
    const lines = buildReviewMailLines({
      verificationId: "00000000-0000-0000-0000-000000000000",
      kind: ApiVerificationKind.ID_CHECK,
      userId: "00000000-0000-0000-0000-000000000001",
      email: "buyer@example.com",
      accountName: "Buyer",
      accountCreatedAt: NOW,
      documentType: IdDocumentType.PASSPORT,
      document: { bytes: Buffer.from("x"), mime: "image/png", extension: "png" },
      selfie: { bytes: Buffer.from("y"), mime: "image/png", extension: "png" },
      sameDocumentAccounts: 0,
      payments: [],
      appealMessage: null,
      lastRejectReason: null,
      selfieCode: "UB-4821",
    });
    expect(lines.some((line) => line.includes("UB-4821"))).toBe(true);
  });
});

describe("upload checks", () => {
  const png = Buffer.from(
    "89504e470d0a1a0a0000000d4948445200000001000000010806000000",
    "hex",
  );
  it("recognizes files by content, not by name", () => {
    expect(sniffUpload(png, true)?.mime).toBe("image/png");
    expect(sniffUpload(Buffer.from("%PDF-1.7 ..."), true)?.mime).toBe(
      "application/pdf",
    );
    expect(sniffUpload(Buffer.from("%PDF-1.7 ..."), false)).toBeNull();
    expect(sniffUpload(Buffer.from("<html>"), true)).toBeNull();
  });
  it("decodes base64 and data URLs, rejects empty input", () => {
    expect(decodeUpload(png.toString("base64"))?.equals(png)).toBe(true);
    expect(
      decodeUpload(`data:image/png;base64,${png.toString("base64")}`)?.equals(
        png,
      ),
    ).toBe(true);
    expect(decodeUpload("")).toBeNull();
  });
});

const logger = createEndpointLogger(false, defaultLocale);
const { t: v1T } = v1ScopedTranslation.scopedT(defaultLocale);
const { t } = scopedTranslation.scopedT(defaultLocale);
const errorBody = z.object({
  error: z.object({ code: z.string().nullable(), message: z.string() }),
});
const PNG_BASE64 =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGNgYGD4DwABBAEAwS2OUAAAAABJRU5ErkJggg==";

const fakeRunner: InferenceRunner = {
  generate: () =>
    Promise.resolve({
      text: "ok",
      toolCalls: [],
      parts: [{ type: "text", text: "ok" }],
      finishReason: "stop",
      usage: {
        inputTokens: 200,
        outputTokens: 20,
        cachedInputTokens: 0,
        reasoningTokens: 0,
      },
    }),
  async *stream() {
    yield { type: "text", text: "ok" };
    yield {
      type: "finish",
      finishReason: "stop",
      usage: {
        inputTokens: 200,
        outputTokens: 20,
        cachedInputTokens: 0,
        reasoningTokens: 0,
      },
    };
  },
};

async function complete(bearer: string, model: string): Promise<Response> {
  const body = { model, messages: [{ role: "user" as const, content: "hi" }] };
  const request = new Request(
    "http://localhost/api/en-US/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${bearer}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    },
  );
  const auth = await ApiKeyAuth.authenticateRequest(
    request,
    defaultLocale,
    logger,
  );
  if (!auth?.success || auth.data.isPublic) {
    throw new Error("key did not authenticate");
  }
  const out = await V1ChatCompletionsRepository.complete({
    data: body,
    user: auth.data,
    locale: defaultLocale,
    logger,
    request,
    t: v1T,
    toolExecutionContext: rootlessToolExecutionContext(),
    runner: fakeRunner,
  });
  return out.response;
}

describe("unlock chain on the real DB", () => {
  let cardNew: E2ECreditUser;
  let cardOld: E2ECreditUser;
  let crypto: E2ECreditUser;
  let rejected: E2ECreditUser;
  let refund: E2ECreditUser;
  let coded: E2ECreditUser;
  let modelId = "";
  const paymentIds: string[] = [];
  let restoreProviders: (() => void) | undefined;

  async function addPayment(
    user: JwtPrivatePayloadType,
    provider: (typeof PaymentProvider)[keyof typeof PaymentProvider],
    createdAt: Date,
  ): Promise<string> {
    const [row] = await db
      .insert(paymentTransactions)
      .values({
        userId: user.id,
        amount: "20.00",
        currency: "USD",
        status: PaymentStatus.SUCCEEDED,
        provider,
        mode: CheckoutMode.PAYMENT,
        createdAt,
        updatedAt: createdAt,
      })
      .returning({ id: paymentTransactions.id });
    if (row) {
      paymentIds.push(row.id);
    }
    resetApiUnlockCache(user.id);
    return row?.id ?? "";
  }

  async function createKey(user: JwtPrivatePayloadType): Promise<{
    id: string;
    key: string;
  }> {
    const res = await sendTestRequest({
      endpoint: apiKeysEndpoints.POST,
      data: { name: "unlock test" },
      user,
      toolExecutionContext: undefined,
    });
    expect(res.success, JSON.stringify(res)).toBe(true);
    return res.success
      ? { id: res.data.id, key: res.data.key }
      : { id: "", key: "" };
  }

  /** ID checks are switched off by default; these tests switch them on. */
  const idCheckOn = (): ReturnType<typeof apiUnlockConfig> => ({
    ...apiUnlockConfig(),
    idCheckEnabled: true,
  });

  async function submitIdCheck(
    user: JwtPrivatePayloadType,
    documentType: (typeof IdDocumentType)[keyof typeof IdDocumentType],
  ): ReturnType<typeof ApiUnlockRepository.submit> {
    // The page shows the code before the upload; tests issue it directly.
    await issueSelfieCode(user.id);
    return ApiUnlockRepository.submit(
      user,
      { documentType, document: PNG_BASE64, selfie: PNG_BASE64, consent: true, biometricConsent: true },
      logger,
      t,
      idCheckOn(),
    );
  }

  beforeAll(async () => {
    restoreProviders = mockV1Providers({ uncensoredAI: true });
    cardNew = await createE2ECreditUser("api-unlock-card-new", 2000);
    refund = await createE2ECreditUser("api-unlock-refund", 500);
    coded = await createE2ECreditUser("api-unlock-coded", 500);
    await addPayment(coded.user, PaymentProvider.WHOP, new Date());
    cardOld = await createE2ECreditUser("api-unlock-card-old", 500);
    crypto = await createE2ECreditUser("api-unlock-crypto", 500);
    rejected = await createE2ECreditUser("api-unlock-rejected", 500);
    await addPayment(cardNew.user, PaymentProvider.WHOP, new Date());
    await addPayment(
      cardOld.user,
      PaymentProvider.WHOP,
      new Date(Date.now() - 30 * DAY),
    );
    await addPayment(crypto.user, PaymentProvider.NOWPAYMENTS, new Date());
    await addPayment(rejected.user, PaymentProvider.WHOP, new Date());
    const models = listUserChatModels(cardNew.user, await getEnvAvailability());
    modelId = models.find((m) => !isUncensoredContent(m.content))?.id ?? "";
  }, 90_000);

  afterAll(async () => {
    restoreProviders?.();
    resetRateLimit();
    resetApiUnlockCache();
    if (paymentIds.length > 0) {
      await db
        .delete(paymentTransactions)
        .where(inArray(paymentTransactions.id, paymentIds));
    }
    await cardNew?.remove();
    await cardOld?.remove();
    await crypto?.remove();
    await rejected?.remove();
    await refund?.remove();
    await coded?.remove();
  }, 90_000);

  it("status: new card buyer is limited, old card buyer and crypto buyer are not", async () => {
    const fresh = await getApiUnlockStatus(cardNew.user);
    expect(fresh.unlocked).toBe(false);
    expect(fresh.source).toBe(ApiUnlockSource.LOCKED);
    expect(fresh.dailyCap).toBe(apiUnlockConfig().lockedDailyCredits);
    expect(fresh.unlocksAt).not.toBeNull();
    expect((await getApiUnlockStatus(cardOld.user)).source).toBe(
      ApiUnlockSource.WAITING_PERIOD,
    );
    expect((await getApiUnlockStatus(crypto.user)).source).toBe(
      ApiUnlockSource.NO_CARD_PAYMENT,
    );
  });

  it("the API keys list carries the unlock status", async () => {
    const list = await sendTestRequest({
      endpoint: apiKeysEndpoints.GET,
      user: cardNew.user,
      toolExecutionContext: undefined,
    });
    expect(list.success).toBe(true);
    if (list.success) {
      expect(list.data.apiUnlock.unlocked).toBe(false);
    }
  });

  it("a locked account answers 402 api_unlock_required at the daily cap, works below it", async () => {
    expect(modelId).not.toBe("");
    const { id, key } = await createKey(cardNew.user);
    expect((await complete(key, modelId)).status).toBe(200);
    await recordKeySpend(id, apiUnlockConfig().lockedDailyCredits, logger);
    const blocked = await complete(key, modelId);
    expect(blocked.status).toBe(402);
    const body = errorBody.parse(await blocked.json());
    expect(body.error.code).toBe("api_unlock_required");
    expect(body.error.message).toContain(
      `http://localhost/${defaultLocale}/user/api-keys`,
    );
  });

  it("ID check: upload, no duplicate while pending, approval unlocks the API", async () => {
    const sent = await submitIdCheck(cardNew.user, IdDocumentType.PASSPORT);
    expect(sent.success, JSON.stringify(sent)).toBe(true);
    if (!sent.success) {
      return;
    }
    expect(sent.data.verificationStatus).toBe(ApiVerificationStatus.PENDING);
    const [stored] = await db
      .select()
      .from(apiUnlockVerifications)
      .where(eq(apiUnlockVerifications.id, sent.data.verificationId));
    // Only the hash and the mail handle are stored, never the image.
    expect(stored?.documentSha256).toMatch(/^[0-9a-f]{64}$/);
    expect(stored?.reviewMailId).toBeTruthy();

    const again = await submitIdCheck(cardNew.user, IdDocumentType.PASSPORT);
    expect(again.success).toBe(false);

    const deleted: string[] = [];
    const decided = await ApiUnlockRepository.decide(
      await resolveTestAdminUser(),
      {
        verificationId: sent.data.verificationId,
        decision: ApiVerificationDecision.APPROVE,
      },
      logger,
      undefined,
      t,
      (messageId) => {
        deleted.push(messageId);
        return Promise.resolve(true);
      },
    );
    expect(decided.success).toBe(true);
    if (decided.success) {
      expect(decided.data.status).toBe(ApiVerificationStatus.APPROVED);
      expect(decided.data.documentDeleted).toBe(true);
    }
    expect(deleted).toEqual([stored?.reviewMailId]);
    const [after] = await db
      .select()
      .from(apiUnlockVerifications)
      .where(eq(apiUnlockVerifications.id, sent.data.verificationId));
    expect(after?.reviewMailId).toBeNull();
    expect(after?.documentDeletedAt).not.toBeNull();

    const status = await getApiUnlockStatus(cardNew.user);
    expect(status.source).toBe(ApiUnlockSource.VERIFIED);
    // The daily cap is spent, but a verified account is not limited.
    const keys = await sendTestRequest({
      endpoint: apiKeysEndpoints.POST,
      data: { name: "after approval" },
      user: cardNew.user,
      toolExecutionContext: undefined,
    });
    expect(keys.success).toBe(true);
    if (keys.success) {
      expect((await complete(keys.data.key, modelId)).status).toBe(200);
    }
  });

  it("an already unlocked account cannot send an ID check", async () => {
    const res = await submitIdCheck(cardOld.user, IdDocumentType.ID_CARD);
    expect(res.success).toBe(false);
  });

  it("a rejection keeps the account limited, without automatic unlock", async () => {
    const sent = await submitIdCheck(rejected.user, IdDocumentType.DRIVING_LICENCE);
    expect(sent.success, JSON.stringify(sent)).toBe(true);
    if (!sent.success) {
      return;
    }
    const noReason = await ApiUnlockRepository.decide(
      await resolveTestAdminUser(),
      {
        verificationId: sent.data.verificationId,
        decision: ApiVerificationDecision.REJECT,
      },
      logger,
      undefined,
      t,
      () => Promise.resolve(true),
    );
    expect(noReason.success).toBe(false);
    const decided = await ApiUnlockRepository.decide(
      await resolveTestAdminUser(),
      {
        verificationId: sent.data.verificationId,
        decision: ApiVerificationDecision.REJECT,
        rejectReason: ApiVerificationRejectReason.NAME_MISMATCH,
      },
      logger,
      undefined,
      t,
      () => Promise.resolve(true),
    );
    expect(decided.success).toBe(true);
    const status = await getApiUnlockStatus(rejected.user);
    expect(status.unlocked).toBe(false);
    expect(status.unlocksAt).toBeNull();
    expect(status.verification?.rejectReason).toBe(
      ApiVerificationRejectReason.NAME_MISMATCH,
    );
    // Deciding twice is refused.
    const twice = await ApiUnlockRepository.decide(
      await resolveTestAdminUser(),
      {
        verificationId: sent.data.verificationId,
        decision: ApiVerificationDecision.APPROVE,
      },
      logger,
      undefined,
      t,
      () => Promise.resolve(true),
    );
    expect(twice.success).toBe(false);
  });
  it("ID checks are off unless API_UNLOCK_ID_CHECK_ENABLED is set", async () => {
    const config = apiUnlockConfig();
    const status = await getApiUnlockStatus(cardNew.user);
    expect(status.idCheckEnabled).toBe(config.idCheckEnabled);
    if (config.idCheckEnabled) {
      return;
    }
    // Off: the upload is refused through the real route, nothing is stored.
    const res = await sendTestRequest({
      endpoint: unlockEndpoints.POST,
      data: {
        documentType: IdDocumentType.PASSPORT,
        document: PNG_BASE64,
        selfie: PNG_BASE64,
        consent: true,
        biometricConsent: true,
      },
      user: refund.user,
      toolExecutionContext: undefined,
    });
    expect(res.success).toBe(false);
    const rows = await db
      .select({ id: apiUnlockVerifications.id })
      .from(apiUnlockVerifications)
      .where(eq(apiUnlockVerifications.userId, refund.user.id));
    expect(rows).toHaveLength(0);
  });

  it("after a rejection: no new ID check, but one appeal at a time with a 7-day gap", async () => {
    // A new ID check is refused: the appeal is the only way back.
    const retry = await submitIdCheck(rejected.user, IdDocumentType.PASSPORT);
    expect(retry.success).toBe(false);

    const before = await getApiUnlockStatus(rejected.user);
    expect(before.hold).toBe(ApiUnlockHold.REJECTED_CHECK);
    expect(before.appealAllowed).toBe(true);

    // A document on an appeal needs the ID check switch.
    const withDocOff = await ApiUnlockRepository.appeal(
      rejected.user,
      {
        message: "Here is a sharper photo of my passport.",
        documentType: IdDocumentType.PASSPORT,
        document: PNG_BASE64,
        consent: true,
        biometricConsent: true,
      },
      logger,
      t,
      defaultLocale,
      { ...apiUnlockConfig(), idCheckEnabled: false },
    );
    expect(withDocOff.success).toBe(false);

    const first = await sendTestRequest({
      endpoint: appealEndpoints.POST,
      data: {
        message: "The card belongs to my partner, we share this account.",
      },
      user: rejected.user,
      toolExecutionContext: undefined,
    });
    expect(first.success, JSON.stringify(first)).toBe(true);
    if (!first.success) {
      return;
    }
    const [stored] = await db
      .select()
      .from(apiUnlockVerifications)
      .where(eq(apiUnlockVerifications.id, first.data.verificationId));
    expect(stored?.kind).toBe(ApiVerificationKind.APPEAL);
    expect(stored?.documentSha256).toBeNull();
    expect(stored?.reviewMailId).toBeTruthy();

    // It shows up in the admin review list with the message.
    const list = await ApiUnlockRepository.listPending(logger, t);
    expect(list.success).toBe(true);
    if (list.success) {
      const item = list.data.pending.find(
        (row) => row.id === first.data.verificationId,
      );
      expect(item?.kind).toBe(ApiVerificationKind.APPEAL);
      expect(item?.message).toContain("partner");
    }

    // At most one open appeal.
    const second = await ApiUnlockRepository.appeal(
      rejected.user,
      { message: "Any news on my request?" },
      logger,
      t,
      defaultLocale,
    );
    expect(second.success).toBe(false);
    expect((await getApiUnlockStatus(rejected.user)).unlocked).toBe(false);

    // Rejecting an appeal needs no reason and keeps the account limited.
    const rejectedAppeal = await ApiUnlockRepository.decide(
      await resolveTestAdminUser(),
      {
        verificationId: first.data.verificationId,
        decision: ApiVerificationDecision.REJECT,
      },
      logger,
      undefined,
      t,
      () => Promise.resolve(true),
    );
    expect(rejectedAppeal.success, JSON.stringify(rejectedAppeal)).toBe(true);
    const afterReject = await getApiUnlockStatus(rejected.user);
    expect(afterReject.unlocked).toBe(false);
    expect(afterReject.unlocksAt).toBeNull();
    expect(afterReject.appealAllowed).toBe(false);
    expect(afterReject.appealAvailableAt).not.toBeNull();

    // A second appeal only 7 days after the last decision.
    const tooSoon = await ApiUnlockRepository.appeal(
      rejected.user,
      { message: "Please look again, I can explain the card." },
      logger,
      t,
      defaultLocale,
    );
    expect(tooSoon.success).toBe(false);
    await db
      .update(apiUnlockVerifications)
      .set({ decidedAt: new Date(Date.now() - 8 * DAY) })
      .where(eq(apiUnlockVerifications.id, first.data.verificationId));
    const later = await ApiUnlockRepository.appeal(
      rejected.user,
      { message: "Please look again, I can explain the card." },
      logger,
      t,
      defaultLocale,
    );
    expect(later.success, JSON.stringify(later)).toBe(true);
    if (!later.success) {
      return;
    }

    // An approved appeal unlocks the API.
    const approved = await ApiUnlockRepository.decide(
      await resolveTestAdminUser(),
      {
        verificationId: later.data.verificationId,
        decision: ApiVerificationDecision.APPROVE,
      },
      logger,
      undefined,
      t,
      () => Promise.resolve(true),
    );
    expect(approved.success).toBe(true);
    const unlocked = await getApiUnlockStatus(rejected.user);
    expect(unlocked.unlocked).toBe(true);
    expect(unlocked.source).toBe(ApiUnlockSource.VERIFIED);
    expect(unlocked.verification?.kind).toBe(ApiVerificationKind.APPEAL);
  });

  it("a refund locks until the next card payment, which starts a fresh wait", async () => {
    const oldPayment = await addPayment(
      refund.user,
      PaymentProvider.WHOP,
      new Date(Date.now() - 30 * DAY),
    );
    expect((await getApiUnlockStatus(refund.user)).source).toBe(
      ApiUnlockSource.WAITING_PERIOD,
    );
    await db.insert(paymentRefunds).values({
      userId: refund.user.id,
      transactionId: oldPayment,
      providerRefundId: `re_test_${oldPayment}`,
      amount: "20.00",
      currency: "USD",
      status: RefundStatus.SUCCEEDED,
      createdAt: new Date(Date.now() - 20 * DAY),
    });
    resetApiUnlockCache(refund.user.id);
    const refunded = await getApiUnlockStatus(refund.user);
    expect(refunded.unlocked).toBe(false);
    expect(refunded.hold).toBe(ApiUnlockHold.AWAITING_CARD_PAYMENT);
    expect(refunded.unlocksAt).toBeNull();
    // Not a permanent block: no appeal, the next purchase is the way back.
    expect(refunded.appealAllowed).toBe(false);

    const newPayment = await addPayment(
      refund.user,
      PaymentProvider.WHOP,
      new Date(Date.now() - DAY),
    );
    const fresh = await getApiUnlockStatus(refund.user);
    expect(fresh.unlocked).toBe(false);
    expect(fresh.hold).toBeNull();
    expect(fresh.unlocksAt).not.toBeNull();
    const expected =
      Date.now() - DAY + apiUnlockConfig().cardWaitDays * DAY;
    expect(
      Math.abs((fresh.unlocksAt ? new Date(fresh.unlocksAt).getTime() : 0) - expected),
    ).toBeLessThan(60_000);

    await db
      .update(paymentTransactions)
      .set({ createdAt: new Date(Date.now() - 8 * DAY) })
      .where(eq(paymentTransactions.id, newPayment));
    expect((await getApiUnlockStatus(refund.user)).source).toBe(
      ApiUnlockSource.WAITING_PERIOD,
    );
  });
  it("selfie code: both photos required, expired codes refused, the code goes onto the check", async () => {
    const config = idCheckOn();
    const noSelfie = await ApiUnlockRepository.submit(
      coded.user,
      {
        documentType: IdDocumentType.PASSPORT,
        document: PNG_BASE64,
        selfie: "",
        consent: true,
        biometricConsent: true,
      },
      logger,
      t,
      config,
    );
    expect(noSelfie.success).toBe(false);

    const issued = await issueSelfieCode(coded.user.id);
    expect(issued.code).toMatch(/^UB-\d{4}$/);
    expect(issued.expiresAt.getTime()).toBeGreaterThan(
      Date.now() + 23 * 3_600_000,
    );
    // Asking again within the validity returns the same code.
    expect((await issueSelfieCode(coded.user.id)).code).toBe(issued.code);

    // Expired: refused, and the next lookup issues a fresh valid code.
    await db
      .update(apiUnlockCodes)
      .set({ expiresAt: new Date(Date.now() - 1000) })
      .where(eq(apiUnlockCodes.userId, coded.user.id));
    expect(await getLiveSelfieCode(coded.user.id)).toBeNull();
    const expired = await ApiUnlockRepository.submit(
      coded.user,
      {
        documentType: IdDocumentType.PASSPORT,
        document: PNG_BASE64,
        selfie: PNG_BASE64,
        consent: true,
        biometricConsent: true,
      },
      logger,
      t,
      config,
    );
    expect(expired.success).toBe(false);
    if (!expired.success) {
      expect(expired.message).toBe(t("submit.errors.codeExpired"));
    }

    const fresh = await issueSelfieCode(coded.user.id);
    expect(fresh.expiresAt.getTime()).toBeGreaterThan(Date.now());
    const sent = await ApiUnlockRepository.submit(
      coded.user,
      {
        documentType: IdDocumentType.PASSPORT,
        document: PNG_BASE64,
        selfie: PNG_BASE64,
        consent: true,
        biometricConsent: true,
      },
      logger,
      t,
      config,
    );
    expect(sent.success, JSON.stringify(sent)).toBe(true);
    if (!sent.success) {
      return;
    }
    const [row] = await db
      .select()
      .from(apiUnlockVerifications)
      .where(eq(apiUnlockVerifications.id, sent.data.verificationId));
    expect(row?.selfieCode).toBe(fresh.code);
    expect(row?.hasSelfie).toBe(true);
    // Used up: the next attempt gets a new code.
    expect(await getLiveSelfieCode(coded.user.id)).toBeNull();
    const list = await ApiUnlockRepository.listPending(logger, t);
    if (list.success) {
      expect(
        list.data.pending.find((item) => item.id === sent.data.verificationId)
          ?.selfieCode,
      ).toBe(fresh.code);
    }
  });
});
