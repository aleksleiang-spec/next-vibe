import { ErrorResponseTypes } from "../../core/route/response.schema";

/**
 * Auth/permission denials a logged-out visitor gets by design (the client
 * probes /me and role-gated endpoints on public pages). The server marks these
 * `expected` and logs them at debug; mirror that so every anonymous page view
 * doesn't become an error row. A logged-IN user getting one is a real auth
 * drop and IS reported.
 */
const PUBLIC_EXPECTED_ERROR_KEYS: ReadonlySet<string> = new Set<string>([
  ErrorResponseTypes.AUTH_ERROR.errorKey,
  ErrorResponseTypes.UNAUTHORIZED.errorKey,
  ErrorResponseTypes.FORBIDDEN.errorKey,
]);

/**
 * Whether callApi's central failure report writes a client row for a failed
 * call with this error key. Callers that would log the same failure again
 * (submitForm) skip their row exactly when this is true, so a failure is
 * reported once and none goes unreported.
 */
export function callApiReportsFailure(
  errorKey: string,
  isPublicUser: boolean,
): boolean {
  // Both prompts ask the caller to complete the next sign-in step.
  if (
    errorKey === ErrorResponseTypes.TWO_FACTOR_REQUIRED.errorKey ||
    errorKey === ErrorResponseTypes.EMAIL_CONFIRMATION_REQUIRED.errorKey
  ) {
    return false;
  }
  return !(isPublicUser && PUBLIC_EXPECTED_ERROR_KEYS.has(errorKey));
}

/**
 * Whether the server already wrote the warn row for a refusal callApi skipped
 * (a logged-out caller's auth refusal). The route wrapper logs every answered
 * 4xx at warn with the same requestId unless the refusal is marked expected;
 * the expected public denials are exactly the role-gate ones, which carry
 * `publicRoleDenial`. A wrong-password login is such a refusal: the server
 * logs "Login failed: invalid credentials" (reason, pending signup state),
 * stores the attempt in login_attempts and answers with the request id, so a
 * client "Error in submitForm" row for it was a third copy with less detail
 * (prod 2026-11-30: 11 occurrences in two rows).
 */
export function serverLoggedPublicRefusal(params: {
  errorKey: string;
  errorCode: number;
  isPublicUser: boolean;
  publicRoleDenial: boolean;
  answeredWithRequestId: boolean;
}): boolean {
  return (
    params.answeredWithRequestId &&
    params.isPublicUser &&
    !params.publicRoleDenial &&
    params.errorCode >= 400 &&
    params.errorCode < 500 &&
    PUBLIC_EXPECTED_ERROR_KEYS.has(params.errorKey)
  );
}

/**
 * Browser tracker/ad blockers (e.g. HiBrowser/UWS, uBlock Origin, AdGuard)
 * intercept background `/analytics/web-vitals` POSTs locally and synthesize an
 * empty `HTTP 200 {}` with zero origin/edge headers. Only classify as blocked
 * telemetry when every origin/edge signal is absent and the body is `{}`.
 */
export function isContentBlockedWebVitalsResponse(params: {
  endpointPath: string;
  method: string;
  status: number | null;
  phase: string | null;
  hasThrown: boolean;
  responseRequestId: string | null;
  edgeRequestId: string | null;
  edgeTimingNode: string | null;
  malformedResponseShape?: {
    bodyKind: string;
    bodyFieldCount: number | null;
    hasAppCors: boolean;
    hasHaUpstream: boolean;
    workerStartObserved: boolean | null;
  };
}): boolean {
  return (
    params.endpointPath === "analytics/web-vitals" &&
    params.method === "POST" &&
    !params.hasThrown &&
    params.status === 200 &&
    params.phase === "response-body" &&
    params.responseRequestId === null &&
    params.edgeRequestId === null &&
    params.edgeTimingNode === null &&
    params.malformedResponseShape !== undefined &&
    params.malformedResponseShape.bodyKind === "object" &&
    params.malformedResponseShape.bodyFieldCount === 0 &&
    !params.malformedResponseShape.hasAppCors &&
    !params.malformedResponseShape.hasHaUpstream &&
    params.malformedResponseShape.workerStartObserved !== true
  );
}

/**
 * Max gap between an online hidden read abort (`TypeError: Failed to fetch`)
 * and a non-persisted `pagehide` for the abort to be provably caused by page
 * teardown (prod `3o-uGXOeL5Iwts0q`: 5 ms; `RLuIkiTysK3RUqY7`: 1 ms).
 */
export const READ_TEARDOWN_PAGEHIDE_MS = 1_000;

/**
 * When an online browser unloads a document (`pagehide` with `persisted: false`),
 * it tears down in-flight idempotent reads (`GET` or caller-marked read-only
 * status polls like `signup-confirm`). Count those teardown aborts as an
 * operational outcome while keeping offline drops, non-idempotent writes,
 * prolonged hidden failures, and pages that returned visible before unload at
 * error level.
 */
export function isIdempotentReadUnloadedDuringTeardown(params: {
  isIdempotentRead: boolean;
  isBrowserNetworkLoss: boolean;
  onlineAtFailure: boolean;
  pageUnloaded: boolean;
  sawVisibleBeforeUnload: boolean;
  waitedForVisibleMs: number;
}): boolean {
  return (
    params.isIdempotentRead &&
    params.isBrowserNetworkLoss &&
    params.onlineAtFailure &&
    params.pageUnloaded &&
    !params.sawVisibleBeforeUnload &&
    params.waitedForVisibleMs >= 0 &&
    params.waitedForVisibleMs <= READ_TEARDOWN_PAGEHIDE_MS
  );
}

/**
 * Hidden keepalive telemetry beacons (`analytics/web-vitals/POST`,
 * `leads/tracking/POST`) are deferred until the tab returns visible + online
 * whenever the browser suspends background networking (`eXKyDMbZgcowkIs_`).
 * If the user closes that hidden tab (`pagehide`, `persisted: false`) without
 * ever returning to it, no visible retry opportunity existed and no user action
 * failed — count the outcome instead of logging an error. Offline failures,
 * tabs that returned visible before unload, and non-telemetry writes stay errors.
 */
export function isHiddenTelemetryUnloadedWithoutReturn(params: {
  isTelemetryBeacon: boolean;
  isKeepaliveFetchLoss: boolean;
  onlineAtFailure: boolean;
  pageUnloaded: boolean;
  sawVisibleBeforeUnload: boolean;
}): boolean {
  return (
    params.isTelemetryBeacon &&
    params.isKeepaliveFetchLoss &&
    params.onlineAtFailure &&
    params.pageUnloaded &&
    !params.sawVisibleBeforeUnload
  );
}

/**
 * Captive Wi-Fi portals and transparent network proxies (e.g. `lighttpd/1.4.19`
 * over `http/1.0`, prod `ja7BM0n7-PWgkDgT` / `mf-Y6PhorEuXnKou` /
 * `Q2TUyzO5T8gPRtIR` / `H-F-18A9dUtYr5gf`) intercept `/api/...` calls and
 * return `HTTP 200 text/html` without reaching unbottled.ai. Only match when
 * every unbottled.ai edge, proxy, CORS, and app header is provably absent.
 */
export function isThirdPartyHtmlPortalResponse(params: {
  status: number;
  contentType: string | null;
  responseType: Response["type"];
  hasVibeCors: boolean;
  haUpstreamObserved: boolean;
  edgeRequestId: string | null;
  edgeTimingNode: string | null;
  proxyTimingStage: string | null;
  responseRequestId: string | null;
  via: string | null;
  poweredBy: string | null;
  servedBy: string | null;
}): boolean {
  return (
    params.status >= 200 &&
    params.status < 300 &&
    params.responseType === "basic" &&
    params.contentType !== null &&
    /\b(?:text\/html|application\/xhtml\+xml)\b/i.test(params.contentType) &&
    !params.hasVibeCors &&
    !params.haUpstreamObserved &&
    params.edgeRequestId === null &&
    params.edgeTimingNode === null &&
    params.proxyTimingStage === null &&
    params.responseRequestId === null &&
    params.poweredBy === null &&
    params.servedBy === null &&
    (params.via === null || !/\bcaddy\b/i.test(params.via))
  );
}
