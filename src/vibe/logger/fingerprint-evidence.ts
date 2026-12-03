import { createHash } from "node:crypto";

import { classifyHubWsFailure } from "../realtime/core/hub-ws-failure";
import { browserExtensionFailureKind, isForeignErrorSource } from "./error-source";
import type { ErrorLogLevel, LoggerMetadata } from "./types";

// "<path>/<METHOD>" (per endpoint) or "<METHOD> request" (network loss,
// one class across endpoints since 2026-11-30).
const BROWSER_TRANSPORT =
  /^\[client\] Endpoint transport failed: (?:[\w./[\]-]+\/(?:GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)|(?:GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS) request)$/;
const BROWSER_CALL_FAILED =
  /^\[client\] Endpoint call failed: [\w./[\]-]+\/(?:GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)$/;
const RESOURCE_LOAD_PREFIX = "[client] Resource failed to load: ";
const DOM_GUARD_PREFIX = "[client] [dom-guard] ";
const CHAT_ERROR_BUBBLE = "[client] Chat: Error message bubble shown to user";
const SKILL_LOOKUP_REFUSAL = "Skill lookup found no skill visible to this user";
const SCRAPER_FAILURE = "Fetch URL error";
const SCRAPER_SITE_REFUSAL = "[Fetch URL] Site returned a refusal";
const OPENROUTER_IMAGE_FAILURE = "[OpenRouter Image] API error";
const OPENROUTER_IMAGE_REFUSAL = "[OpenRouter Image] Request refused";
const TOOL_PERMISSION_REFUSAL = "[RouteExecute] execute-tool denied by permission cascade";
const MODEL_CHARGE_SHORTFALL = "[AI Stream] Model charge exceeded spendable balance";
const MICROPHONE_UNAVAILABLE = "[client] STT: Microphone stream unavailable";
const GUEST_LEAD_ATTRIBUTION_REPORT = "Guest attribution failed in middleware";
const GUEST_LEAD_DEADLINE_REPORTS = new Set([
  "Anonymous lead creation failed in middleware",
  "Anonymous lead lookup failed in middleware",
  GUEST_LEAD_ATTRIBUTION_REPORT,
]);
const GUEST_LEAD_DB_DEADLINE = "Guest lead database deadline exceeded";
const UPSTREAM_HTTP_FAILURE = "[Proxy] Upstream returned an HTTP failure";
const INVALID_MODEL_TOOL_ARGS = "[AI Stream] Invalid model tool arguments";
const SCRAPER_RECOVERIES = new Set([
  "Fetch URL recovered via scraper request mode",
  "Fetch URL recovered via scraper browser mode",
]);
const CLIENT_UNCAUGHT_PREFIX = "[client] Uncaught error";
const CLIENT_REJECTION_PREFIX = "[client] Unhandled promise rejection";
const HUB_WS_ERROR = "[KeyedRemoteSignal] hub WS error";
const WS_UPGRADE_FAILED = "[WS] Authenticated upgrade failed";
const INDEXED_DB_FAILURE =
  /^\[client\] \[storage\] indexedDB\.(?:get|set|remove|migrate) failed$/;
const OPENUNCENSORED_ATTEMPT_ESTIMATE =
  "[OpenUncensored] Chat attempt billed from estimated usage or tariff";
const OPENUNCENSORED_STEP_ESTIMATES = new Set([
  "[AI Stream] OpenUncensored host tariff unavailable - billing listed route",
  "[AI Stream] OpenUncensored token usage incomplete - billing estimated usage",
]);
const NOWPAYMENTS_SIGNATURE_FAILURE =
  "NOWPayments webhook signature verification failed";
const WS_DROPS = new Set([
  "[client] [WS Client] Connection lost",
  "[client] [WS Client] Reconnected after disconnect",
  "[client] [WS Client] Reconnected after server restart",
]);
const CHUNK_REPORTS = new Set([
  "[client] [chunk] Load failed while a reload is pending",
  "[client] [chunk] Load failed during the reload guard window",
  "[client] [chunk] Load still failing after an automatic reload",
  "[client] [chunk] Load failed, reloading once",
  "[client] [chunk] Load failed and no reload guard is available",
  "[client] [chunk] Page started after reload",
  "[client] [chunk] Page started on a later navigation",
  "[client] [chunk] Load failed, recovered by reload",
  "[client] [chunk] Load failed, page started on a later navigation",
  "[client] [chunk] Load failed, reload outcome not observed",
  "[client] [chunk] Load failed, page left before the reload",
]);
const EVENT_LOOP_REPORTS = new Set([
  "[EventLoop] Elevated lag",
  "[EventLoop] Elevated lag while the host stole CPU",
  "[EventLoop] High lag - requests may be timing out",
  "[EventLoop] High lag - requests may be timing out while the host stole CPU",
]);

function isEvidenceRecord(
  value: LoggerMetadata,
): value is { [key: string]: LoggerMetadata } {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    !(value instanceof Error) &&
    !(value instanceof Date)
  );
}

type EvidenceValue = string | number | boolean | null;

function evidenceValue(value: LoggerMetadata): EvidenceValue {
  return typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean"
    ? value
    : null;
}

// Structured fields here describe different failure modes. The stored sample
// still carries IDs, URLs, stacks, timing, retry outcomes, and measurements.
function getEvidence(
  message: string,
  metadata: readonly LoggerMetadata[],
): EvidenceValue[] | undefined {
  const fields = new Map(
    metadata.filter(isEvidenceRecord).flatMap((entry) => Object.entries(entry)),
  );
  const field = (key: string): EvidenceValue => evidenceValue(fields.get(key));

  if (GUEST_LEAD_DEADLINE_REPORTS.has(message)) {
    if (field("driverFailure") !== GUEST_LEAD_DB_DEADLINE) {
      return undefined;
    }
    const phase =
      message === GUEST_LEAD_ATTRIBUTION_REPORT
        ? field("attributionPhase")
        : field("databaseDeadlinePhase");
    return [GUEST_LEAD_DB_DEADLINE, phase ?? field("stage")];
  }

  if (message === UPSTREAM_HTTP_FAILURE) {
    const phase = field("leadFailurePhase");
    if (
      field("upstreamFailureBoundary") !== "lead-middleware" ||
      typeof phase !== "string"
    ) {
      return undefined;
    }
    return ["lead-middleware", phase, field("status")];
  }

  if (message === TOOL_PERMISSION_REFUSAL) {
    const reason = field("reason");
    const target = field("targetAlias");
    const roles = fields.get("callerRoles");
    if (typeof reason !== "string" || typeof target !== "string" || !Array.isArray(roles)) {
      return undefined;
    }
    return [
      reason,
      target,
      field("targetLookupFailed"),
      field("callerPlatform"),
      JSON.stringify(roles.filter((role) => typeof role === "string").toSorted()),
      field("rootFolderId"),
      field("isPublic"),
      field("headless"),
      field("hasFavorite"),
      field("hasSkill"),
      field("folderDeniesTarget"),
    ];
  }

  if (message === MODEL_CHARGE_SHORTFALL) {
    const provider = field("apiProvider");
    const exceededBudget = field("chargeExceedsTurnBudget");
    const otherSpend = field("spentElsewhereDuringTurn");
    const balance = fields.get("balanceEvidence");
    if (
      typeof provider !== "string" ||
      typeof exceededBudget !== "boolean" ||
      typeof otherSpend !== "number" ||
      !isEvidenceRecord(balance)
    ) {
      return undefined;
    }
    return [
      provider,
      exceededBudget,
      otherSpend > 0,
      "settlesTurnHolds" in balance ? evidenceValue(balance.settlesTurnHolds) : null,
      "billingBasis" in balance ? evidenceValue(balance.billingBasis) : null,
    ];
  }

  if (message === MICROPHONE_UNAVAILABLE) {
    const error = field("errorName");
    const operation = field("operation");
    if (typeof error !== "string" || typeof operation !== "string") {
      return undefined;
    }
    return [
      error,
      operation,
      field("permissionState"),
      field("promptDismissed"),
      field("isSecureContext"),
      field("isEmbeddedDocument"),
      field("hasMediaDevices"),
      field("platform"),
    ];
  }

  if (message === INVALID_MODEL_TOOL_ARGS) {
    const tool = field("targetToolName") ?? field("toolName");
    const family = field("modelFamily");
    return typeof tool === "string" && typeof family === "string" ? [tool, family] : undefined;
  }

  if (message === OPENROUTER_IMAGE_FAILURE || message === OPENROUTER_IMAGE_REFUSAL) {
    return [field("failureKind"), field("providerErrorCode") ?? field("status")];
  }

  if (message === SCRAPER_FAILURE || message === SCRAPER_SITE_REFUSAL) {
    const stage = field("failureStage");
    const kind = field("failureKind");
    if (typeof stage === "string" && typeof kind === "string") {
      return [stage, kind];
    }
  }

  if (message === OPENUNCENSORED_ATTEMPT_ESTIMATE) {
    const model = field("model");
    if (typeof model !== "string") {
      return undefined;
    }
    return [
      model,
      field("hostPriceStatus"),
      field("estimatedInput") === true,
      field("estimatedOutput") === true,
      field("endedBy"),
      field("abortReason"),
    ];
  }

  if (OPENUNCENSORED_STEP_ESTIMATES.has(message)) {
    const model = field("model");
    const reason = field("upstreamCostEvidence");
    return typeof model === "string" && typeof reason === "string"
      ? [model, reason]
      : undefined;
  }

  if (INDEXED_DB_FAILURE.test(message)) {
    const stage = field("indexedDbStage");
    const errorName = field("errorName");
    return typeof stage === "string" && typeof errorName === "string"
      ? [
          field("platform"),
          stage,
          errorName,
          field("quotaExceeded") === true,
          field("securityBlocked") === true,
        ]
      : undefined;
  }

  if (message === NOWPAYMENTS_SIGNATURE_FAILURE) {
    const failure = field("verificationFailure");
    return typeof failure === "string" ? [failure] : undefined;
  }

  // One class per refusal shape. Request ids, retry linkage and timings
  // split every attempt of one stuck client into its own row (2026-12-02: 9
  // rows, 12 occurrences, one cause); they stay in the stored sample.
  if (message === WS_UPGRADE_FAILED) {
    const status = field("status");
    const source = field("socketAuthSource");
    return typeof status === "number" && typeof source === "string"
      ? [status, source, field("browserHandshake"), field("requestedChannel")]
      : undefined;
  }

  if (message === HUB_WS_ERROR) {
    const channel = field("channel");
    const detail = field("error");
    const event =
      field("signalEvent") ??
      (typeof channel === "string" ? channel.split("/")[3] : null);
    const phase =
      field("hubFailurePhase") ??
      (field("everOpened") === false ? "handshake" : null);
    const kind =
      field("hubFailureKind") ??
      (typeof detail === "string" ? classifyHubWsFailure(detail) : null);
    if (
      typeof event !== "string" ||
      !phase ||
      !kind ||
      kind === "unclassified"
    ) {
      return undefined;
    }
    return [event, phase, kind, field("drainRequested")];
  }

  const scraperRecovered = SCRAPER_RECOVERIES.has(message);
  if (message === SCRAPER_FAILURE || scraperRecovered) {
    const attempts = fields.get("phases");
    if (field("provider") !== "scrappey" || !Array.isArray(attempts)) {
      return undefined;
    }
    const last: LoggerMetadata = attempts.at(-1);
    // A scrape followed by a conversion failure has a successful last attempt.
    if (
      !isEvidenceRecord(last) ||
      !("ok" in last) ||
      last.ok !== scraperRecovered
    ) {
      return undefined;
    }
    const failures = attempts.flatMap((attempt: LoggerMetadata) => {
      if (!isEvidenceRecord(attempt)) {
        return [];
      }
      const sample = new Map<string, LoggerMetadata>(Object.entries(attempt));
      const stage = sample.get("failureStage");
      if (sample.get("ok") !== false || typeof stage !== "string") {
        return [];
      }
      const observed = (key: string): EvidenceValue =>
        evidenceValue(sample.get(key));
      return [
        observed("mode"),
        stage,
        observed("upstreamStatus"),
        observed("targetStatusCode"),
        observed("solutionVerified"),
        observed("deadlineFired"),
        observed("transportCode"),
        observed("proxyBodyRead"),
        observed("proxyBodyStatus"),
        observed("invalidTargetStatusShape"),
      ];
    });
    if (failures.length === 0) {
      return undefined;
    }
    const target = "targetUrlEvidence" in last && last.targetUrlEvidence;
    const relation =
      isEvidenceRecord(target) && "reportedRelation" in target
        ? target.reportedRelation
        : undefined;
    // A verified 200 on another target can represent a redirect or an
    // interstitial. Keep it distinguishable from recovery of the original URL.
    if (
      scraperRecovered &&
      (relation === "different-origin" ||
        relation === "different-path" ||
        relation === "different-query")
    ) {
      return [...failures, relation];
    }
    return failures;
  }

  if (BROWSER_TRANSPORT.test(message)) {
    const kind = field("networkFailureKind");
    if (field("responseReceived") !== false || typeof kind !== "string") {
      return undefined;
    }
    return [
      kind,
      field("failurePhase"),
      field("preRequestFailure"),
      field("keepalive"),
      field("isPublicUser"),
      typeof field("retryOfRequestId") === "string",
      // Reconnect burst / page resume / steady link: different causes
      field("requestTrigger"),
      field("hiddenTabRecovered") === true,
      // Server-observed: automation on a per-request rotating proxy
      field("leadNetworkPattern") === "per-request-rotation",
    ];
  }

  if (BROWSER_CALL_FAILED.test(message)) {
    const kind = field("networkFailureKind");
    if (field("failurePhase") !== "response-body" || typeof kind !== "string") {
      return undefined;
    }
    return [
      kind,
      "response-body",
      field("status"),
      field("keepalive"),
      field("isPublicUser"),
      typeof field("retryOfRequestId") === "string",
    ];
  }

  if (message.startsWith(RESOURCE_LOAD_PREFIX)) {
    const tag = field("tag");
    const failureKind = field("resourceFailureKind");
    if (typeof tag !== "string" || typeof failureKind !== "string") {
      return undefined;
    }
    const applicationBundle = field("applicationBundle") === true;
    const resourceOrigin = field("resourceOrigin");
    const responseStatus = field("responseStatus");
    // A genuinely broken non-bundle same-origin asset (HTTP 4xx/5xx) keeps its
    // path so missing static images or broken media routes stay distinct.
    const brokenSameOriginAsset =
      !applicationBundle &&
      resourceOrigin === "same-origin" &&
      typeof responseStatus === "number" &&
      responseStatus >= 400
        ? (field("imageUrl") ?? field("resource"))
        : null;
    return [
      tag,
      applicationBundle,
      resourceOrigin,
      failureKind,
      responseStatus,
      field("responseSource"),
      field("recoveredLater"),
      field("recheckInterruptedBy"),
      field("foreignElement") === true,
      brokenSameOriginAsset,
    ];
  }

  if (WS_DROPS.has(message)) {
    const cause = field("dropCause");
    const code = field("code");
    if (typeof cause !== "string" || typeof code !== "number") {
      return undefined;
    }
    return [
      cause,
      code,
      field("reason") || null,
      field("socketErrorPhase"),
      field("lastFailedHandshakeCode"),
      field("recovered"),
    ];
  }

  if (CHUNK_REPORTS.has(message)) {
    const kind = field("chunkFailKind");
    if (kind !== "error" && kind !== "timeout" && kind !== "missing") {
      return undefined;
    }
    const before = field("buildIdBefore");
    const after = field("buildIdAfter");
    return [
      kind,
      field("source"),
      field("online"),
      field("resourceFailureKind"),
      field("responseStatus"),
      field("responseSource"),
      field("firstFailKind"),
      field("firstResponseStatus"),
      field("recoveredByReload"),
      field("retriedAssetStatus"),
      field("retriedAssetFailureKind"),
      field("timeoutBeforeLoaderLimit"),
      typeof before === "string" && typeof after === "string"
        ? before !== after
        : null,
    ];
  }

  if (EVENT_LOOP_REPORTS.has(message)) {
    const cause = field("schedulerEvidence");
    if (typeof cause !== "string") {
      return undefined;
    }
    const uptime = field("uptime");
    const evidence = [cause, field("profileEvidence")];
    // The same scheduler and profiler readings can occur during boot and
    // under live traffic. A later stall must not replace the first-minute sample.
    if (typeof uptime === "number" && uptime >= 60) {
      evidence.push("uptime-at-least-60s");
    }
    return evidence;
  }

  if (message === SKILL_LOOKUP_REFUSAL) {
    const detail = fields.get("refusalDetail");
    if (
      !isEvidenceRecord(detail) ||
      !("reason" in detail) ||
      detail["reason"] !== "invalid-id-shape"
    ) {
      return undefined;
    }
    const {
      reason,
      source,
      refererPage,
      containsWhitespace,
      containsPathSeparator,
    } = detail;
    return [
      reason,
      typeof source === "string" ? source : null,
      typeof refererPage === "string" ? refererPage : null,
      field("isPublic"),
      field("idShape"),
      field("hasExplicitVariant"),
      containsWhitespace === true,
      containsPathSeparator === true,
    ];
  }

  if (message.startsWith(DOM_GUARD_PREFIX)) {
    const operation = field("operation");
    const resolution = field("resolution");
    if (typeof operation !== "string" || typeof resolution !== "string") {
      return undefined;
    }
    return [
      field("summary") === true,
      operation,
      resolution,
      field("translatedClass") === true,
      field("extensionMarkers"),
    ];
  }

  if (message === CHAT_ERROR_BUBBLE) {
    if (field("component") !== "ErrorMessageBubble") {
      return undefined;
    }
    return [
      field("errorType"),
      field("streamErrorKey"),
      field("structuredErrorKey"),
      field("presentedErrorCode"),
      field("localOnly") === true,
      field("followsPartialAnswer") === true,
    ];
  }

  return undefined;
}

/**
 * Group foreign-source uncaught errors and unhandled rejections (browser
 * extensions, injected globals, opaque cross-origin scripts) by their
 * attributed source class instead of splitting one row per user extension ID,
 * minified error class name, or browser-specific error wording. Every report
 * is still persisted with its full metadata and stack trace.
 */
function foreignSourceEvidence(
  message: string,
  metadata: readonly LoggerMetadata[],
): EvidenceValue[] | undefined {
  if (
    !message.startsWith(CLIENT_UNCAUGHT_PREFIX) &&
    !message.startsWith(CLIENT_REJECTION_PREFIX)
  ) {
    return undefined;
  }
  const fields = new Map(
    metadata.filter(isEvidenceRecord).flatMap((entry) => Object.entries(entry)),
  );
  const field = (key: string): EvidenceValue => {
    const value = fields.get(key);
    return typeof value === "string" ||
      typeof value === "number" ||
      typeof value === "boolean"
      ? value
      : null;
  };
  const errorSource = field("errorSource");
  if (typeof errorSource !== "string" || !isForeignErrorSource(errorSource)) {
    return undefined;
  }
  const source =
    field("source") ??
    (message.startsWith(CLIENT_REJECTION_PREFIX)
      ? "unhandledrejection"
      : "window.onerror");
  if (errorSource === "browser-extension") {
    const scheme =
      field("extensionScheme") ??
      ((): string | null => {
        const origin = field("extensionOrigin");
        if (typeof origin !== "string") {
          return null;
        }
        const colon = origin.indexOf("://");
        return colon > 0 ? origin.slice(0, colon) : null;
      })();
    // A known extension keeps its own row (MetaMask vs Urban VPN stay
    // distinguishable); unknown ids collapse per scheme so one row per user
    // extension cannot pile up.
    const identity = [
      "browser-extension",
      source,
      field("extensionName") ?? scheme,
    ];
    const failure = browserExtensionFailureKind(message);
    return failure ? [...identity, failure] : identity;
  }
  if (errorSource === "injected-global") {
    return ["injected-global", source, field("injectedGlobal")];
  }
  // The hint is a small closed set of likely causes; keep it in the key so a
  // missing-CORS script is never merged with a WebView/extension injection.
  return ["opaque-cross-origin", source, field("opaqueErrorHint")];
}

/**
 * Web Storage disabled by the browser (src/vibe/ui/web/lib/storage.ts): one
 * row per environment (named in the message), area and failure kind. The
 * route and the first key that touched storage are per page view and stay
 * only on the stored sample.
 */
const STORAGE_DISABLED =
  /^\[client\] \[storage\] (localStorage|sessionStorage) disabled by the browser \(([\w-]+)\)/;

function storageDisabledEvidence(
  message: string,
  metadata: readonly LoggerMetadata[],
): EvidenceValue[] | undefined {
  const match = STORAGE_DISABLED.exec(message);
  if (!match) {
    return undefined;
  }
  const fields = new Map(
    metadata.filter(isEvidenceRecord).flatMap((entry) => Object.entries(entry)),
  );
  const field = (key: string): EvidenceValue => {
    const value = fields.get(key);
    return typeof value === "string" ||
      typeof value === "number" ||
      typeof value === "boolean"
      ? value
      : null;
  };
  return [
    match[1] ?? null,
    match[2] ?? null,
    field("errorName"),
    field("disabledAreas"),
  ];
}

/**
 * Fingerprint for high-volume reports with an explicit failure classification.
 * Legacy reports missing that classification keep the general fingerprint.
 */
export function fingerprintFromEvidence(
  level: ErrorLogLevel,
  errorType: string | null,
  message: string,
  metadata: readonly LoggerMetadata[],
): string | undefined {
  const storageEvidence = storageDisabledEvidence(message, metadata);
  if (storageEvidence) {
    return createHash("sha256")
      .update(
        JSON.stringify([
          "evidence",
          "storage-disabled",
          level,
          storageEvidence,
        ]),
      )
      .digest("base64url")
      .slice(0, 16);
  }
  const foreignEvidence = foreignSourceEvidence(message, metadata);
  if (foreignEvidence) {
    return createHash("sha256")
      .update(
        JSON.stringify(["evidence", "foreign-source", level, foreignEvidence]),
      )
      .digest("base64url")
      .slice(0, 16);
  }
  if (
    !BROWSER_TRANSPORT.test(message) &&
    !BROWSER_CALL_FAILED.test(message) &&
    !message.startsWith(RESOURCE_LOAD_PREFIX) &&
    !WS_DROPS.has(message) &&
    !CHUNK_REPORTS.has(message) &&
    !EVENT_LOOP_REPORTS.has(message) &&
    message !== SKILL_LOOKUP_REFUSAL &&
    message !== SCRAPER_FAILURE &&
    message !== SCRAPER_SITE_REFUSAL &&
    message !== OPENROUTER_IMAGE_FAILURE &&
    message !== OPENROUTER_IMAGE_REFUSAL &&
    message !== INVALID_MODEL_TOOL_ARGS &&
    !GUEST_LEAD_DEADLINE_REPORTS.has(message) &&
    message !== UPSTREAM_HTTP_FAILURE &&
    message !== TOOL_PERMISSION_REFUSAL &&
    message !== MODEL_CHARGE_SHORTFALL &&
    message !== MICROPHONE_UNAVAILABLE &&
    !SCRAPER_RECOVERIES.has(message) &&
    message !== HUB_WS_ERROR &&
    message !== WS_UPGRADE_FAILED &&
    message !== OPENUNCENSORED_ATTEMPT_ESTIMATE &&
    !OPENUNCENSORED_STEP_ESTIMATES.has(message) &&
    !INDEXED_DB_FAILURE.test(message) &&
    message !== NOWPAYMENTS_SIGNATURE_FAILURE &&
    !message.startsWith(DOM_GUARD_PREFIX) &&
    message !== CHAT_ERROR_BUBBLE
  ) {
    return undefined;
  }
  const evidence = getEvidence(message, metadata);
  if (!evidence) {
    return undefined;
  }
  // Create and lookup can fail in the same pool phase. The emitted message
  // and its stored sample still record the affected operation and response.
  const groupMessage =
    GUEST_LEAD_DEADLINE_REPORTS.has(message) &&
    message !== GUEST_LEAD_ATTRIBUTION_REPORT
      ? GUEST_LEAD_DB_DEADLINE
      : message;
  return createHash("sha256")
    .update(JSON.stringify(["evidence", level, errorType, groupMessage, evidence]))
    .digest("base64url")
    .slice(0, 16);
}
