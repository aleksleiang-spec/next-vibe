import { getCookie } from "next-vibe/ui/lib/cookies";
import {
  addDocumentListener,
  addWindowListener,
  getVisibilityState,
} from "next-vibe/ui/lib/dom";
import {
  getCurrentOrigin,
  getCurrentPathname,
  reloadPage,
} from "next-vibe/ui/lib/location";
import { getNetworkConnection, isOnline } from "next-vibe/ui/lib/media";
import { getSessionItem, setSessionItem } from "next-vibe/ui/lib/storage";

import {
  BEARER_LEAD_ID_SEPARATOR,
  CSRF_COOKIE_READABLE_HEADER_NAME,
  CSRF_REJECTED_HEADER_NAME,
  CSRF_RETRY_HEADER_NAME,
  CSRF_TOKEN_COOKIE_NAME,
  CSRF_TOKEN_HEADER_NAME,
  REQUEST_ID_HEADER_NAME,
} from "@/env/constants";

import { validateData } from "../../core/core-utils/validation";
import { type CreateApiEndpointAny } from "../../core/definition/endpoint-base";
import { Methods } from "../../core/definition/enums";
import { coreClientEnv as envClient, platform } from "../../core/env-client";
import type { CountryLanguage } from "../../core/i18n/core/config";
import type { CsrfReason } from "../../core/route/csrf";
import { errorResponseSchema } from "../../core/route/error-response.schema";
import {
  type ErrorResponseType,
  ErrorResponseTypes,
  fail,
  type ResponseType,
} from "../../core/route/response.schema";
import type { WidgetData } from "../../core/utils/json";
import {
  isBrowserNetworkLossMessage,
  parseError,
} from "../../core/utils/parse-error";
import { scopedTranslation as authScopedTranslation } from "../../identity/auth/i18n";
import { AuthClientRepository } from "../../identity/auth/repository-client";
import type { JwtPayloadType } from "../../identity/auth/types";
import { EngagementTypesDB } from "../../identity/lead/enum";
import {
  browserTransportComparison,
  nearbyBrowserTransportFailure,
  recordBrowserEdgeResponse,
  recordBrowserTransportFailure,
} from "../../logger/browser-transport-evidence";
import { currentBuildId } from "../../logger/chunk-reload";
import { DOCUMENT_LEAD_HEADER } from "../../logger/document-lead-timing";
import { CLIENT_LOG_PATH } from "../../logger/error-monitor/client-log/constants";
import { OperationalOutcome } from "../../logger/operational-outcomes";
import {
  PAGE_BUILD_HEADER_NAME,
  readPageBuildId,
} from "../../logger/page-build-header";
import {
  documentLeadTimingEvidence,
  navigationTimingEvidence,
  resourceTiming,
} from "../../logger/resource-diagnostics";
import type { EndpointLogger, LoggerMetadata } from "../../logger/types";
import { mintRequestId, withLogContext } from "../../logger/with-log-context";
import { Platform } from "../../platforms/platforms";
import {
  DOCUMENT_EDGE_REQUEST_HEADER,
  readEdgeRequestId,
  readEdgeRequestTimingHeader,
  readEdgeTimingHeader,
  readProxyTimingHeader,
} from "../../realtime/core/proxy-timing";
import { containsFile, objectToFormData } from "./api-utils-shared";
import {
  callApiReportsFailure,
  isContentBlockedWebVitalsResponse,
  isHiddenTelemetryUnloadedWithoutReturn,
  isIdempotentReadUnloadedDuringTeardown,
  isThirdPartyHtmlPortalResponse,
} from "./call-api-report-policy";
import { scopedTranslation as hooksTranslation } from "./i18n";
import {
  createNetworkEventClock,
  describeNetworkEvents,
  trackNetworkEvents,
} from "./network-events";

async function getCsrfToken(logger: EndpointLogger): Promise<string | null> {
  return (await getCookie(CSRF_TOKEN_COOKIE_NAME, logger)) ?? null;
}

function readCsrfRejection(response: Response): CsrfReason | null {
  const reason = response.headers.get(CSRF_REJECTED_HEADER_NAME);
  return reason === "csrf_header_missing" ||
    reason === "csrf_token_mismatch" ||
    reason === "csrf_cross_site"
    ? reason
    : null;
}

function isJsonObject(value: WidgetData): value is Record<string, WidgetData> {
  return (
    value !== null &&
    value !== undefined &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    !(value instanceof File) &&
    !(value instanceof Blob) &&
    !(value instanceof Date)
  );
}

function queryScalar(value: WidgetData): string {
  return value instanceof Date && Number.isFinite(value.getTime())
    ? value.toISOString()
    : String(value);
}

export function serializeGetQuery(requestData: WidgetData): string {
  const searchParams = new URLSearchParams();

  function flattenObject(obj: Record<string, WidgetData>, prefix = ""): void {
    for (const [key, value] of Object.entries(obj)) {
      const fullKey = prefix ? `${prefix}.${key}` : key;
      if (value === undefined || value === null) {
        continue;
      } else if (Array.isArray(value)) {
        if (value.length === 0) {
          continue;
        }
        value.forEach((item, index) => {
          if (isJsonObject(item)) {
            flattenObject(item, `${fullKey}[${index}]`);
          } else {
            searchParams.append(`${fullKey}[${index}]`, queryScalar(item));
          }
        });
      } else if (isJsonObject(value)) {
        const hasNonNullValues = Object.values(value).some(
          (v) => v !== undefined && v !== null,
        );
        if (hasNonNullValues) {
          flattenObject(value, fullKey);
        }
      } else {
        searchParams.append(fullKey, queryScalar(value));
      }
    }
  }

  if (isJsonObject(requestData)) {
    flattenObject(requestData);
  }
  return searchParams.toString();
}

function buildUrl<TEndpoint extends CreateApiEndpointAny>(
  endpoint: TEndpoint,
  locale: CountryLanguage,
  requestData: TEndpoint["types"]["RequestOutput"],
  pathParams: TEndpoint["types"]["UrlVariablesOutput"],
  logger: EndpointLogger,
): { url: string; missingParam?: string } {
  let url = `${envClient.NEXT_PUBLIC_APP_URL}/api/${locale}`;

  for (const segment of endpoint.path) {
    const isBracketParam = segment.startsWith("[") && segment.endsWith("]");
    const isColonParam = segment.startsWith(":");
    if (isBracketParam || isColonParam) {
      const paramName = isBracketParam
        ? segment.slice(1, -1)
        : segment.slice(1);
      const paramValue = pathParams?.[paramName as keyof typeof pathParams];
      // An empty/null id must fail here: `/skills/` silently resolves to the
      // LIST route, whose response then fails the by-id schema with a
      // confusing "icon/name/tagline: expected string" validation error.
      if (
        paramValue === undefined ||
        paramValue === null ||
        String(paramValue) === ""
      ) {
        logger.error("callApi: Missing URL path parameter", {
          paramName,
          endpoint: endpoint.path.join("/"),
          availableParams: pathParams ? Object.keys(pathParams) : [],
          receivedValue:
            paramValue === undefined ? "undefined" : JSON.stringify(paramValue),
          // Which widget fired the call - the bug is always in the caller.
          callerStack: new Error().stack?.slice(0, 800),
          // Minified prod stacks rarely name the widget; the page does.
          pagePath: platform.isBrowser ? getCurrentPathname() : null,
          method: endpoint.method,
        });
        return { url, missingParam: paramName };
      }
      url += `/${encodeURIComponent(String(paramValue))}`;
    } else {
      url += `/${segment}`;
    }
  }

  if (endpoint.method === Methods.GET) {
    const queryString = serializeGetQuery(requestData);
    if (queryString) {
      url += `?${queryString}`;
    }
  }

  return { url };
}

function buildBody<TEndpoint extends CreateApiEndpointAny>(
  endpoint: TEndpoint,
  requestData: TEndpoint["types"]["RequestOutput"],
): string | FormData | undefined {
  if (endpoint.method === Methods.GET || requestData === undefined) {
    return undefined;
  }
  if (containsFile(requestData) && isJsonObject(requestData)) {
    return objectToFormData(requestData);
  }
  return JSON.stringify(requestData);
}

const NON_JSON_SAMPLE_BYTES = 20_000;
const NETFREE_BLOCK_PREFIX =
  /^\s*\{\s*"blockByNetFree"\s*:\s*true\s*,\s*"blockUrl"\s*:\s*"/;

/** Sample the start of an unexpected body without storing its text or URL. */
async function readNonJsonBodyEvidence(response: Response): Promise<{
  networkFilter?: "netfree";
  readEvidence: Record<string, LoggerMetadata>;
}> {
  const body = response.body;
  const bodyBeforeRead = {
    responseBodyPresent: body !== null,
    responseBodyUsedBeforeRead: response.bodyUsed,
    responseBodyLockedBeforeRead: body?.locked ?? false,
  };
  if (!body) {
    return { readEvidence: { ...bodyBeforeRead, outcome: "empty" } };
  }
  let reader: ReadableStreamDefaultReader<Uint8Array> | undefined;
  let reachedEnd = false;
  let sampledBytes = 0;
  try {
    reader = body.getReader();
    const decoder = new TextDecoder();
    let sample = "";
    const checkNetFree = response.status === 418;
    while (sampledBytes < NON_JSON_SAMPLE_BYTES) {
      const { done, value } = await reader.read();
      if (done) {
        reachedEnd = true;
        sample += decoder.decode();
        break;
      }
      if (value.byteLength === 0) {
        continue;
      }
      const bytes = value.subarray(0, NON_JSON_SAMPLE_BYTES - sampledBytes);
      sampledBytes += bytes.byteLength;
      sample += decoder.decode(bytes, { stream: true });
      // Generic errors only need the first chunk. A NetFree marker can span
      // chunks and is the only body content that changes the user message.
      if (!checkNetFree || NETFREE_BLOCK_PREFIX.test(sample)) {
        break;
      }
    }
    const containsTitle = /<title[\s>]/i.test(sample);
    const visibleText = sample
      .replace(/<(script|style)\b[\s\S]*?(?:<\/\1>|$)/gi, " ")
      .replace(/<[^>]*>/g, " ")
      .trim();
    return {
      networkFilter:
        checkNetFree && NETFREE_BLOCK_PREFIX.test(sample)
          ? "netfree"
          : undefined,
      readEvidence: {
        ...bodyBeforeRead,
        outcome: visibleText
          ? "preview"
          : sampledBytes
            ? "no-visible-text"
            : "empty",
        containsTitle,
        containsScript: /<script[\s>]/i.test(sample),
        sampledBytes,
        reachedEnd,
      },
    };
  } catch (error) {
    const name = error instanceof Error ? error.name : null;
    return {
      readEvidence: {
        ...bodyBeforeRead,
        outcome: "unreadable",
        errorName:
          name === "AbortError" || name === "TypeError" ? name : "other",
        sampledBytes,
      },
    };
  } finally {
    if (reader) {
      if (!reachedEnd) {
        // A shared stream can defer cancellation until its other reader
        // finishes. The user's HTTP error is ready to return independently.
        void reader.cancel().catch(() => undefined);
      }
      reader.releaseLock();
    }
  }
}

type ResponseUrlKind =
  | "missing"
  | "requested-path"
  | "different-path"
  | "different-origin"
  | "invalid";

function describeResponseUrl(
  requestedUrl: string,
  responseUrl: string,
): ResponseUrlKind {
  if (!responseUrl) {
    return "missing";
  }
  const requested = URL.parse(requestedUrl);
  const received = URL.parse(responseUrl);
  if (!requested || !received) {
    return "invalid";
  }
  if (requested.origin !== received.origin) {
    return "different-origin";
  }
  return requested.pathname === received.pathname
    ? "requested-path"
    : "different-path";
}

/**
 * What happened on the wire, filled in by callApiInner so the central failure
 * report can say more than the ErrorResponseType carries.
 */
interface CallDiagnostics {
  startedAt: number;
  phase?: "prepare" | "fetch" | "response-body";
  status?: number;
  transport?: "http" | "client-route";
  redirected?: boolean;
  thrown?: Error;
  /** The failure was already logged with full detail at its origin. */
  alreadyLogged?: boolean;
  unexpectedHttpError?: boolean;
  /** Sent as x-request-id; the server stamps it on its rows for this call. */
  requestId: string;
  reportedPageBuildId?: string;
  /** Sent with fetch keepalive (small body started while the tab was hidden). */
  keepalive?: boolean;
  retryOf?: string;
  /** Kept in memory solely to find the browser timing for a failed fetch. */
  fetchUrl?: string;
  fetchStartedAt?: number;
  fetchStartedAtMonotonic?: number;
  fetchDispatchEvidence?: BrowserFetchDispatchEvidence;
  headersReceivedAt?: number;
  bodyReadEvidence?: Record<string, LoggerMetadata>;
  initiatingPage?: string;
  /**
   * What the client actually put on the wire (JSON chars / multipart parts),
   * so a server that saw an empty body is provably a transit loss.
   */
  requestBody?: { kind: "json" | "form-data"; size: number } | null;
  /** Validated enum only. Tracking payloads can include private URLs and metadata. */
  trackingEngagementType?: (typeof EngagementTypesDB)[number];
  /** Edge `via` header of the response (Caddy) - which proxy chain answered. */
  via?: string | null;
  responseRequestId?: string | null;
  responseServerTiming?: string | null;
  malformedResponseShape?: {
    bodyKind: string;
    bodyFieldCount: number | null;
    successField: "true" | "false" | "missing" | "non-boolean";
    hasData: boolean;
    hasError: boolean;
    hasErrorType: boolean;
    hasMessage: boolean;
    hasAppCors: boolean;
    hasHaUpstream: boolean;
    responseType: Response["type"];
    responseUrl: ResponseUrlKind;
    timingPhase: ReturnType<typeof resourceTiming>["resourceTimingPhase"];
    timingStatus: number | null;
    timingSource: ReturnType<typeof resourceTiming>["responseSource"];
    workerStartObserved: boolean | null;
  };
  admissionRejections?: Array<{ edgeRequestId: string | null }>;
  /** Page visibility when the call started (network-failure diagnosis). */
  visibilityAtStart?: string | null;
  /**
   * Mutating call: whether the page populated the CSRF header for the most
   * recent attempt before handing it to fetch.
   */
  csrfHeaderSent?: boolean | null;
  csrfRejection?: {
    reason: CsrfReason;
    initialHeaderSent: boolean;
    responseRequestId: string | null;
    edgeRequestId: string | null;
    cookieRecheck: "unreadable" | "unchanged" | "changed" | null;
  };
  /** Failure-time context captured before a retry can change the page state. */
  deferredFailureContext?: Record<string, LoggerMetadata>;
  /** Includes successful retries that do not produce a report themselves. */
  retryOutcome?: {
    requestId: string;
    outcome: "succeeded" | "failed" | "pending";
    status: number | null;
    serverTiming: string | null;
  };
  hiddenRecovery?: {
    recovered: boolean | null;
    recoveryRequestId: string | null;
    waitedForVisibleMs: number;
  };
  /** An online idempotent read aborted strictly during page unload teardown. */
  unloadedReadTeardown?: boolean;
  /** Hidden keepalive telemetry whose tab unloaded without returning visible. */
  unloadedHiddenTelemetry?: boolean;
  /** The caller explicitly aborted this request via its AbortSignal. */
  callerAborted?: boolean;
}

let devFullReloadAt = 0;
if (typeof window !== "undefined" && import.meta.hot) {
  import.meta.hot.on("vite:beforeFullReload", () => {
    devFullReloadAt = Date.now();
  });
}

/** Page visibility, null outside a browser document (SSR, workers). */
/** Stays well under the browsers' shared 64 KB keepalive budget. */
const KEEPALIVE_MAX_BODY_CHARS = 16_000;

function currentVisibility(): string | null {
  try {
    return getVisibilityState();
  } catch {
    return null;
  }
}

const ADMISSION_RETRY_DELAYS_MS = [1_000, 2_000];
/**
 * Max gap between an HTTP read failure and a WebSocket transport failure to
 * treat them as the same multi-stream H2/TCP drop (prod `_YWar9kTzQ1n649w`:
 * WS drop at `-232 ms`, immediate GET retry failed in `208 ms`).
 */
const CONCURRENT_TRANSPORT_DROP_WINDOW_MS = 2_000;
const DEFAULT_CONCURRENT_DROP_RETRY_DELAYS_MS: readonly number[] = [
  1_000, 2_000,
];
let concurrentDropRetryDelaysMs: readonly number[] =
  DEFAULT_CONCURRENT_DROP_RETRY_DELAYS_MS;

/** Test hook: override concurrent-drop read retry backoff delays. */
export function setConcurrentDropRetryDelaysForTests(
  delaysMs?: readonly number[],
): void {
  concurrentDropRetryDelaysMs =
    delaysMs ?? DEFAULT_CONCURRENT_DROP_RETRY_DELAYS_MS;
}

function hasConcurrentWebSocketDrop(at: number): boolean {
  const nearbyWs = nearbyBrowserTransportFailure("websocket", at);
  return (
    nearbyWs !== undefined &&
    Math.abs(nearbyWs.offsetMs) <= CONCURRENT_TRANSPORT_DROP_WINDOW_MS
  );
}

function waitForReadRetryBackoff(
  delayMs: number,
  startedAt: number,
): Promise<"retry" | "page-unloaded" | "unavailable"> {
  if (
    lastPagehide !== null &&
    !lastPagehide.persisted &&
    lastPagehide.at >= startedAt
  ) {
    return Promise.resolve("page-unloaded");
  }
  if (delayMs <= 0) {
    return Promise.resolve(browserCanRetryRead() ? "retry" : "unavailable");
  }
  return new Promise<"retry" | "page-unloaded" | "unavailable">((resolve) => {
    let settled = false;
    const finish = (
      outcome: "retry" | "page-unloaded" | "unavailable",
    ): void => {
      if (settled) {
        return;
      }
      settled = true;
      clearTimeout(timer);
      removePageHide?.();
      resolve(outcome);
    };
    const removePageHide =
      typeof window !== "undefined"
        ? addWindowListener("pagehide", (event) => {
            if (!event.persisted) {
              finish("page-unloaded");
            }
          })
        : null;
    const timer = setTimeout(() => {
      finish(browserCanRetryRead() ? "retry" : "unavailable");
    }, delayMs);
  });
}

function browserCanRetryRead(): boolean {
  return currentVisibility() === "visible" && browserOnline();
}

interface ReadRetryWaitResult {
  outcome: "retry" | "page-unloaded" | "unavailable";
  sawVisibleBeforeUnload: boolean;
}

/** A suspended document can be hidden for hours before the next useful read. */
function waitForReadRetry(startedAt: number): Promise<ReadRetryWaitResult> {
  if (
    lastPagehide !== null &&
    !lastPagehide.persisted &&
    lastPagehide.at >= startedAt
  ) {
    return Promise.resolve({
      outcome: "page-unloaded",
      sawVisibleBeforeUnload: false,
    });
  }
  if (!globalThis.document) {
    return Promise.resolve({
      outcome: "unavailable",
      sawVisibleBeforeUnload: false,
    });
  }
  if (browserCanRetryRead()) {
    return Promise.resolve({
      outcome: "retry",
      sawVisibleBeforeUnload: false,
    });
  }
  return new Promise<ReadRetryWaitResult>((resolve) => {
    let sawVisibleBeforeUnload = currentVisibility() === "visible";
    const finish = (outcome: ReadRetryWaitResult["outcome"]): void => {
      removeVisibility();
      removeOnline?.();
      removePageShow?.();
      removePageHide?.();
      resolve({ outcome, sawVisibleBeforeUnload });
    };
    const check = (): void => {
      if (currentVisibility() === "visible") {
        sawVisibleBeforeUnload = true;
      }
      if (browserCanRetryRead()) {
        finish("retry");
      }
    };
    const removeVisibility = addDocumentListener("visibilitychange", check);
    const removeOnline =
      typeof window !== "undefined" ? addWindowListener("online", check) : null;
    const removePageShow =
      typeof window !== "undefined"
        ? addWindowListener("pageshow", check)
        : null;
    const removePageHide =
      typeof window !== "undefined"
        ? addWindowListener("pagehide", (event) => {
            if (!event.persisted) {
              finish("page-unloaded");
            }
          })
        : null;
  });
}

// Online/offline/visibility history of this page, read by failure reports.
const networkEventClock = createNetworkEventClock();
let lastPagehide: { at: number; persisted: boolean } | null = null;
if (typeof document !== "undefined") {
  addWindowListener("pagehide", (event) => {
    lastPagehide = { at: Date.now(), persisted: event.persisted };
  });
  trackNetworkEvents(networkEventClock, {
    addWindowListener: (event, handler) => {
      if (event === "pageshow") {
        addWindowListener("pageshow", (e) => handler(e.persisted));
        return;
      }
      addWindowListener(event, () => handler(false));
    },
    addVisibilityListener: (handler) => {
      addDocumentListener("visibilitychange", () =>
        handler(currentVisibility() === "visible"),
      );
    },
  });
}

/** Network Information API values (Chromium only; null elsewhere). */
function connectionEvidence(): Record<string, LoggerMetadata> {
  try {
    const connection = getNetworkConnection();
    return {
      connectionType: connection.type,
      connectionEffectiveType: connection.effectiveType,
      connectionRttMs: connection.rttMs,
      connectionDownlinkMbps: connection.downlinkMbps,
      connectionSaveData: connection.saveData,
    };
  } catch {
    return {};
  }
}

function browserOnline(): boolean {
  try {
    return isOnline();
  } catch {
    return true;
  }
}

// Browser-local correlation for simultaneous failed requests on one page.
let previousTransportFailure:
  | { requestId: string; reportedAt: number; noRequestStart: boolean }
  | undefined;

interface BrowserFetchDispatchEvidence {
  overlappingSameResourceFetch: boolean;
  keepaliveBodyBytes?: number;
  otherPendingKeepaliveBodyBytes?: number;
}

// Resource Timing has no request ID or HTTP method. Track overlapping calls
// for the same URL so a timing candidate can be read with that limitation.
const pendingBrowserFetches = new Map<
  string,
  { pending: number; starts: number }
>();
let pendingKeepaliveBodyBytes = 0;

function trackBrowserFetch(
  url: string,
  keepaliveBodyBytes: number | undefined,
): () => BrowserFetchDispatchEvidence {
  const cohort = pendingBrowserFetches.get(url) ?? { pending: 0, starts: 0 };
  const hadPendingFetch = cohort.pending > 0;
  cohort.pending++;
  const start = ++cohort.starts;
  pendingBrowserFetches.set(url, cohort);
  const otherPendingKeepaliveBodyBytes = pendingKeepaliveBodyBytes;
  pendingKeepaliveBodyBytes += keepaliveBodyBytes ?? 0;

  return () => {
    pendingKeepaliveBodyBytes -= keepaliveBodyBytes ?? 0;
    if (--cohort.pending === 0) {
      pendingBrowserFetches.delete(url);
    }
    return {
      overlappingSameResourceFetch: hadPendingFetch || cohort.starts !== start,
      // Bytes from this API client only, for fetch promises awaiting headers.
      ...(keepaliveBodyBytes === undefined
        ? {}
        : { keepaliveBodyBytes, otherPendingKeepaliveBodyBytes }),
    };
  };
}

/** Distinguish navigation during a call from a failure on the initiating page.
 * Keep both paths in the browser and report only the comparison.
 */
function requestProgress(
  diag: CallDiagnostics,
): Record<string, LoggerMetadata> {
  const startedAt = diag.fetchStartedAt ?? diag.startedAt;
  const pagehide =
    lastPagehide && lastPagehide.at >= startedAt ? lastPagehide : null;
  return {
    pageChangedSinceStart:
      diag.initiatingPage === undefined
        ? null
        : diag.initiatingPage !== getCurrentPathname(),
    fetchToHeadersMs:
      diag.headersReceivedAt !== undefined && diag.fetchStartedAt !== undefined
        ? Math.max(0, diag.headersReceivedAt - diag.fetchStartedAt)
        : null,
    headersToReportMs:
      diag.headersReceivedAt !== undefined
        ? Math.max(0, Date.now() - diag.headersReceivedAt)
        : null,
    ...(diag.bodyReadEvidence
      ? { bodyReadEvidence: diag.bodyReadEvidence }
      : {}),
    ...(pagehide
      ? {
          requestPagehide: {
            afterStartMs: pagehide.at - startedAt,
            persisted: pagehide.persisted,
          },
        }
      : {}),
    ...(diag.admissionRejections
      ? { admissionRejections: diag.admissionRejections }
      : {}),
  };
}

/** Only link failed fetches whose active intervals actually overlapped. */
export function describePreRequestFailure(
  noRequestStart: boolean,
  fetchStartedAt: number | undefined,
  previous: { reportedAt: number; noRequestStart: boolean } | undefined,
): "single-no-request-start" | "overlapping-no-request-start" | undefined {
  if (!noRequestStart) {
    return undefined;
  }
  return previous?.noRequestStart &&
    fetchStartedAt !== undefined &&
    fetchStartedAt < previous.reportedAt
    ? "overlapping-no-request-start"
    : "single-no-request-start";
}

/** True when ResourceTiming proves the browser never started sending HTTP bytes. */
function isNoRequestStartTiming(diag: CallDiagnostics): boolean {
  const timing = resourceTiming(diag.fetchUrl, diag.fetchStartedAtMonotonic);
  return (
    timing.responseStatus === 0 &&
    timing.resourceTimingPhase === "no-request-start"
  );
}

/** Context for a fetch that threw (no HTTP response at all). */
function networkFailureContext(
  diag: CallDiagnostics,
  durationMs: number,
): Record<string, LoggerMetadata> {
  const reportedAt = Date.now();
  const previous = previousTransportFailure;
  const sincePrevious = previous ? reportedAt - previous.reportedAt : -1;
  const nearby =
    typeof document !== "undefined" &&
    sincePrevious >= 0 &&
    sincePrevious <= 2000
      ? previous
      : undefined;
  const timing = resourceTiming(diag.fetchUrl, diag.fetchStartedAtMonotonic);
  const noRequestStart =
    timing.responseStatus === 0 &&
    timing.resourceTimingPhase === "no-request-start";
  const browser = typeof document !== "undefined";
  if (browser) {
    previousTransportFailure = {
      requestId: diag.requestId,
      reportedAt,
      noRequestStart,
    };
    recordBrowserTransportFailure("http", diag.requestId, reportedAt);
  }
  const visibilityAtFailure = currentVisibility();
  const online = browserOnline();
  const { documentEdgeRequestId, documentEdgeTimingNode } =
    navigationTimingEvidence();
  return {
    documentEdgeRequestId,
    requestDocumentEdgeTimingNode: documentEdgeTimingNode,
    requestStartedAtMs: diag.startedAt,
    previousTransportFailureRequestId: nearby?.requestId,
    browserTransportDetail: browser
      ? browserTransportComparison("websocket", reportedAt, diag.requestId)
      : undefined,
    preRequestFailure: describePreRequestFailure(
      noRequestStart,
      diag.fetchStartedAt,
      nearby,
    ),
    fetchTimingCandidate: {
      ...timing,
      ...(diag.fetchDispatchEvidence
        ? { dispatch: { ...diag.fetchDispatchEvidence } }
        : {}),
    },
    visibilityAtStart: diag.visibilityAtStart ?? null,
    visibilityAtFailure,
    online,
    ...describeNetworkEvents(
      networkEventClock,
      diag.fetchStartedAt ?? diag.startedAt,
      reportedAt,
    ),
    ...connectionEvidence(),
    ...(devFullReloadAt > 0 && devFullReloadAt >= diag.startedAt
      ? { devFullReloadDuringRequest: true }
      : {}),
    networkFailureKind: classifyNetworkFailure(
      durationMs,
      visibilityAtFailure,
      online,
    ),
  };
}

/** Record what the browser observed before fetch returned a response. */
function classifyNetworkFailure(
  durationMs: number,
  visibilityAtFailure: string | null,
  online: boolean,
): string {
  if (visibilityAtFailure === "hidden") {
    return "page-hidden";
  }
  if (!online) {
    return "offline";
  }
  if (durationMs < 100) {
    return "early-failure";
  }
  return "late-failure";
}

/** Size of a request body without reading files (multipart = sum of parts). */
function describeRequestBody(
  body: string | FormData | undefined,
): CallDiagnostics["requestBody"] {
  if (body === undefined) {
    return null;
  }
  if (typeof body === "string") {
    return { kind: "json", size: body.length };
  }
  let size = 0;
  try {
    body.forEach((value) => {
      size += typeof value === "string" ? value.length : value.size;
    });
  } catch {
    // React Native's FormData has no forEach: report the kind only
    return { kind: "form-data", size: -1 };
  }
  return { kind: "form-data", size };
}

const CLIENT_LOG_ENDPOINT_PATH = CLIENT_LOG_PATH.join("/");
const AUTH_REFRESH_KEY = "vibe-auth-refresh-at";
const AUTH_REFRESH_COOLDOWN_MS = 30_000;

function refreshBrowserIdentity(logger: EndpointLogger): void {
  // Several private queries can fail together. Keep the guard across the
  // reload too, in case a transient server failure leaves the page signed in.
  const lastRefresh = Number(getSessionItem(AUTH_REFRESH_KEY, logger));
  const now = Date.now();
  if (now - lastRefresh < AUTH_REFRESH_COOLDOWN_MS) {
    return;
  }
  setSessionItem(AUTH_REFRESH_KEY, String(now), logger);
  reloadPage();
}

/**
 * Central report for EVERY failed endpoint call made from a widget/hook
 * (useEndpoint, executeQuery, executeMutation all land here), so no caller
 * that just toasts or ignores `success === false` can hide a failure.
 * A retry that returned usable data is counted as a recovery.
 */
function reportApiFailure(
  endpoint: CreateApiEndpointAny,
  logger: EndpointLogger,
  user: JwtPayloadType,
  response: ErrorResponseType,
  diag: CallDiagnostics,
  durationMs: number,
  onTransportFailureReported: ((requestId: string) => void) | undefined,
): void {
  const endpointPath = endpoint.path.join("/");
  if (diag.alreadyLogged || endpointPath === CLIENT_LOG_ENDPOINT_PATH) {
    return;
  }
  if (diag.callerAborted) {
    logger.debug("callApi: request aborted by caller", {
      endpoint: `${endpointPath}/${endpoint.method}`,
      requestId: diag.requestId,
    });
    return;
  }
  // Wire responses aren't re-validated: a non-2xx body can be
  // {success:false, message} with no errorType at all.
  const errorType: ErrorResponseType["errorType"] | undefined =
    response.errorType;
  const errorKey = errorType?.errorKey ?? "errorTypes.unknown_error";
  const errorCode = errorType?.errorCode ?? diag.status ?? 500;
  if (!diag.csrfRejection && !callApiReportsFailure(errorKey, user.isPublic)) {
    logger.debug("callApi: expected sign-in step or public-user denial", {
      endpoint: endpointPath,
      errorKey,
    });
    return;
  }
  const status = diag.status ?? null;
  // A credit refusal the server answered itself (HTTP 402 carrying our own
  // error envelope): the server wrote the refusal with its numbers under this
  // requestId ("API Error: payment refused" plus the deciding layer's row).
  // Re-reporting it here made one refusal 6 rows (2026-11-27); the feature's
  // own client row (stream, TTS) keeps the UI side. Multipart uploads come
  // back without the echoed request id, so the envelope is the proof.
  if (
    status === ErrorResponseTypes.PAYMENT_REQUIRED.errorCode &&
    errorType?.errorCode === ErrorResponseTypes.PAYMENT_REQUIRED.errorCode &&
    diag.thrown === undefined
  ) {
    logger.debug("callApi: credit refusal logged by the server", {
      endpoint: `${endpointPath}/${endpoint.method}`,
      requestId: diag.requestId,
      errorKey,
    });
    return;
  }
  // Any other refusal our API answered for this exact request (4xx envelope,
  // our request id echoed back): the server logged it at warn with the page,
  // client and translated chain ("API Error: request refused [key / code]",
  // plus the deciding layer's row, same requestId). A marked CSRF refusal
  // needs the browser report because the server cannot see the cookie read.
  if (
    !diag.csrfRejection &&
    status !== null &&
    status >= 400 &&
    status < 500 &&
    errorType?.errorCode === status &&
    diag.thrown === undefined &&
    diag.responseRequestId !== undefined &&
    diag.responseRequestId === diag.requestId
  ) {
    logger.debug("callApi: refusal logged by the server", {
      endpoint: `${endpointPath}/${endpoint.method}`,
      requestId: diag.requestId,
      errorKey,
      status,
    });
    return;
  }
  const isAbort = diag.thrown?.name === "AbortError";
  const noHttpResponse = diag.phase === "fetch" && status === null;
  const isServerSide =
    !isAbort &&
    (diag.thrown !== undefined ||
      (status !== null && status >= 500) ||
      errorCode >= 500);
  const reportNetworkFailure =
    diag.thrown !== undefined &&
    !isAbort &&
    (noHttpResponse ||
      (diag.phase === "response-body" &&
        isBrowserNetworkLossMessage(diag.thrown.message)));
  const context = {
    endpoint: `${endpointPath}/${endpoint.method}`,
    alias: endpoint.aliases?.[0] ?? null,
    method: endpoint.method,
    status,
    errorKey,
    errorCode: noHttpResponse ? null : errorCode,
    failurePhase: diag.phase ?? null,
    // Translated, display-ready text (field list for validation errors)
    errorMessage: String(response.message).slice(0, 500),
    causeKey: response.cause?.errorType?.errorKey ?? null,
    transport: diag.transport ?? "http",
    responseReceived: status !== null,
    responseTypeMissing: errorType === undefined,
    publicRoleDenial: response.publicRoleDenial === true,
    redirected: diag.redirected ?? null,
    durationMs,
    requestBodyKind: diag.requestBody?.kind ?? null,
    requestBodySize: diag.requestBody?.size ?? null,
    ...(diag.trackingEngagementType === undefined
      ? {}
      : { trackingEngagementType: diag.trackingEngagementType }),
    via: diag.via ?? null,
    isPublicUser: user.isPublic,
    // Match against the server's error_logs rows for the same request
    requestId: diag.requestId,
    ...(diag.reportedPageBuildId
      ? { reportedPageBuildId: diag.reportedPageBuildId }
      : {}),
    responseRequestId: diag.responseRequestId ?? null,
    ...(diag.malformedResponseShape
      ? { malformedResponseShape: diag.malformedResponseShape }
      : {}),
    proxyTimingStage: readProxyTimingHeader(diag.responseServerTiming ?? null),
    edgeTimingNode: readEdgeTimingHeader(diag.responseServerTiming ?? null),
    edgeRequestId: readEdgeRequestTimingHeader(
      diag.responseServerTiming ?? null,
    ),
    retryOfRequestId: diag.retryOf ?? null,
    ...(diag.retryOutcome
      ? {
          retryRequestId: diag.retryOutcome.requestId,
          retryOutcome: diag.retryOutcome.outcome,
          retryStatus: diag.retryOutcome.status,
          retryEdgeTimingNode: readEdgeTimingHeader(
            diag.retryOutcome.serverTiming,
          ),
          retryEdgeRequestId: readEdgeRequestTimingHeader(
            diag.retryOutcome.serverTiming,
          ),
        }
      : {}),
    csrfHeaderSent: diag.csrfHeaderSent ?? null,
    ...(diag.csrfRejection
      ? {
          csrfRejectionReason: diag.csrfRejection.reason,
          csrfInitialHeaderSent: diag.csrfRejection.initialHeaderSent,
          csrfInitialResponseRequestId: diag.csrfRejection.responseRequestId,
          csrfInitialEdgeRequestId: diag.csrfRejection.edgeRequestId,
          csrfCookieRecheck: diag.csrfRejection.cookieRecheck,
        }
      : {}),
    keepalive: diag.keepalive ?? false,
    ...(diag.hiddenRecovery
      ? {
          hiddenTabRecovered: diag.hiddenRecovery.recovered,
          hiddenTabRecoveryRequestId: diag.hiddenRecovery.recoveryRequestId,
          waitedForVisibleMs: diag.hiddenRecovery.waitedForVisibleMs,
        }
      : {}),
    ...(diag.deferredFailureContext ?? {
      ...requestProgress(diag),
      ...(reportNetworkFailure ? networkFailureContext(diag, durationMs) : {}),
    }),
  };
  if (diag.retryOutcome?.outcome === "succeeded") {
    logger.info(OperationalOutcome.HTTP_RETRY, context);
    return;
  }
  if (diag.unloadedReadTeardown) {
    logger.info(OperationalOutcome.HTTP_READ_ABORTED_ON_PAGEHIDE, context);
    return;
  }
  if (diag.unloadedHiddenTelemetry) {
    logger.info(
      OperationalOutcome.HTTP_TELEMETRY_DROPPED_ON_HIDDEN_UNLOAD,
      context,
    );
    return;
  }
  if (
    isContentBlockedWebVitalsResponse({
      endpointPath,
      method: endpoint.method,
      status,
      phase: diag.phase ?? null,
      hasThrown: diag.thrown !== undefined,
      responseRequestId: diag.responseRequestId ?? null,
      edgeRequestId: context.edgeRequestId,
      edgeTimingNode: context.edgeTimingNode,
      malformedResponseShape: diag.malformedResponseShape,
    })
  ) {
    logger.info(OperationalOutcome.WEB_VITALS_BLOCKED, context);
    return;
  }
  if (isServerSide) {
    // A request the network lost (before headers or mid-body, browser network
    // error) is one failure class whichever endpoint it was for: a reconnect
    // burst or broken H2 connection fails every in-flight call on the page at
    // once (2026-11-30 Firefox wake: 7 rows; 2026-12-06 S2 H2 drop: 6 mid-body
    // rows). The endpoint, alias, status and body-read evidence stay in the
    // sample; anything else thrown (invalid request, CSP block, malformed JSON)
    // keeps its per-endpoint row.
    const networkLoss =
      (noHttpResponse || diag.phase === "response-body") &&
      diag.thrown !== undefined &&
      isBrowserNetworkLossMessage(diag.thrown.message);
    logger.error(
      networkLoss
        ? `Endpoint transport failed: ${endpoint.method} request`
        : `${noHttpResponse ? "Endpoint transport failed" : "Endpoint call failed"}: ${endpointPath}/${endpoint.method}`,
      diag.thrown ?? context,
      ...(diag.thrown ? [context] : []),
    );
    // Notify callers whenever callApi logged the canonical client error row
    // for this requestId (both network-loss transport failures and 5xx
    // server/edge rejections, prod FSXtwp72UB1zSOoB + 6uShU0rNTwGyIIMF).
    onTransportFailureReported?.(diag.requestId);
    return;
  }
  logger.warn(
    `Endpoint call rejected: ${endpointPath}/${endpoint.method}`,
    context,
    ...(diag.thrown ? [diag.thrown] : []),
  );
}

export async function callApi<TEndpoint extends CreateApiEndpointAny>(
  endpoint: TEndpoint,
  logger: EndpointLogger,
  user: JwtPayloadType,
  locale: CountryLanguage,
  requestData: TEndpoint["types"]["RequestOutput"],
  pathParams: TEndpoint["types"]["UrlVariablesOutput"],
  onRequestId?: (requestId: string) => void,
  {
    retryReadOnlyTransport = false,
    onTransportFailureReported,
    signal,
  }: {
    retryReadOnlyTransport?: boolean;
    onTransportFailureReported?: (requestId: string) => void;
    signal?: AbortSignal;
  } = {},
): Promise<ResponseType<TEndpoint["types"]["ResponseOutput"]>> {
  const reportFailure = (
    result: ErrorResponseType,
    diag: CallDiagnostics,
    durationMs: number,
  ): void => {
    try {
      reportApiFailure(
        endpoint,
        logger,
        user,
        result,
        diag,
        durationMs,
        onTransportFailureReported,
      );
    } catch {
      // Reporting must never turn a handled failure into a thrown one.
    }
  };
  let retryOf: string | undefined;
  let retryCount = 0;
  let concurrentDropActive = false;
  let hiddenRecoveryUsed = false;
  let pendingRetry:
    | {
        result: ErrorResponseType;
        diag: CallDiagnostics;
        durationMs: number;
        waitedForVisibleMs?: number;
      }
    | undefined;
  for (;;) {
    const requestId = mintRequestId();
    onRequestId?.(requestId);
    const diag: CallDiagnostics = {
      requestId,
      retryOf,
      visibilityAtStart: currentVisibility(),
      initiatingPage: platform.isBrowser ? getCurrentPathname() : undefined,
      startedAt: Date.now(),
    };
    const previous = pendingRetry;
    pendingRetry = undefined;
    let pendingReported = false;
    let removePageHide: (() => void) | undefined;
    const reportPrevious = (recovered: boolean | null): void => {
      if (!previous || pendingReported) {
        return;
      }
      pendingReported = true;
      removePageHide?.();
      removePageHide = undefined;
      previous.diag.retryOutcome = {
        requestId,
        outcome:
          recovered === null ? "pending" : recovered ? "succeeded" : "failed",
        status: diag.status ?? null,
        serverTiming: diag.responseServerTiming ?? null,
      };
      if (previous.waitedForVisibleMs !== undefined) {
        previous.diag.hiddenRecovery = {
          recovered,
          recoveryRequestId: requestId,
          waitedForVisibleMs: previous.waitedForVisibleMs,
        };
      }
      reportFailure(previous.result, previous.diag, previous.durationMs);
    };
    if (previous && typeof window !== "undefined") {
      removePageHide = addWindowListener("pagehide", () =>
        reportPrevious(null),
      );
    }
    const result = await callApiInner(
      endpoint,
      withLogContext(logger, { requestId }),
      user,
      locale,
      requestData,
      pathParams,
      diag,
      signal,
    );
    if (result.success) {
      reportPrevious(true);
      if (diag.admissionRejections?.length) {
        logger.info(OperationalOutcome.HTTP_ADMISSION_RETRY, {
          endpoint: `${endpoint.path.join("/")}/${endpoint.method}`,
          requestId,
          admissionRejections: diag.admissionRejections,
        });
      }
      return result;
    }
    const failedAt = Date.now();
    const durationMs = failedAt - diag.startedAt;
    if (diag.callerAborted) {
      reportPrevious(false);
      reportFailure(result, diag, durationMs);
      return result;
    }
    const onlineAtFailure = browserOnline();
    // Report hidden reads together with the outcome of the visible refetch.
    // A suspended tab may not run its timers until hours after the failure.
    // The same holds for a keepalive POST (final telemetry, vitals, tracking
    // or autosave flush sent from a hidden tab): Android Chrome still cut
    // them ("Failed to fetch" 17 ms to 60 s after hide, 2026-11-27). They
    // are small fire-and-forget writes, so resending once on return is safe.
    // A caller-marked read-only write (the signup status poll PATCH) too:
    // people switch to their mail app right after it starts, and the hidden
    // page lost it 309 ms in (2026-11-30); its visible retry only ran while
    // the page stayed visible.
    const endpointPath = endpoint.path.join("/");
    const isWebVitalsPost =
      endpoint.method === Methods.POST &&
      endpointPath === "analytics/web-vitals";
    const isTrackingPost =
      endpoint.method === Methods.POST && endpointPath === "leads/tracking";
    const isTelemetryBeacon = isWebVitalsPost || isTrackingPost;
    const isIdempotentRead =
      endpoint.method === Methods.GET || retryReadOnlyTransport;
    const interruptedResponse =
      (diag.phase === "fetch" || diag.phase === "response-body") &&
      diag.thrown !== undefined &&
      diag.thrown.name !== "AbortError" &&
      isBrowserNetworkLossMessage(diag.thrown.message);
    const unloadedBeforeFailure =
      lastPagehide !== null &&
      !lastPagehide.persisted &&
      lastPagehide.at >= diag.startedAt;
    const retryableKeepaliveLoss =
      retryOf === undefined &&
      diag.keepalive === true &&
      diag.phase === "fetch" &&
      interruptedResponse;
    const hiddenReadLoss =
      !hiddenRecoveryUsed &&
      ((isIdempotentRead &&
        interruptedResponse &&
        (diag.visibilityAtStart === "hidden" ||
          currentVisibility() === "hidden")) ||
        (retryableKeepaliveLoss &&
          (diag.visibilityAtStart === "hidden" ||
            currentVisibility() === "hidden" ||
            !onlineAtFailure)));
    if (hiddenReadLoss) {
      hiddenRecoveryUsed = true;
      diag.deferredFailureContext = {
        ...requestProgress(diag),
        ...networkFailureContext(diag, durationMs),
      };
      // Wait for the document to become visible and online again (or unload on
      // non-persisted pagehide) without an arbitrary 10-minute timer: background
      // tabs regularly stay hidden longer before the user returns (prod
      // eXKyDMbZgcowkIs_: waitedForVisibleMs 600,791 while still hidden).
      const waitResult = await waitForReadRetry(diag.startedAt);
      const waitedForVisibleMs = Date.now() - failedAt;
      if (waitResult.outcome === "retry") {
        removePageHide?.();
        removePageHide = undefined;
        pendingRetry = previous ?? {
          result,
          diag,
          durationMs,
          waitedForVisibleMs,
        };
        retryOf = previous ? previous.diag.requestId : requestId;
        retryCount += 1;
        continue;
      }
      diag.hiddenRecovery = {
        recovered: null,
        recoveryRequestId: null,
        waitedForVisibleMs,
      };
      if (
        isIdempotentRead &&
        isIdempotentReadUnloadedDuringTeardown({
          isIdempotentRead: true,
          isBrowserNetworkLoss: interruptedResponse,
          onlineAtFailure,
          pageUnloaded: waitResult.outcome === "page-unloaded",
          sawVisibleBeforeUnload: waitResult.sawVisibleBeforeUnload,
          waitedForVisibleMs,
        })
      ) {
        diag.unloadedReadTeardown = true;
        reportPrevious(null);
        reportFailure(result, diag, durationMs);
        return result;
      }
      if (
        isHiddenTelemetryUnloadedWithoutReturn({
          isTelemetryBeacon,
          isKeepaliveFetchLoss: retryableKeepaliveLoss,
          onlineAtFailure,
          pageUnloaded: waitResult.outcome === "page-unloaded",
          sawVisibleBeforeUnload: waitResult.sawVisibleBeforeUnload,
        })
      ) {
        diag.unloadedHiddenTelemetry = true;
        reportPrevious(null);
        reportFailure(result, diag, durationMs);
        return result;
      }
    }
    if (
      unloadedBeforeFailure &&
      isIdempotentReadUnloadedDuringTeardown({
        isIdempotentRead,
        isBrowserNetworkLoss: interruptedResponse,
        onlineAtFailure,
        pageUnloaded: true,
        sawVisibleBeforeUnload: false,
        waitedForVisibleMs: 0,
      })
    ) {
      diag.unloadedReadTeardown = true;
      reportPrevious(null);
      reportFailure(result, diag, durationMs);
      return result;
    }
    if (
      unloadedBeforeFailure &&
      isHiddenTelemetryUnloadedWithoutReturn({
        isTelemetryBeacon,
        isKeepaliveFetchLoss: retryableKeepaliveLoss,
        onlineAtFailure,
        pageUnloaded: true,
        sawVisibleBeforeUnload: false,
      })
    ) {
      diag.unloadedHiddenTelemetry = true;
      reportPrevious(null);
      reportFailure(result, diag, durationMs);
      return result;
    }
    // Query hooks return typed errors as data, so React Query does not retry
    // them. Give interrupted reads and malformed framework errors one retry.
    // Also retry visible telemetry POSTs on transient fetch drops when safe:
    // analytics/web-vitals is an append-only field sample (prod alnFnL96Uy0GKg56:
    // 10s no-request-start stall on network change with 0 retries), and
    // leads/tracking retries only when ResourceTiming proves no-request-start
    // so engagements are never double-counted.
    // When a concurrent WebSocket transport drop indicates a multi-stream
    // H2/TCP reset (prod `_YWar9kTzQ1n649w`), back off briefly (1 s / 2 s,
    // up to two retries) so the retry does not slam immediately into the
    // dying socket before the connection resets.
    // A browser can abort an open response stream after exposing its headers.
    // Recover the missing body of a GET when no deadline or page exit caused
    // the abort. The second response supplies the endpoint's real result.
    const abortedReadBody =
      endpoint.method === Methods.GET &&
      diag.phase === "response-body" &&
      diag.thrown?.name === "AbortError" &&
      diag.bodyReadEvidence?.["appDeadline"] === null &&
      diag.bodyReadEvidence["pagehideDuringRead"] === false &&
      diag.bodyReadEvidence["responseBodyPresent"] === true;
    const retryableReadFailure =
      endpoint.method === Methods.GET
        ? interruptedResponse || abortedReadBody || diag.unexpectedHttpError
        : retryReadOnlyTransport && interruptedResponse;
    const retryableTelemetryFailure =
      diag.phase === "fetch" &&
      interruptedResponse &&
      (isWebVitalsPost || (isTrackingPost && isNoRequestStartTiming(diag)));
    const canRetryTransport = retryableReadFailure || retryableTelemetryFailure;
    const concurrentWsDrop =
      (isIdempotentRead || retryableTelemetryFailure) &&
      interruptedResponse &&
      hasConcurrentWebSocketDrop(failedAt);
    const useConcurrentBackoff =
      (isIdempotentRead || retryableTelemetryFailure) &&
      interruptedResponse &&
      (concurrentDropActive || concurrentWsDrop);
    const maxReadRetries = useConcurrentBackoff
      ? Math.max(1, concurrentDropRetryDelaysMs.length)
      : 1;
    if (
      retryCount < maxReadRetries &&
      canRetryTransport &&
      browserCanRetryRead()
    ) {
      const backoffDelayMs = useConcurrentBackoff
        ? (concurrentDropRetryDelaysMs[
            Math.min(retryCount, concurrentDropRetryDelaysMs.length - 1)
          ] ?? 0)
        : 0;
      const backoffOutcome =
        backoffDelayMs > 0
          ? await waitForReadRetryBackoff(backoffDelayMs, diag.startedAt)
          : "retry";
      if (backoffOutcome === "retry") {
        concurrentDropActive ||= concurrentWsDrop;
        retryCount += 1;
        removePageHide?.();
        removePageHide = undefined;
        diag.deferredFailureContext = {
          ...requestProgress(diag),
          ...(interruptedResponse
            ? networkFailureContext(diag, durationMs)
            : {}),
        };
        pendingRetry = previous ?? { result, diag, durationMs };
        retryOf = previous ? previous.diag.requestId : requestId;
        continue;
      }
    }
    reportPrevious(false);
    reportFailure(result, diag, durationMs);
    return result;
  }
}

async function callApiInner<TEndpoint extends CreateApiEndpointAny>(
  endpoint: TEndpoint,
  logger: EndpointLogger,
  user: JwtPayloadType,
  locale: CountryLanguage,
  requestData: TEndpoint["types"]["RequestOutput"],
  pathParams: TEndpoint["types"]["UrlVariablesOutput"],
  diag: CallDiagnostics,
  signal?: AbortSignal,
): Promise<ResponseType<TEndpoint["types"]["ResponseOutput"]>> {
  logger.debug("callApi", {
    endpoint: endpoint.path.join("/"),
    method: endpoint.method,
    pathParams,
  });

  let requiresClientRoute = false;

  if (endpoint.useClientRoute) {
    const clientRouteCheck = endpoint.useClientRoute as (props: {
      data: TEndpoint["types"]["RequestOutput"];
      urlPathParams: TEndpoint["types"]["UrlVariablesOutput"];
      locale: CountryLanguage;
      logger: EndpointLogger;
    }) => boolean | Promise<boolean>;
    requiresClientRoute = await clientRouteCheck({
      data: requestData,
      urlPathParams: pathParams,
      locale,
      logger,
    });
  }

  let shouldUseClientRoute = requiresClientRoute;

  if (!shouldUseClientRoute && endpoint.allowedClientRoles) {
    const { filterUserPermissionRoles, UserPermissionRole } =
      await import("../../identity/roles/enum");
    const clientPermissionRoles = filterUserPermissionRoles(
      endpoint.allowedClientRoles,
    );
    if (
      user.isPublic &&
      clientPermissionRoles.includes(UserPermissionRole.PUBLIC)
    ) {
      shouldUseClientRoute = true;
    } else if (
      user.roles?.some((role) => clientPermissionRoles.includes(role))
    ) {
      shouldUseClientRoute = true;
    }
  }

  if (shouldUseClientRoute) {
    const { endpointToToolName } = await import("../../core/core-utils/path");
    const { getClientRouteHandler } = await import("@/generated/routes/client");
    const pathKey = endpointToToolName(endpoint);
    const handlerObject = await getClientRouteHandler(pathKey);
    if (handlerObject?.handler) {
      diag.transport = "client-route";
      return handlerObject.handler({
        data: requestData,
        urlPathParams: pathParams,
        locale,
        logger,
        user,
      });
    }
    if (requiresClientRoute) {
      diag.transport = "client-route";
      diag.alreadyLogged = true;
      logger.error("Required client route handler is unavailable", {
        routePath: pathKey,
      });
      return fail({
        message: hooksTranslation
          .scopedT(locale)
          .t("widgets.recordState.serverError"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
    logger.warn(
      "Client handler not found, falling back to server API",
      pathKey,
    );
  }

  const { url, missingParam } = buildUrl(
    endpoint,
    locale,
    requestData,
    pathParams,
    logger,
  );
  if (missingParam) {
    // buildUrl already logged it with caller stack + page path
    diag.alreadyLogged = true;
    return fail({
      message: hooksTranslation
        .scopedT(locale)
        .t("apiUtils.errors.missingUrlParam", {
          param: missingParam,
          path: endpoint.path.join("/"),
        }),
      errorType: ErrorResponseTypes.VALIDATION_ERROR,
    });
  }

  let recordDeadline: AbortSignal | undefined;
  let readingJsonResponse: Response | undefined;
  const postBody = buildBody(endpoint, requestData);
  diag.requestBody =
    endpoint.method === Methods.GET ? null : describeRequestBody(postBody);
  const isTrackingPost =
    endpoint.method === Methods.POST &&
    endpoint.path.join("/") === "leads/tracking";
  // Fire-and-forget telemetry (engagement tracking, web vitals) is sent right
  // before people leave or navigate: the TTFB/FCP batch goes out after first
  // paint, onboarding/visit events on arrival. iOS WebKit cancelled such a
  // non-keepalive POST when the page navigated or hid 41-71 ms later ("Load
  // failed", pageChangedSinceStart, 2026-11-30). keepalive lets the browser
  // finish it after the document is gone.
  const isTelemetryBeacon =
    isTrackingPost ||
    (endpoint.method === Methods.POST &&
      endpoint.path.join("/") === "analytics/web-vitals");
  if (isTrackingPost && isJsonObject(requestData)) {
    const engagementType = requestData["engagementType"];
    diag.trackingEngagementType = EngagementTypesDB.find(
      (value) => value === engagementType,
    );
  }

  try {
    diag.phase = "prepare";
    const headers: Record<string, string> = {
      // Keep the router's normal 404 when an API request reaches its page
      // fallback. The endpoint response itself still needs to be JSON.
      Accept: "application/json, */*;q=0.1",
      [REQUEST_ID_HEADER_NAME]: diag.requestId,
    };
    if (!(postBody instanceof FormData)) {
      headers["Content-Type"] = "application/json";
    }

    const isMutatingMethod =
      endpoint.method === Methods.POST ||
      endpoint.method === Methods.PUT ||
      endpoint.method === Methods.DELETE ||
      endpoint.method === Methods.PATCH;
    const sentCsrfToken = isMutatingMethod ? await getCsrfToken(logger) : null;
    if (sentCsrfToken) {
      headers[CSRF_TOKEN_HEADER_NAME] = sentCsrfToken;
    }
    diag.csrfHeaderSent = isMutatingMethod ? Boolean(sentCsrfToken) : null;
    // Record the page's read decision on the tracking request itself. When
    // the token is unreadable, the browser log upload may also get a 403.
    // Use `new URL()` instead of `URL.parse()` — Safari < 18 / Chrome < 126
    // lack `URL.parse` and threw TypeError on every tracking request.
    let urlOrigin: string | null = null;
    if (platform.isBrowser) {
      try {
        urlOrigin = new URL(url, getCurrentOrigin()).origin;
      } catch {
        urlOrigin = null;
      }
    }
    if (platform.isBrowser && urlOrigin === getCurrentOrigin()) {
      const buildId = readPageBuildId(currentBuildId());
      if (buildId) {
        headers[PAGE_BUILD_HEADER_NAME] = buildId;
        diag.reportedPageBuildId = buildId;
      }
      const { documentEdgeRequestId } = navigationTimingEvidence();
      if (documentEdgeRequestId) {
        headers[DOCUMENT_EDGE_REQUEST_HEADER] = documentEdgeRequestId;
      }
      const documentLeadState = isTelemetryBeacon
        ? documentLeadTimingEvidence()
        : null;
      if (documentLeadState) {
        headers[DOCUMENT_LEAD_HEADER] = documentLeadState;
      }
    }
    const reportTrackingCookieRead =
      platform.isBrowser && isTrackingPost && urlOrigin === getCurrentOrigin();

    if (platform.isReactNative) {
      const { t: authT } = authScopedTranslation.scopedT(locale);
      const storedToken = await AuthClientRepository.getAuthToken(
        logger,
        authT,
      );
      const leadId = user?.leadId;
      if (storedToken.success && storedToken.data && leadId) {
        headers.Authorization = `Bearer ${storedToken.data}${BEARER_LEAD_ID_SEPARATOR}${leadId}`;
        logger.debug(
          "Added Authorization header for React Native authentication",
        );
      } else if (leadId) {
        headers.Authorization = `Bearer ${BEARER_LEAD_ID_SEPARATOR}${leadId}`;
        logger.debug("Added public leadId-only Authorization header");
      }
    }

    const options: RequestInit = {
      method: endpoint.method,
      headers,
      credentials: "include",
    };
    if (reportTrackingCookieRead) {
      headers[CSRF_COOKIE_READABLE_HEADER_NAME] = sentCsrfToken ? "1" : "0";
      options.mode = "same-origin";
    }

    if (
      platform.isBrowser &&
      endpoint.method === Methods.GET &&
      "usage" in endpoint.fields &&
      endpoint.fields.usage.request === "urlPathParams" &&
      /^\/[^/]+\/tools(?:\/|$)/.test(getCurrentPathname())
    ) {
      recordDeadline = AbortSignal.timeout(15_000);
    }
    if (recordDeadline && signal) {
      options.signal =
        typeof AbortSignal.any === "function"
          ? AbortSignal.any([recordDeadline, signal])
          : signal;
    } else if (recordDeadline) {
      options.signal = recordDeadline;
    } else if (signal) {
      options.signal = signal;
    }

    if (endpoint.method !== Methods.GET && postBody) {
      options.body = postBody;
      // A request started while the tab is hidden (final telemetry/vitals
      // flush, last autosave) is torn down if the page unloads next. keepalive
      // lets it finish; browsers cap keepalive bodies at 64 KB in total.
      if (
        platform.isBrowser &&
        typeof postBody === "string" &&
        postBody.length < KEEPALIVE_MAX_BODY_CHARS &&
        (isTelemetryBeacon || currentVisibility() === "hidden")
      ) {
        options.keepalive = true;
        diag.keepalive = true;
      }
    }

    diag.phase = "fetch";
    diag.fetchUrl = url;
    const keepaliveBodyBytes =
      options.keepalive && typeof postBody === "string"
        ? new TextEncoder().encode(postBody).byteLength
        : undefined;
    const fetchWithAdmissionRetry = async (): Promise<Response> => {
      for (;;) {
        diag.fetchStartedAt = Date.now();
        diag.fetchStartedAtMonotonic = performance.now();
        const finishDispatch = platform.isBrowser
          ? trackBrowserFetch(url, keepaliveBodyBytes)
          : undefined;
        let response: Response;
        try {
          // oxlint-disable-next-line restricted/no-raw-fetch
          response = await fetch(url, options);
        } finally {
          diag.fetchDispatchEvidence = finishDispatch?.();
        }
        const timing = response.headers.get("server-timing");
        const edgeNode = readEdgeTimingHeader(timing);
        if (
          platform.isBrowser &&
          urlOrigin === getCurrentOrigin() &&
          !response.redirected &&
          edgeNode
        ) {
          recordBrowserEdgeResponse({
            at: Date.now(),
            requestId: diag.requestId,
            edgeRequestId: readEdgeRequestTimingHeader(timing),
            node: edgeNode,
            status: response.status,
          });
        }
        if (
          !platform.isBrowser ||
          urlOrigin !== getCurrentOrigin() ||
          response.redirected ||
          response.status !== 503 ||
          response.headers.get("x-ha-request-outcome") !== "pre-dispatch" ||
          !edgeNode
        ) {
          return response;
        }
        // The edge proved that the app never received the body. The browser
        // can resend the original JSON or FormData with the same request ID.
        const rejections = (diag.admissionRejections ??= []);
        const delay = ADMISSION_RETRY_DELAYS_MS[rejections.length];
        rejections.push({ edgeRequestId: readEdgeRequestTimingHeader(timing) });
        if (delay === undefined || signal?.aborted) {
          return response;
        }
        await response.body?.cancel().catch(() => undefined);
        await new Promise<void>((resolve) => {
          setTimeout(resolve, delay);
        });
      }
    };
    let response = await fetchWithAdmissionRetry();
    diag.headersReceivedAt = Date.now();
    diag.status = response.status;
    // CSRF race: a parallel response (first visit, or the 1-day cookie expired
    // in an idle tab) stamped a new token after we read the cookie, so this
    // request carried a token we did not echo. Re-read and retry once when the
    // cookie changed; a real forgery has no readable cookie to retry with.
    if (
      response.status === 403 &&
      response.headers.has(CSRF_REJECTED_HEADER_NAME)
    ) {
      const reason = readCsrfRejection(response);
      if (reason) {
        diag.csrfRejection = {
          reason,
          initialHeaderSent: Boolean(sentCsrfToken),
          responseRequestId: readEdgeRequestId(
            response.headers.get(REQUEST_ID_HEADER_NAME) ?? undefined,
          ),
          edgeRequestId: readEdgeRequestTimingHeader(
            response.headers.get("server-timing"),
          ),
          cookieRecheck: null,
        };
      }
      const freshCsrfToken = await getCsrfToken(logger);
      if (diag.csrfRejection) {
        diag.csrfRejection.cookieRecheck = !freshCsrfToken
          ? "unreadable"
          : freshCsrfToken === sentCsrfToken
            ? "unchanged"
            : "changed";
      }
      if (freshCsrfToken && freshCsrfToken !== sentCsrfToken) {
        headers[CSRF_TOKEN_HEADER_NAME] = freshCsrfToken;
        headers[CSRF_RETRY_HEADER_NAME] = "1";
        if (reportTrackingCookieRead) {
          headers[CSRF_COOKIE_READABLE_HEADER_NAME] = "1";
        }
        diag.csrfHeaderSent = true;
        response = await fetchWithAdmissionRetry();
      }
    }
    diag.headersReceivedAt = Date.now();
    diag.status = response.status;
    diag.redirected = response.redirected;
    diag.via = response.headers.get("via");
    diag.responseRequestId = readEdgeRequestId(
      response.headers.get(REQUEST_ID_HEADER_NAME) ?? undefined,
    );
    diag.responseServerTiming = response.headers.get("server-timing");
    diag.phase = "response-body";
    diag.unexpectedHttpError = !response.redirected && response.status >= 500;
    // A proxy/gateway error (502/503 "Service Unavailable") has a plain-text
    // body — report the HTTP status, not a JSON parse error.
    const isJsonBody = (response.headers.get("content-type") ?? "").includes(
      "application/json",
    );
    if (!isJsonBody) {
      // Also covers a 200 HTML page: fetch follows redirects, so a request
      // bounced to a page or reached an intermediary. Retain the origin/path
      // relationship, app and edge markers, and correlation IDs so the
      // response can be traced without recording the page content or URL.
      const h = response.headers;
      const body = await readNonJsonBodyEvidence(response);
      diag.bodyReadEvidence = body.readEvidence;
      const contentType = h.get("content-type");
      const via = h.get("via");
      const poweredBy = h.get("x-powered-by");
      const servedBy = h.get("x-vibe-upstream") ?? h.get("x-served-by");
      const haUpstreamObserved = h.has("x-ha-upstream");
      const proxyTimingStage = readProxyTimingHeader(h.get("server-timing"));
      const edgeTimingNode = readEdgeTimingHeader(h.get("server-timing"));
      const edgeRequestId = readEdgeRequestTimingHeader(h.get("server-timing"));
      const hasVibeCors = h.has("access-control-allow-credentials");
      const responseRequestId = diag.responseRequestId ?? null;
      const nonJsonDetails = {
        ...requestProgress(diag),
        fetchTimingCandidate: {
          ...resourceTiming(diag.fetchUrl, diag.fetchStartedAtMonotonic),
        },
        endpoint: `${endpoint.path.join("/")}/${endpoint.method}`,
        status: response.status,
        requestBodyKind: diag.requestBody?.kind ?? null,
        requestBodySize: diag.requestBody?.size ?? null,
        contentType,
        redirected: response.redirected,
        responseUrl: describeResponseUrl(url, response.url),
        responseType: response.type,
        responseRequestId,
        documentEdgeRequestId: navigationTimingEvidence().documentEdgeRequestId,
        via,
        server: h.get("server"),
        poweredBy,
        servedBy,
        haUpstreamObserved,
        proxyTimingStage,
        edgeTimingNode,
        edgeRequestId,
        contentLength: h.get("content-length"),
        hasVibeCors,
        networkFilter: body.networkFilter,
        retryOfRequestId: diag.retryOf ?? null,
      };
      const isNetworkPortalIntercept =
        !body.networkFilter &&
        isThirdPartyHtmlPortalResponse({
          status: response.status,
          contentType,
          responseType: response.type,
          hasVibeCors,
          haUpstreamObserved,
          edgeRequestId,
          edgeTimingNode,
          proxyTimingStage,
          responseRequestId,
          via,
          poweredBy,
          servedBy,
        });
      if (isNetworkPortalIntercept) {
        logger.info(
          OperationalOutcome.NETWORK_PORTAL_INTERCEPTED,
          nonJsonDetails,
        );
      } else {
        logger.error("callApi: non-JSON response", nonJsonDetails);
      }
      diag.alreadyLogged = true;
      if (!response.redirected && response.status === 404) {
        diag.unexpectedHttpError = true;
      }
      const { t } = hooksTranslation.scopedT(locale);
      return fail({
        message: body.networkFilter
          ? t("apiUtils.errors.netFreeBlocked")
          : isNetworkPortalIntercept
            ? t("apiUtils.errors.networkPortalBlocked")
            : response.status === 413
              ? t("apiUtils.errors.uploadRejected")
              : t("apiUtils.errors.httpStatus", {
                  status: response.status,
                  url,
                }),
        errorType: ErrorResponseTypes.HTTP_ERROR,
        ...(isNetworkPortalIntercept ? { expected: true } : {}),
      });
    }
    readingJsonResponse = response;
    const json: WidgetData = await response.json();
    readingJsonResponse = undefined;
    const parsedError = errorResponseSchema.safeParse(json);

    if (!response.ok) {
      if (parsedError.success) {
        diag.unexpectedHttpError = false;
        if (
          platform.isBrowser &&
          !user.isPublic &&
          response.status === 403 &&
          parsedError.data.publicRoleDenial === true
        ) {
          refreshBrowserIdentity(logger);
        }
        return parsedError.data;
      }
      return fail({
        message: hooksTranslation
          .scopedT(locale)
          .t("apiUtils.errors.httpStatus", { status: response.status, url }),
        errorType: ErrorResponseTypes.HTTP_ERROR,
      });
    }

    if (isJsonObject(json) && json.success === true) {
      // Content responses (text + image blocks, see createContentResponse)
      // have no schema'd fields — validation would strip them to {} and the
      // page would render nothing. Pass them through for ContentBlocksRenderer.
      if (isJsonObject(json.data) && "isContentResponse" in json.data) {
        return { success: true, data: json.data };
      }
      let responseValidationDetail: Record<string, LoggerMetadata> | undefined;
      const validationResponse = validateData(
        json.data,
        endpoint.responseSchema,
        logger,
        Platform.NEXT_API,
        `${endpoint.path.join("/")}/${endpoint.method}`,
        locale,
        undefined,
        (phase) => {
          const timing = diag.responseServerTiming ?? null;
          responseValidationDetail = {
            ...requestProgress(diag),
            phase,
            status: response.status,
            responseRequestId: diag.responseRequestId ?? null,
            edgeRequestId: readEdgeRequestTimingHeader(timing),
            edgeTimingNode: readEdgeTimingHeader(timing),
            proxyTimingStage: readProxyTimingHeader(timing),
            reportedPageBuildId: diag.reportedPageBuildId ?? null,
            bodyKind:
              json.data === null
                ? "null"
                : Array.isArray(json.data)
                  ? "array"
                  : typeof json.data,
          };
          return { responseValidationDetail };
        },
      );
      if (!validationResponse.success) {
        // validateData logged the failing paths; add the HTTP side + route
        logger.error(
          `callApi: response failed schema validation: ${endpoint.path.join("/")}/${endpoint.method}`,
          {
            endpoint: `${endpoint.path.join("/")}/${endpoint.method}`,
            status: response.status,
            errorMessage: String(validationResponse.message).slice(0, 500),
            responseValidationDetail,
          },
        );
        diag.alreadyLogged = true;
        return fail({
          message: hooksTranslation
            .scopedT(locale)
            .t("apiUtils.errors.responseValidation", {
              error: validationResponse.message,
            }),
          errorType: ErrorResponseTypes.VALIDATION_ERROR,
        });
      }
      return { success: true, data: validationResponse.data };
    }

    if (parsedError.success) {
      return parsedError.data;
    }

    // A JSON 2xx can come from the API, middleware, or a browser intermediary.
    // Keep bounded contract and transport evidence without the body or URLs.
    const body = isJsonObject(json) ? json : null;
    const timing = resourceTiming(diag.fetchUrl, diag.fetchStartedAtMonotonic);
    diag.malformedResponseShape = {
      bodyKind:
        json === null ? "null" : Array.isArray(json) ? "array" : typeof json,
      bodyFieldCount: body ? Math.min(Object.keys(body).length, 16) : null,
      successField:
        body?.["success"] === true
          ? "true"
          : body?.["success"] === false
            ? "false"
            : body && Object.hasOwn(body, "success")
              ? "non-boolean"
              : "missing",
      hasData: body ? Object.hasOwn(body, "data") : false,
      hasError: body ? Object.hasOwn(body, "error") : false,
      hasErrorType: body ? Object.hasOwn(body, "errorType") : false,
      hasMessage: body ? Object.hasOwn(body, "message") : false,
      hasAppCors: response.headers.has("access-control-allow-credentials"),
      hasHaUpstream: response.headers.has("x-ha-upstream"),
      responseType: response.type,
      responseUrl: describeResponseUrl(url, response.url),
      timingPhase: timing.resourceTimingPhase,
      timingStatus: timing.responseStatus,
      timingSource: timing.responseSource,
      workerStartObserved: timing.workerStartObserved,
    };
    return fail({
      message: hooksTranslation
        .scopedT(locale)
        .t("apiUtils.errors.malformedResponse", { url }),
      errorType: ErrorResponseTypes.INTERNAL_ERROR,
    });
  } catch (error) {
    // Network failure, timeout, CORS, aborted request or JSON parse error -
    // reported by callApi() with the Error itself (name + stack).
    diag.thrown = error instanceof Error ? error : new Error(String(error));
    if (signal?.aborted) {
      diag.callerAborted = true;
    }
    if (typeof document !== "undefined" && readingJsonResponse) {
      const length = readingJsonResponse.headers.get("content-length");
      const bytes = length && /^\d{1,15}$/.test(length) ? Number(length) : null;
      const encoding = readingJsonResponse.headers.get("content-encoding");
      const timing = resourceTiming(
        diag.fetchUrl,
        diag.fetchStartedAtMonotonic,
      );
      diag.bodyReadEvidence = {
        declaredLengthBytes: bytes,
        hasContentEncoding: Boolean(encoding && encoding !== "identity"),
        responseBodyPresent: readingJsonResponse.body !== null,
        responseBodyUsed: readingJsonResponse.bodyUsed,
        appDeadline: recordDeadline
          ? recordDeadline.aborted
            ? "expired"
            : "active"
          : null,
        pagehideDuringRead:
          lastPagehide !== null &&
          diag.headersReceivedAt !== undefined &&
          lastPagehide.at >= diag.headersReceivedAt,
        visibilityAtReadFailure: currentVisibility(),
        timingCandidateCount: timing.resourceTimingCandidateCount,
        timingPhase: timing.resourceTimingPhase,
        encodedBodySize: timing.encodedBodySize,
        decodedBodySize: timing.decodedBodySize,
      };
    }
    if (recordDeadline?.aborted) {
      return fail({
        message: hooksTranslation
          .scopedT(locale)
          .t("apiUtils.errors.recordTimeout"),
        errorType: ErrorResponseTypes.HTTP_ERROR,
      });
    }
    return fail({
      message: hooksTranslation
        .scopedT(locale)
        .t("apiUtils.errors.requestFailed", {
          path: endpoint.path.join("/"),
          error: parseError(error).message,
        }),
      errorType: ErrorResponseTypes.INTERNAL_ERROR,
    });
  }
}
