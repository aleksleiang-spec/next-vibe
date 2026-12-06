import { expect, it, mock, spyOn } from "bun:test";
import type { CreateApiEndpointAny } from "next-vibe/core/definition/endpoint-base";
import { NextRequest } from "next-vibe/ui/lib/request";

import {
  CSRF_TOKEN_COOKIE_NAME,
  CSRF_TOKEN_HEADER_NAME,
  LEAD_ID_COOKIE_NAME,
  REQUEST_ID_HEADER_NAME,
} from "@/env/constants";
import trackingDefinitions from "@/leads/tracking/definition";
import { GET as listModels } from "@/v1/models/route";

import { AuthRepository } from "../../identity/auth/repository";
import { EngagementTypes } from "../../identity/lead/enum";
import { UserPermissionRole } from "../../identity/roles/enum";
import * as serverLogger from "../../logger/server";
import { inFlightRequestCount } from "../../platforms/web/in-flight-requests";
import { scopedTranslation } from "../i18n/shared";
import { createNextHandler } from "./next-handler";
import { ErrorResponseTypes, fail } from "./response.schema";

it.each([
  {
    incoming: "fixture-edge-001",
    errorType: ErrorResponseTypes.INTERNAL_ERROR,
    correlation: "fixture-edge-001",
  },
  {
    incoming: "fixture invalid request id",
    errorType: ErrorResponseTypes.INTERNAL_ERROR,
    correlation: expect.stringMatching(/^[a-f0-9-]{36}$/),
  },
  {
    incoming: "fixture-edge-002",
    errorType: ErrorResponseTypes.BAD_REQUEST,
    correlation: null,
  },
])("preserves route error correlation on HTTP $errorType.errorCode", async ({
  incoming,
  errorType,
  correlation,
}) => {
  const locale = "en-US";
  const leadId = "00000000-0000-4000-8000-000000000001";
  const { t } = scopedTranslation.scopedT(locale);
  const logger = serverLogger.createEndpointLogger(false, locale);
  const warn = mock<typeof logger.warn>();
  const error = mock<typeof logger.error>();
  const loggerMock = spyOn(serverLogger, "createEndpointLogger").mockReturnValue(
    { ...logger, info: mock(), warn, error },
  );
  const authMock = spyOn(
    AuthRepository,
    "getAuthMinimalUser",
  ).mockResolvedValue({
    isPublic: true,
    leadId,
    roles: [UserPermissionRole.PUBLIC],
  });
  const handler = mock(() =>
    Promise.resolve(fail({ message: t("errorTypes.internal_error"), errorType })),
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
          cookie: `${CSRF_TOKEN_COOKIE_NAME}=fixture-csrf; ${LEAD_ID_COOKIE_NAME}=${leadId}`,
          [CSRF_TOKEN_HEADER_NAME]: "fixture-csrf",
          [REQUEST_ID_HEADER_NAME]: incoming,
          "content-type": "application/json",
          "sec-fetch-site": "same-origin",
        },
        body: JSON.stringify({ engagementType: EngagementTypes.WEBSITE_VISIT }),
      }),
      { params: Promise.resolve({ locale }) },
    );
    expect(handler).toHaveBeenCalledTimes(1);
    expect(response.status).toBe(errorType.errorCode);
    expect(response.headers.get(REQUEST_ID_HEADER_NAME)).toEqual(correlation);
    const id = response.headers.get(REQUEST_ID_HEADER_NAME);
    if (id !== null) {
      expect(loggerMock).toHaveBeenCalledWith(false, locale, { requestId: id });
    }
    expect(await response.json()).toMatchObject({ success: false, errorType });
    expect(errorType.errorCode >= 500 ? error : warn).toHaveBeenCalledWith(
      expect.stringMatching(/^API Error:/),
      expect.objectContaining({
        httpFailureDetail: {
          stage: "handler-result",
          denialCode: null,
        },
      }),
    );
  } finally {
    authMock.mockRestore();
    loggerMock.mockRestore();
  }
});

it.each([true, false])(
  "traces transport aborts only while the handler is active (%s)",
  async (abortDuringHandler) => {
    const locale = "en-US";
    const leadId = "00000000-0000-4000-8000-000000000001";
    const requestId = "fixture-edge-abort";
    const controller = new AbortController();
    const { t } = scopedTranslation.scopedT(locale);
    const logger = serverLogger.createEndpointLogger(false, locale);
    const info = mock<typeof logger.info>();
    const loggerMock = spyOn(serverLogger, "createEndpointLogger").mockReturnValue(
      { ...logger, info, error: mock() },
    );
    const authMock = spyOn(AuthRepository, "getAuthMinimalUser").mockResolvedValue(
      { isPublic: true, leadId, roles: [UserPermissionRole.PUBLIC] },
    );
    const route = createNextHandler<CreateApiEndpointAny>({
      endpoint: trackingDefinitions.POST,
      handler: () => {
        if (abortDuringHandler) {
          controller.abort(new Error("fixture-private-abort"));
        }
        return Promise.resolve(
          fail({
            message: t("errorTypes.internal_error"),
            errorType: ErrorResponseTypes.INTERNAL_ERROR,
          }),
        );
      },
    });
    const before = inFlightRequestCount();
    try {
      const response = await route(
        new NextRequest("https://example.test/api/en-US/leads/tracking", {
          method: "POST",
          signal: controller.signal,
          headers: {
            cookie: `${CSRF_TOKEN_COOKIE_NAME}=fixture-csrf; ${LEAD_ID_COOKIE_NAME}=${leadId}`,
            [CSRF_TOKEN_HEADER_NAME]: "fixture-csrf",
            [REQUEST_ID_HEADER_NAME]: requestId,
            "content-type": "application/json",
            "sec-fetch-site": "same-origin",
          },
          body: JSON.stringify({ engagementType: EngagementTypes.WEBSITE_VISIT }),
        }),
        { params: Promise.resolve({ locale }) },
      );
      if (!abortDuringHandler) {
        controller.abort();
      }
      expect(response.status).toBe(500);
      expect(inFlightRequestCount()).toBe(before);
      const aborts = info.mock.calls.filter(([message]) =>
        message === "API transport aborted while handler was active",
      );
      expect(aborts).toHaveLength(abortDuringHandler ? 1 : 0);
      if (abortDuringHandler) {
        expect(aborts[0]?.[1]).toMatchObject({
          requestId,
          handlerStage: "endpoint",
          elapsedMs: expect.any(Number),
        });
        expect(JSON.stringify(aborts)).not.toContain("fixture-private-abort");
      }
    } finally {
      authMock.mockRestore();
      loggerMock.mockRestore();
    }
  },
);


it("releases the drain counter when a HEAD request gets an OpenAI error response", async () => {
  const locale = "en-US";
  const leadId = "00000000-0000-4000-8000-000000000001";
  const authMock = spyOn(AuthRepository, "getAuthMinimalUser").mockResolvedValue(
    { isPublic: true, leadId, roles: [UserPermissionRole.PUBLIC] },
  );
  const before = inFlightRequestCount();
  try {
    // Next automatically implements HEAD using GET when there is no HEAD export.
    const url = "https://example.test/api/en-US/v1/models";
    const getResponse = await listModels(new NextRequest(url), {
      params: Promise.resolve({ locale }),
    });
    const headResponse = await listModels(
      new NextRequest(url, { method: "HEAD" }),
      { params: Promise.resolve({ locale }) },
    );
    expect(getResponse.status).toBe(401);
    expect(await getResponse.json()).toMatchObject({
      error: { type: "authentication_error" },
    });
    expect(headResponse.status).toBe(getResponse.status);
    expect(headResponse.headers.get("content-type")).toBe(
      getResponse.headers.get("content-type"),
    );
    expect(headResponse.body).toBeNull();
    expect(inFlightRequestCount()).toBe(before);
  } finally {
    authMock.mockRestore();
  }
});
