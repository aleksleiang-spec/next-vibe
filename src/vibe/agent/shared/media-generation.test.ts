/**
 * Reference media for third-party generation providers: own storage files go
 * out as data URIs (providers have no session), browser data URIs pass
 * through, and nothing is ever rebased onto our origin (prod 2026-11-16:
 * "https://unbottled.aidata:image/jpeg;base64,...").
 */

import { describe, expect, it, spyOn } from "bun:test";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";

import {
  CREDIT_VALUE_USD,
  STANDARD_MARKUP_PERCENTAGE,
} from "@/products/constants";

const JPEG_DATA_URI = "data:image/jpeg;base64,/9j/4AAQSkZJRg==";

it("records a local media wallet refusal before generation and accepts the exact price", async () => {
  const { coreEnv } = await import("next-vibe/core/env");
  const { fail, success, ErrorResponseTypes } =
    await import("next-vibe/core/route/response.schema");
  const { OperationalOutcome } =
    await import("next-vibe/logger/operational-outcomes");
  const { hasReportedHttpRefusal, setHttpSecurityContext } =
    await import("next-vibe/logger/security-event");
  const { createEndpointLogger } = await import("next-vibe/logger/server");
  const { NextRequest } = await import("next-vibe/ui/lib/request");
  const { CreditRepository } = await import("@/credits/repository");
  const spending = await import("@/credits/anti-farming/spending");
  const { ImageGenModelId } = await import("../image-generation/models");
  const { checkMediaBalance } = await import("./media-generation");
  const { scopedTranslation } = await import("@/credits/public-cap/i18n");
  const { t } = scopedTranslation.scopedT("en-GLOBAL");
  const logger = createEndpointLogger(false, "en-GLOBAL");
  const info = spyOn(logger, "info").mockImplementation(() => undefined);
  const warn = spyOn(logger, "warn").mockImplementation(() => undefined);
  const freeBalance = {
    total: 0.5,
    free: 0.5,
    permanent: 0,
    expiring: 0,
    earned: 0,
    capacity: 7,
    expiresAt: null,
  };
  const wallet = spyOn(CreditRepository, "getBalance").mockResolvedValue(
    success(freeBalance),
  );
  const eligible = spyOn(spending, "protectedBalance").mockResolvedValue(
    success(0.5),
  );
  const cap = spyOn(
    CreditRepository,
    "checkFeatureFreeTierCap",
  ).mockResolvedValue(success());
  const user = {
    isPublic: true as const,
    leadId: "11111111-1111-4111-8111-111111111111",
    roles: [UserPermissionRole.PUBLIC],
  };
  try {
    const refused = await checkMediaBalance(
      user,
      0.7,
      "en-GLOBAL",
      logger,
      ImageGenModelId.FLUX_PRO,
    );
    expect(refused).toMatchObject({
      success: false,
      errorType: ErrorResponseTypes.PAYMENT_REQUIRED,
    });
    expect(!refused.success && hasReportedHttpRefusal(refused)).toBe(false);
    expect(info).toHaveBeenCalledWith(
      OperationalOutcome.MEDIA_WALLET_BELOW_ESTIMATE,
      {
        refusalDetail: {
          model: ImageGenModelId.FLUX_PRO,
          publicCaller: true,
          balanceCredits: 0.5,
          eligibleCredits: 0.5,
          freeCredits: 0.5,
          permanentCredits: 0,
          expiringCredits: 0,
          earnedCredits: 0,
          requiredCredits: 0.7,
          stage: "before-provider-request",
        },
      },
    );
    expect(warn).not.toHaveBeenCalled();
    expect(cap).not.toHaveBeenCalled();

    const studioLogger = createEndpointLogger(false, "en-GLOBAL");
    const studioInfo = spyOn(studioLogger, "info").mockImplementation(
      () => undefined,
    );
    const studioRequest = new NextRequest(
      new URL(
        "/api/en-GLOBAL/vibe/agent/image-generation",
        coreEnv.NEXT_PUBLIC_APP_URL,
      ),
      {
        method: "POST",
        headers: { "sec-fetch-site": "same-origin" },
      },
    );
    setHttpSecurityContext(
      studioLogger,
      studioRequest.headers,
      undefined,
      studioRequest,
    );
    const studioRefused = await checkMediaBalance(
      user,
      0.7,
      "en-GLOBAL",
      studioLogger,
      ImageGenModelId.FLUX_PRO,
    );
    expect(!studioRefused.success && hasReportedHttpRefusal(studioRefused)).toBe(
      true,
    );
    expect(studioInfo).toHaveBeenCalledWith(
      OperationalOutcome.MEDIA_WALLET_BELOW_ESTIMATE,
      expect.objectContaining({
        refusalDetail: expect.objectContaining({
          model: ImageGenModelId.FLUX_PRO,
        }),
      }),
    );
    studioInfo.mockRestore();

    const granted = await checkMediaBalance(
      user,
      0.5,
      "en-GLOBAL",
      logger,
      ImageGenModelId.FLUX_PRO,
    );
    expect(granted.success).toBe(true);
    expect(info).toHaveBeenCalledTimes(1);
    expect(warn).not.toHaveBeenCalled();
    expect(cap).toHaveBeenCalledTimes(1);
    const exhausted = fail({
      message: t("repository.capExceeded"),
      errorType: ErrorResponseTypes.PAYMENT_REQUIRED,
      allowance: {
        scope: "pool",
        remaining: 0,
        resetsAt: "2026-12-02T00:00:00.000Z",
      },
    });
    cap.mockResolvedValueOnce(exhausted);
    expect(
      await checkMediaBalance(
        user,
        0.5,
        "en-GLOBAL",
        logger,
        ImageGenModelId.FLUX_PRO,
      ),
    ).toEqual(exhausted);
    wallet.mockResolvedValueOnce(
      success({ ...freeBalance, free: 0, permanent: 0.5 }),
    );
    expect(
      await checkMediaBalance(
        user,
        0.5,
        "en-GLOBAL",
        logger,
        ImageGenModelId.FLUX_PRO,
      ),
    ).toMatchObject({ success: true });
    expect(cap).toHaveBeenCalledTimes(2);
  } finally {
    cap.mockRestore();
    eligible.mockRestore();
    wallet.mockRestore();
    info.mockRestore();
    warn.mockRestore();
  }
});

describe("parseBase64DataUri", () => {
  it("splits mime type and payload", async () => {
    const { parseBase64DataUri } = await import("./media-generation");
    expect(parseBase64DataUri(JPEG_DATA_URI)).toEqual({
      mimeType: "image/jpeg",
      base64: "/9j/4AAQSkZJRg==",
    });
    expect(
      parseBase64DataUri("data:image/png;name=a.png;base64,iVBORw0KGgo="),
    ).toEqual({ mimeType: "image/png", base64: "iVBORw0KGgo=" });
  });

  it("rejects non-base64 data URIs and URLs", async () => {
    const { parseBase64DataUri } = await import("./media-generation");
    expect(parseBase64DataUri("data:text/plain,hello")).toBeNull();
    expect(parseBase64DataUri("https://example.com/a.png")).toBeNull();
    expect(
      parseBase64DataUri(
        "/api/en-GLOBAL/vibe/agent/chat/threads/files/t1/f1.png",
      ),
    ).toBeNull();
  });
});

describe("resolveMediaReference (no storage access)", () => {
  it("passes data URIs and public URLs through, drops the rest", async () => {
    const { resolveMediaReference } = await import("./media-generation");
    const { createEndpointLogger } = await import("next-vibe/logger/server");
    const logger = createEndpointLogger(false, "en-GLOBAL");
    const user = {
      isPublic: true as const,
      leadId: "11111111-1111-4111-8111-111111111111",
      roles: [UserPermissionRole.PUBLIC],
    };

    expect(
      await resolveMediaReference(JPEG_DATA_URI, user, logger, "en-GLOBAL"),
    ).toBe(JPEG_DATA_URI);
    expect(
      await resolveMediaReference(
        "https://cdn.example.com/a.png",
        user,
        logger,
        "en-GLOBAL",
      ),
    ).toBe("https://cdn.example.com/a.png");
    expect(
      await resolveMediaReference(
        "data:text/plain,hello",
        user,
        logger,
        "en-GLOBAL",
      ),
    ).toBeNull();
    expect(
      await resolveMediaReference(
        "/not/storage.png",
        user,
        logger,
        "en-GLOBAL",
      ),
    ).toBeNull();
  });
});

describe("resolveMediaReference (Cortex upload paths)", () => {
  it("swaps a Cortex upload path, bare or with our origin, for the stored file", async () => {
    const { mock } = await import("bun:test");
    const calls: string[] = [];
    const userId = "22222222-2222-4222-8222-222222222222";
    void mock.module("../cortex/mounts/uploads", () => ({
      resolveUploadAttachmentUrl: (
        ownerId: string,
        path: string,
      ): string | null => {
        expect(ownerId).toBe(userId);
        calls.push(path);
        return path.endsWith("-png.md")
          ? "https://cdn.example.com/stored.png"
          : null;
      },
    }));
    const { resolveMediaReference } = await import("./media-generation");
    const { createEndpointLogger } = await import("next-vibe/logger/server");
    const logger = createEndpointLogger(false, "en-GLOBAL");
    const user = {
      isPublic: false as const,
      id: userId,
      leadId: "11111111-1111-4111-8111-111111111111",
      roles: [UserPermissionRole.CUSTOMER],
    };
    // Prod 2026-11-25: image-to-image got this exact shape and 404ed.
    const prodShape =
      "https://unbottled.ai/uploads/images/zdj-cie-08291f9b-2020-4314-bf35-449c4213eaa1/remote-db0c7f6a-b04a-48ec-b7e0-82d04c5f5528-1-png.md";
    expect(
      await resolveMediaReference(prodShape, user, logger, "en-GLOBAL"),
    ).toBe("https://cdn.example.com/stored.png");
    expect(
      await resolveMediaReference(
        "/uploads/images/t-08291f9b-2020-4314-bf35-449c4213eaa1/a-png.md",
        user,
        logger,
        "en-GLOBAL",
      ),
    ).toBe("https://cdn.example.com/stored.png");
    // Unknown upload: the original URL is kept (provider reports the failure).
    expect(
      await resolveMediaReference(
        "https://cdn.example.com/uploads/other.png",
        user,
        logger,
        "en-GLOBAL",
      ),
    ).toBe("https://cdn.example.com/uploads/other.png");
    expect(calls).toHaveLength(3);
  });
});

describe("resolveMediaReference (own thread files)", () => {
  it("reads a relative thread-file URL with the caller's permissions and inlines the bytes", async () => {
    // Prod 2026-11-30: execute-tool passed describe_image this root-relative
    // form (cortex /uploads sidecars and generate_image results return it).
    const { ChatFileRepository } =
      await import("../chat/threads/files/[threadId]/[filename]/repository");
    const { resolveMediaReference } = await import("./media-generation");
    const { createEndpointLogger } = await import("next-vibe/logger/server");
    const logger = createEndpointLogger(false, "en-GLOBAL");
    const threadId = "33333333-3333-4333-8333-333333333333";
    const fileId = "44444444-4444-4444-8444-444444444444";
    const user = {
      isPublic: false as const,
      id: "22222222-2222-4222-8222-222222222222",
      leadId: "11111111-1111-4111-8111-111111111111",
      roles: [UserPermissionRole.CUSTOMER],
    };
    const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const getFile = spyOn(ChatFileRepository, "getFile").mockImplementation(
      async (ref) =>
        ref.filename === `${fileId}.png`
          ? { buffer: png, contentType: "application/octet-stream" }
          : { buffer: Buffer.alloc(0), contentType: "text/plain" },
    );
    try {
      const relative = `/api/en-GLOBAL/vibe/agent/chat/threads/files/${threadId}/${fileId}.png`;
      const resolved = await resolveMediaReference(
        relative,
        user,
        logger,
        "en-GLOBAL",
      );
      // Generic stored type falls back to the extension's mime type.
      expect(resolved).toBe(`data:image/png;base64,${png.toString("base64")}`);
      expect(getFile).toHaveBeenCalledTimes(1);
      const [ref, caller] = getFile.mock.calls[0] ?? [];
      expect(ref).toEqual({ threadId, filename: `${fileId}.png` });
      // The file route's own permission check runs for THIS user.
      expect(caller).toBe(user);

      // Same file under our origin or a legacy route resolves the same way.
      expect(
        await resolveMediaReference(
          `https://unbottled.ai/api/de-DE/agent/chat/threads/files/${threadId}/${fileId}.png`,
          user,
          logger,
          "en-GLOBAL",
        ),
      ).toBe(resolved);

      // A file the caller may not read (empty buffer) resolves to null, never
      // to the URL a provider could not fetch anyway.
      expect(
        await resolveMediaReference(
          `/api/en-GLOBAL/vibe/agent/chat/threads/files/${threadId}/other.png`,
          user,
          logger,
          "en-GLOBAL",
        ),
      ).toBeNull();
    } finally {
      getFile.mockRestore();
    }
  });
});

describe("media credit holds", () => {
  it("reserves quoted credits before dispatch, refuses when held by concurrent work, and releases on failure", async () => {
    const { success, ErrorResponseTypes } =
      await import("next-vibe/core/route/response.schema");
    const { createEndpointLogger } = await import("next-vibe/logger/server");
    const { CreditRepository } = await import("@/credits/repository");
    const spending = await import("@/credits/anti-farming/spending");
    const { VideoGenModelId } = await import("../video-generation/models");
    const { ApiProvider } = await import("../models/models");
    const { checkMediaBalance, deductMediaCredits } =
      await import("./media-generation");
    const logger = createEndpointLogger(false, "en-GLOBAL");
    const info = spyOn(logger, "info").mockImplementation(() => undefined);
    const wallet = spyOn(CreditRepository, "getBalance").mockResolvedValue(
      success({
        total: 40,
        free: 0,
        permanent: 40,
        expiring: 0,
        earned: 0,
        capacity: 7,
        expiresAt: null,
      }),
    );
    const eligible = spyOn(spending, "protectedBalance").mockResolvedValue(
      success(40),
    );
    const reserve = spyOn(CreditRepository, "reserveModelRequest")
      .mockResolvedValueOnce(
        success({
          holdId: "hold-video-1",
          granted: 33.7,
          available: 40,
          spendable: 40,
          reserved: 0,
        }),
      )
      .mockResolvedValueOnce(
        success({
          holdId: null,
          granted: 0,
          available: 6.3,
          spendable: 40,
          reserved: 33.7,
          activeHolderCount: 1,
        }),
      );
    const release = spyOn(
      CreditRepository,
      "releaseCreditHolds",
    ).mockResolvedValue(undefined);
    const deduct = spyOn(
      CreditRepository,
      "deductCreditsForFeature",
    ).mockResolvedValue(success({ deducted: 33.7, messageId: "tx-1" }));
    const user = {
      isPublic: false as const,
      id: "22222222-2222-4222-8222-222222222222",
      leadId: "11111111-1111-4111-8111-111111111111",
      roles: [UserPermissionRole.CUSTOMER],
    };

    try {
      const first = await checkMediaBalance(
        user,
        33.7,
        "en-GLOBAL",
        logger,
        VideoGenModelId.KLING_V2_5_TURBO_T2V,
        { reserve: true },
      );
      expect(first.success).toBe(true);
      if (!first.success) {
        return;
      }
      expect(first.data.holdId).toBe("hold-video-1");
      expect(reserve).toHaveBeenCalledWith(
        {
          user,
          model: VideoGenModelId.KLING_V2_5_TURBO_T2V,
          desired: 33.7,
          minimum: 33.7,
        },
        logger,
        first.data.tCredits,
        "en-GLOBAL",
      );

      // Concurrent request sees pool credits held and is refused before dispatch.
      const second = await checkMediaBalance(
        user,
        33.7,
        "en-GLOBAL",
        logger,
        VideoGenModelId.KLING_V2_5_TURBO_T2V,
        { reserve: true },
      );
      expect(second).toMatchObject({
        success: false,
        errorType: ErrorResponseTypes.PAYMENT_REQUIRED,
      });
      expect(info).toHaveBeenCalledWith(
        "[MediaGen] Pool credits held by another in-flight request",
        expect.objectContaining({
          refusalDetail: expect.objectContaining({
            model: VideoGenModelId.KLING_V2_5_TURBO_T2V,
            requiredCredits: 33.7,
            reservedCredits: 33.7,
            availableCredits: 6.3,
          }),
        }),
      );

      // Settlement forwards holdIds to deductCreditsForFeature so the hold is
      // cleared inside the debit transaction; settled release skips DELETE.
      const billed = await deductMediaCredits(
        user,
        33.7,
        "generate_video",
        "en-GLOBAL",
        logger,
        first.data.tCredits,
        {
          modelId: VideoGenModelId.KLING_V2_5_TURBO_T2V,
          apiProvider: ApiProvider.MODELSLAB,
          providerJobId: "195872463",
        },
        undefined,
        first.data.holdId ? [first.data.holdId] : undefined,
      );
      expect(billed.success).toBe(true);
      expect(deduct.mock.lastCall?.[8]).toEqual(["hold-video-1"]);
      // No reported cost: the ledger still records the listed provider cost.
      expect(deduct.mock.lastCall?.[7]).toEqual({
        upstreamCostUsd: 0,
        fallbackCostUsd: expect.closeTo(
          (33.7 / (1 + STANDARD_MARKUP_PERCENTAGE)) * CREDIT_VALUE_USD,
          9,
        ),
        upstreamProvider: null,
        billingBasis: "token_price",
      });
      await first.data.releaseHold?.(true);
      expect(release).not.toHaveBeenCalled();

      // Unsettled release (failed/cancelled generation) frees the hold once.
      reserve.mockResolvedValueOnce(
        success({
          holdId: "hold-video-2",
          granted: 33.7,
          available: 40,
          spendable: 40,
          reserved: 0,
        }),
      );
      const cancelled = await checkMediaBalance(
        user,
        33.7,
        "en-GLOBAL",
        logger,
        VideoGenModelId.KLING_V2_5_TURBO_T2V,
        { reserve: true },
      );
      expect(cancelled.success).toBe(true);
      if (cancelled.success) {
        await cancelled.data.releaseHold?.(false);
        await cancelled.data.releaseHold?.(false);
      }
      expect(release).toHaveBeenCalledTimes(1);
      expect(release).toHaveBeenCalledWith(["hold-video-2"], logger);
    } finally {
      deduct.mockRestore();
      release.mockRestore();
      reserve.mockRestore();
      eligible.mockRestore();
      wallet.mockRestore();
      info.mockRestore();
    }
  });
});
