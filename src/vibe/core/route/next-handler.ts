/**
 * Next.js Handler Creation
 * Thin adapter that extracts Next.js request data and delegates to shared generic handler
 * Handles ONLY Next.js-specific concerns: NextRequest parsing, NextResponse wrapping, streaming
 */

import { coreEnv } from "next-vibe/core/env";
import {
  DefaultFolderId,
  FIXTURE_SCOPE_HEADER,
} from "next-vibe/core/execution-context";
import { Environment } from "next-vibe/env/env-util";
import type { NextRequest } from "next-vibe/ui/lib/request";
import { NextResponse } from "next-vibe/ui/lib/request";
import { z } from "zod";

import {
  AUTH_TOKEN_COOKIE_NAME,
  CSRF_COOKIE_READABLE_HEADER_NAME,
  CSRF_REJECTED_HEADER_NAME,
  CSRF_RETRY_HEADER_NAME,
  CSRF_TOKEN_COOKIE_NAME,
  CSRF_TOKEN_HEADER_NAME,
  LEAD_ID_COOKIE_NAME,
  REQUEST_ID_HEADER_NAME,
} from "@/env/constants";

import { userAgentFamily } from "../../logger/client-context";
import {
  PAGE_BUILD_HEADER_NAME,
  readPageBuildId,
} from "../../logger/page-build-header";
import {
  httpCallerForLogger,
  httpRefusalForLogger,
  isAuthorityKey,
  logSecurityRejection,
  resolveHttpRefusalIdentity,
  setHttpSecurityContext,
} from "../../logger/security-event";
import { createEndpointLogger } from "../../logger/server";
import { Platform } from "../../platforms/platforms";
import {
  trackInFlightRequest,
  trackStreamingResponse,
} from "../../platforms/web/in-flight-requests";
import { readEdgeRequestId } from "../../realtime/core/proxy-timing";
import type { CreateApiEndpointAny } from "../definition/endpoint-base";
import { Methods } from "../definition/enums";
import type { CountryLanguage } from "../i18n/core/config";
import { scopedTranslation as sharedScopedTranslation } from "../i18n/shared";
import { parseError } from "../utils/parse-error";
import {
  bytesToMegabytes,
  isContentLengthTooLarge,
  MAX_REQUEST_BODY_BYTES,
  MAX_UPLOAD_MEGABYTES,
} from "./body-limit";
import { matchesAppOrigin, validateCsrf } from "./csrf";
import { ErrorResponseError } from "./error-response-error";
import { type ApiHandlerOptions, createGenericHandler } from "./handler";
import {
  MALFORMED_REQUEST_BODY,
  parseRequestBody,
  parseSearchParams,
} from "./next-request-parser";
import {
  describeRequestForLog,
  wrapErrorResponse,
  wrapSuccessResponse,
} from "./next-response";
import {
  recordHttpRefusal,
  refusalGuardIp,
  refusalGuardResponse,
  refusalGuardRetryAfter,
} from "./refusal-guard";
import {
  type ErrorResponseType,
  ErrorResponseTypes,
  fail,
  fileResponseSecurityHeaders,
  isContentResponse,
  isFileResponse,
  isStreamingResponse,
  type ResponseType,
} from "./response.schema";

/** How many cookies named `name` the raw Cookie header carries. */
function countCookies(cookieHeader: string | null, name: string): number {
  if (!cookieHeader) {
    return 0;
  }
  return cookieHeader
    .split(";")
    .filter((part) => part.trim().startsWith(`${name}=`)).length;
}

export { fileResponseSecurityHeaders } from "./response.schema";

/** Client-minted ids are uuids; accept any short token, never arbitrary text. */
const REQUEST_ID_PATTERN = /^[A-Za-z0-9_-]{8,64}$/;
const TRANSPORT_TRACE_ENDPOINTS = new Set([
  "credits",
  "user/public/login",
  "user/public/signup",
  "leads/tracking",
  "vibe/agent/ai-stream/stream",
  "vibe/agent/ai-stream/cancel",
  "vibe/agent/skills/[id]",
  "vibe/agent/skills/favorites/create",
]);

/**
 * Correlation id for this request: the browser's x-request-id when present
 * and well-formed (so its error report and these rows match), else minted
 * here so server-only rows of one request still group together.
 */
export function resolveRequestId(request: NextRequest): string {
  const fromClient = request.headers.get(REQUEST_ID_HEADER_NAME);
  if (fromClient && REQUEST_ID_PATTERN.test(fromClient)) {
    return fromClient;
  }
  return crypto.randomUUID();
}

/**
 * API handler return type
 * Supports:
 * - Standard JSON responses (NextResponse<ResponseType<TResponseOutput>>)
 * - Streaming responses (Response)
 * - File responses (NextResponse<Buffer | ReadableStream | Blob>)
 */
export type NextHandlerReturnType<TResponseOutput, TUrlVariablesInput> = (
  request: NextRequest,
  {
    params,
  }: { params: Promise<TUrlVariablesInput & { locale: CountryLanguage }> },
) => Promise<
  | NextResponse<ResponseType<TResponseOutput> | Buffer | ReadableStream | Blob>
  | Response
>;

/**
 * Create a Next.js route handler
 * Thin wrapper that extracts NextRequest data and delegates to shared generic handler
 * @param options - API handler options
 * @returns Next.js route handler function
 */
export function createNextHandler<T extends CreateApiEndpointAny>(
  options: ApiHandlerOptions<T>,
): NextHandlerReturnType<
  T["types"]["ResponseOutput"],
  T["types"]["UrlVariablesOutput"]
> {
  const { endpoint } = options;
  const endpointPath = endpoint.path.join("/");

  // Create the shared generic handler (handles auth, permissions, validation, business logic, email)
  const genericHandler = createGenericHandler(options);

  return async (
    request: NextRequest,
    {
      params,
    }: {
      params: Promise<
        T["types"]["UrlVariablesOutput"] & { locale: CountryLanguage }
      >;
    },
  ) => {
    const httpReceivedAt = performance.now();
    // Extract Next.js-specific data
    const { locale, ...resolvedParams } = await params;
    const urlPathParams = resolvedParams as T["types"]["UrlVariablesOutput"];
    const requestId = resolveRequestId(request);
    const guardIp = refusalGuardIp(request);
    const retryAfter = refusalGuardRetryAfter(guardIp);
    if (retryAfter) {
      return refusalGuardResponse(retryAfter, requestId, locale);
    }
    const logger = createEndpointLogger(false, locale, { requestId });
    setHttpSecurityContext(
      logger,
      request.headers,
      () => describeRequestForLog(request),
      request,
    );
    const traceStartedAt = TRANSPORT_TRACE_ENDPOINTS.has(endpointPath)
      ? Date.now()
      : null;
    const traceContext = {
      requestId,
      endpoint: endpointPath,
      method: endpoint.method,
    };
    let traceStage = "csrf";
    let traceAbort: (() => void) | undefined;
    let responseStatus: number | null = null;
    let expectedRefusal = false;
    const respondWithError = (
      error: ErrorResponseType,
      refusalAlreadyReported = false,
    ): NextResponse<ErrorResponseType> => {
      const response = wrapErrorResponse(
        error,
        logger,
        locale,
        endpoint,
        request,
        refusalAlreadyReported,
      );
      if (response.status >= 500) {
        response.headers.set(REQUEST_ID_HEADER_NAME, requestId);
      }
      responseStatus = response.status;
      return response;
    };

    // Counted until the handler returns: the deploy drain waits for these
    // (a recreate mid image-generation POST used to answer a bare 502).
    const httpRequest = {
      endpoint: endpointPath,
      method: request.method,
      requestId: readEdgeRequestId(requestId),
    };
    const endInFlight = trackInFlightRequest(httpRequest);
    try {
      if (traceStartedAt !== null) {
        logger.info("API transport entered handler", traceContext);
        traceAbort = (): void => {
          logger.info("API transport aborted while handler was active", {
            ...traceContext,
            handlerStage: traceStage,
            elapsedMs: Date.now() - traceStartedAt,
          });
        };
        if (request.signal.aborted) {
          traceAbort();
        } else {
          request.signal.addEventListener("abort", traceAbort, { once: true });
        }
      }
      // CSRF double-submit validation for mutating browser requests
      const csrfCheck = validateCsrf(
        request,
        endpoint.method,
        coreEnv.NEXT_PUBLIC_APP_URL,
        endpointPath === "leads/tracking",
      );
      const csrfRetry = request.headers.get(CSRF_RETRY_HEADER_NAME) === "1";
      if (!csrfCheck.valid) {
        await resolveHttpRefusalIdentity(logger, locale);
        const origin = request.headers.get("origin");
        const parsedOrigin = origin === null ? null : URL.parse(origin);
        const referer = request.headers.get("referer");
        const parsedReferer = referer === null ? null : URL.parse(referer);
        const originMatchesPublicApp = matchesAppOrigin(
          origin,
          coreEnv.NEXT_PUBLIC_APP_URL,
        );
        const refererMatchesPublicApp = matchesAppOrigin(
          referer,
          coreEnv.NEXT_PUBLIC_APP_URL,
        );
        const cookieToken = request.cookies.get(CSRF_TOKEN_COOKIE_NAME)?.value;
        const headerToken = request.headers.get(CSRF_TOKEN_HEADER_NAME);
        const cookieReadClaim = request.headers.get(
          CSRF_COOKIE_READABLE_HEADER_NAME,
        );
        const callerRequestId = request.headers.get(REQUEST_ID_HEADER_NAME);
        const refererFromApp =
          refererMatchesPublicApp === true ||
          parsedReferer?.origin === request.nextUrl.origin;
        const refererPage = refererFromApp
          ? (parsedReferer?.pathname.match(
              /^\/(?:[a-z]{2}-(?:[A-Z]{2}|GLOBAL)\/)?(threads|skill|tools|login|signup|frame)(?:\/|$)/,
            )?.[1] ?? "other")
          : null;
        // Compare the wire headers with the tracking client's read claim.
        // The claim can be absent in older clients or removed in transit.
        const csrfDetails = {
          reason: csrfCheck.reason,
          endpoint: endpoint.path.join("/"),
          method: endpoint.method,
          csrfCookieCount: countCookies(
            request.headers.get("cookie"),
            CSRF_TOKEN_COOKIE_NAME,
          ),
          csrfTokenMatched: Boolean(cookieToken && headerToken === cookieToken),
          secFetchSite: request.headers.get("sec-fetch-site"),
          secFetchMode: request.headers.get("sec-fetch-mode"),
          hasOrigin: origin !== null,
          originMatchesPublicApp,
          refererMatchesPublicApp,
          handlerMatchesPublicApp: matchesAppOrigin(
            request.nextUrl.origin,
            coreEnv.NEXT_PUBLIC_APP_URL,
          ),
          originRelation:
            origin === null
              ? "missing"
              : parsedOrigin === null
                ? "opaque-or-invalid"
                : originMatchesPublicApp === true ||
                    parsedOrigin.origin === request.nextUrl.origin
                  ? "same-origin"
                  : "different-origin",
          hasCsrfHeader: request.headers.has(CSRF_TOKEN_HEADER_NAME),
          ...(endpointPath === "leads/tracking"
            ? {
                csrfClientReportedCookieReadable:
                  cookieReadClaim === "1"
                    ? true
                    : cookieReadClaim === "0"
                      ? false
                      : null,
              }
            : {}),
          hasRequestId: callerRequestId !== null,
          csrfCallerContext: {
            client: userAgentFamily(request.headers.get("user-agent")),
            refererPage,
            requestIdHeader:
              callerRequestId === null
                ? "absent"
                : REQUEST_ID_PATTERN.test(callerRequestId)
                  ? "accepted"
                  : "malformed",
          },
          hasLeadCookie: request.cookies.has(LEAD_ID_COOKIE_NAME),
          hasSessionCookie: request.cookies.has(AUTH_TOKEN_COOKIE_NAME),
          refererRelation:
            referer === null
              ? "missing"
              : parsedReferer === null
                ? "invalid"
                : refererMatchesPublicApp === true ||
                    parsedReferer.origin === request.nextUrl.origin
                  ? "same-origin"
                  : "different-origin",
          csrfRetry,
        };
        const securityRejection =
          csrfCheck.reason === "csrf_cross_site" &&
          originMatchesPublicApp === false &&
          refererMatchesPublicApp !== true;
        if (securityRejection) {
          logSecurityRejection(logger, {
            endpoint: endpointPath,
            reason: csrfCheck.reason,
            keys: ["origin", "sec-fetch-site"],
            ip: httpCallerForLogger(logger)?.ip ?? null,
          });
        } else {
          logger.warn("[CSRF] Mutating request rejected", {
            ...csrfDetails,
            ...httpRefusalForLogger(logger, csrfCheck.reason),
          });
        }
        const { t: sharedT } = sharedScopedTranslation.scopedT(locale);
        const csrfResponse = respondWithError(
          // `errorTypes.forbidden` is the generic ErrorResponseTypes label and
          // renders param-free, so the CSRF reason gets its own key.
          fail({
            message: sharedT("errors.csrfFailedDetail", {
              reason: csrfCheck.reason ?? sharedT("errors.csrfReasonUnknown"),
            }),
            errorType: ErrorResponseTypes.FORBIDDEN,
          }),
          true,
        );
        // Machine-readable marker: callApi re-reads the cookie and retries
        // once (a parallel response re-stamped the token between its cookie
        // read and the send).
        csrfResponse.headers.set(CSRF_REJECTED_HEADER_NAME, csrfCheck.reason);
        csrfResponse.headers.set(REQUEST_ID_HEADER_NAME, requestId);
        return csrfResponse;
      }
      if (csrfCheck.fetchMetadataFallback) {
        logger.info("[CSRF] Same-origin request accepted by Fetch Metadata", {
          reason: csrfCheck.fetchMetadataFallback,
          endpoint: endpoint.path.join("/"),
          method: endpoint.method,
          csrfRetry,
        });
      } else if (csrfCheck.guestTrackingOriginFallback) {
        logger.info("[CSRF] Guest tracking accepted by public origin", {
          reason: csrfCheck.guestTrackingOriginFallback,
          ...traceContext,
          csrfRetry,
        });
      } else if (csrfRetry && csrfCheck.checked) {
        logger.info("[CSRF] Retried request passed validation", {
          endpoint: endpoint.path.join("/"),
          method: endpoint.method,
        });
      }

      // The proxy truncates bodies above MAX_REQUEST_BODY_BYTES, so parsing
      // would yield `{}` and a misleading "every field missing" validation
      // error. Name the real cause instead.
      const contentLength = request.headers.get("content-length");
      if (
        endpoint.method !== Methods.GET &&
        isContentLengthTooLarge(contentLength)
      ) {
        traceStage = "body-limit";
        await resolveHttpRefusalIdentity(logger, locale);
        const declaredBodyBytes = Number(contentLength);
        const contentType = request.headers
          .get("content-type")
          ?.split(";", 1)[0]
          ?.trim();
        logger.warn("Request body exceeds proxy limit", {
          ...httpRefusalForLogger(logger, "request-body-limit"),
          endpoint: endpointPath,
          method: endpoint.method,
          contentLength,
          limit: MAX_REQUEST_BODY_BYTES,
          excessBodyBytes: declaredBodyBytes - MAX_REQUEST_BODY_BYTES,
          contentType: contentType ?? "(none)",
          reportedPageBuildId: readPageBuildId(
            request.headers.get(PAGE_BUILD_HEADER_NAME),
          ),
          fetchSite: request.headers.get("sec-fetch-site"),
          fetchMode: request.headers.get("sec-fetch-mode"),
        });
        const { t: sharedT } = sharedScopedTranslation.scopedT(locale);
        return respondWithError(
          fail({
            message: sharedT(
              endpointPath === "vibe/agent/ai-stream/stream"
                ? "errors.streamBodyTooLargeDetail"
                : "errors.uploadTooLargeDetail",
              {
                size: bytesToMegabytes(declaredBodyBytes),
                limit: MAX_UPLOAD_MEGABYTES,
              },
            ),
            errorType: ErrorResponseTypes.INVALID_PAYLOAD_ERROR,
          }),
          true,
        );
      }

      // Extract raw request data WITHOUT validation
      // genericHandler will handle all validation
      traceStage = "request-body";
      const unsafeKeys = new Set<string>();
      const recordUnsafeKey = (key: string): void => {
        if (unsafeKeys.size < 20) {
          unsafeKeys.add(key);
        }
      };
      const requestData =
        endpoint.method === Methods.GET
          ? parseSearchParams(
              request.nextUrl.searchParams,
              endpoint.requestSchema,
              recordUnsafeKey,
            )
          : await parseRequestBody(request, logger, recordUnsafeKey, () =>
              resolveHttpRefusalIdentity(logger, locale),
            );
      if (requestData === MALFORMED_REQUEST_BODY) {
        const { t } = sharedScopedTranslation.scopedT(locale);
        return respondWithError(
          fail({
            message: t("errorTypes.bad_request"),
            errorType: ErrorResponseTypes.BAD_REQUEST,
          }),
          true,
        );
      }
      const requestSchema = endpoint.requestSchema;
      const authorityKeys =
        requestSchema instanceof z.ZodObject &&
        typeof requestData === "object" &&
        requestData !== null &&
        !Array.isArray(requestData)
          ? Object.keys(requestData).filter(
              (key) =>
                isAuthorityKey(key) && !Object.hasOwn(requestSchema.shape, key),
            )
          : [];
      if (unsafeKeys.size > 0 || authorityKeys.length > 0) {
        await resolveHttpRefusalIdentity(logger, locale);
        logSecurityRejection(logger, {
          endpoint: endpointPath,
          reason:
            unsafeKeys.size > 0
              ? "unsafe-request-key"
              : "unexpected-authority-keys",
          keys: [...unsafeKeys, ...authorityKeys],
          ip: httpCallerForLogger(logger)?.ip ?? null,
          inputSource:
            endpoint.method === Methods.GET ? "query-string" : "request-body",
          unsafeKeyCount: unsafeKeys.size,
          authorityKeyCount: authorityKeys.length,
        });
        const { t } = sharedScopedTranslation.scopedT(locale);
        return respondWithError(
          fail({
            message: t("errorTypes.validation_error"),
            errorType: ErrorResponseTypes.VALIDATION_ERROR,
          }),
          true,
        );
      }

      // Call shared generic handler (does auth, permissions, validation, business logic, email, SMS)
      traceStage = "endpoint";
      const result = await genericHandler({
        data: requestData as T["types"]["RequestOutput"],
        urlPathParams,
        // Explicit own key: the handler authenticates from the request. A
        // missing key would let a polluted Object.prototype.user skip auth.
        user: undefined,
        locale,
        logger,
        platform: Platform.NEXT_API,
        request, // Pass NextRequest for auth context
        toolExecutionContext: {
          requestId,
          httpReceivedAt,
          // Live web request — under fixtures only when a dev/test browser
          // E2E run opts in via FIXTURE_SCOPE_HEADER (ignored in prod).
          fixtureScopeId:
            coreEnv.NODE_ENV === Environment.DEVELOPMENT ||
            coreEnv.NODE_ENV === Environment.TEST
              ? (request.headers.get(FIXTURE_SCOPE_HEADER) ?? undefined)
              : undefined,
          rootFolderId: DefaultFolderId.PRIVATE,
          threadId: undefined,
          // no user context — UTC (dates not user-facing here)
          timezone: "UTC",
          aiMessageId: undefined,
          skillId: undefined,
          headless: undefined,
          subAgentDepth: 0,
          voiceEnabled: false,
          currentToolMessageId: undefined,
          callerToolCallId: undefined,
          pendingToolMessages: undefined,
          duplicateToolCallKeys: undefined,
          executeClaimCount: undefined,
          pendingTimeoutMs: undefined,
          leafMessageId: undefined,
          waitingForRemoteResult: undefined,
          favoriteId: undefined,
          abortSignal: request.signal,
          callerCallbackMode: undefined,
          onEscalatedTaskCancel: undefined,
          escalateToTask: undefined,
          isRevival: undefined,
        },
      });

      // Handle file responses - return immediately
      // Use native Response with ArrayBuffer body to ensure Content-Length is
      // preserved (NextResponse + Blob/Uint8Array triggers chunked encoding,
      // which breaks <audio>/<video> elements that need Content-Length for duration).
      if (isFileResponse(result)) {
        responseStatus = 200;
        logger.debug("Returning file response");
        const body = Buffer.isBuffer(result.buffer)
          ? Uint8Array.from(result.buffer)
          : result.buffer instanceof Blob
            ? await result.buffer.arrayBuffer()
            : result.buffer;
        return new Response(body, {
          status: 200,
          headers: {
            "Content-Type": result.contentType,
            ...fileResponseSecurityHeaders(result.contentType),
            ...result.headers,
          },
        });
      }

      // Handle streaming responses (Next.js-specific)
      if (isStreamingResponse(result)) {
        responseStatus = result.response.status;
        logger.debug("Returning streaming response");
        if (request.method === "HEAD" || request.signal.aborted) {
          // Next does not pipe a HEAD body or a response whose socket already
          // closed. Cancel the unused body instead of tracking a stream that
          // will never be consumed.
          void result.response.body?.cancel().catch((error) => {
            logger.error("Could not cancel an undeliverable HTTP response", {
              ...httpRequest,
              error: parseError(error),
            });
          });
          return new Response(null, result.response);
        }
        return trackStreamingResponse(result.response, httpRequest);
      }

      // Handle content responses - return content blocks as JSON
      if (isContentResponse(result)) {
        responseStatus = 200;
        logger.debug("Returning content response");
        // Keep the marker on the wire: EndpointRenderer only renders content
        // blocks (images!) when it sees `isContentResponse` in the data.
        return NextResponse.json({
          success: true,
          data: { isContentResponse: true, content: result.content },
        });
      }

      // Handle errors - wrap in NextResponse
      if (!result.success) {
        if (result.errorType.errorCode < 500) {
          await resolveHttpRefusalIdentity(logger, locale);
        }
        expectedRefusal = result.expected === true;
        return respondWithError(result);
      }

      // Wrap validated success result in NextResponse
      responseStatus = 200;
      return wrapSuccessResponse(
        result.data as T["types"]["ResponseOutput"],
        200,
        result.headers,
      );
    } catch (error) {
      // Handle ErrorResponseError - return the contained proper error response
      if (error instanceof ErrorResponseError) {
        if (error.errorResponse.errorType.errorCode < 500) {
          await resolveHttpRefusalIdentity(logger, locale);
        }
        expectedRefusal = error.errorResponse.expected === true;
        logger.debug("ErrorResponseError caught", {
          errorType: error.errorResponse.errorType,
        });
        return respondWithError(error.errorResponse);
      }

      // Handle unexpected errors
      logger.error("Unexpected error in Next.js handler", parseError(error));
      const { t: sharedT } = sharedScopedTranslation.scopedT(locale);
      return respondWithError(
        // `errorTypes.internal_error` is the generic ErrorResponseTypes label
        // and renders param-free, so the thrown detail gets its own key.
        fail({
          message: sharedT("errors.internalDetail", {
            error: parseError(error).message,
          }),
          errorType: ErrorResponseTypes.INTERNAL_ERROR,
        }),
      );
    } finally {
      if (traceAbort) {
        request.signal.removeEventListener("abort", traceAbort);
      }
      endInFlight();
      if (
        guardIp &&
        !expectedRefusal &&
        (responseStatus === 400 ||
          responseStatus === 401 ||
          responseStatus === 403 ||
          responseStatus === 404)
      ) {
        const caller = httpCallerForLogger(logger);
        if (caller) {
          void recordHttpRefusal(guardIp, endpointPath, caller, logger);
        }
      }
      if (traceStartedAt !== null) {
        logger.info("API transport left handler", {
          ...traceContext,
          handlerStage: traceStage,
          responseStatus,
          clientDisconnected: request.signal.aborted,
          elapsedMs: Date.now() - traceStartedAt,
        });
      }
    }
  };
}
