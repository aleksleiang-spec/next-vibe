import { describe, expect, it, mock, spyOn } from "bun:test";
import type { CreateApiEndpointAny } from "next-vibe/core/definition/endpoint-base";
import textToSpeechDefinitions from "next-vibe/agent/text-to-speech/definition";
import { coreEnv } from "next-vibe/core/env";
import { NextRequest } from "next-vibe/ui/lib/request";
import { z } from "zod";

import {
  AUTH_TOKEN_COOKIE_NAME,
  CSRF_COOKIE_READABLE_HEADER_NAME,
  CSRF_REJECTED_HEADER_NAME,
  CSRF_TOKEN_COOKIE_NAME,
  LEAD_ID_COOKIE_NAME,
  REQUEST_ID_HEADER_NAME,
} from "@/env/constants";
import trackingDefinitions from "@/leads/tracking/definition";
import summaryDefinitions from "@/users/summary/definition";

import { AuthRepository } from "../../identity/auth/repository";
import { EngagementTypes } from "../../identity/lead/enum";
import { UserPermissionRole } from "../../identity/roles/enum";
import { httpRefusalFingerprint } from "../../logger/http-refusal";
import { PAGE_BUILD_HEADER_NAME } from "../../logger/page-build-header";
import {
  SECURITY_REJECTION_MESSAGE,
  setHttpRefusalIdentity,
  setHttpSecurityContext,
  withHttpFailureSource,
} from "../../logger/security-event";
import * as serverLogger from "../../logger/server";
import { Platform } from "../../platforms/platforms";
import { Methods } from "../definition/enums";
import { scopedTranslation } from "../i18n/shared";
import { createNextHandler } from "./next-handler";
import {
  describeRequestForLog,
  queryKeysForLog,
  wrapErrorResponse,
} from "./next-response";
import { validateHandlerRequestData } from "./request-validator";
import { ErrorResponseTypes, fail, success } from "./response.schema";
import { recordToolRefusal } from "./tool-refusal-evidence";

describe("queryKeysForLog", () => {
  it("keeps key names, never values", () => {
    const keys = queryKeysForLog(
      new URLSearchParams("__proto__[user]=secret&token=abc&token=def&page=2"),
    );
    expect(keys).toEqual(["__proto__[user]", "token", "page"]);
    expect(keys.join(" ")).not.toContain("secret");
  });

  it("bounds count and length", () => {
    const params = new URLSearchParams();
    for (let i = 0; i < 50; i++) {
      params.append(`k${String(i)}${"x".repeat(200)}`, "v");
    }
    const keys = queryKeysForLog(params);
    expect(keys).toHaveLength(30);
    expect(keys.every((key) => key.length <= 80)).toBe(true);
  });
});

it("correlates a reported browser build and thread navigation without keeping either thread ID", () => {
  const thread = "06355fea-eb2a-42fc-882d-f9001896ce37";
  const otherThread = "26fbd1aa-2a88-4b0d-a4ba-8d0d3368dc1e";
  const url = `https://example.test/api/en-US/vibe/agent/chat/threads/${thread}/messages`;
  const matching = new NextRequest(url, {
    headers: {
      referer: `https://example.test/en-US/threads/public/${thread}`,
      [PAGE_BUILD_HEADER_NAME]: "33xwzN6MC7WA7joTPPxPw",
    },
  });
  const detail = describeRequestForLog(matching);
  expect(detail).toMatchObject({
    refererThreadMatch: "same",
    reportedPageBuildId: "33xwzN6MC7WA7joTPPxPw",
  });
  expect(JSON.stringify(detail)).not.toContain(thread);
  expect(
    describeRequestForLog(
      new NextRequest(url, {
        headers: {
          referer: `https://example.test/en-US/threads/public/${otherThread}`,
          [PAGE_BUILD_HEADER_NAME]: "invalid build id",
        },
      }),
    ),
  ).toMatchObject({
    refererThreadMatch: "different",
    reportedPageBuildId: null,
  });
});

it("links a rejected request schema to the HTTP caller without recording values", () => {
  const locale = "en-US";
  const error = mock(() => undefined);
  const logger = { ...serverLogger.createEndpointLogger(false, locale), error };
  const request = new NextRequest(
    "https://example.test/api/en-US/users/summary?page=-1&token=fixture-secret",
    {
      headers: {
        authorization: "Bearer fixture-credential",
        "sec-fetch-site": "same-origin",
        "user-agent": "fixture curl/1.0",
      },
    },
  );
  setHttpSecurityContext(logger, request.headers, () =>
    describeRequestForLog(request),
  );

  const result = validateHandlerRequestData(
    {
      requestSchema: z.object({ page: z.number().positive() }),
      requestUrlPathParamsSchema: z.object({}),
    },
    {
      method: Methods.GET,
      requestData: { page: -1 },
      urlParameters: {},
      locale,
      endpointPath: "users/summary/GET",
    },
    logger,
    Platform.NEXT_API,
    summaryDefinitions.GET,
  );

  expect(result.success).toBe(false);
  expect(error).toHaveBeenCalledWith(
    "Validation error details",
    expect.objectContaining({
      httpValidationDetail: expect.objectContaining({
        auth: "bearer",
        client: "script",
        fetchSite: "same-origin",
        queryKeys: ["page", "token"],
      }),
    }),
  );
  expect(error).toHaveBeenCalledWith(
    "Request validation failed",
    expect.objectContaining({
      httpValidationDetail: expect.objectContaining({
        auth: "bearer",
        queryKeys: ["page", "token"],
      }),
    }),
  );
  expect(JSON.stringify(error.mock.calls)).not.toContain("fixture-secret");
  expect(JSON.stringify(error.mock.calls)).not.toContain("fixture-credential");
});

it("reports one schema refusal with the authenticated caller and preserves the 400 response", () => {
  const locale = "en-US";
  const userId = "00000000-0000-4000-8000-000000000022";
  const error =
    mock<ReturnType<typeof serverLogger.createEndpointLogger>["error"]>();
  const warn =
    mock<ReturnType<typeof serverLogger.createEndpointLogger>["warn"]>();
  const logger = {
    ...serverLogger.createEndpointLogger(false, locale),
    error,
    warn,
  };
  const request = new NextRequest(
    "https://example.test/api/en-US/users/summary?page=-2",
    {
      headers: {
        "x-forwarded-for": "bad-address",
        "x-real-ip": "2001:db8::1",
        "user-agent": "Mozilla/5.0 Edg/100.0",
        [PAGE_BUILD_HEADER_NAME]: "saved-page",
      },
    },
  );
  setHttpSecurityContext(
    logger,
    request.headers,
    () => describeRequestForLog(request),
    request,
  );
  setHttpRefusalIdentity(logger, { userId, leadId: null });
  const result = validateHandlerRequestData(
    {
      requestSchema: z.object({ page: z.number().positive() }),
      requestUrlPathParamsSchema: z.object({}),
    },
    {
      method: Methods.GET,
      requestData: { page: -2 },
      urlParameters: {},
      locale,
      endpointPath: "users/summary/GET",
    },
    logger,
    Platform.NEXT_API,
    summaryDefinitions.GET,
  );
  expect(result.success).toBe(false);
  if (result.success) {
    return;
  }
  const response = wrapErrorResponse(
    result,
    logger,
    locale,
    summaryDefinitions.GET,
    request,
  );
  expect(response.status).toBe(400);
  expect(warn).not.toHaveBeenCalled();
  expect(error).toHaveBeenCalledTimes(1);
  expect(error).toHaveBeenCalledWith(
    "Validation error details",
    expect.objectContaining({
      httpRefusalClass: "request-validation",
      httpCaller: expect.objectContaining({
        ip: "2001:db8::1",
        userId,
        userAgentFamily: "edge",
        reportedPageBuildId: "saved-page",
      }),
      receivedKeys: "page",
    }),
  );
});

it("groups a typed validation refusal across callers and keeps other reasons distinct", () => {
  const locale = "en-US";
  const { t } = scopedTranslation.scopedT(locale);
  function report(userId: string, denialCode?: string): string | undefined {
    const warn =
      mock<ReturnType<typeof serverLogger.createEndpointLogger>["warn"]>();
    const logger = {
      ...serverLogger.createEndpointLogger(false, locale),
      warn,
    };
    const request = new NextRequest(
      "https://example.test/api/en-US/users/summary",
    );
    setHttpSecurityContext(logger, request.headers, undefined, request);
    setHttpRefusalIdentity(logger, { userId, leadId: null });
    const error = withHttpFailureSource(
      logger,
      fail({
        message: t("errorTypes.validation_error"),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      }),
      "handler-result",
      denialCode,
    );
    expect(
      wrapErrorResponse(error, logger, locale, summaryDefinitions.GET, request)
        .status,
    ).toBe(400);
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({
        httpCaller: expect.objectContaining({ userId }),
      }),
    );
    return httpRefusalFingerprint(warn.mock.calls[0]?.slice(1) ?? []);
  }
  const first = "00000000-0000-4000-8000-000000000022";
  const second = "00000000-0000-4000-8000-000000000033";
  const key = report(first, "invalid-address");
  expect(key).toBeDefined();
  expect(report(second, "invalid-address")).toBe(key);
  expect(report(second, "unconfirmed-address")).not.toBe(key);
  expect(report(first)).not.toBe(report(second));
});

it("groups any typed handler refusal across callers, per error class", () => {
  const locale = "en-US";
  const { t } = scopedTranslation.scopedT(locale);
  function report(
    ip: string,
    errorType: (typeof ErrorResponseTypes)["NOT_FOUND" | "UNAUTHORIZED"],
    denialCode?: string,
  ): string | undefined {
    const warn =
      mock<ReturnType<typeof serverLogger.createEndpointLogger>["warn"]>();
    const logger = {
      ...serverLogger.createEndpointLogger(false, locale),
      warn,
    };
    const request = new NextRequest(
      "https://example.test/api/en-US/users/summary",
      {
        headers: { "x-forwarded-for": ip },
      },
    );
    setHttpSecurityContext(logger, request.headers, undefined, request);
    const error = withHttpFailureSource(
      logger,
      fail({ message: t("errorTypes.not_found"), errorType }),
      "handler-result",
      denialCode,
      { isGuest: ip.endsWith("31") },
    );
    const response = wrapErrorResponse(
      error,
      logger,
      locale,
      summaryDefinitions.GET,
      request,
    );
    expect(JSON.stringify(error)).not.toContain("isGuest");
    expect(response.status).toBe(errorType.errorCode);
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({
        httpCaller: expect.objectContaining({ ip }),
        httpFailureDetail: expect.objectContaining({
          evidence: { isGuest: ip.endsWith("31") },
        }),
      }),
    );
    return httpRefusalFingerprint(warn.mock.calls[0]?.slice(1) ?? []);
  }
  const notFound = ErrorResponseTypes.NOT_FOUND;
  const key = report("192.0.2.31", notFound, "attachment-owner-mismatch");
  expect(key).toBeDefined();
  expect(report("192.0.2.32", notFound, "attachment-owner-mismatch")).toBe(
    key,
  );
  expect(
    report("192.0.2.32", notFound, "attachment-no-thread-or-metadata"),
  ).not.toBe(key);
  expect(
    report("192.0.2.32", ErrorResponseTypes.UNAUTHORIZED, "attachment-owner-mismatch"),
  ).not.toBe(key);
  // Untyped handler refusals stay attributed per caller.
  expect(report("192.0.2.31", notFound)).not.toBe(
    report("192.0.2.32", notFound),
  );
});

it("answers a request with an unsafe key once and skips the endpoint handler", async () => {
  const locale = "en-US";
  const logger = serverLogger.createEndpointLogger(false, locale);
  const warn = mock(() => undefined);
  const error = mock(() => undefined);
  const impl = spyOn(serverLogger, "createEndpointLogger").mockReturnValue({
    ...logger,
    warn,
    error,
  });
  const handler = mock(() =>
    Promise.resolve(success(summaryDefinitions.GET.examples.responses.default)),
  );
  const route = createNextHandler<CreateApiEndpointAny>({
    endpoint: summaryDefinitions.GET,
    handler,
  });
  try {
    const request = new NextRequest(
      "https://example.test/api/en-US/users/summary?constructor=private-value",
      { headers: { "x-forwarded-for": "192.0.2.23" } },
    );
    const response = await route(request, {
      params: Promise.resolve({ locale }),
    });
    expect(response.status).toBe(400);
    expect(handler).not.toHaveBeenCalled();
    expect(error).not.toHaveBeenCalled();
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn).toHaveBeenCalledWith(
      SECURITY_REJECTION_MESSAGE,
      expect.objectContaining({
        httpCaller: expect.objectContaining({ ip: "192.0.2.23" }),
        securityRejectionDetail: {
          endpoint: summaryDefinitions.GET.path.join("/"),
          reason: "unsafe-request-key",
          keys: ["constructor"],
          ip: "192.0.2.23",
          inputSource: "query-string",
          unsafeKeyCount: 1,
          authorityKeyCount: 0,
        },
      }),
    );
  } finally {
    impl.mockRestore();
  }
});

it("answers malformed JSON with 400 before auth or handler execution", async () => {
  const locale = "en-US";
  const logger = serverLogger.createEndpointLogger(false, locale);
  const error = mock<typeof logger.error>();
  const warn = mock<typeof logger.warn>();
  const loggerMock = spyOn(
    serverLogger,
    "createEndpointLogger",
  ).mockReturnValue({
    ...logger,
    error,
    warn,
  });
  const auth = spyOn(AuthRepository, "getAuthMinimalUser");
  const handler = mock(() =>
    Promise.resolve(
      success(trackingDefinitions.POST.examples.responses.default),
    ),
  );
  const route = createNextHandler<CreateApiEndpointAny>({
    endpoint: trackingDefinitions.POST,
    handler,
  });
  try {
    const response = await route(
      new NextRequest("https://example.test/api/en-US/leads/tracking", {
        method: "POST",
        headers: {
          authorization: "Bearer fixture-credential",
          "content-type": "application/json",
          "user-agent": "curl/8.0",
          "x-forwarded-for": "192.0.2.23",
        },
        body: "{ fixture-body",
      }),
      { params: Promise.resolve({ locale }) },
    );

    expect(response.status).toBe(400);
    expect(auth).not.toHaveBeenCalled();
    expect(handler).not.toHaveBeenCalled();
    expect(error).toHaveBeenCalledWith(
      "[Request Parser] Malformed request body",
      expect.objectContaining({
        status: 400,
        httpCaller: expect.objectContaining({
          ip: "192.0.2.23",
          userAgentFamily: "script",
          userId: null,
        }),
        refusalDetail: expect.objectContaining({
          client: "script",
          forwardedAddressFamily: "ipv4",
        }),
      }),
    );
    expect(
      JSON.stringify([...error.mock.calls, ...warn.mock.calls]),
    ).not.toMatch(/fixture-credential|fixture-body/);
    expect(warn).not.toHaveBeenCalled();
  } finally {
    auth.mockRestore();
    loggerMock.mockRestore();
  }
});

it("keeps the endpoint, caller and root error key on a generic 500", () => {
  const locale = "en-US";
  const { t } = scopedTranslation.scopedT(locale);
  const logger = serverLogger.createEndpointLogger(false, locale);
  const error = mock<typeof logger.error>();
  const request = new NextRequest(
    "https://example.test/api/en-US/users/summary",
    {
      headers: {
        "user-agent": "curl/8.0",
        referer: "https://example.test/en-US/?token=fixture-secret",
      },
    },
  );
  const response = wrapErrorResponse(
    fail({
      errorType: ErrorResponseTypes.INTERNAL_ERROR,
      message: t("errorTypes.internal_error"),
      cause: fail({
        errorType: ErrorResponseTypes.DATABASE_ERROR,
        message: t("errorTypes.database_error"),
      }),
    }),
    { ...logger, error },
    locale,
    summaryDefinitions.GET,
    request,
  );
  expect(response.status).toBe(500);
  expect(error).toHaveBeenCalledWith(
    expect.any(String),
    expect.objectContaining({
      endpointPath: summaryDefinitions.GET.path.join("/"),
      causeKey: "errorTypes.database_error",
      refusalDetail: expect.objectContaining({
        causeKeys: ["errorTypes.internal_error", "errorTypes.database_error"],
        client: "script",
        referer: "/en-US/",
      }),
    }),
  );
  expect(JSON.stringify(error.mock.calls)).not.toContain("fixture-secret");
});

it.each([
  { claim: "1", reported: true },
  { claim: "0", reported: false },
  { claim: "fixture-unrecognized-claim", reported: null },
])(
  "logs only canonical tracking cookie-read evidence on a CSRF rejection",
  async ({ claim, reported }) => {
    const locale = "en-US";
    const logger = serverLogger.createEndpointLogger(false, locale);
    const warn = mock<typeof logger.warn>();
    const impl = spyOn(serverLogger, "createEndpointLogger").mockReturnValue({
      ...logger,
      warn,
    });
    const userId = "00000000-0000-4000-8000-000000000033";
    const verified = spyOn(AuthRepository, "verifyJwt").mockResolvedValue(
      success({
        isPublic: false,
        id: userId,
        leadId: "00000000-0000-4000-8000-000000000044",
        roles: [],
      }),
    );
    const handler = mock(() =>
      Promise.resolve(
        success(trackingDefinitions.POST.examples.responses.default),
      ),
    );
    const route = createNextHandler<CreateApiEndpointAny>({
      endpoint: trackingDefinitions.POST,
      handler,
    });
    try {
      const request = new NextRequest(
        "https://example.test/api/en-US/leads/tracking",
        {
          method: "POST",
          headers: {
            cookie: `${CSRF_TOKEN_COOKIE_NAME}=fixture-private-cookie; ${AUTH_TOKEN_COOKIE_NAME}=fixture.jwt.signature`,
            [CSRF_COOKIE_READABLE_HEADER_NAME]: claim,
            "user-agent": "Mozilla/5.0 Chrome/100.0 fixture-private-agent",
            "x-forwarded-for": "192.0.2.90",
            [PAGE_BUILD_HEADER_NAME]: "csrf-fixture-build",
            referer:
              "https://example.test/en-US/threads/fixture-private-thread",
            "x-request-id": "fixture invalid request id",
          },
        },
      );
      const response = await route(request, {
        params: Promise.resolve({ locale }),
      });
      expect(response.status).toBe(403);
      expect(response.headers.get(CSRF_REJECTED_HEADER_NAME)).toBe(
        "csrf_header_missing",
      );
      expect(response.headers.get(REQUEST_ID_HEADER_NAME)).toMatch(
        /^[0-9a-f-]{36}$/,
      );
      expect(handler).not.toHaveBeenCalled();
      expect(warn).toHaveBeenCalledWith(
        "[CSRF] Mutating request rejected",
        expect.objectContaining({
          reason: "csrf_header_missing",
          httpRefusalClass: "csrf_header_missing",
          httpCaller: expect.objectContaining({
            ip: "192.0.2.90",
            userId,
            userAgentFamily: "chrome",
            sessionCookiePresent: true,
            cookieHeaderPresent: true,
            reportedPageBuildId: "csrf-fixture-build",
          }),
          hasCsrfHeader: false,
          csrfCookieCount: 1,
          csrfClientReportedCookieReadable: reported,
          csrfCallerContext: {
            client: "chrome",
            refererPage: "threads",
            requestIdHeader: "malformed",
          },
        }),
      );
      const logs = JSON.stringify(warn.mock.calls);
      expect(logs).not.toContain("fixture-private-cookie");
      expect(logs).not.toContain("fixture-unrecognized-claim");
      expect(logs).not.toContain("fixture-private-agent");
      expect(logs).not.toContain("fixture.jwt.signature");
      expect(warn).toHaveBeenCalledTimes(1);
      expect(logs).not.toContain("fixture invalid request id");
      const csrfLog = warn.mock.calls.find(
        ([message]) => message === "[CSRF] Mutating request rejected",
      );
      expect(JSON.stringify(csrfLog)).not.toContain("fixture-private-thread");
    } finally {
      verified.mockRestore();
      impl.mockRestore();
    }
  },
);

it("records a guest visit when standard headers establish its public origin", async () => {
  const locale = "en-US";
  const leadId = "00000000-0000-4000-8000-000000000001";
  const requestId = "fixture-guest-csrf";
  const origin = new URL(coreEnv.NEXT_PUBLIC_APP_URL).origin;
  const logger = serverLogger.createEndpointLogger(false, locale);
  const info = mock(() => undefined);
  const loggerMock = spyOn(
    serverLogger,
    "createEndpointLogger",
  ).mockReturnValue({
    ...logger,
    info,
  });
  const authMock = spyOn(
    AuthRepository,
    "getAuthMinimalUser",
  ).mockResolvedValue({
    isPublic: true,
    leadId,
    roles: [UserPermissionRole.PUBLIC],
  });
  const handler = mock(() =>
    Promise.resolve(
      success({
        ...trackingDefinitions.POST.examples.responses.default,
        responseLeadId: leadId,
        responseEngagementType: EngagementTypes.WEBSITE_VISIT,
      }),
    ),
  );
  const route = createNextHandler<CreateApiEndpointAny>({
    endpoint: trackingDefinitions.POST,
    handler,
  });
  try {
    const request = new NextRequest(
      "http://localhost:3100/api/en-US/leads/tracking",
      {
        method: "POST",
        headers: {
          cookie: `${CSRF_TOKEN_COOKIE_NAME}=fixture-csrf; ${LEAD_ID_COOKIE_NAME}=${leadId}`,
          origin,
          referer: `${origin}/en-US/story`,
          "content-type": "application/json",
          [REQUEST_ID_HEADER_NAME]: requestId,
        },
        body: JSON.stringify({ engagementType: EngagementTypes.WEBSITE_VISIT }),
      },
    );
    const response = await route(request, {
      params: Promise.resolve({ locale }),
    });
    expect(response.status).toBe(200);
    expect(response.headers.has(CSRF_REJECTED_HEADER_NAME)).toBe(false);
    expect(await response.json()).toMatchObject({
      success: true,
      data: {
        responseLeadId: leadId,
        responseEngagementType: EngagementTypes.WEBSITE_VISIT,
      },
    });
    expect(handler).toHaveBeenCalledTimes(1);
    expect(info).toHaveBeenCalledWith(
      "[CSRF] Guest tracking accepted by public origin",
      expect.objectContaining({
        requestId,
        endpoint: "leads/tracking",
        reason: "csrf_header_missing",
      }),
    );
  } finally {
    authMock.mockRestore();
    loggerMock.mockRestore();
  }
});

it("keeps the catalog target through HTTP failure annotation on tool errors", () => {
  const locale = "en-US";
  const { t } = scopedTranslation.scopedT(locale);
  const warn =
    mock<ReturnType<typeof serverLogger.createEndpointLogger>["warn"]>();
  const logger = { ...serverLogger.createEndpointLogger(false, locale), warn };
  const request = new NextRequest(
    "https://example.test/api/en-US/vibe/execute-tool",
    {
      method: "POST",
    },
  );
  setHttpSecurityContext(logger, request.headers, undefined, request);
  const result = fail({
    message: t("errorTypes.external_service_error"),
    errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
  });
  recordToolRefusal(result, {
    toolName: "mail-reply",
    dispatch: "local-wait",
    platform: Platform.NEXT_API,
    isPublic: false,
  });
  const marked = withHttpFailureSource(logger, result, "handler-result");
  expect(wrapErrorResponse(marked, logger, locale, null, request).status).toBe(
    500,
  );
  expect(warn).toHaveBeenCalledWith(
    expect.any(String),
    expect.objectContaining({
      refusalDetail: expect.objectContaining({
        toolRefusal: {
          targetTool: "mail-reply",
          dispatch: "local-wait",
          caller: "signed-in",
        },
      }),
    }),
  );
});

it("records the same-origin speech allowance response at info", async () => {
  const locale = "en-US";
  const { t } = scopedTranslation.scopedT(locale);
  const info =
    mock<ReturnType<typeof serverLogger.createEndpointLogger>["info"]>();
  const warn =
    mock<ReturnType<typeof serverLogger.createEndpointLogger>["warn"]>();
  const logger = { ...serverLogger.createEndpointLogger(false, locale), info, warn };

  for (const [site, denialCode] of [
    ["same-origin", "speech-wallet-below-text-estimate"],
    ["cross-site", "speech-wallet-below-text-estimate"],
    ["same-origin", "another-credit-refusal"],
  ]) {
    const request = new NextRequest(
      "https://example.test/api/en-US/vibe/agent/text-to-speech",
      { method: "POST", headers: { "sec-fetch-site": site ?? "" } },
    );
    setHttpSecurityContext(logger, request.headers, undefined, request);
    const failure = withHttpFailureSource(
      logger,
      fail({
        message: t("errorTypes.payment_required"),
        errorType: ErrorResponseTypes.PAYMENT_REQUIRED,
      }),
      "handler-result",
      denialCode,
    );
    const response = wrapErrorResponse(failure, logger, locale, textToSpeechDefinitions.POST, request);
    expect(response.status).toBe(402);
    expect(await response.json()).toMatchObject({
      success: false,
      errorType: ErrorResponseTypes.PAYMENT_REQUIRED,
    });
  }

  expect(info).toHaveBeenCalledTimes(1);
  expect(warn).toHaveBeenCalledTimes(2);
});

it("retains structured allowance numbers in the 402 diagnostic", () => {
  const locale = "en-US";
  const { t } = scopedTranslation.scopedT(locale);
  const warn =
    mock<ReturnType<typeof serverLogger.createEndpointLogger>["warn"]>();
  const logger = { ...serverLogger.createEndpointLogger(false, locale), warn };
  const allowance = {
    scope: "caller" as const,
    remaining: 0.01,
    requestedCredits: 1.3,
    resetsAt: "2026-12-05T00:00:00.000Z",
  };
  const result = fail({
    message: t("errorTypes.payment_required"),
    errorType: ErrorResponseTypes.PAYMENT_REQUIRED,
    allowance,
  });
  expect(wrapErrorResponse(result, logger, locale).status).toBe(402);
  expect(warn).toHaveBeenCalledWith(
    expect.any(String),
    expect.objectContaining({
      refusalDetail: expect.objectContaining({ allowance }),
    }),
  );
});
