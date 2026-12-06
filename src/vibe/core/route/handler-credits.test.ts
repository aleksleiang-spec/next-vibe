/**
 * Credit-priced endpoints (web search, fetch-url) bill only a successful
 * result. The generic handler used to deduct before the handler ran, so a
 * search where every provider failed (or a timeout) still cost the caller.
 */

import "server-only";

import { afterEach, describe, expect, it, spyOn } from "bun:test";
import type { CreateApiEndpointAny } from "next-vibe/core/definition/endpoint-base";
import { makeHeadlessContext } from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { scopedTranslation as sharedScopedTranslation } from "next-vibe/core/i18n/shared";
import { createGenericHandler } from "next-vibe/core/route/handler";
import {
  ErrorResponseTypes,
  fail,
  type HandlerResponse,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import type { EndpointLogger } from "next-vibe/logger/types";
import { Platform } from "next-vibe/platforms/platforms";

import { CreditRepository } from "@/credits/repository";
import { FEATURE_COSTS } from "@/products/repository-client";

import fetchUrlDefinitions from "../../agent/fetch-url-content/definition";

const endpoint = fetchUrlDefinitions.GET;
const sharedT = sharedScopedTranslation.scopedT(defaultLocale).t;

const logger: EndpointLogger = {
  isDebugEnabled: false,
  debug: () => undefined,
  error: () => undefined,
  info: () => undefined,
  warn: () => undefined,
  vibe: () => undefined,
};

const customer: JwtPayloadType = {
  isPublic: false,
  id: "6f1d8a52-6b4c-4a35-9a0e-0d6c3c0f7a12",
  leadId: "0b8a4f3e-1c2d-4e5f-8a9b-7c6d5e4f3a22",
  roles: [UserPermissionRole.CUSTOMER],
};

const call = {
  data: { url: "https://example.com" },
  urlPathParams: {},
  locale: defaultLocale,
  logger,
  platform: Platform.CLI,
  user: customer,
  toolExecutionContext: makeHeadlessContext(undefined, undefined, "UTC"),
};

function succeeded<T>(result: HandlerResponse<T>): boolean {
  return "success" in result && result.success === true;
}

const restores: Array<() => void> = [];
const deductCalls: Array<
  Parameters<typeof CreditRepository.deductCreditsForFeature>
> = [];
const releasedHolds: Array<readonly string[] | undefined> = [];
afterEach(() => {
  for (const restore of restores.splice(0)) {
    restore();
  }
  deductCalls.length = 0;
  releasedHolds.length = 0;
});

/** Wallet stub: reserves holds when `sufficientBalance` is true, records deductions and releases. */
function mockWallet(
  sufficientBalance: boolean,
  deductResponse: ResponseType<{ messageId?: string; deducted?: number }> = success({}),
): void {
  const reserve = spyOn(
    CreditRepository,
    "reserveModelRequest",
  ).mockImplementation(({ desired }) =>
    Promise.resolve(
      success(
        sufficientBalance
          ? {
              holdId: "hold-endpoint-1",
              granted: desired,
              available: desired,
              spendable: desired,
              reserved: 0,
            }
          : {
              holdId: null,
              granted: 0,
              available: 0.66,
              spendable: 1.36,
              reserved: 0.7,
              activeHolderCount: 1,
            },
      ),
    ),
  );
  const release = spyOn(
    CreditRepository,
    "releaseCreditHolds",
  ).mockImplementation((holdIds) => {
    releasedHolds.push(holdIds);
    return Promise.resolve();
  });
  const deduct = spyOn(
    CreditRepository,
    "deductCreditsForFeature",
  ).mockImplementation((...args) => {
    deductCalls.push(args);
    return Promise.resolve(deductResponse);
  });
  restores.push(
    () => reserve.mockRestore(),
    () => release.mockRestore(),
    () => deduct.mockRestore(),
  );
}

describe("generic handler credit billing", () => {
  it("bills nothing when the handler fails", async () => {
    mockWallet(true);
    const handler = createGenericHandler<CreateApiEndpointAny>({
      endpoint,
      handler: () =>
        fail({
          message: sharedT("errorTypes.internal_error"),
          errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        }),
    });
    const result = await handler({ ...call });
    expect(succeeded(result)).toBe(false);
    expect(deductCalls).toHaveLength(0);
    expect(releasedHolds).toEqual([["hold-endpoint-1"]]);
  });

  it("bills nothing when the handler throws", async () => {
    mockWallet(true);
    const handler = createGenericHandler<CreateApiEndpointAny>({
      endpoint,
      handler: () => Promise.reject(new Error("upstream exploded")),
    });
    const result = await handler({ ...call });
    expect(succeeded(result)).toBe(false);
    expect(deductCalls).toHaveLength(0);
    expect(releasedHolds).toEqual([["hold-endpoint-1"]]);
  });

  it("bills nothing for a success that fails response validation", async () => {
    mockWallet(true);
    const handler = createGenericHandler<CreateApiEndpointAny>({
      endpoint,
      handler: () => success({ message: 42 }),
    });
    const result = await handler({ ...call });
    expect(succeeded(result)).toBe(false);
    expect(deductCalls).toHaveLength(0);
    expect(releasedHolds).toEqual([["hold-endpoint-1"]]);
  });

  it("preserves the fetch result and does not bill a verified site refusal", async () => {
    mockWallet(true);
    const refusal = {
      message: "The site could not find this page. Check the link.",
      fetchedUrl: call.data.url,
      content: "",
      statusCode: 404,
    };
    const handler = createGenericHandler<CreateApiEndpointAny>({
      endpoint,
      handler: () => success(refusal, { isErrorResponse: true }),
    });
    expect(await handler({ ...call })).toMatchObject({
      success: true,
      isErrorResponse: true,
      data: refusal,
    });
    expect(deductCalls).toHaveLength(0);
    expect(releasedHolds).toEqual([["hold-endpoint-1"]]);
  });

  it("bills the endpoint price once and settles its hold for a delivered result", async () => {
    mockWallet(true);
    const handler = createGenericHandler<CreateApiEndpointAny>({
      endpoint,
      handler: () => success(endpoint.examples.responses.default),
    });
    const result = await handler({ ...call });
    expect(succeeded(result)).toBe(true);
    expect(deductCalls).toHaveLength(1);
    expect(deductCalls[0]?.[1]).toBe(FEATURE_COSTS.FETCH_URL_CONTENT);
    expect(deductCalls[0]?.[8]).toEqual(["hold-endpoint-1"]);
    expect(releasedHolds).toHaveLength(0);
  });

  it("refuses up front and counts the outcome when pool holds cannot cover the price", async () => {
    mockWallet(false);
    const infoSpy = spyOn(logger, "info");
    const warnSpy = spyOn(logger, "warn");
    const errorSpy = spyOn(logger, "error");
    restores.push(
      () => infoSpy.mockRestore(),
      () => warnSpy.mockRestore(),
      () => errorSpy.mockRestore(),
    );
    let ran = false;
    const handler = createGenericHandler<CreateApiEndpointAny>({
      endpoint,
      handler: () => {
        ran = true;
        return success(endpoint.examples.responses.default);
      },
    });
    const result = await handler({ ...call });
    expect(result).toMatchObject({
      success: false,
      errorType: ErrorResponseTypes.PAYMENT_REQUIRED,
    });
    expect(ran).toBe(false);
    expect(deductCalls).toHaveLength(0);
    expect(releasedHolds).toHaveLength(0);
    expect(infoSpy).toHaveBeenCalledWith(
      OperationalOutcome.ENDPOINT_CREDIT_REFUSED,
      expect.objectContaining({
        checkStage: "credit-hold-precheck",
        availableCredits: 0.66,
        reservedCredits: 0.7,
      }),
    );
    expect(warnSpy).not.toHaveBeenCalled();
    expect(errorSpy).not.toHaveBeenCalled();
  });

  it("keeps a warning when a cron task lacks credits for a priced endpoint", async () => {
    mockWallet(false);
    const infoSpy = spyOn(logger, "info");
    const warnSpy = spyOn(logger, "warn");
    restores.push(
      () => infoSpy.mockRestore(),
      () => warnSpy.mockRestore(),
    );
    const handler = createGenericHandler<CreateApiEndpointAny>({
      endpoint,
      handler: () => success(endpoint.examples.responses.default),
    });
    const result = await handler({ ...call, cronTaskId: "cron-task-1" });
    expect(result).toMatchObject({
      success: false,
      errorType: ErrorResponseTypes.PAYMENT_REQUIRED,
    });
    expect(warnSpy).toHaveBeenCalledWith(
      "Insufficient credits for endpoint",
      expect.objectContaining({ checkStage: "credit-hold-precheck" }),
    );
    expect(infoSpy).not.toHaveBeenCalledWith(
      OperationalOutcome.ENDPOINT_CREDIT_REFUSED,
      expect.anything(),
    );
  });

  it("releases the hold and avoids error-level logging on a 402 settlement refusal", async () => {
    mockWallet(
      true,
      fail({
        message: sharedT("errorTypes.payment_required"),
        errorType: ErrorResponseTypes.PAYMENT_REQUIRED,
      }),
    );
    const warnSpy = spyOn(logger, "warn");
    const errorSpy = spyOn(logger, "error");
    restores.push(
      () => warnSpy.mockRestore(),
      () => errorSpy.mockRestore(),
    );
    const handler = createGenericHandler<CreateApiEndpointAny>({
      endpoint,
      handler: () => success(endpoint.examples.responses.default),
    });
    const result = await handler({ ...call });
    expect(result).toMatchObject({
      success: false,
      errorType: ErrorResponseTypes.PAYMENT_REQUIRED,
    });
    expect(releasedHolds).toEqual([["hold-endpoint-1"]]);
    expect(warnSpy).toHaveBeenCalledWith(
      "Credit deduction refused for endpoint",
      expect.objectContaining({
        chargeErrorKey: ErrorResponseTypes.PAYMENT_REQUIRED.errorKey,
      }),
    );
    expect(errorSpy).not.toHaveBeenCalled();
  });

  it("logs an error and releases the hold on a 500 settlement failure", async () => {
    mockWallet(
      true,
      fail({
        message: sharedT("errorTypes.internal_error"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      }),
    );
    const errorSpy = spyOn(logger, "error");
    restores.push(() => errorSpy.mockRestore());
    const handler = createGenericHandler<CreateApiEndpointAny>({
      endpoint,
      handler: () => success(endpoint.examples.responses.default),
    });
    const result = await handler({ ...call });
    expect(result).toMatchObject({
      success: false,
      errorType: ErrorResponseTypes.INTERNAL_ERROR,
    });
    expect(releasedHolds).toEqual([["hold-endpoint-1"]]);
    expect(errorSpy).toHaveBeenCalledWith(
      "Failed to deduct credits for endpoint",
      expect.objectContaining({
        chargeErrorKey: ErrorResponseTypes.INTERNAL_ERROR.errorKey,
      }),
    );
  });
});
