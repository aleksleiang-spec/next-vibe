import { isIP } from "node:net";

import type { NextRequest } from "next-vibe/ui/lib/request";

import type { CountryLanguage } from "../core/i18n/core/config";
import type { ErrorResponseType } from "../core/route/response.schema";
import { copyToolRefusalEvidence } from "../core/route/tool-refusal-evidence";
import { forwardedHttpClientIp } from "./http-client-address";
import {
  describeHttpCaller,
  type HttpCaller,
  type HttpRefusalLog,
  httpRefusalMetadata,
  verifyHttpCallerSession,
} from "./http-refusal";
import type { EndpointLogger, LoggerMetadata } from "./types";

export const SECURITY_REJECTION_DETAIL_KEY = "securityRejectionDetail";
export const HTTP_VALIDATION_DETAIL_KEY = "httpValidationDetail";
export const SECURITY_REJECTION_MESSAGE =
  "[Security] Malformed or unauthorized input rejected";

/** Prefer the edge's forwarded client address. Never accept header text as an IP. */
export function securityClientIp(
  headers: Headers,
  peerAddress?: string,
): string | null {
  return (
    forwardedHttpClientIp(headers) ??
    (peerAddress && isIP(peerAddress) !== 0 ? peerAddress : null)
  );
}

/** Log names of rejected inputs, never the submitted values. */
export function logSecurityRejection(
  logger: EndpointLogger,
  detail: {
    endpoint: string;
    reason: string;
    keys: readonly string[];
    ip: string | null;
    requestId?: string;
    inputSource?: "query-string" | "request-body" | "schema";
    unsafeKeyCount?: number;
    authorityKeyCount?: number;
    frameValidation?: "json" | "schema";
  },
): void {
  const keys = [
    ...new Set(
      detail.keys
        .slice(0, 20)
        .map((key) =>
          /^[a-z\d_.[\]-]{1,96}$/i.test(key) ? key : "[invalid-key]",
        ),
    ),
  ];
  logger.warn(SECURITY_REJECTION_MESSAGE, {
    ...httpRefusalForLogger(logger, detail.reason),
    [SECURITY_REJECTION_DETAIL_KEY]: { ...detail, keys },
  });
}

type HttpRequestBodyEvidence = {
  contentTypeFamily: "multipart" | "urlencoded" | "json" | "other" | "none";
  contentLength: number | null;
  receivedCharacters: number | null;
  parsedShape: "empty" | "record" | "array" | "null" | "primitive";
};

const httpRejectionContext = new WeakMap<
  EndpointLogger,
  {
    headers: Headers;
    request?: NextRequest;
    describeRequest?: () => LoggerMetadata;
    bodyEvidence?: HttpRequestBodyEvidence;
    identity?: { userId: string | null; leadId: string | null };
    identityResolved?: boolean;
  }
>();
const reportedRefusals = new WeakSet<ErrorResponseType>();

interface HttpFailureSource {
  stage:
    | "authentication"
    | "endpoint-access"
    | "credit-precheck"
    | "handler-result"
    | "handler-deadline"
    | "handler-exception"
    | "response-validation"
    | "credit-settlement";
  denialCode?: string;
  evidence?: LoggerMetadata;
}

const httpFailureSources = new WeakMap<ErrorResponseType, HttpFailureSource>();

export function withHttpFailureSource(
  logger: EndpointLogger,
  error: ErrorResponseType,
  stage: HttpFailureSource["stage"],
  denialCode?: string,
  evidence?: LoggerMetadata,
): ErrorResponseType {
  if (
    !httpRejectionContext.get(logger)?.request ||
    httpFailureSources.has(error)
  ) {
    return error;
  }
  // Copy the result so two requests can safely return the same error.
  const result = { ...error };
  copyToolRefusalEvidence(error, result);
  httpFailureSources.set(result, {
    stage,
    denialCode,
    ...(evidence ? { evidence } : {}),
  });
  if (reportedRefusals.has(error)) {
    reportedRefusals.add(result);
  }
  return result;
}

export function httpFailureSource(
  error: ErrorResponseType,
): HttpFailureSource | undefined {
  return httpFailureSources.get(error);
}

export function setHttpSecurityContext(
  logger: EndpointLogger,
  headers: Headers,
  describeRequest?: () => LoggerMetadata,
  request?: NextRequest,
): void {
  httpRejectionContext.set(logger, {
    headers,
    describeRequest,
    request,
  });
}

export function setHttpRefusalIdentity(
  logger: EndpointLogger,
  identity: { userId: string | null; leadId: string | null },
): void {
  const context = httpRejectionContext.get(logger);
  if (context) {
    context.identity = identity;
    context.identityResolved = true;
  }
}

export function setHttpRequestBodyEvidence(
  logger: EndpointLogger,
  evidence: HttpRequestBodyEvidence,
): void {
  const context = httpRejectionContext.get(logger);
  if (context) {
    context.bodyEvidence = evidence;
  }
}

export async function resolveHttpRefusalIdentity(
  logger: EndpointLogger,
  locale: CountryLanguage,
): Promise<void> {
  const context = httpRejectionContext.get(logger);
  if (context?.request && !context.identityResolved) {
    context.identityResolved = true;
    context.identity = await verifyHttpCallerSession(
      context.request,
      logger,
      locale,
    );
  }
}

export function httpCallerForLogger(
  logger: EndpointLogger,
): HttpCaller | undefined {
  const context = httpRejectionContext.get(logger);
  return context?.request
    ? describeHttpCaller(context.request, context.identity)
    : undefined;
}

export function httpRefusalForLogger(
  logger: EndpointLogger,
  refusalClass: string,
  shape?: Parameters<typeof httpRefusalMetadata>[3],
): HttpRefusalLog | undefined {
  const caller = httpCallerForLogger(logger);
  return caller
    ? httpRefusalMetadata(refusalClass, caller, undefined, shape)
    : undefined;
}

export function httpValidationEvidence(
  logger: EndpointLogger,
  disposition?: "rejected" | "forwarded",
): {
  [HTTP_VALIDATION_DETAIL_KEY]?: LoggerMetadata;
  httpRequestBody?: HttpRequestBodyEvidence;
} {
  const context = httpRejectionContext.get(logger);
  if (!context?.describeRequest) {
    return {};
  }
  const request = context.describeRequest();
  return {
    ...callerEvidence(logger),
    ...(context.bodyEvidence && { httpRequestBody: context.bodyEvidence }),
    [HTTP_VALIDATION_DETAIL_KEY]: disposition
      ? { request, disposition }
      : request,
  };
}

function callerEvidence(
  logger: EndpointLogger,
): Record<string, LoggerMetadata> {
  const caller = httpCallerForLogger(logger);
  return caller ? { httpCaller: caller } : {};
}

/** These are internal authorization fields. A route can explicitly declare one. */
export function isAuthorityKey(key: string): boolean {
  return /^(?:providedUser|isAdmin|superAdmin|__proto__)$/i.test(key);
}

export function logRejectedAuthorityKeys(
  logger: EndpointLogger,
  endpoint: string,
  unknownKeys: readonly string[],
  error: ErrorResponseType,
): ErrorResponseType | null {
  const context = httpRejectionContext.get(logger);
  const authorityKeys = unknownKeys.filter(isAuthorityKey);
  if (!context || authorityKeys.length === 0) {
    return null;
  }

  logSecurityRejection(logger, {
    endpoint,
    reason: "unexpected-authority-keys",
    keys: authorityKeys,
    inputSource: "schema",
    authorityKeyCount: authorityKeys.length,
    ip: context.request
      ? (httpCallerForLogger(logger)?.ip ?? null)
      : securityClientIp(context.headers),
  });
  markHttpRefusalReported(error);
  return error;
}

export function markHttpRefusalReported(error: ErrorResponseType): void {
  reportedRefusals.add(error);
}

export function hasReportedHttpRefusal(error: ErrorResponseType): boolean {
  return reportedRefusals.has(error);
}
