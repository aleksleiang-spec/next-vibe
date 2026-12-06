/**
 * Request-id propagation: callApi mints one id per call, sends it as
 * x-request-id, and stamps it on its own failure report; the Next handler
 * adopts a well-formed client id (else mints one); the server logger stamps it
 * on every persisted row without splitting the error_logs fingerprint.
 */

import { hostname } from "node:os";

import {
  afterAll,
  beforeAll,
  describe,
  expect,
  it,
  jest,
  mock,
  spyOn,
} from "bun:test";
import type { JWTPublicPayloadType } from "next-vibe/identity/auth/types";
import { EngagementTypes } from "next-vibe/identity/lead/enum";
import * as cookies from "next-vibe/ui/lib/cookies";
import * as location from "next-vibe/ui/lib/location";

import webVitalsDefinition from "@/analytics/web-vitals/definition";
import ledgerDefinition from "@/chart-of-accounts/ledger/[accountId]/definition";
import creditsDefinition from "@/credits/definition";
import {
  CSRF_COOKIE_READABLE_HEADER_NAME,
  CSRF_REJECTED_HEADER_NAME,
  CSRF_RETRY_HEADER_NAME,
  CSRF_TOKEN_COOKIE_NAME,
  CSRF_TOKEN_HEADER_NAME,
  REQUEST_ID_HEADER_NAME,
} from "@/env/constants";
import trackingDefinition from "@/leads/tracking/definition";
import notificationCountDefinition from "@/notifications/unread-count/definition";
import signupDefinition from "@/user/public/signup/definition";

import type { CreateApiEndpointAny } from "../../core/definition/endpoint-base";
import { coreClientEnv, platform } from "../../core/env-client";
import {
  recordBrowserEdgeResponse,
  recordBrowserTransportFailure,
} from "../../logger/browser-transport-evidence";
import * as chunkReload from "../../logger/chunk-reload";
import { DOCUMENT_LEAD_HEADER } from "../../logger/document-lead-timing";
import { PAGE_BUILD_HEADER_NAME } from "../../logger/page-build-header";
import * as resourceDiagnostics from "../../logger/resource-diagnostics";
import type { EndpointLogger, LoggerMetadata } from "../../logger/types";
import { DOCUMENT_EDGE_REQUEST_HEADER } from "../../realtime/core/proxy-timing";

interface LogRow {
  level: "error" | "warn" | "info" | "debug" | "vibe";
  message: string;
  metadata: LoggerMetadata[];
}

function recordingLogger(rows: LogRow[]): EndpointLogger {
  return {
    info: (message, ...metadata): void => {
      rows.push({ level: "info", message, metadata });
    },
    warn: (message, ...metadata): void => {
      rows.push({ level: "warn", message, metadata });
    },
    error: (message, error, ...metadata): void => {
      rows.push({ level: "error", message, metadata: [error, ...metadata] });
    },
    vibe: (message, ...metadata): void => {
      rows.push({ level: "vibe", message, metadata });
    },
    debug: (message, ...metadata): void => {
      rows.push({ level: "debug", message, metadata });
    },
    isDebugEnabled: false,
  };
}

/** Every `requestId` value found in a row's metadata records. */
function requestIdsOf(row: LogRow): string[] {
  const ids: string[] = [];
  for (const m of row.metadata) {
    if (
      m !== null &&
      typeof m === "object" &&
      !Array.isArray(m) &&
      !(m instanceof Date) &&
      !(m instanceof Error) &&
      "requestId" in m &&
      typeof m["requestId"] === "string"
    ) {
      ids.push(m["requestId"]);
    }
  }
  return ids;
}

interface PersistCall {
  extraMeta: LoggerMetadata[];
  ignoreKeys: ReadonlySet<string> | undefined;
}
const persisted: PersistCall[] = [];

type PersistArgs = [
  level: string,
  message: string,
  error: LoggerMetadata,
  extraMeta: LoggerMetadata[],
  locale: string,
  options?: { fingerprintIgnoreKeys?: ReadonlySet<string> },
];

void mock.module("../../logger/db-persist", () => ({
  persistErrorLog: (...args: PersistArgs): void => {
    persisted.push({
      extraMeta: args[3],
      ignoreKeys: args[5]?.fingerprintIgnoreKeys,
    });
  },
}));

const originalFetch = globalThis.fetch;
const sentHeaders: Array<Partial<Record<string, string>>> = [];
const sentBodies: Array<RequestInit["body"]> = [];
const sentKeepalive: Array<boolean | undefined> = [];
const queuedResponses: Array<Response | Promise<Response>> = [];
function recordedResponse(): Response {
  return Response.json({ success: true, data: { recorded: 1 } });
}
let fetchFailures = 0;
let malformedError = false;
/** When set, answer with this 4xx envelope and echo the request id back. */
let refusalStatus: number | null = null;

describe("request id propagation", () => {
  beforeAll(() => {
    globalThis.fetch = Object.assign(
      (
        ...args: [input: string | URL | Request, init?: RequestInit]
      ): Promise<Response> => {
        const headers = args[1]?.headers;
        sentBodies.push(args[1]?.body);
        sentKeepalive.push(args[1]?.keepalive);
        sentHeaders.push(
          headers && !Array.isArray(headers) && !(headers instanceof Headers)
            ? { ...headers }
            : {},
        );
        if (fetchFailures > 0) {
          fetchFailures--;
          return Promise.reject(new TypeError("Failed to fetch"));
        }
        const queued = queuedResponses.shift();
        if (queued) {
          return Promise.resolve(queued);
        }
        if (refusalStatus !== null) {
          const limited = refusalStatus === 429;
          const echoed =
            headers && !Array.isArray(headers) && !(headers instanceof Headers)
              ? headers[REQUEST_ID_HEADER_NAME]
              : undefined;
          return Promise.resolve(
            new Response(
              JSON.stringify({
                success: false,
                message: limited
                  ? "Too many requests. Wait a moment and try again."
                  : "An account with this email already exists.",
                errorType: {
                  errorKey: limited
                    ? "errorTypes.too_many_requests"
                    : "errorTypes.conflict",
                  errorCode: refusalStatus,
                },
              }),
              {
                status: refusalStatus,
                headers: {
                  "content-type": "application/json",
                  ...(limited ? { "retry-after": "120" } : {}),
                  ...(echoed ? { [REQUEST_ID_HEADER_NAME]: echoed } : {}),
                },
              },
            ),
          );
        }
        return Promise.resolve(
          new Response(
            JSON.stringify(
              malformedError
                ? { message: "HTTPError" }
                : {
                    success: false,
                    message: "boom",
                    errorType: {
                      errorKey: "errorTypes.internal_error",
                      errorCode: 500,
                    },
                  },
            ),
            { status: 500, headers: { "content-type": "application/json" } },
          ),
        );
      },
      { preconnect: originalFetch.preconnect },
    );
  });

  it("reports a verified NetFree block without exposing the block URL", async () => {
    const { callApi } = await import("./call-api");
    const rows: LogRow[] = [];
    const encoder = new TextEncoder();
    const prefix = new ReadableStream<Uint8Array>({
      start(controller): void {
        controller.enqueue(encoder.encode('{"blockBy'));
        controller.enqueue(
          encoder.encode(
            'NetFree":true,"blockUrl":"https://filter.example/blocked/fixture"}',
          ),
        );
        // A filtering response can keep streaming after its identifying fields.
      },
    });
    queuedResponses.push(
      new Response(prefix, {
        status: 418,
        headers: { "content-type": "text/html" },
      }),
    );

    try {
      const result = await callApi<CreateApiEndpointAny>(
        creditsDefinition.GET,
        recordingLogger(rows),
        {
          isPublic: true,
          leadId: "00000000-0000-4000-8000-000000000002",
          roles: [],
        },
        "en-GLOBAL",
        undefined,
        undefined,
      );
      expect(result).toMatchObject({
        success: false,
        message:
          "NetFree blocked this request. Contact your network administrator.",
      });
      expect(rows).toContainEqual(
        expect.objectContaining({
          level: "error",
          message: "callApi: non-JSON response",
          metadata: expect.arrayContaining([
            expect.objectContaining({ status: 418, networkFilter: "netfree" }),
          ]),
        }),
      );
      expect(JSON.stringify(rows)).not.toContain("filter.example");
    } finally {
      queuedResponses.length = 0;
    }
  });

  it("distinguishes empty, script-only and unreadable HTML responses", async () => {
    const { callApi } = await import("./call-api");
    const headers = { "content-type": "text/html", "content-length": "561" };
    const cases = [
      {
        body: null,
        evidence: { outcome: "empty", responseBodyPresent: false },
      },
      {
        body: "<html><script>window.fixturePrivateValue=1</script></html>",
        evidence: { outcome: "no-visible-text", containsScript: true },
      },
      {
        body: new ReadableStream({
          start(controller): void {
            controller.error(new TypeError("fixturePrivateValue"));
          },
        }),
        evidence: {
          outcome: "unreadable",
          errorName: "TypeError",
          responseBodyPresent: true,
        },
      },
    ];
    try {
      for (const { body, evidence } of cases) {
        const rows: LogRow[] = [];
        queuedResponses.push(new Response(body, { headers }));
        const result = await callApi<CreateApiEndpointAny>(
          creditsDefinition.GET,
          recordingLogger(rows),
          {
            isPublic: true,
            leadId: "00000000-0000-4000-8000-000000000002",
            roles: [],
          },
          "en-GLOBAL",
          undefined,
          undefined,
        );
        expect(result.success).toBe(false);
        expect(rows).toContainEqual(
          expect.objectContaining({
            level: "error",
            message: "callApi: non-JSON response",
            metadata: expect.arrayContaining([
              expect.objectContaining({
                status: 200,
                bodyReadEvidence: expect.objectContaining(evidence),
              }),
            ]),
          }),
        );
        expect(JSON.stringify(rows)).not.toContain("fixturePrivateValue");
      }
    } finally {
      queuedResponses.length = 0;
    }
  });

  it("reports a non-API HTTP status while a foreign body is still open", async () => {
    const { callApi } = await import("./call-api");
    const rows: LogRow[] = [];
    let cancelled = false;
    const body = new ReadableStream<Uint8Array>({
      start(controller): void {
        controller.enqueue(
          new TextEncoder().encode(
            `<html><title>fixturePrivateValue</title>${" ".repeat(20_000)}`,
          ),
        );
      },
      cancel(): void {
        cancelled = true;
      },
    });
    const responseRequestId = "e591ed87-f9b3-4f4f-b16f-992ad06ec725";
    const response = new Response(body, {
      status: 200,
      headers: {
        "content-type": "text/html",
        [REQUEST_ID_HEADER_NAME]: responseRequestId,
      },
    });
    Object.defineProperty(response, "url", {
      value: "https://filter.example/private/fixturePrivateValue",
    });
    queuedResponses.push(response);

    try {
      const result = await callApi<CreateApiEndpointAny>(
        creditsDefinition.GET,
        recordingLogger(rows),
        {
          isPublic: true,
          leadId: "00000000-0000-4000-8000-000000000002",
          roles: [],
        },
        "en-GLOBAL",
        undefined,
        undefined,
      );
      expect(result.success).toBe(false);
      expect(cancelled).toBe(true);
      const failure = rows.find(
        (row) => row.message === "callApi: non-JSON response",
      );
      expect(failure && requestIdsOf(failure)).toContain(
        sentHeaders.at(-1)?.[REQUEST_ID_HEADER_NAME],
      );
      expect(JSON.stringify(rows)).not.toContain("fixturePrivateValue");
      expect(JSON.stringify(rows)).not.toContain("filter.example");
      expect(failure).toMatchObject({
        level: "error",
        metadata: expect.arrayContaining([
          expect.objectContaining({
            status: 200,
            responseRequestId,
            responseUrl: "different-origin",
            bodyReadEvidence: expect.objectContaining({
              outcome: "preview",
              containsTitle: true,
              sampledBytes: 20_000,
              reachedEnd: false,
            }),
          }),
        ]),
      });
    } finally {
      queuedResponses.length = 0;
    }
  });

  afterAll(() => {
    globalThis.fetch = originalFetch;
  });

  it("joins a failed HTTP response validation to the responding request", async () => {
    const { callApi } = await import("./call-api");
    const rows: LogRow[] = [];
    const responseRequestId = "e591ed87-f9b3-4f4f-b16f-992ad06ec725";
    queuedResponses.push(
      Response.json(
        { success: true, data: null },
        { headers: { [REQUEST_ID_HEADER_NAME]: responseRequestId } },
      ),
    );

    try {
      const result = await callApi<CreateApiEndpointAny>(
        creditsDefinition.GET,
        recordingLogger(rows),
        {
          isPublic: true,
          leadId: "00000000-0000-4000-8000-000000000002",
          roles: [],
        },
        "en-GLOBAL",
        undefined,
        undefined,
      );
      expect(result).toMatchObject({
        success: false,
        errorType: { errorKey: "errorTypes.validation_error" },
      });
      for (const message of [
        "Validation error details",
        "callApi: response failed schema validation: credits/GET",
      ]) {
        expect(rows).toContainEqual(
          expect.objectContaining({
            level: "error",
            message,
            metadata: expect.arrayContaining([
              expect.objectContaining({
                responseValidationDetail: expect.objectContaining({
                  bodyKind: "null",
                  phase: "rejected",
                  responseRequestId,
                  status: 200,
                }),
              }),
            ]),
          }),
        );
      }
    } finally {
      queuedResponses.length = 0;
    }
  });

  it("reports an edge upload rejection with the request body size", async () => {
    const { callApi } = await import("./call-api");
    const rows: LogRow[] = [];
    const request = { engagementType: EngagementTypes.WEBSITE_VISIT };
    queuedResponses.push(
      new Response("Request Entity Too Large", { status: 413 }),
    );

    try {
      const result = await callApi<CreateApiEndpointAny>(
        trackingDefinition.POST,
        recordingLogger(rows),
        {
          isPublic: true,
          leadId: "00000000-0000-4000-8000-000000000002",
          roles: [],
        },
        "en-GLOBAL",
        request,
        undefined,
      );
      expect(result).toMatchObject({
        success: false,
        message:
          "The server rejected this upload as too large. Remove or shrink files and try again.",
      });
      expect(rows).toContainEqual(
        expect.objectContaining({
          level: "error",
          message: "callApi: non-JSON response",
          metadata: expect.arrayContaining([
            expect.objectContaining({
              status: 413,
              requestBodyKind: "json",
              requestBodySize: JSON.stringify(request).length,
            }),
          ]),
        }),
      );
    } finally {
      queuedResponses.length = 0;
    }
  });

  it("sends the CSRF cookie header for a visit POST and omits it for a read", async () => {
    const { callApi } = await import("./call-api");
    const getCookie = spyOn(cookies, "getCookie").mockResolvedValue(
      "fixture-csrf-token",
    );
    const logger = recordingLogger([]);
    const user: JWTPublicPayloadType = {
      isPublic: true,
      leadId: "00000000-0000-4000-8000-000000000002",
      roles: [],
    };
    try {
      await callApi<CreateApiEndpointAny>(
        trackingDefinition.POST,
        logger,
        user,
        "en-GLOBAL",
        { engagementType: EngagementTypes.WEBSITE_VISIT },
        undefined,
      );
      expect(getCookie.mock.calls[0]?.[0]).toBe(CSRF_TOKEN_COOKIE_NAME);
      expect(sentHeaders.at(-1)?.[CSRF_TOKEN_HEADER_NAME]).toBe(
        "fixture-csrf-token",
      );
      getCookie.mockClear();
      await callApi<CreateApiEndpointAny>(
        creditsDefinition.GET,
        logger,
        user,
        "en-GLOBAL",
        undefined,
        undefined,
      );
      expect(getCookie).not.toHaveBeenCalled();
      expect(sentHeaders.at(-1)?.[CSRF_TOKEN_HEADER_NAME]).toBeUndefined();
    } finally {
      getCookie.mockRestore();
    }
  });

  it("sends telemetry beacons with keepalive on a visible page and other writes without", async () => {
    const { callApi } = await import("./call-api");
    const originalIsBrowser = platform.isBrowser;
    platform.isBrowser = true;
    const currentPath = spyOn(location, "getCurrentPathname").mockReturnValue(
      "/en-US/story",
    );
    const currentOrigin = spyOn(location, "getCurrentOrigin").mockReturnValue(
      new URL(coreClientEnv.NEXT_PUBLIC_APP_URL).origin,
    );
    const build = spyOn(chunkReload, "currentBuildId").mockReturnValue(
      "33xwzN6MC7WA7joTPPxPw",
    );
    const documentEdgeRequestId = "00000000-0000-4000-8000-000000000005";
    const navigation = spyOn(
      resourceDiagnostics,
      "navigationTimingEvidence",
    ).mockReturnValue({
      documentEdgeTimingNode: "s1",
      documentEdgeRequestId,
      documentProxyTimingStage: null,
      documentNavigationType: "navigate",
      documentNavigationPath: "/en-US/story",
    });
    const documentLead = spyOn(
      resourceDiagnostics,
      "documentLeadTimingEvidence",
    ).mockReturnValue("cookie-set");
    const user = {
      isPublic: true,
      leadId: "00000000-0000-4000-8000-000000000003",
      roles: [],
    } satisfies JWTPublicPayloadType;
    try {
      const before = sentKeepalive.length;
      queuedResponses.push(recordedResponse(), recordedResponse());
      await callApi<CreateApiEndpointAny>(
        webVitalsDefinition.POST,
        recordingLogger([]),
        user,
        "en-US",
        webVitalsDefinition.POST.examples.requests?.default,
        undefined,
      );
      await callApi<CreateApiEndpointAny>(
        trackingDefinition.POST,
        recordingLogger([]),
        user,
        "en-US",
        { engagementType: EngagementTypes.WEBSITE_VISIT },
        undefined,
      );
      queuedResponses.push(recordedResponse());
      await callApi<CreateApiEndpointAny>(
        signupDefinition.PATCH,
        recordingLogger([]),
        user,
        "en-US",
        { pendingId: "00000000-0000-4000-8000-000000000004" },
        undefined,
      );
      expect(sentKeepalive.slice(before)).toEqual([true, true, undefined]);
      expect(
        sentHeaders
          .slice(before)
          .map((headers) => headers[PAGE_BUILD_HEADER_NAME]),
      ).toEqual(Array<string>(3).fill("33xwzN6MC7WA7joTPPxPw"));
      expect(
        sentHeaders
          .slice(before)
          .map((headers) => headers[DOCUMENT_EDGE_REQUEST_HEADER]),
      ).toEqual(Array<string>(3).fill(documentEdgeRequestId));
      expect(
        sentHeaders
          .slice(before)
          .map((headers) => headers[DOCUMENT_LEAD_HEADER]),
      ).toEqual(["cookie-set", "cookie-set", undefined]);

      const failures: LogRow[] = [];
      fetchFailures = 1;
      await callApi<CreateApiEndpointAny>(
        trackingDefinition.POST,
        recordingLogger(failures),
        user,
        "en-US",
        { engagementType: EngagementTypes.WEBSITE_VISIT },
        undefined,
      );
      const failure = failures.find(
        ({ message }) => message === "Endpoint transport failed: POST request",
      );
      expect(failure?.metadata).toContainEqual(
        expect.objectContaining({
          reportedPageBuildId: sentHeaders.at(-1)?.[PAGE_BUILD_HEADER_NAME],
          responseReceived: false,
        }),
      );
    } finally {
      platform.isBrowser = originalIsBrowser;
      currentPath.mockRestore();
      currentOrigin.mockRestore();
      build.mockRestore();
      navigation.mockRestore();
      documentLead.mockRestore();
      fetchFailures = 0;
      queuedResponses.length = 0;
    }
  });

  it("reports overlapping keepalive POST dispatches without the body", async () => {
    const { callApi } = await import("./call-api");
    const dom = await import("next-vibe/ui/lib/dom");
    const visibility = spyOn(dom, "getVisibilityState").mockReturnValue(
      "visible",
    );
    const origin = spyOn(location, "getCurrentOrigin").mockReturnValue(
      new URL(coreClientEnv.NEXT_PUBLIC_APP_URL).origin,
    );
    const path = spyOn(location, "getCurrentPathname").mockReturnValue(
      "/en-US/story",
    );
    const originalIsBrowser = platform.isBrowser;
    platform.isBrowser = true;
    const firstSent = Promise.withResolvers<void>();
    const secondSent = Promise.withResolvers<void>();
    const firstResponse = Promise.withResolvers<Response>();
    const secondResponse = Promise.withResolvers<Response>();
    const transport = spyOn(globalThis, "fetch")
      .mockImplementationOnce(
        Object.assign(
          () => {
            firstSent.resolve();
            return firstResponse.promise;
          },
          { preconnect: originalFetch.preconnect },
        ),
      )
      .mockImplementationOnce(
        Object.assign(
          () => {
            secondSent.resolve();
            return secondResponse.promise;
          },
          { preconnect: originalFetch.preconnect },
        ),
      );
    const user = {
      isPublic: true,
      leadId: "00000000-0000-4000-8000-000000000003",
      roles: [],
    } satisfies JWTPublicPayloadType;
    const source = "Résumé non-ASCII";
    const data = {
      engagementType: EngagementTypes.FORM_SUBMIT,
      metadata: { source },
    };
    const bodyBytes = new TextEncoder().encode(JSON.stringify(data)).byteLength;
    const send = (
      rows: LogRow[],
    ): ReturnType<typeof callApi<CreateApiEndpointAny>> =>
      callApi<CreateApiEndpointAny>(
        trackingDefinition.POST,
        recordingLogger(rows),
        user,
        "en-US",
        data,
        undefined,
      );
    const firstRows: LogRow[] = [];
    const secondRows: LogRow[] = [];
    try {
      const firstCall = send(firstRows);
      await firstSent.promise;
      const secondCall = send(secondRows);
      await secondSent.promise;

      firstResponse.reject(new TypeError("Failed to fetch"));
      expect((await firstCall).success).toBe(false);
      secondResponse.reject(new TypeError("Failed to fetch"));
      expect((await secondCall).success).toBe(false);
      expect(transport).toHaveBeenCalledTimes(2);
      for (const { rows, otherBytes } of [
        { rows: firstRows, otherBytes: 0 },
        { rows: secondRows, otherBytes: bodyBytes },
      ]) {
        const failure = rows.find(
          ({ message }) =>
            message === "Endpoint transport failed: POST request",
        );
        expect(failure?.metadata).toContainEqual(
          expect.objectContaining({
            fetchTimingCandidate: expect.objectContaining({
              dispatch: {
                overlappingSameResourceFetch: true,
                keepaliveBodyBytes: bodyBytes,
                otherPendingKeepaliveBodyBytes: otherBytes,
              },
            }),
          }),
        );
        expect(JSON.stringify(failure?.metadata)).not.toContain(source);
      }
    } finally {
      firstResponse.resolve(recordedResponse());
      secondResponse.resolve(recordedResponse());
      transport.mockRestore();
      origin.mockRestore();
      path.mockRestore();
      visibility.mockRestore();
      platform.isBrowser = originalIsBrowser;
    }
  });

  it.each([true, false])(
    "replays a POST only when the edge proves it was rejected before dispatch (%s)",
    async (rejectedBeforeDispatch) => {
      const { callApi } = await import("./call-api");
      const originalIsBrowser = platform.isBrowser;
      platform.isBrowser = true;
      const origin = spyOn(location, "getCurrentOrigin").mockReturnValue(
        new URL(coreClientEnv.NEXT_PUBLIC_APP_URL).origin,
      );
      const currentPath = spyOn(location, "getCurrentPathname").mockReturnValue(
        "/en-US/story",
      );
      const rows: LogRow[] = [];
      const before = sentHeaders.length;
      const edgeRequestId = "00000000-0000-4000-8000-000000000022";
      queuedResponses.push(
        Response.json(
          {
            success: false,
            message: "Service temporarily unavailable",
            errorType: {
              errorKey: "errorTypes.internal_error",
              errorCode: 503,
            },
          },
          {
            status: 503,
            headers: {
              "server-timing": `vibe-edge;desc="s2", vibe-edge-request;desc="${edgeRequestId}"`,
              ...(rejectedBeforeDispatch
                ? { "x-ha-request-outcome": "pre-dispatch" }
                : {}),
            },
          },
        ),
      );
      if (rejectedBeforeDispatch) {
        queuedResponses.push(
          Response.json({
            success: true,
            data: trackingDefinition.POST.examples.responses?.default,
          }),
        );
      }
      try {
        const result = await callApi<CreateApiEndpointAny>(
          trackingDefinition.POST,
          recordingLogger(rows),
          {
            isPublic: true,
            leadId: "00000000-0000-4000-8000-000000000002",
            roles: [],
          },
          "en-US",
          { engagementType: EngagementTypes.WEBSITE_VISIT },
          undefined,
        );
        expect(result.success).toBe(rejectedBeforeDispatch);
        const requestIds = sentHeaders
          .slice(before)
          .map((headers) => headers[REQUEST_ID_HEADER_NAME]);
        expect(requestIds).toHaveLength(rejectedBeforeDispatch ? 2 : 1);
        if (rejectedBeforeDispatch) {
          expect(requestIds[0]).toBe(requestIds[1]);
          expect(sentBodies[before]).toBe(sentBodies[before + 1]);
          expect(
            rows.filter(({ level }) => level === "error" || level === "warn"),
          ).toEqual([]);
          expect(rows).toContainEqual(
            expect.objectContaining({
              level: "info",
              message: "API request completed after edge admission retry",
            }),
          );
        } else {
          expect(rows.some(({ level }) => level === "error")).toBe(true);
        }
      } finally {
        platform.isBrowser = originalIsBrowser;
        origin.mockRestore();
        currentPath.mockRestore();
        queuedResponses.length = 0;
      }
    },
  );

  it.each([
    {
      reason: "csrf_header_missing",
      initialToken: null,
      freshToken: null,
      cookieRecheck: "unreadable",
      sameOrigin: true,
    },
    {
      reason: "csrf_token_mismatch",
      initialToken: "fixture-initial-token",
      freshToken: "fixture-initial-token",
      cookieRecheck: "unchanged",
      sameOrigin: true,
    },
    {
      reason: "csrf_header_missing",
      initialToken: null,
      freshToken: "fixture-fresh-token",
      cookieRecheck: "changed",
      sameOrigin: true,
    },
    {
      reason: "csrf_header_missing",
      initialToken: null,
      freshToken: null,
      cookieRecheck: "unreadable",
      sameOrigin: false,
    },
  ])(
    "reports the visit CSRF refusal with cookie state $cookieRecheck and same origin $sameOrigin",
    async ({ reason, initialToken, freshToken, cookieRecheck, sameOrigin }) => {
      const { callApi } = await import("./call-api");
      const getCookie = spyOn(cookies, "getCookie")
        .mockResolvedValueOnce(initialToken)
        .mockResolvedValueOnce(freshToken);
      const originalIsBrowser = platform.isBrowser;
      platform.isBrowser = true;
      const currentOrigin = spyOn(location, "getCurrentOrigin").mockReturnValue(
        sameOrigin
          ? new URL(coreClientEnv.NEXT_PUBLIC_APP_URL).origin
          : "https://unrelated.example",
      );
      const currentPath = spyOn(location, "getCurrentPathname").mockReturnValue(
        "/en-GLOBAL",
      );
      const rows: LogRow[] = [];
      const edgeRequestId = "4b0c1d7e-8f1a-4c2b-9d3e-5f6a7b8c9d0e";
      const beforeFetch = sentHeaders.length;
      const retried = cookieRecheck === "changed";
      const refusal = (requestId: string): Response =>
        Response.json(
          {
            success: false,
            message: "CSRF validation failed",
            errorType: { errorKey: "errorTypes.forbidden", errorCode: 403 },
          },
          {
            status: 403,
            headers: {
              [CSRF_REJECTED_HEADER_NAME]: reason,
              [REQUEST_ID_HEADER_NAME]: requestId,
              "server-timing": `vibe-edge-request;desc="${edgeRequestId}"`,
            },
          },
        );
      try {
        const result = await callApi<CreateApiEndpointAny>(
          trackingDefinition.POST,
          recordingLogger(rows),
          {
            isPublic: true,
            leadId: "00000000-0000-4000-8000-000000000002",
            roles: [],
          },
          "en-GLOBAL",
          { engagementType: EngagementTypes.WEBSITE_VISIT },
          undefined,
          (id) => {
            queuedResponses.push(refusal(id));
            if (retried) {
              queuedResponses.push(refusal(id));
            }
          },
        );
        expect(result).toMatchObject({ success: false });
        const requests = sentHeaders.slice(beforeFetch);
        expect(requests).toHaveLength(retried ? 2 : 1);
        expect(requests[0]?.[CSRF_TOKEN_HEADER_NAME]).toBe(
          initialToken ?? undefined,
        );
        expect(requests[0]?.[CSRF_COOKIE_READABLE_HEADER_NAME]).toBe(
          sameOrigin ? (initialToken ? "1" : "0") : undefined,
        );
        if (retried) {
          expect(requests[1]?.[CSRF_RETRY_HEADER_NAME]).toBe("1");
          expect(requests[1]?.[CSRF_TOKEN_HEADER_NAME]).toBe(freshToken);
          expect(requests[1]?.[CSRF_COOKIE_READABLE_HEADER_NAME]).toBe("1");
        }
        const requestId = requests[0]?.[REQUEST_ID_HEADER_NAME];
        expect(rows).toContainEqual(
          expect.objectContaining({
            level: "warn",
            message: "Endpoint call rejected: leads/tracking/POST",
            metadata: expect.arrayContaining([
              expect.objectContaining({
                requestId,
                status: 403,
                csrfHeaderSent: retried || initialToken !== null,
                csrfRejectionReason: reason,
                csrfInitialResponseRequestId: requestId,
                csrfInitialHeaderSent: initialToken !== null,
                csrfInitialEdgeRequestId: edgeRequestId,
                csrfCookieRecheck: cookieRecheck,
              }),
            ]),
          }),
        );
        expect(JSON.stringify(rows)).not.toContain("fixture-initial-token");
        expect(JSON.stringify(rows)).not.toContain("fixture-fresh-token");
      } finally {
        platform.isBrowser = originalIsBrowser;
        currentOrigin.mockRestore();
        currentPath.mockRestore();
        getCookie.mockRestore();
        queuedResponses.length = 0;
      }
    },
  );

  it("distinguishes overlapping same-origin pre-request failures from sequential retries", async () => {
    const { describePreRequestFailure } = await import("./call-api");
    const first = { reportedAt: 9_000, noRequestStart: true };
    expect(describePreRequestFailure(true, 900, first)).toBe(
      "overlapping-no-request-start",
    );
    expect(describePreRequestFailure(true, 9_000, first)).toBe(
      "single-no-request-start",
    );
    expect(describePreRequestFailure(true, 900, undefined)).toBe(
      "single-no-request-start",
    );
    expect(
      describePreRequestFailure(true, 900, { ...first, noRequestStart: false }),
    ).toBe("single-no-request-start");
    expect(describePreRequestFailure(false, 900, first)).toBeUndefined();
  });

  it("reports a proxy error envelope without handing a malformed error to callers", async () => {
    const { callApi } = await import("./call-api");
    const rows: LogRow[] = [];
    malformedError = true;
    try {
      const result = await callApi<CreateApiEndpointAny>(
        creditsDefinition.GET,
        recordingLogger(rows),
        {
          isPublic: true,
          leadId: "00000000-0000-4000-8000-000000000002",
          roles: [],
        },
        "en-GLOBAL",
        undefined,
        undefined,
      );
      expect(result.success).toBe(false);
      expect(result.errorType?.errorKey).toBe("errorTypes.http_error");
      expect(
        rows.some(
          (row) =>
            row.level === "error" &&
            row.message.startsWith("Endpoint call failed"),
        ),
      ).toBe(true);
    } finally {
      malformedError = false;
    }
  });

  it("records the shape of an unrecognized JSON 200 without its values", async () => {
    const { callApi } = await import("./call-api");
    const rows: LogRow[] = [];
    queuedResponses.push(
      Response.json({
        success: "fixture-private-value",
        message: "fixture-private-message",
        data: { privateField: "fixture-private-data" },
      }),
    );
    const result = await callApi<CreateApiEndpointAny>(
      webVitalsDefinition.POST,
      recordingLogger(rows),
      {
        isPublic: true,
        leadId: "00000000-0000-4000-8000-000000000003",
        roles: [],
      },
      "en-US",
      webVitalsDefinition.POST.examples.requests?.default,
      undefined,
    );
    expect(result.success).toBe(false);
    expect(rows).toContainEqual(
      expect.objectContaining({
        level: "error",
        message: "Endpoint call failed: analytics/web-vitals/POST",
        metadata: [
          expect.objectContaining({
            status: 200,
            malformedResponseShape: {
              bodyKind: "object",
              bodyFieldCount: 3,
              successField: "non-boolean",
              hasData: true,
              hasError: false,
              hasErrorType: false,
              hasMessage: true,
              hasAppCors: false,
              hasHaUpstream: false,
              responseType: "default",
              responseUrl: "missing",
              timingPhase: "unavailable",
              timingStatus: null,
              timingSource: null,
              workerStartObserved: null,
            },
          }),
        ],
      }),
    );
    expect(JSON.stringify(rows)).not.toContain("fixture-private");
  });

  it("skips the lead-bound onboarding write on a crawler document", async () => {
    const { trackOnboarding } =
      await import("../../agent/ai-stream/stream/widget/selector/selector-onboarding/track");
    const querySelector = mock(() => ({ content: "1" }));
    const locationRead = spyOn(location, "getCurrentUrl");
    const rows: LogRow[] = [];
    Object.defineProperty(globalThis, "document", {
      configurable: true,
      value: { querySelector },
    });
    try {
      trackOnboarding(recordingLogger(rows), "shown", { mode: "full" });
      expect(querySelector).toHaveBeenCalledWith(
        'meta[name="vibe-verified-crawler"][content="1"]',
      );
      expect(locationRead).not.toHaveBeenCalled();
      expect(rows).toEqual([]);
    } finally {
      Reflect.deleteProperty(globalThis, "document");
      locationRead.mockRestore();
    }
  });

  it("records the onboarding step on its one no-response transport error", async () => {
    const { trackOnboarding } =
      await import("../../agent/ai-stream/stream/widget/selector/selector-onboarding/track");
    const url = spyOn(location, "getCurrentUrl").mockReturnValue(
      "https://app.example/en-US",
    );
    const rows: LogRow[] = [];
    const logger = recordingLogger(rows);
    const report = Promise.withResolvers<void>();
    try {
      fetchFailures = 1;
      trackOnboarding(
        {
          ...logger,
          error: (message, ...metadata): void => {
            logger.error(message, ...metadata);
            if (message === "Endpoint transport failed: POST request") {
              report.resolve();
            }
          },
        },
        "dismissed",
        { mode: "full" },
      );
      await report.promise;
      await new Promise<void>((resolve) => {
        setTimeout(resolve, 0);
      });
      const failures = rows.filter(
        ({ level }) => level === "error" || level === "warn",
      );
      expect(failures).toEqual([
        expect.objectContaining({
          level: "error",
          message: "Endpoint transport failed: POST request",
          metadata: expect.arrayContaining([
            expect.objectContaining({
              trackingEngagementType: EngagementTypes.FORM_SUBMIT,
              requestId: sentHeaders.at(-1)?.[REQUEST_ID_HEADER_NAME],
              status: null,
            }),
            { onboardingEvent: "dismissed", onboardingMode: "full" },
          ]),
        }),
      ]);
      expect(sentHeaders.at(-1)?.[REQUEST_ID_HEADER_NAME]).toBeDefined();
      expect(JSON.stringify(failures)).not.toContain(
        "https://app.example/en-US",
      );
    } finally {
      fetchFailures = 0;
      url.mockRestore();
    }
  });

  it("keeps the onboarding warning when the endpoint responded with a refusal", async () => {
    const { trackOnboarding } =
      await import("../../agent/ai-stream/stream/widget/selector/selector-onboarding/track");
    const url = spyOn(location, "getCurrentUrl").mockReturnValue(
      "https://app.example/en-US",
    );
    const dom = await import("next-vibe/ui/lib/dom");
    const visibility = spyOn(dom, "getVisibilityState").mockReturnValue(
      "visible",
    );
    const rows: LogRow[] = [];
    const logger = recordingLogger(rows);
    const report = Promise.withResolvers<void>();
    try {
      refusalStatus = 409;
      trackOnboarding(
        {
          ...logger,
          warn: (message, ...metadata): void => {
            logger.warn(message, ...metadata);
            if (message === "Onboarding tracking write unconfirmed") {
              report.resolve();
            }
          },
        },
        "shown",
        { mode: "arrival" },
      );
      await report.promise;
      expect(rows.at(-1)?.metadata).toContainEqual(
        expect.objectContaining({
          requestId: sentHeaders.at(-1)?.[REQUEST_ID_HEADER_NAME],
          event: "shown",
          mode: "arrival",
          errorCode: 409,
        }),
      );
    } finally {
      refusalStatus = null;
      url.mockRestore();
      visibility.mockRestore();
    }
  });

  it("keeps unrecognized tracking event values out of transport logs", async () => {
    const { callApi } = await import("./call-api");
    const rows: LogRow[] = [];
    const customValue = "private-unrecognized-engagement-value";
    try {
      fetchFailures = 1;
      await callApi<CreateApiEndpointAny>(
        trackingDefinition.POST,
        recordingLogger(rows),
        {
          isPublic: true,
          leadId: "00000000-0000-4000-8000-000000000002",
          roles: [],
        },
        "en-GLOBAL",
        { engagementType: customValue },
        undefined,
      );
      const transport = rows.find(
        (row) => row.message === "Endpoint transport failed: POST request",
      );
      expect(transport).toBeDefined();
      expect(JSON.stringify(transport?.metadata)).not.toContain(customValue);
      expect(JSON.stringify(transport?.metadata)).not.toContain(
        "trackingEngagementType",
      );
    } finally {
      fetchFailures = 0;
    }
  });

  it("client sends x-request-id and reports the failure with the same id", async () => {
    const { callApi } = await import("./call-api");
    const rows: LogRow[] = [];
    const result = await callApi(
      ledgerDefinition.GET,
      recordingLogger(rows),
      {
        isPublic: false,
        id: "00000000-0000-4000-8000-000000000001",
        leadId: "00000000-0000-4000-8000-000000000002",
        roles: [],
      },
      "en-GLOBAL",
      {
        page: 1,
        pageSize: 20,
        dateFrom: new Date("2026-01-01T00:00:00Z"),
        dateTo: new Date("2026-01-31T00:00:00Z"),
      },
      { accountId: "00000000-0000-4000-8000-0000000000aa" },
    );
    expect(result.success).toBe(false);

    const sent = sentHeaders.at(-1)?.[REQUEST_ID_HEADER_NAME];
    expect(typeof sent).toBe("string");
    expect(sentHeaders.at(-1)?.["Accept"]).toBe("application/json, */*;q=0.1");

    const failure = rows.find((r) =>
      r.message.startsWith("Endpoint call failed"),
    );
    expect(failure).toBeDefined();
    expect(failure ? requestIdsOf(failure) : []).toContain(sent ?? "");
  });

  it.each([409, 429])(
    "returns a %i refusal without re-reporting it",
    async (status) => {
      const { callApi } = await import("./call-api");
      const rows: LogRow[] = [];
      refusalStatus = status;
      try {
        const result = await callApi(
          ledgerDefinition.GET,
          recordingLogger(rows),
          {
            isPublic: false,
            id: "00000000-0000-4000-8000-000000000001",
            leadId: "00000000-0000-4000-8000-000000000002",
            roles: [],
          },
          "en-GLOBAL",
          {
            page: 1,
            pageSize: 20,
            dateFrom: new Date("2026-01-01T00:00:00Z"),
            dateTo: new Date("2026-01-31T00:00:00Z"),
          },
          { accountId: "00000000-0000-4000-8000-0000000000aa" },
        );
        expect(result.success).toBe(false);
        if (!result.success) {
          expect(result.errorType.errorCode).toBe(status);
        }
      } finally {
        refusalStatus = null;
      }
      expect(
        rows.filter((r) => r.level === "warn" || r.level === "error"),
      ).toHaveLength(0);
      expect(
        rows.some((r) => r.message === "callApi: refusal logged by the server"),
      ).toBe(true);
    },
  );

  it("each call gets its own id", async () => {
    const { callApi } = await import("./call-api");
    const user = {
      isPublic: false as const,
      id: "00000000-0000-4000-8000-000000000001",
      leadId: "00000000-0000-4000-8000-000000000002",
      roles: [],
    };
    await callApi(
      ledgerDefinition.GET,
      recordingLogger([]),
      user,
      "en-GLOBAL",
      {
        page: 1,
        pageSize: 20,
        dateFrom: new Date("2026-01-01T00:00:00Z"),
        dateTo: new Date("2026-01-31T00:00:00Z"),
      },
      { accountId: "00000000-0000-4000-8000-0000000000aa" },
    );
    await callApi(
      ledgerDefinition.GET,
      recordingLogger([]),
      user,
      "en-GLOBAL",
      {
        page: 1,
        pageSize: 20,
        dateFrom: new Date("2026-01-01T00:00:00Z"),
        dateTo: new Date("2026-01-31T00:00:00Z"),
      },
      { accountId: "00000000-0000-4000-8000-0000000000aa" },
    );
    const [a, b] = sentHeaders.slice(-2).map((h) => h[REQUEST_ID_HEADER_NAME]);
    expect(a).toBeDefined();
    expect(a).not.toBe(b);
  });

  it("reports and retries interrupted reads and unstructured HTTP failures once", async () => {
    const documentDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      "document",
    );
    const navigatorDescriptor = Object.getOwnPropertyDescriptor(
      navigator,
      "onLine",
    );
    Object.defineProperty(globalThis, "document", {
      configurable: true,
      value: { visibilityState: "visible" },
    });
    Object.defineProperty(navigator, "onLine", {
      configurable: true,
      value: true,
    });
    const clock = spyOn(Date, "now").mockReturnValue(1_795_407_002_300);
    try {
      const { callApi } = await import("./call-api");
      recordBrowserTransportFailure(
        "websocket",
        "browser-socket-request",
        Date.now() - 7_000,
      );
      recordBrowserEdgeResponse({
        at: Date.now() - 500,
        requestId: "other-api-request",
        edgeRequestId: "edge-request",
        node: "s1",
        status: 200,
      });
      const rows: LogRow[] = [];
      const before = sentHeaders.length;
      fetchFailures = 2;
      const result = await callApi<CreateApiEndpointAny>(
        creditsDefinition.GET,
        recordingLogger(rows),
        {
          isPublic: true,
          leadId: "00000000-0000-4000-8000-000000000002",
          roles: [],
        },
        "en-GLOBAL",
        undefined,
        undefined,
      );
      expect(result.success).toBe(false);
      const ids = sentHeaders
        .slice(before)
        .map((headers) => headers[REQUEST_ID_HEADER_NAME]);
      expect(ids).toHaveLength(2);
      expect(ids[0]).not.toBe(ids[1]);
      const failures = rows.filter(
        (row) => row.message === "Endpoint transport failed: GET request",
      );
      expect(failures).toHaveLength(2);
      expect(failures[0]?.metadata).toContainEqual(
        expect.objectContaining({
          // One class row across endpoints; the sample still names it
          endpoint: "credits/GET",
          requestTrigger: "steady",
          onlineEventDuringRequest: false,
          requestId: ids[0],
          retryRequestId: ids[1],
          retryOutcome: "failed",
          retryStatus: null,
          browserTransportDetail: {
            transport: "websocket",
            requestId: "browser-socket-request",
            offsetMs: -7_000,
            edgeResponse: {
              requestId: "other-api-request",
              edgeRequestId: "edge-request",
              node: "s1",
              status: 200,
              offsetMs: -500,
            },
          },
        }),
      );
      expect(failures[1]?.metadata).toContainEqual(
        expect.objectContaining({
          errorCode: null,
          responseReceived: false,
          failurePhase: "fetch",
          fetchToHeadersMs: null,
          headersToReportMs: null,
          networkFailureKind: "early-failure",
          requestStartedAtMs: 1_795_407_002_300,
          documentEdgeRequestId: null,
          previousTransportFailureRequestId: ids[0],
          retryOfRequestId: ids[0],
          requestId: ids[1],
        }),
      );

      const beforeInterruptedBody = sentHeaders.length;
      queuedResponses.push(
        new Response(
          new ReadableStream({
            start(controller): void {
              controller.error(new TypeError("Failed to fetch"));
            },
          }),
          {
            headers: {
              "content-type": "application/json",
              "content-length": "320",
              "content-encoding": "gzip",
              [REQUEST_ID_HEADER_NAME]: "4b0c1d7e-8f1a-4c2b-9d3e-5f6a7b8c9d0e",
            },
          },
        ),
        Response.json(
          {
            success: false,
            message: "Missing credits",
            errorType: { errorKey: "errorTypes.not_found", errorCode: 404 },
          },
          { status: 404 },
        ),
      );
      const bodyResult = await callApi<CreateApiEndpointAny>(
        creditsDefinition.GET,
        recordingLogger(rows),
        {
          isPublic: true,
          leadId: "00000000-0000-4000-8000-000000000002",
          roles: [],
        },
        "en-GLOBAL",
        undefined,
        undefined,
      );
      expect(bodyResult.success).toBe(false);
      expect(bodyResult.errorType?.errorKey).toBe("errorTypes.not_found");
      expect(sentHeaders.length - beforeInterruptedBody).toBe(2);
      expect(rows).toContainEqual(
        expect.objectContaining({
          level: "error",
          message: "Endpoint transport failed: GET request",
          metadata: expect.arrayContaining([
            expect.objectContaining({
              endpoint: "credits/GET",
              failurePhase: "response-body",
              status: 200,
              responseReceived: true,
              responseRequestId: "4b0c1d7e-8f1a-4c2b-9d3e-5f6a7b8c9d0e",
              bodyReadEvidence: {
                declaredLengthBytes: 320,
                hasContentEncoding: true,
                responseBodyPresent: true,
                responseBodyUsed: true,
                appDeadline: null,
                pagehideDuringRead: false,
                visibilityAtReadFailure: "visible",
                timingCandidateCount: null,
                timingPhase: "unavailable",
                encodedBodySize: null,
                decodedBodySize: null,
              },
            }),
          ]),
        }),
      );

      const beforeNotification = sentHeaders.length;
      queuedResponses.push(
        new Response(
          new ReadableStream({
            start(controller): void {
              controller.error(new DOMException("Aborted", "AbortError"));
            },
          }),
          { status: 403, headers: { "content-type": "application/json" } },
        ),
        Response.json({ success: true, data: { unreadCount: 3 } }),
      );
      const count = await callApi<CreateApiEndpointAny>(
        notificationCountDefinition.GET,
        recordingLogger(rows),
        {
          isPublic: true,
          leadId: "00000000-0000-4000-8000-000000000002",
          roles: [],
        },
        "en-GLOBAL",
        undefined,
        undefined,
      );
      expect(count).toEqual({ success: true, data: { unreadCount: 3 } });
      expect(sentHeaders.length - beforeNotification).toBe(2);
      expect(rows).toContainEqual(
        expect.objectContaining({
          level: "info",
          message: "Endpoint request completed on retry",
          metadata: expect.arrayContaining([
            expect.objectContaining({
              endpoint: "notifications/unread-count/GET",
              failurePhase: "response-body",
              status: 403,
              retryOutcome: "succeeded",
              retryStatus: 200,
            }),
          ]),
        }),
      );

      // A different GET receives a framework page instead of an endpoint
      // response. Retry that read once and return the real endpoint's result.
      const beforeLedger = sentHeaders.length;
      queuedResponses.push(
        new Response("<h1>Not Found</h1>", {
          status: 404,
          headers: { "content-type": "text/html" },
        }),
        Response.json(
          {
            success: false,
            message: "Missing account",
            errorType: { errorKey: "errorTypes.not_found", errorCode: 404 },
          },
          { status: 404 },
        ),
      );
      const ledgerResult = await callApi(
        ledgerDefinition.GET,
        recordingLogger(rows),
        {
          isPublic: false,
          id: "00000000-0000-4000-8000-000000000001",
          leadId: "00000000-0000-4000-8000-000000000002",
          roles: [],
        },
        "en-GLOBAL",
        {
          page: 1,
          pageSize: 20,
          dateFrom: new Date("2026-01-01T00:00:00Z"),
          dateTo: new Date("2026-01-31T00:00:00Z"),
        },
        { accountId: "00000000-0000-0000-0000-0000000000aa" },
      );
      expect(ledgerResult.success).toBe(false);
      expect(ledgerResult.errorType?.errorKey).toBe("errorTypes.not_found");
      expect(sentHeaders.length - beforeLedger).toBe(2);
      expect(
        rows.some((row) => row.message === "callApi: non-JSON response"),
      ).toBe(true);
    } finally {
      clock.mockRestore();
      fetchFailures = 0;
      queuedResponses.length = 0;
      Object.defineProperty(
        globalThis,
        "document",
        documentDescriptor ?? { configurable: true, value: undefined },
      );
      Object.defineProperty(
        navigator,
        "onLine",
        navigatorDescriptor ?? { configurable: true, value: undefined },
      );
    }
  });

  it("retries only opted-in signup status reads and logs the interrupted request", async () => {
    const documentDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      "document",
    );
    const navigatorDescriptor = Object.getOwnPropertyDescriptor(
      navigator,
      "onLine",
    );
    Object.defineProperty(globalThis, "document", {
      configurable: true,
      value: { visibilityState: "visible" },
    });
    Object.defineProperty(navigator, "onLine", {
      configurable: true,
      value: true,
    });
    try {
      const { executeMutation } = await import("./mutation-executor");
      const rows: LogRow[] = [];
      const pendingId = "00000000-0000-4000-8000-000000000001";
      const user: JWTPublicPayloadType = {
        isPublic: true,
        leadId: "00000000-0000-4000-8000-000000000002",
        roles: [],
      };
      const ids: string[] = [];
      const options = { retryReadOnlyTransport: true };
      const run = (
        requestData: typeof signupDefinition.PATCH.types.RequestOutput,
        settings?: typeof options,
      ): ReturnType<typeof executeMutation<typeof signupDefinition.PATCH>> =>
        executeMutation({
          endpoint: signupDefinition.PATCH,
          logger: recordingLogger(rows),
          user,
          locale: "en-GLOBAL",
          requestData,
          pathParams: undefined,
          options: settings,
          onRequestId: (id) => {
            ids.push(id);
          },
        });

      fetchFailures = 1;
      const statusData = {
        address: "fixture@example.test",
        message: "Check your email.",
      };
      const retryEdgeRequestId = "4b0c1d7e-8f1a-4c2b-9d3e-5f6a7b8c9d0e";
      queuedResponses.push(
        Response.json(
          { success: true, data: statusData },
          {
            headers: {
              "server-timing": `vibe-edge;desc="s2", vibe-edge-request;desc="${retryEdgeRequestId}"`,
            },
          },
        ),
      );
      const beforeStatus = sentHeaders.length;
      const status = await run({ pendingId }, options);
      expect(status).toMatchObject({ success: true, data: statusData });
      expect(sentHeaders.length - beforeStatus).toBe(2);
      expect(ids).toHaveLength(2);
      expect(ids[0]).not.toBe(ids[1]);
      expect(rows).toContainEqual(
        expect.objectContaining({
          level: "info",
          message: "Endpoint request completed on retry",
          metadata: expect.arrayContaining([
            expect.objectContaining({
              requestId: ids[0],
              failurePhase: "fetch",
              retryRequestId: ids[1],
              retryOutcome: "succeeded",
              retryStatus: 200,
              retryEdgeTimingNode: "s2",
              retryEdgeRequestId,
            }),
          ]),
        }),
      );

      refusalStatus = 409;
      const beforeRefusal = sentHeaders.length;
      const refusal = await run({ pendingId }, options);
      expect(refusal.errorType?.errorKey).toBe("errorTypes.conflict");
      expect(sentHeaders.length - beforeRefusal).toBe(1);

      fetchFailures = 1;
      const beforeCode = sentHeaders.length;
      const code = await run({ pendingId, code: "123456" });
      expect(code.success).toBe(false);
      expect(sentHeaders.length - beforeCode).toBe(1);
    } finally {
      fetchFailures = 0;
      refusalStatus = null;
      queuedResponses.length = 0;
      Object.defineProperty(
        globalThis,
        "document",
        documentDescriptor ?? { configurable: true, value: undefined },
      );
      Object.defineProperty(
        navigator,
        "onLine",
        navigatorDescriptor ?? { configurable: true, value: undefined },
      );
    }
  });

  it("waits for a slow read retry to succeed instead of reporting a premature pending error, and reports pending on pagehide", async () => {
    const originalWindow = Object.getOwnPropertyDescriptor(
      globalThis,
      "window",
    );
    const page = new EventTarget();
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: page,
    });
    const { callApi } = await import("./call-api");
    const dom = await import("next-vibe/ui/lib/dom");
    const media = await import("next-vibe/ui/lib/media");
    const visibility = spyOn(dom, "getVisibilityState").mockReturnValue(
      "visible",
    );
    const online = spyOn(media, "isOnline").mockReturnValue(true);
    const slowRetry = Promise.withResolvers<Response>();
    const pagehideRetry = Promise.withResolvers<Response>();
    const rows: LogRow[] = [];
    const logger = recordingLogger(rows);
    const message = "Endpoint transport failed: GET request";
    const finishSlowRetry = (): void => {
      slowRetry.resolve(
        Response.json({
          success: true,
          data: creditsDefinition.GET.examples.responses?.default,
        }),
      );
    };
    const finishPagehideRetry = (): void => {
      pagehideRetry.resolve(
        Response.json({
          success: true,
          data: creditsDefinition.GET.examples.responses?.default,
        }),
      );
    };
    try {
      // 1. Slow retry that eventually succeeds counts as HTTP_RETRY with zero errors
      fetchFailures = 1;
      queuedResponses.push(slowRetry.promise);
      const slowResult = callApi<CreateApiEndpointAny>(
        creditsDefinition.GET,
        logger,
        {
          isPublic: true,
          leadId: "00000000-0000-4000-8000-000000000002",
          roles: [],
        },
        "en-GLOBAL",
        undefined,
        undefined,
      );
      await new Promise((resolve) => setTimeout(resolve, 25));
      expect(rows.filter((row) => row.message === message)).toHaveLength(0);
      finishSlowRetry();
      expect((await slowResult).success).toBe(true);
      expect(rows.filter((row) => row.message === message)).toHaveLength(0);
      expect(rows).toContainEqual(
        expect.objectContaining({
          level: "info",
          message: "Endpoint request completed on retry",
          metadata: expect.arrayContaining([
            expect.objectContaining({
              retryOutcome: "succeeded",
              retryStatus: 200,
            }),
          ]),
        }),
      );

      // 2. Pagehide while retry is in flight reports the first failure once with retryOutcome: "pending"
      rows.length = 0;
      fetchFailures = 1;
      queuedResponses.push(pagehideRetry.promise);
      const interruptedResult = callApi<CreateApiEndpointAny>(
        creditsDefinition.GET,
        logger,
        {
          isPublic: true,
          leadId: "00000000-0000-4000-8000-000000000002",
          roles: [],
        },
        "en-GLOBAL",
        undefined,
        undefined,
      );
      await new Promise((resolve) => setTimeout(resolve, 25));
      page.dispatchEvent(
        Object.assign(new Event("pagehide"), { persisted: false }),
      );
      const reports = rows.filter((row) => row.message === message);
      expect(reports).toHaveLength(1);
      expect(reports[0]?.metadata).toContainEqual(
        expect.objectContaining({ retryOutcome: "pending", retryStatus: null }),
      );
      finishPagehideRetry();
      expect((await interruptedResult).success).toBe(true);
      expect(rows.filter((row) => row.message === message)).toHaveLength(1);
    } finally {
      finishSlowRetry();
      finishPagehideRetry();
      fetchFailures = 0;
      queuedResponses.length = 0;
      visibility.mockRestore();
      online.mockRestore();
      Object.defineProperty(
        globalThis,
        "window",
        originalWindow ?? { configurable: true, value: undefined },
      );
    }
  });

  it.each([true, false])(
    "preserves the original hidden failure when recovery succeeds=%s",
    async (recovers) => {
      const originalDocument = Object.getOwnPropertyDescriptor(
        globalThis,
        "document",
      );
      const originalOnline = Object.getOwnPropertyDescriptor(
        navigator,
        "onLine",
      );
      const waiting = Promise.withResolvers<void>();
      const events = new EventTarget();
      const doc = {
        visibilityState: "hidden",
        addEventListener(type: string, fn: EventListener): void {
          events.addEventListener(type, fn);
          waiting.resolve();
        },
        removeEventListener: events.removeEventListener.bind(events),
      };
      Object.defineProperty(globalThis, "document", {
        configurable: true,
        value: doc,
      });
      Object.defineProperty(navigator, "onLine", {
        configurable: true,
        value: true,
      });
      const started = 1_795_454_400_000;
      const suspended = 12 * 60 * 60 * 1000;
      const clock = spyOn(Date, "now").mockReturnValue(started);
      try {
        const { callApi } = await import("./call-api");
        const rows: LogRow[] = [];
        const before = sentHeaders.length;
        fetchFailures = recovers ? 1 : 2;
        if (recovers) {
          queuedResponses.push(
            Response.json({
              success: true,
              data: creditsDefinition.GET.examples.responses?.default,
            }),
          );
        }
        const pending = callApi<CreateApiEndpointAny>(
          creditsDefinition.GET,
          recordingLogger(rows),
          {
            isPublic: true,
            leadId: "00000000-0000-4000-8000-000000000002",
            roles: [],
          },
          "en-GLOBAL",
          undefined,
          undefined,
        );
        await waiting.promise;
        clock.mockReturnValue(started + suspended);
        doc.visibilityState = "visible";
        events.dispatchEvent(new Event("visibilitychange"));
        expect((await pending).success).toBe(recovers);
        const ids = sentHeaders
          .slice(before)
          .map((headers) => headers[REQUEST_ID_HEADER_NAME]);
        expect(ids).toHaveLength(2);
        const failures = rows.filter(
          (row) => row.message === "Endpoint transport failed: GET request",
        );
        expect(failures).toHaveLength(recovers ? 0 : 2);
        const firstReport = recovers
          ? rows.find(
              (row) => row.message === "Endpoint request completed on retry",
            )
          : failures[0];
        expect(firstReport?.metadata).toContainEqual(
          expect.objectContaining({
            requestId: ids[0],
            retryRequestId: ids[1],
            retryOutcome: recovers ? "succeeded" : "failed",
            hiddenTabRecoveryRequestId: ids[1],
            hiddenTabRecovered: recovers,
            waitedForVisibleMs: suspended,
            visibilityAtFailure: "hidden",
            networkFailureKind: "page-hidden",
            durationMs: 0,
          }),
        );
        if (!recovers) {
          expect(failures[1]?.metadata).toContainEqual(
            expect.objectContaining({
              retryOfRequestId: ids[0],
              visibilityAtFailure: "visible",
              previousTransportFailureRequestId: undefined,
            }),
          );
        }
      } finally {
        clock.mockRestore();
        fetchFailures = 0;
        queuedResponses.length = 0;
        Object.defineProperty(
          globalThis,
          "document",
          originalDocument ?? { configurable: true, value: undefined },
        );
        Object.defineProperty(
          navigator,
          "onLine",
          originalOnline ?? { configurable: true, value: undefined },
        );
      }
    },
  );

  it.each([true, false])(
    "keeps a hidden read pending until its document can retry, or is discarded (%s)",
    async (discarded) => {
      const originalDocument = Object.getOwnPropertyDescriptor(
        globalThis,
        "document",
      );
      const originalWindow = Object.getOwnPropertyDescriptor(
        globalThis,
        "window",
      );
      const originalOnline = Object.getOwnPropertyDescriptor(
        navigator,
        "onLine",
      );
      const waiting = Promise.withResolvers<void>();
      const events = new EventTarget();
      const page = new EventTarget();
      const doc = {
        visibilityState: "hidden",
        addEventListener(type: string, fn: EventListener): void {
          events.addEventListener(type, fn);
          waiting.resolve();
        },
        removeEventListener: events.removeEventListener.bind(events),
      };
      Object.defineProperty(globalThis, "document", {
        configurable: true,
        value: doc,
      });
      Object.defineProperty(globalThis, "window", {
        configurable: true,
        value: page,
      });
      Object.defineProperty(navigator, "onLine", {
        configurable: true,
        value: false,
      });
      try {
        const { callApi } = await import("./call-api");
        const timeout = spyOn(globalThis, "setTimeout");
        const rows: LogRow[] = [];
        const before = sentHeaders.length;
        fetchFailures = 1;
        queuedResponses.push(
          Response.json({
            success: true,
            data: creditsDefinition.GET.examples.responses?.default,
          }),
        );
        try {
          const pending = callApi<CreateApiEndpointAny>(
            creditsDefinition.GET,
            recordingLogger(rows),
            {
              isPublic: true,
              leadId: "00000000-0000-4000-8000-000000000002",
              roles: [],
            },
            "en-GLOBAL",
            undefined,
            undefined,
          );
          await waiting.promise;
          expect(timeout.mock.calls.map(([, delay]) => delay)).not.toContain(
            10 * 60 * 1000,
          );
          page.dispatchEvent(
            Object.assign(new Event("pagehide"), { persisted: true }),
          );
          doc.visibilityState = "visible";
          events.dispatchEvent(new Event("visibilitychange"));
          await Promise.resolve();
          expect(sentHeaders.length - before).toBe(1);
          if (discarded) {
            page.dispatchEvent(
              Object.assign(new Event("pagehide"), { persisted: false }),
            );
          } else {
            Object.defineProperty(navigator, "onLine", {
              configurable: true,
              value: true,
            });
            page.dispatchEvent(new Event("online"));
          }
          expect((await pending).success).toBe(!discarded);
          expect(sentHeaders.length - before).toBe(discarded ? 1 : 2);
          expect(
            rows.filter(
              (row) => row.message === "Endpoint transport failed: GET request",
            ),
          ).toHaveLength(discarded ? 1 : 0);
          expect(
            rows.filter(
              (row) => row.message === "Endpoint request completed on retry",
            ),
          ).toHaveLength(discarded ? 0 : 1);
        } finally {
          timeout.mockRestore();
        }
      } finally {
        fetchFailures = 0;
        queuedResponses.length = 0;
        Object.defineProperty(
          globalThis,
          "document",
          originalDocument ?? { configurable: true, value: undefined },
        );
        Object.defineProperty(
          globalThis,
          "window",
          originalWindow ?? { configurable: true, value: undefined },
        );
        Object.defineProperty(
          navigator,
          "onLine",
          originalOnline ?? { configurable: true, value: undefined },
        );
      }
    },
  );

  it("resends a read-only write lost while the page was hidden once it is visible", async () => {
    const originalDocument = Object.getOwnPropertyDescriptor(
      globalThis,
      "document",
    );
    const originalOnline = Object.getOwnPropertyDescriptor(navigator, "onLine");
    const waiting = Promise.withResolvers<void>();
    const events = new EventTarget();
    // Prod 2026-11-30: the signup status poll started visible and the page
    // hid 309 ms later (person switched to their mail app).
    const doc = {
      visibilityState: "hidden",
      addEventListener(type: string, fn: EventListener): void {
        events.addEventListener(type, fn);
        waiting.resolve();
      },
      removeEventListener: events.removeEventListener.bind(events),
    };
    Object.defineProperty(globalThis, "document", {
      configurable: true,
      value: doc,
    });
    Object.defineProperty(navigator, "onLine", {
      configurable: true,
      value: true,
    });
    try {
      const { callApi } = await import("./call-api");
      const rows: LogRow[] = [];
      const before = sentHeaders.length;
      fetchFailures = 1;
      queuedResponses.push(
        Response.json({
          success: true,
          data: {
            address: "fixture@example.test",
            message: "Check your email.",
          },
        }),
      );
      const pending = callApi<CreateApiEndpointAny>(
        signupDefinition.PATCH,
        recordingLogger(rows),
        {
          isPublic: true,
          leadId: "00000000-0000-4000-8000-000000000002",
          roles: [],
        },
        "en-GLOBAL",
        { pendingId: "00000000-0000-4000-8000-000000000005" },
        undefined,
        undefined,
        { retryReadOnlyTransport: true },
      );
      await waiting.promise;
      doc.visibilityState = "visible";
      events.dispatchEvent(new Event("visibilitychange"));
      expect((await pending).success).toBe(true);
      const ids = sentHeaders
        .slice(before)
        .map((headers) => headers[REQUEST_ID_HEADER_NAME]);
      expect(ids).toHaveLength(2);
      const failures = rows.filter((row) =>
        row.message.startsWith("Endpoint transport failed"),
      );
      expect(failures).toHaveLength(0);
      const recovery = rows.find(
        (row) => row.message === "Endpoint request completed on retry",
      );
      expect(recovery?.level).toBe("info");
      expect(recovery?.metadata).toContainEqual(
        expect.objectContaining({
          endpoint: "user/public/signup/PATCH",
          requestId: ids[0],
          retryRequestId: ids[1],
          retryOutcome: "succeeded",
          hiddenTabRecovered: true,
          hiddenTabRecoveryRequestId: ids[1],
          networkFailureKind: "page-hidden",
        }),
      );
    } finally {
      fetchFailures = 0;
      queuedResponses.length = 0;
      Object.defineProperty(
        globalThis,
        "document",
        originalDocument ?? { configurable: true, value: undefined },
      );
      Object.defineProperty(
        navigator,
        "onLine",
        originalOnline ?? { configurable: true, value: undefined },
      );
    }
  });

  it("counts online idempotent read aborts during pagehide teardown without suppressing writes or prolonged hidden drops", async () => {
    const { isIdempotentReadUnloadedDuringTeardown } =
      await import("./call-api-report-policy");
    const { OperationalOutcome, isClientOperationalOutcome } =
      await import("../../logger/operational-outcomes");

    expect(
      isClientOperationalOutcome(
        OperationalOutcome.HTTP_READ_ABORTED_ON_PAGEHIDE,
      ),
    ).toBe(true);
    expect(
      isIdempotentReadUnloadedDuringTeardown({
        isIdempotentRead: true,
        isBrowserNetworkLoss: true,
        onlineAtFailure: true,
        pageUnloaded: true,
        sawVisibleBeforeUnload: false,
        waitedForVisibleMs: 5,
      }),
    ).toBe(true);
    expect(
      isIdempotentReadUnloadedDuringTeardown({
        isIdempotentRead: false,
        isBrowserNetworkLoss: true,
        onlineAtFailure: true,
        pageUnloaded: true,
        sawVisibleBeforeUnload: false,
        waitedForVisibleMs: 5,
      }),
    ).toBe(false);
    expect(
      isIdempotentReadUnloadedDuringTeardown({
        isIdempotentRead: true,
        isBrowserNetworkLoss: true,
        onlineAtFailure: false,
        pageUnloaded: true,
        sawVisibleBeforeUnload: false,
        waitedForVisibleMs: 5,
      }),
    ).toBe(false);
    expect(
      isIdempotentReadUnloadedDuringTeardown({
        isIdempotentRead: true,
        isBrowserNetworkLoss: true,
        onlineAtFailure: true,
        pageUnloaded: true,
        sawVisibleBeforeUnload: true,
        waitedForVisibleMs: 5,
      }),
    ).toBe(false);
    expect(
      isIdempotentReadUnloadedDuringTeardown({
        isIdempotentRead: true,
        isBrowserNetworkLoss: true,
        onlineAtFailure: true,
        pageUnloaded: true,
        sawVisibleBeforeUnload: false,
        waitedForVisibleMs: 5_000,
      }),
    ).toBe(false);

    const originalDocument = Object.getOwnPropertyDescriptor(
      globalThis,
      "document",
    );
    const originalWindow = Object.getOwnPropertyDescriptor(
      globalThis,
      "window",
    );
    const originalOnline = Object.getOwnPropertyDescriptor(navigator, "onLine");
    const docEvents = new EventTarget();
    const pageEvents = new EventTarget();
    let waiting = Promise.withResolvers<void>();
    const doc = {
      visibilityState: "hidden",
      addEventListener: (type: string, listener: EventListener): void => {
        docEvents.addEventListener(type, listener);
        if (type === "visibilitychange") {
          waiting.resolve();
        }
      },
      removeEventListener: (type: string, listener: EventListener): void => {
        docEvents.removeEventListener(type, listener);
      },
    };
    const page = {
      addEventListener: (type: string, listener: EventListener): void => {
        pageEvents.addEventListener(type, listener);
      },
      removeEventListener: (type: string, listener: EventListener): void => {
        pageEvents.removeEventListener(type, listener);
      },
      dispatchEvent: (event: Event): boolean => pageEvents.dispatchEvent(event),
    };
    Object.defineProperty(globalThis, "document", {
      configurable: true,
      value: doc,
    });
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: page,
    });
    Object.defineProperty(navigator, "onLine", {
      configurable: true,
      value: true,
    });
    try {
      const { callApi } = await import("./call-api");

      // 1. Online GET aborted right before pagehide (3o-uGXOeL5Iwts0q)
      const getRows: LogRow[] = [];
      fetchFailures = 1;
      const pendingGet = callApi<CreateApiEndpointAny>(
        creditsDefinition.GET,
        recordingLogger(getRows),
        {
          isPublic: true,
          leadId: "00000000-0000-4000-8000-000000000002",
          roles: [],
        },
        "en-GLOBAL",
        undefined,
        undefined,
      );
      await waiting.promise;
      page.dispatchEvent(
        Object.assign(new Event("pagehide"), { persisted: false }),
      );
      expect((await pendingGet).success).toBe(false);
      expect(
        getRows.filter((row) =>
          row.message.startsWith("Endpoint transport failed"),
        ),
      ).toHaveLength(0);
      expect(
        getRows.filter(
          (row) =>
            row.level === "info" &&
            row.message === OperationalOutcome.HTTP_READ_ABORTED_ON_PAGEHIDE,
        ),
      ).toHaveLength(1);

      // 2. Online signup-confirm read-only PATCH poll aborted on pagehide (RLuIkiTysK3RUqY7)
      waiting = Promise.withResolvers<void>();
      const patchRows: LogRow[] = [];
      fetchFailures = 1;
      const pendingPatch = callApi<CreateApiEndpointAny>(
        signupDefinition.PATCH,
        recordingLogger(patchRows),
        {
          isPublic: true,
          leadId: "00000000-0000-4000-8000-000000000002",
          roles: [],
        },
        "en-GLOBAL",
        { token: "fixture-token" },
        undefined,
        undefined,
        { retryReadOnlyTransport: true },
      );
      await waiting.promise;
      page.dispatchEvent(
        Object.assign(new Event("pagehide"), { persisted: false }),
      );
      expect((await pendingPatch).success).toBe(false);
      expect(
        patchRows.filter((row) =>
          row.message.startsWith("Endpoint transport failed"),
        ),
      ).toHaveLength(0);
      expect(
        patchRows.filter(
          (row) =>
            row.level === "info" &&
            row.message === OperationalOutcome.HTTP_READ_ABORTED_ON_PAGEHIDE,
        ),
      ).toHaveLength(1);

      // 3. Visible read retry interrupted when the tab hides waits once and recovers to HTTP_RETRY (YhzBprLC0KsBJl8u)
      waiting = Promise.withResolvers<void>();
      doc.visibilityState = "visible";
      const retryRows: LogRow[] = [];
      const secondAttempt = Promise.withResolvers<Response>();
      const before = sentHeaders.length;
      fetchFailures = 1;
      queuedResponses.push(
        secondAttempt.promise,
        Response.json({
          success: true,
          data: creditsDefinition.GET.examples.responses?.default,
        }),
      );
      const pendingRetryRecovery = callApi<CreateApiEndpointAny>(
        creditsDefinition.GET,
        recordingLogger(retryRows),
        {
          isPublic: true,
          leadId: "00000000-0000-4000-8000-000000000002",
          roles: [],
        },
        "en-GLOBAL",
        undefined,
        undefined,
      );
      await new Promise((resolve) => setTimeout(resolve, 10));
      doc.visibilityState = "hidden";
      secondAttempt.reject(new TypeError("Failed to fetch"));
      await waiting.promise;
      doc.visibilityState = "visible";
      docEvents.dispatchEvent(new Event("visibilitychange"));
      expect((await pendingRetryRecovery).success).toBe(true);
      expect(sentHeaders.length - before).toBe(3);
      expect(
        retryRows.filter((row) =>
          row.message.startsWith("Endpoint transport failed"),
        ),
      ).toHaveLength(0);
      expect(
        retryRows.filter(
          (row) =>
            row.level === "info" &&
            row.message === OperationalOutcome.HTTP_RETRY,
        ),
      ).toHaveLength(1);
    } finally {
      fetchFailures = 0;
      queuedResponses.length = 0;
      Object.defineProperty(
        globalThis,
        "document",
        originalDocument ?? { configurable: true, value: undefined },
      );
      Object.defineProperty(
        globalThis,
        "window",
        originalWindow ?? { configurable: true, value: undefined },
      );
      Object.defineProperty(
        navigator,
        "onLine",
        originalOnline ?? { configurable: true, value: undefined },
      );
    }
  });

  it("counts verified third-party HTML-200 captive-portal intercepts and returns localized guidance while keeping edge HTML responses at error", async () => {
    const { isThirdPartyHtmlPortalResponse } =
      await import("./call-api-report-policy");
    const { OperationalOutcome, isClientOperationalOutcome } =
      await import("../../logger/operational-outcomes");
    const { callApi } = await import("./call-api");

    const portalBase: Parameters<typeof isThirdPartyHtmlPortalResponse>[0] = {
      status: 200,
      contentType: "text/html",
      responseType: "basic",
      hasVibeCors: false,
      haUpstreamObserved: false,
      edgeRequestId: null,
      edgeTimingNode: null,
      proxyTimingStage: null,
      responseRequestId: null,
      via: null,
      poweredBy: null,
      servedBy: null,
    };
    expect(
      isClientOperationalOutcome(OperationalOutcome.NETWORK_PORTAL_INTERCEPTED),
    ).toBe(true);
    expect(isThirdPartyHtmlPortalResponse(portalBase)).toBe(true);
    expect(
      isThirdPartyHtmlPortalResponse({ ...portalBase, via: "1.1 Caddy" }),
    ).toBe(false);
    expect(
      isThirdPartyHtmlPortalResponse({
        ...portalBase,
        edgeTimingNode: "s1",
      }),
    ).toBe(false);
    expect(
      isThirdPartyHtmlPortalResponse({ ...portalBase, hasVibeCors: true }),
    ).toBe(false);
    expect(
      isThirdPartyHtmlPortalResponse({ ...portalBase, poweredBy: "Next.js" }),
    ).toBe(false);
    expect(
      isThirdPartyHtmlPortalResponse({ ...portalBase, status: 502 }),
    ).toBe(false);
    expect(
      isThirdPartyHtmlPortalResponse({
        ...portalBase,
        contentType: "text/plain",
      }),
    ).toBe(false);

    // Full callApi round-trip for captive-portal lighttpd HTML-200 (ja7BM0n7-PWgkDgT)
    const portalRows: LogRow[] = [];
    const portalResponse = new Response(
      "<html><script>location='http://portal.local/'</script></html>",
      {
        status: 200,
        headers: {
          "content-type": "text/html",
          server: "lighttpd/1.4.19",
        },
      },
    );
    Object.defineProperty(portalResponse, "type", { value: "basic" });
    queuedResponses.push(portalResponse);
    const portalResult = await callApi<CreateApiEndpointAny>(
      creditsDefinition.GET,
      recordingLogger(portalRows),
      {
        isPublic: true,
        leadId: "00000000-0000-4000-8000-000000000002",
        roles: [],
      },
      "de-DE",
      undefined,
      undefined,
    );
    expect(portalResult.success).toBe(false);
    if (!portalResult.success) {
      expect(portalResult.expected).toBe(true);
      expect(portalResult.message).toContain("WLAN");
      expect(portalResult.message).not.toContain("status 200");
    }
    expect(
      portalRows.filter((row) => row.level === "error"),
    ).toHaveLength(0);
    expect(
      portalRows.filter(
        (row) =>
          row.level === "info" &&
          row.message === OperationalOutcome.NETWORK_PORTAL_INTERCEPTED,
      ),
    ).toHaveLength(1);

    // An HTML-200 carrying our edge `via: 1.1 Caddy` header remains an error
    const edgeRows: LogRow[] = [];
    const edgeHtmlResponse = new Response("<html><body>edge</body></html>", {
      status: 200,
      headers: {
        "content-type": "text/html",
        via: "1.1 Caddy",
      },
    });
    Object.defineProperty(edgeHtmlResponse, "type", { value: "basic" });
    queuedResponses.push(edgeHtmlResponse);
    const edgeResult = await callApi<CreateApiEndpointAny>(
      creditsDefinition.GET,
      recordingLogger(edgeRows),
      {
        isPublic: true,
        leadId: "00000000-0000-4000-8000-000000000002",
        roles: [],
      },
      "en-GLOBAL",
      undefined,
      undefined,
    );
    expect(edgeResult.success).toBe(false);
    if (!edgeResult.success) {
      expect(edgeResult.expected).toBeUndefined();
    }
    expect(
      edgeRows.filter(
        (row) =>
          row.level === "error" && row.message === "callApi: non-JSON response",
      ),
    ).toHaveLength(1);
  });

  it("backs off and grants a second retry for idempotent GET reads during a concurrent WebSocket transport drop", async () => {
    const documentDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      "document",
    );
    const windowDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      "window",
    );
    const navigatorDescriptor = Object.getOwnPropertyDescriptor(
      navigator,
      "onLine",
    );
    const pageEvents = new EventTarget();
    Object.defineProperty(globalThis, "document", {
      configurable: true,
      value: {
        visibilityState: "visible",
        addEventListener: pageEvents.addEventListener.bind(pageEvents),
        removeEventListener: pageEvents.removeEventListener.bind(pageEvents),
      },
    });
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: {
        location: {
          origin: "http://localhost",
          href: "http://localhost/en-GLOBAL/threads/private/abc",
          pathname: "/en-GLOBAL/threads/private/abc",
        },
        addEventListener: pageEvents.addEventListener.bind(pageEvents),
        removeEventListener: pageEvents.removeEventListener.bind(pageEvents),
        dispatchEvent: pageEvents.dispatchEvent.bind(pageEvents),
      },
    });
    Object.defineProperty(navigator, "onLine", {
      configurable: true,
      value: true,
    });
    const { callApi, setConcurrentDropRetryDelaysForTests } =
      await import("./call-api");
    const { OperationalOutcome } =
      await import("../../logger/operational-outcomes");
    setConcurrentDropRetryDelaysForTests([15, 25]);
    try {
      // 1. Concurrent WS drop (-232 ms, _YWar9kTzQ1n649w): retry 1 also drops,
      // retry 2 succeeds after backoff -> single HTTP_RETRY, zero errors.
      const recoveredRows: LogRow[] = [];
      const beforeRecovered = sentHeaders.length;
      recordBrowserTransportFailure(
        "websocket",
        "ws-concurrent-drop-1",
        Date.now() - 232,
      );
      fetchFailures = 2;
      queuedResponses.push(
        Response.json({
          success: true,
          data: creditsDefinition.GET.examples.responses?.default,
        }),
      );
      const startedAt = Date.now();
      const recoveredResult = await callApi<CreateApiEndpointAny>(
        creditsDefinition.GET,
        recordingLogger(recoveredRows),
        {
          isPublic: true,
          leadId: "00000000-0000-4000-8000-000000000002",
          roles: [],
        },
        "en-GLOBAL",
        undefined,
        undefined,
      );
      expect(Date.now() - startedAt).toBeGreaterThanOrEqual(30);
      expect(recoveredResult.success).toBe(true);
      expect(sentHeaders.length - beforeRecovered).toBe(3);
      expect(
        recoveredRows.filter((row) => row.level === "error"),
      ).toHaveLength(0);
      expect(
        recoveredRows.filter(
          (row) =>
            row.level === "info" &&
            row.message === OperationalOutcome.HTTP_RETRY,
        ),
      ).toHaveLength(1);

      // 2. Sustained outage: all 3 attempts fail -> still reports error.
      const outageRows: LogRow[] = [];
      const beforeOutage = sentHeaders.length;
      recordBrowserTransportFailure(
        "websocket",
        "ws-concurrent-drop-2",
        Date.now() - 100,
      );
      fetchFailures = 3;
      const outageResult = await callApi<CreateApiEndpointAny>(
        creditsDefinition.GET,
        recordingLogger(outageRows),
        {
          isPublic: true,
          leadId: "00000000-0000-4000-8000-000000000002",
          roles: [],
        },
        "en-GLOBAL",
        undefined,
        undefined,
      );
      expect(outageResult.success).toBe(false);
      expect(sentHeaders.length - beforeOutage).toBe(3);
      expect(
        outageRows.filter(
          (row) =>
            row.level === "error" &&
            row.message === "Endpoint transport failed: GET request",
        ).length,
      ).toBeGreaterThanOrEqual(1);

      // 3. Pagehide during backoff aborts immediately without sending retry 2.
      setConcurrentDropRetryDelaysForTests([5_000, 5_000]);
      const unloadRows: LogRow[] = [];
      const beforeUnload = sentHeaders.length;
      recordBrowserTransportFailure(
        "websocket",
        "ws-concurrent-drop-3",
        Date.now() - 50,
      );
      fetchFailures = 1;
      const unloadPromise = callApi<CreateApiEndpointAny>(
        creditsDefinition.GET,
        recordingLogger(unloadRows),
        {
          isPublic: true,
          leadId: "00000000-0000-4000-8000-000000000002",
          roles: [],
        },
        "en-GLOBAL",
        undefined,
        undefined,
      );
      await new Promise((resolve) => {
        setTimeout(resolve, 10);
      });
      pageEvents.dispatchEvent(
        Object.assign(new Event("pagehide"), { persisted: false }),
      );
      const unloadResult = await unloadPromise;
      expect(unloadResult.success).toBe(false);
      expect(sentHeaders.length - beforeUnload).toBe(1);
    } finally {
      setConcurrentDropRetryDelaysForTests();
      if (documentDescriptor) {
        Object.defineProperty(globalThis, "document", documentDescriptor);
      } else {
        Reflect.deleteProperty(globalThis, "document");
      }
      if (windowDescriptor) {
        Object.defineProperty(globalThis, "window", windowDescriptor);
      } else {
        Reflect.deleteProperty(globalThis, "window");
      }
      if (navigatorDescriptor) {
        Object.defineProperty(navigator, "onLine", navigatorDescriptor);
      }
    }
  });

  it("waits for both visibility and online before retrying a hidden offline keepalive telemetry POST (prod eXKyDMbZgcowkIs_)", async () => {
    const originalIsBrowser = platform.isBrowser;
    platform.isBrowser = true;
    const documentDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      "document",
    );
    const windowDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      "window",
    );
    const navigatorDescriptor = Object.getOwnPropertyDescriptor(
      navigator,
      "onLine",
    );
    const docEvents = new EventTarget();
    const pageEvents = new EventTarget();
    const waiting = Promise.withResolvers<void>();
    let visibilityState: DocumentVisibilityState = "hidden";
    let online = false;
    Object.defineProperty(globalThis, "document", {
      configurable: true,
      value: {
        get visibilityState(): DocumentVisibilityState {
          return visibilityState;
        },
        addEventListener: (type: string, listener: EventListener): void => {
          docEvents.addEventListener(type, listener);
          if (type === "visibilitychange") {
            waiting.resolve();
          }
        },
        removeEventListener: docEvents.removeEventListener.bind(docEvents),
      },
    });
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: {
        location: {
          href: "https://unbottled.ai/en-GLOBAL/subscription/overview",
          origin: "https://unbottled.ai",
          pathname: "/en-GLOBAL/subscription/overview",
        },
        addEventListener: pageEvents.addEventListener.bind(pageEvents),
        removeEventListener: pageEvents.removeEventListener.bind(pageEvents),
      },
    });
    Object.defineProperty(navigator, "onLine", {
      configurable: true,
      get: () => online,
    });

    try {
      const { callApi } = await import("./call-api");
      const rows: LogRow[] = [];
      const before = sentHeaders.length;
      fetchFailures = 1;
      queuedResponses.push(recordedResponse());

      const pending = callApi<CreateApiEndpointAny>(
        webVitalsDefinition.POST,
        recordingLogger(rows),
        {
          isPublic: true,
          leadId: "00000000-0000-4000-8000-000000000002",
          roles: [],
        },
        "en-GLOBAL",
        webVitalsDefinition.POST.examples.requests?.default,
        undefined,
      );

      await waiting.promise;
      // Page returns visible while the device is still offline: must keep waiting.
      visibilityState = "visible";
      docEvents.dispatchEvent(new Event("visibilitychange"));
      await new Promise((resolve) => {
        setTimeout(resolve, 15);
      });
      expect(sentHeaders.length - before).toBe(1);
      expect(
        rows.filter((row) =>
          row.message.startsWith("Endpoint transport failed"),
        ),
      ).toHaveLength(0);

      // Device comes back online ~840 ms later: retry fires and recovers cleanly.
      online = true;
      pageEvents.dispatchEvent(new Event("online"));
      expect((await pending).success).toBe(true);
      expect(sentHeaders.length - before).toBe(2);
      expect(
        rows.filter((row) =>
          row.message.startsWith("Endpoint transport failed"),
        ),
      ).toHaveLength(0);
      expect(rows).toContainEqual(
        expect.objectContaining({
          level: "info",
          message: "Endpoint request completed on retry",
        }),
      );
    } finally {
      platform.isBrowser = originalIsBrowser;
      fetchFailures = 0;
      queuedResponses.length = 0;
      if (documentDescriptor) {
        Object.defineProperty(globalThis, "document", documentDescriptor);
      } else {
        Reflect.deleteProperty(globalThis, "document");
      }
      if (windowDescriptor) {
        Object.defineProperty(globalThis, "window", windowDescriptor);
      } else {
        Reflect.deleteProperty(globalThis, "window");
      }
      if (navigatorDescriptor) {
        Object.defineProperty(navigator, "onLine", navigatorDescriptor);
      }
    }
  });

  it("notifies onTransportFailureReported when callApi logs a canonical 5xx Endpoint call failed error (prod FSXtwp72UB1zSOoB)", async () => {
    const { callApi } = await import("./call-api");
    const rows: LogRow[] = [];
    const reportedIds: string[] = [];
    let issuedId: string | undefined;
    queuedResponses.push(
      Response.json(
        {
          success: false,
          message: "Service temporarily unavailable",
          errorType: {
            errorKey: "errorTypes.internal_error",
            errorCode: 503,
          },
        },
        { status: 503 },
      ),
    );
    try {
      const result = await callApi<CreateApiEndpointAny>(
        webVitalsDefinition.POST,
        recordingLogger(rows),
        {
          isPublic: true,
          leadId: "00000000-0000-4000-8000-000000000002",
          roles: [],
        },
        "en-GLOBAL",
        {
          path: "/en-GLOBAL/threads/private/new",
          device: "enums.device.desktop",
          metrics: [],
        },
        undefined,
        (id) => {
          issuedId = id;
        },
        {
          onTransportFailureReported: (id) => {
            reportedIds.push(id);
          },
        },
      );
      expect(result.success).toBe(false);
      expect(issuedId).toBeDefined();
      expect(reportedIds).toEqual(issuedId ? [issuedId] : []);
      expect(rows).toContainEqual(
        expect.objectContaining({
          level: "error",
          message: "Endpoint call failed: analytics/web-vitals/POST",
        }),
      );
    } finally {
      queuedResponses.length = 0;
    }
  });

  it("logs caller-aborted requests at debug without retrying or emitting warnings (prod u1S3UPXklgqEioeR / 7mQjHuOLKyynwx73)", async () => {
    const { callApi } = await import("./call-api");
    const rows: LogRow[] = [];
    const reportedIds: string[] = [];
    const controller = new AbortController();
    const originalFetch = globalThis.fetch;
    let fetchCalls = 0;
    globalThis.fetch = Object.assign(
      (
        _input: string | URL | Request,
        init?: RequestInit,
      ): Promise<Response> => {
        fetchCalls++;
        return new Promise<Response>((_resolve, reject) => {
          const onAbort = (): void => {
            reject(new DOMException("Aborted by user cancel", "AbortError"));
          };
          if (init?.signal?.aborted) {
            onAbort();
            return;
          }
          init?.signal?.addEventListener("abort", onAbort, { once: true });
        });
      },
      { preconnect: originalFetch.preconnect },
    );

    try {
      const pending = callApi<CreateApiEndpointAny>(
        webVitalsDefinition.POST,
        recordingLogger(rows),
        {
          isPublic: true,
          leadId: "00000000-0000-4000-8000-000000000002",
          roles: [],
        },
        "en-GLOBAL",
        {
          path: "/en-GLOBAL/threads/private/new",
          device: "enums.device.desktop",
          metrics: [],
        },
        undefined,
        undefined,
        {
          signal: controller.signal,
          onTransportFailureReported: (id) => {
            reportedIds.push(id);
          },
        },
      );
      await new Promise((resolve) => {
        setTimeout(resolve, 10);
      });
      controller.abort();
      const result = await pending;
      expect(result.success).toBe(false);
      expect(fetchCalls).toBe(1);
      expect(reportedIds).toHaveLength(0);
      expect(
        rows.filter((row) => row.level === "error" || row.level === "warn"),
      ).toHaveLength(0);
      expect(rows).toContainEqual(
        expect.objectContaining({
          level: "debug",
          message: "callApi: request aborted by caller",
        }),
      );
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  it("keeps waiting past 10 minutes for a hidden keepalive telemetry POST and recovers on visibility return (prod eXKyDMbZgcowkIs_)", async () => {
    const originalIsBrowser = platform.isBrowser;
    platform.isBrowser = true;
    const documentDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      "document",
    );
    const windowDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      "window",
    );
    const navigatorDescriptor = Object.getOwnPropertyDescriptor(
      navigator,
      "onLine",
    );
    const docEvents = new EventTarget();
    const pageEvents = new EventTarget();
    const waiting = Promise.withResolvers<void>();
    let visibilityState: DocumentVisibilityState = "hidden";
    Object.defineProperty(globalThis, "document", {
      configurable: true,
      value: {
        get visibilityState(): DocumentVisibilityState {
          return visibilityState;
        },
        addEventListener: (type: string, listener: EventListener): void => {
          docEvents.addEventListener(type, listener);
          if (type === "visibilitychange") {
            waiting.resolve();
          }
        },
        removeEventListener: docEvents.removeEventListener.bind(docEvents),
      },
    });
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: {
        location: {
          href: "https://unbottled.ai/en-GLOBAL/threads/incognito/new",
          origin: "https://unbottled.ai",
          pathname: "/en-GLOBAL/threads/incognito/new",
        },
        addEventListener: pageEvents.addEventListener.bind(pageEvents),
        removeEventListener: pageEvents.removeEventListener.bind(pageEvents),
      },
    });
    Object.defineProperty(navigator, "onLine", {
      configurable: true,
      get: () => true,
    });
    jest.useFakeTimers();

    try {
      const { callApi } = await import("./call-api");
      const rows: LogRow[] = [];
      const before = sentHeaders.length;
      fetchFailures = 1;
      queuedResponses.push(recordedResponse());

      const pending = callApi<CreateApiEndpointAny>(
        webVitalsDefinition.POST,
        recordingLogger(rows),
        {
          isPublic: true,
          leadId: "00000000-0000-4000-8000-000000000002",
          roles: [],
        },
        "en-GLOBAL",
        webVitalsDefinition.POST.examples.requests?.default,
        undefined,
      );

      await waiting.promise;
      // Past the old 10-minute HIDDEN_FAILURE_WAIT_MS timer while still hidden:
      // must stay parked instead of timing out into an error.
      jest.advanceTimersByTime(15 * 60 * 1000);
      await Promise.resolve();
      expect(sentHeaders.length - before).toBe(1);
      expect(
        rows.filter((row) =>
          row.message.startsWith("Endpoint transport failed"),
        ),
      ).toHaveLength(0);

      visibilityState = "visible";
      docEvents.dispatchEvent(new Event("visibilitychange"));
      expect((await pending).success).toBe(true);
      expect(sentHeaders.length - before).toBe(2);
      expect(
        rows.filter((row) =>
          row.message.startsWith("Endpoint transport failed"),
        ),
      ).toHaveLength(0);
      expect(rows).toContainEqual(
        expect.objectContaining({
          level: "info",
          message: "Endpoint request completed on retry",
        }),
      );
    } finally {
      jest.useRealTimers();
      platform.isBrowser = originalIsBrowser;
      fetchFailures = 0;
      queuedResponses.length = 0;
      if (documentDescriptor) {
        Object.defineProperty(globalThis, "document", documentDescriptor);
      } else {
        Reflect.deleteProperty(globalThis, "document");
      }
      if (windowDescriptor) {
        Object.defineProperty(globalThis, "window", windowDescriptor);
      } else {
        Reflect.deleteProperty(globalThis, "window");
      }
      if (navigatorDescriptor) {
        Object.defineProperty(navigator, "onLine", navigatorDescriptor);
      }
    }
  });

  it("counts hidden keepalive telemetry dropped before non-persisted pagehide without returning visible", async () => {
    const { OperationalOutcome } =
      await import("../../logger/operational-outcomes");
    const originalIsBrowser = platform.isBrowser;
    platform.isBrowser = true;
    const documentDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      "document",
    );
    const windowDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      "window",
    );
    const navigatorDescriptor = Object.getOwnPropertyDescriptor(
      navigator,
      "onLine",
    );
    const docEvents = new EventTarget();
    const pageEvents = new EventTarget();
    const waiting = Promise.withResolvers<void>();
    Object.defineProperty(globalThis, "document", {
      configurable: true,
      value: {
        get visibilityState(): DocumentVisibilityState {
          return "hidden";
        },
        addEventListener: (type: string, listener: EventListener): void => {
          docEvents.addEventListener(type, listener);
          if (type === "visibilitychange") {
            waiting.resolve();
          }
        },
        removeEventListener: docEvents.removeEventListener.bind(docEvents),
      },
    });
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: {
        location: {
          href: "https://unbottled.ai/en-GLOBAL/threads/incognito/new",
          origin: "https://unbottled.ai",
          pathname: "/en-GLOBAL/threads/incognito/new",
        },
        addEventListener: pageEvents.addEventListener.bind(pageEvents),
        removeEventListener: pageEvents.removeEventListener.bind(pageEvents),
      },
    });
    Object.defineProperty(navigator, "onLine", {
      configurable: true,
      get: () => true,
    });

    try {
      const { callApi } = await import("./call-api");
      const rows: LogRow[] = [];
      fetchFailures = 1;

      const pending = callApi<CreateApiEndpointAny>(
        webVitalsDefinition.POST,
        recordingLogger(rows),
        {
          isPublic: true,
          leadId: "00000000-0000-4000-8000-000000000002",
          roles: [],
        },
        "en-GLOBAL",
        webVitalsDefinition.POST.examples.requests?.default,
        undefined,
      );

      await waiting.promise;
      pageEvents.dispatchEvent(
        Object.assign(new Event("pagehide"), { persisted: false }),
      );
      expect((await pending).success).toBe(false);
      expect(
        rows.filter((row) =>
          row.message.startsWith("Endpoint transport failed"),
        ),
      ).toHaveLength(0);
      expect(rows).toContainEqual(
        expect.objectContaining({
          level: "info",
          message: OperationalOutcome.HTTP_TELEMETRY_DROPPED_ON_HIDDEN_UNLOAD,
        }),
      );
    } finally {
      platform.isBrowser = originalIsBrowser;
      fetchFailures = 0;
      queuedResponses.length = 0;
      if (documentDescriptor) {
        Object.defineProperty(globalThis, "document", documentDescriptor);
      } else {
        Reflect.deleteProperty(globalThis, "document");
      }
      if (windowDescriptor) {
        Object.defineProperty(globalThis, "window", windowDescriptor);
      } else {
        Reflect.deleteProperty(globalThis, "window");
      }
      if (navigatorDescriptor) {
        Object.defineProperty(navigator, "onLine", navigatorDescriptor);
      }
    }
  });

  it("retries a visible online analytics/web-vitals transport drop once and keeps persistent drops as errors (prod alnFnL96Uy0GKg56)", async () => {
    const originalIsBrowser = platform.isBrowser;
    platform.isBrowser = true;
    const documentDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      "document",
    );
    const navigatorDescriptor = Object.getOwnPropertyDescriptor(
      navigator,
      "onLine",
    );
    const origin = spyOn(location, "getCurrentOrigin").mockReturnValue(
      new URL(coreClientEnv.NEXT_PUBLIC_APP_URL).origin,
    );
    const path = spyOn(location, "getCurrentPathname").mockReturnValue(
      "/en-DE/story/blog/payment-censorship",
    );
    Object.defineProperty(globalThis, "document", {
      configurable: true,
      value: {
        get visibilityState(): DocumentVisibilityState {
          return "visible";
        },
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
      },
    });
    Object.defineProperty(navigator, "onLine", {
      configurable: true,
      get: () => true,
    });

    try {
      // Evict any recent websocket failures recorded by earlier tests in this
      // file so this test exercises the single immediate retry path.
      for (let i = 0; i < 8; i += 1) {
        recordBrowserTransportFailure("websocket", `stale-ws-vitals-${i}`, 0);
      }
      const { callApi } = await import("./call-api");
      const user = {
        isPublic: true,
        leadId: "00000000-0000-4000-8000-000000000002",
        roles: [],
      } satisfies JWTPublicPayloadType;

      // Transient drop recovers on the single retry -> OperationalOutcome.HTTP_RETRY
      const recoveredRows: LogRow[] = [];
      const beforeRecovered = sentHeaders.length;
      fetchFailures = 1;
      queuedResponses.push(recordedResponse());
      const recovered = await callApi<CreateApiEndpointAny>(
        webVitalsDefinition.POST,
        recordingLogger(recoveredRows),
        user,
        "en-DE",
        webVitalsDefinition.POST.examples.requests?.default,
        undefined,
      );
      expect(recovered.success).toBe(true);
      expect(sentHeaders.length - beforeRecovered).toBe(2);
      expect(
        recoveredRows.filter((row) =>
          row.message.startsWith("Endpoint transport failed"),
        ),
      ).toHaveLength(0);
      expect(recoveredRows).toContainEqual(
        expect.objectContaining({
          level: "info",
          message: "Endpoint request completed on retry",
        }),
      );

      // Persistent failure still logs an error after the single retry fails.
      const failedRows: LogRow[] = [];
      const beforeFailed = sentHeaders.length;
      fetchFailures = 2;
      const failed = await callApi<CreateApiEndpointAny>(
        webVitalsDefinition.POST,
        recordingLogger(failedRows),
        user,
        "en-DE",
        webVitalsDefinition.POST.examples.requests?.default,
        undefined,
      );
      expect(failed.success).toBe(false);
      expect(sentHeaders.length - beforeFailed).toBe(2);
      expect(failedRows).toContainEqual(
        expect.objectContaining({
          level: "error",
          message: "Endpoint transport failed: POST request",
        }),
      );
    } finally {
      origin.mockRestore();
      path.mockRestore();
      platform.isBrowser = originalIsBrowser;
      fetchFailures = 0;
      queuedResponses.length = 0;
      if (documentDescriptor) {
        Object.defineProperty(globalThis, "document", documentDescriptor);
      } else {
        Reflect.deleteProperty(globalThis, "document");
      }
      if (navigatorDescriptor) {
        Object.defineProperty(navigator, "onLine", navigatorDescriptor);
      }
    }
  });

  it("retries a visible leads/tracking POST only when ResourceTiming proves no-request-start", async () => {
    const originalIsBrowser = platform.isBrowser;
    platform.isBrowser = true;
    const documentDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      "document",
    );
    const windowDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      "window",
    );
    const navigatorDescriptor = Object.getOwnPropertyDescriptor(
      navigator,
      "onLine",
    );
    const prtDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      "PerformanceResourceTiming",
    );
    const appOrigin = new URL(coreClientEnv.NEXT_PUBLIC_APP_URL).origin;
    const pageHref = `${appOrigin}/en-DE/story/blog/payment-censorship`;
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: {
        location: {
          href: pageHref,
          origin: appOrigin,
          pathname: "/en-DE/story/blog/payment-censorship",
        },
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
      },
    });

    class FakeResourceTiming implements PerformanceResourceTiming {
      readonly entryType = "resource";
      readonly connectEnd = 0;
      readonly connectStart = 0;
      readonly decodedBodySize = 0;
      readonly domainLookupEnd = 0;
      readonly domainLookupStart = 0;
      readonly duration = 100;
      readonly encodedBodySize = 0;
      readonly fetchStart: number;
      readonly initiatorType = "fetch";
      readonly name: string;
      readonly nextHopProtocol = "";
      readonly redirectEnd = 0;
      readonly redirectStart = 0;
      readonly requestStart: number;
      readonly responseEnd: number;
      readonly responseStart = 0;
      readonly responseStatus = 0;
      readonly secureConnectionStart = 0;
      readonly serverTiming: ReadonlyArray<PerformanceServerTiming> = [];
      readonly startTime: number;
      readonly transferSize = 0;
      readonly workerStart = 0;
      constructor(url: string, startTime: number, requestStart: number) {
        this.name = url;
        this.startTime = startTime;
        this.fetchStart = startTime;
        this.requestStart = requestStart;
        this.responseEnd = startTime + 100;
      }
      toJSON(): string {
        return "";
      }
    }

    let simulatedRequestStart = 0;
    const trackingUrl = `${coreClientEnv.NEXT_PUBLIC_APP_URL}/api/en-DE/leads/tracking`;
    const getEntriesByName = spyOn(
      performance,
      "getEntriesByName",
    ).mockImplementation((name) =>
      name === trackingUrl
        ? [
            new FakeResourceTiming(
              trackingUrl,
              performance.now() + 1,
              simulatedRequestStart,
            ),
          ]
        : [],
    );

    Object.defineProperty(globalThis, "PerformanceResourceTiming", {
      configurable: true,
      value: FakeResourceTiming,
    });
    Object.defineProperty(globalThis, "document", {
      configurable: true,
      value: {
        get visibilityState(): DocumentVisibilityState {
          return "visible";
        },
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
      },
    });
    Object.defineProperty(navigator, "onLine", {
      configurable: true,
      get: () => true,
    });

    try {
      for (let i = 0; i < 8; i += 1) {
        recordBrowserTransportFailure("websocket", `stale-ws-tracking-${i}`, 0);
      }
      const { callApi } = await import("./call-api");
      const user = {
        isPublic: true,
        leadId: "00000000-0000-4000-8000-000000000003",
        roles: [],
      } satisfies JWTPublicPayloadType;
      const body = {
        engagementType: EngagementTypes.FORM_SUBMIT,
        metadata: { source: "test" },
      };

      // requestStart === 0 (no-request-start): safe to retry once and recover.
      simulatedRequestStart = 0;
      const retryRows: LogRow[] = [];
      const beforeRetry = sentHeaders.length;
      fetchFailures = 1;
      queuedResponses.push(
        Response.json({
          success: true,
          data: trackingDefinition.POST.examples.responses?.default,
        }),
      );
      const retried = await callApi<CreateApiEndpointAny>(
        trackingDefinition.POST,
        recordingLogger(retryRows),
        user,
        "en-DE",
        body,
        undefined,
      );
      expect(retried.success).toBe(true);
      expect(sentHeaders.length - beforeRetry).toBe(2);
      expect(retryRows).toContainEqual(
        expect.objectContaining({
          level: "info",
          message: "Endpoint request completed on retry",
        }),
      );

      // requestStart > 0 (bytes may have reached server): must NOT retry.
      simulatedRequestStart = performance.now() + 5;
      const noRetryRows: LogRow[] = [];
      const beforeNoRetry = sentHeaders.length;
      fetchFailures = 1;
      queuedResponses.push(
        Response.json({
          success: true,
          data: trackingDefinition.POST.examples.responses?.default,
        }),
      );
      const notRetried = await callApi<CreateApiEndpointAny>(
        trackingDefinition.POST,
        recordingLogger(noRetryRows),
        user,
        "en-DE",
        body,
        undefined,
      );
      expect(notRetried.success).toBe(false);
      expect(sentHeaders.length - beforeNoRetry).toBe(1);
      expect(noRetryRows).toContainEqual(
        expect.objectContaining({
          level: "error",
          message: "Endpoint transport failed: POST request",
        }),
      );
    } finally {
      getEntriesByName.mockRestore();
      platform.isBrowser = originalIsBrowser;
      fetchFailures = 0;
      queuedResponses.length = 0;
      if (prtDescriptor) {
        Object.defineProperty(
          globalThis,
          "PerformanceResourceTiming",
          prtDescriptor,
        );
      } else {
        Reflect.deleteProperty(globalThis, "PerformanceResourceTiming");
      }
      if (documentDescriptor) {
        Object.defineProperty(globalThis, "document", documentDescriptor);
      } else {
        Reflect.deleteProperty(globalThis, "document");
      }
      if (windowDescriptor) {
        Object.defineProperty(globalThis, "window", windowDescriptor);
      } else {
        Reflect.deleteProperty(globalThis, "window");
      }
      if (navigatorDescriptor) {
        Object.defineProperty(navigator, "onLine", navigatorDescriptor);
      }
    }
  });

  it("server adopts a well-formed client id and mints one otherwise", async () => {
    const { resolveRequestId } = await import("../../core/route/next-handler");
    const { NextRequest } = await import("next-vibe/ui/lib/request");
    const id = "4b0c1d7e-8f1a-4c2b-9d3e-5f6a7b8c9d0e";
    const withId = new NextRequest("http://localhost/api/en-GLOBAL/x", {
      headers: { [REQUEST_ID_HEADER_NAME]: id },
    });
    expect(resolveRequestId(withId)).toBe(id);

    const hostile = new NextRequest("http://localhost/api/en-GLOBAL/x", {
      headers: { [REQUEST_ID_HEADER_NAME]: "<script>alert(1)</script>" },
    });
    const minted = resolveRequestId(hostile);
    expect(minted).not.toContain("<");
    expect(minted.length).toBeGreaterThanOrEqual(8);
  });

  it("server logger stamps requestId on persisted rows, outside the fingerprint", async () => {
    const previous = process.env["VIBE_LOG_TARGET"];
    process.env["VIBE_LOG_TARGET"] = "db";
    try {
      const { createEndpointLogger } = await import("../../logger/server");
      const logger = createEndpointLogger(false, "en-GLOBAL", {
        requestId: "req-abc12345",
      });
      logger.error("server failure", { endpoint: "x/GET" });
      logger.warn("server warning");
    } finally {
      process.env["VIBE_LOG_TARGET"] = previous;
    }
    const last = persisted.slice(-2);
    expect(last).toHaveLength(2);
    for (const call of last) {
      expect(call.extraMeta).toContainEqual({
        requestId: "req-abc12345",
        node: hostname(),
      });
      expect(call.ignoreKeys?.has("requestId")).toBe(true);
      expect(call.ignoreKeys?.has("node")).toBe(true);
    }
  });
});
