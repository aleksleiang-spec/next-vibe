import { createHash } from "node:crypto";

import {
  explicitUpstreamHttpStatus,
  providerErrorTranslationKey,
  upstreamHttpFailureClass,
} from "../agent/ai-stream/repository/errors/provider-error-key";
import { classifyHubWsFailure } from "../realtime/core/hub-ws-failure";
import { browserExtensionFailureKind, isForeignErrorSource } from "./error-source";
import {
  type FingerprintField,
  fingerprintField,
  fingerprintFields,
  normalizeEndpointTemplate,
} from "./fingerprint-identity";
import type { ErrorLogLevel, LoggerMetadata } from "./types";

// "<path>/<METHOD>" (per endpoint) or "<METHOD> request" (network loss,
// one class across endpoints since 2026-11-30).
const BROWSER_TRANSPORT =
  /^\[client\] Endpoint transport failed: (?:[\w./[\]-]+\/(?:GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)|(?:GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS) request)$/;
const BROWSER_CALL_FAILED =
  /^\[client\] Endpoint call failed: [\w./[\]-]+\/(?:GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)$/;
const NON_JSON_RESPONSE = "[client] callApi: non-JSON response";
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
const TOOL_CALLS_JSON_FAILURE = "Failed to parse tool calls JSON";
const TOOL_MARKUP_UNPARSED = /^\[[\w. -]+\] Tool-call markup did not parse$/;
const SCRAPER_RECOVERIES = new Set([
  "Fetch URL recovered via scraper request mode",
  "Fetch URL recovered via scraper browser mode",
]);
const CLIENT_UNCAUGHT_PREFIX = "[client] Uncaught error";
const CLIENT_REJECTION_PREFIX = "[client] Unhandled promise rejection";
const HUB_WS_ERROR = "[KeyedRemoteSignal] hub WS error";
const WS_UPGRADE_FAILED = "[WS] Authenticated upgrade failed";
const WS_IDENTITY_MISSING = "[WS] Rejected upgrade - no lead id (cookie or query)";
const NANO_GPT_API_ERROR = "[NanoGPT] API Error";
const OPENUNCENSORED_API_ERROR = "[OpenUncensored] API Error";
const PROVIDER_ERROR_PARTS = new Set([
  "[AI Stream] Provider emitted error part",
  "[AI Stream] Provider emitted transient error part",
]);
const PROVIDER_ERROR_FINISH = "[AI Stream] Provider returned finishReason=error";
const PROVIDER_CONTENT_FILTER = "[AI Stream] Provider content filter triggered";
const CHAT_PARENT_REPORTS = new Set([
  "createUserMessage: parent not committed (interrupted stream?), using last committed message",
  "createTextMessage: parent not found, using last committed message",
  "createTextMessage: parent committed during the write",
  "createToolMessage: parent not found, using last committed message",
]);
const PROXY_BODY_READ_FAILURE = "[Proxy] Failed to read request body";
const UPSTREAM_BODY_READ_FAILURE =
  /^\[(OpenUncensored|OpenRouter|NanoGPT|Uncensored AI)\] Upstream response body read failed$/;
const UPSTREAM_INTERRUPTED =
  /^\[(OpenUncensored|OpenRouter|NanoGPT|Uncensored AI)\] Upstream reported an interrupted stream$/;
const OPENUNCENSORED_BUSY = "[OpenUncensored] Upstream reported busy mid-stream";
const OPENUNCENSORED_INTERRUPTED =
  "[OpenUncensored] Upstream reported an interrupted stream";
const TURN_WITHOUT_ANSWER = "[AI Stream] Turn ended without answer text";
const CHAT_DELETE_CACHE_MISS =
  "[client] Delete message: not found, removing from local cache";
const TTS_PLAYBACK_ERRORS =
  /^\[client\] (?:\[TTS-PLAY\] Audio chunk playback error|TTS: Chunk \d+ playback error|TTS: Failed to play chunk(?: \d+)?)$/;
const REDIS_WARMUP = "[Proxy] Redis warm-up step held the event loop";
const VIDEO_TERMINAL_FAILURE = "[OpenRouter Video] Job terminal failure";
const WS_SUBSCRIBE_DENIED =
  "[WS] Subscribe denied - socket identity may not join channel";
const IMAGE_NOT_FOUND = "[ViewImage] Image not found or fetch failed";
const STREAM_NETWORK_FAILURE = "[client] Stream request network error";
const STREAM_REQUEST_FAILURES = new Set([
  "[client] Stream request got a non-API response",
  "[client] Stream request rejected by server",
]);
const STREAM_ROLLBACKS = new Set([
  "[client] Stream failed - reverting optimistic new thread",
  "[client] Stream failed - reverted navigation store to pre-send state",
  "[client] Stream failed after the active thread changed",
]);
const STREAM_UPLOAD_BLOCKED =
  "[client] Stream request blocked: upload too large";
const REMOTE_INLINE_TIMEOUT =
  "[RouteExecute] Remote inline wait timed out — auto-upgrading to wakeUp";
const WS_IDLE_CLOSES = new Set([
  "[WS] Closed idle socket - client stopped answering pings",
  "[WS] Socket closed after inactivity without a close reason",
]);
const PROTECTED_CONTEXT_OVERFLOW =
  "[Truncation] Protected messages still exceed the context window";
const PROMPT_CONTEXT_REFUSAL =
  "[AI Stream] Refused before the provider call: prompt far exceeds the model's context window";
const SLOW_TURN_PHASE = "[AI Stream] Slow turn phase";
const STREAM_ERROR = "Stream error";
const MODELSLAB_RETRY_EXHAUSTED =
  "[ModelsLab Image] Generation failed after retry";
const STT_UPSTREAM_ERROR = "[STT] Transcription API error";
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
  "[client] [WS Client] Connection did not recover by the outage deadline",
  "[client] [WS Client] Connection was still down when the page left",
  "[client] [WS Client] Reconnected socket did not restore subscriptions",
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

type EvidenceValue = FingerprintField;

function evidenceValue(value: LoggerMetadata): EvidenceValue {
  return fingerprintField(value);
}

// Structured fields here describe different failure modes. The stored sample
// still carries IDs, URLs, stacks, timing, retry outcomes, and measurements.
function getEvidence(
  message: string,
  metadata: readonly LoggerMetadata[],
): EvidenceValue[] | undefined {
  const fields = fingerprintFields(metadata);
  const field = (key: string): EvidenceValue => evidenceValue(fields.get(key));

  if (message === PROVIDER_CONTENT_FILTER) {
    const apiProvider = field("apiProvider");
    const model = field("providerModel");
    const nativeFinish = field("providerNativeFinishReason");
    const empty = field("emptyStream");
    const detail = fields.get("terminalFilterEvidence");
    const upstream = isEvidenceRecord(detail)
      ? evidenceValue(fingerprintFields([detail]).get("upstreamProvider"))
      : null;
    if (
      typeof apiProvider !== "string" ||
      typeof model !== "string" ||
      typeof nativeFinish !== "string" ||
      typeof empty !== "boolean" ||
      typeof upstream !== "string" ||
      field("providerError")
    ) {
      return undefined;
    }
    return [apiProvider, model, upstream, nativeFinish, empty];
  }

  if (message === STREAM_ERROR || message.startsWith(`${STREAM_ERROR}: `)) {
    const provider = field("apiProvider");
    const nativeText = field("providerError");
    const nativeFailure = providerErrorTranslationKey(
      typeof nativeText === "string" ? nativeText : null,
    );
    const failure =
      nativeFailure === "errors.providerCreditsUnavailable"
        ? nativeFailure
        : (field("providerErrorKey") ?? nativeFailure);
    const model = field("providerModel");
    if (
      typeof provider !== "string" ||
      typeof failure !== "string" ||
      fields.has("databaseFailure")
    ) {
      return undefined;
    }
    return failure === "errors.providerCreditsUnavailable"
      ? [provider, failure]
      : typeof model === "string"
        ? [provider, model, failure]
        : undefined;
  }

  if (message === MODELSLAB_RETRY_EXHAUSTED) {
    const attempts = fields.get("attempts");
    const last: LoggerMetadata = Array.isArray(attempts)
      ? attempts.at(-1)
      : null;
    if (!isEvidenceRecord(last)) {
      return undefined;
    }
    const attempt = fingerprintFields([last]);
    const stage = attempt.get("stage");
    const code = attempt.get("code");
    const detail = attempt.get("message");
    if (stage === "submit" && code === "provider_error") {
      return [stage, code];
    }
    return stage === "poll" &&
      attempt.get("status") === "failed" &&
      typeof detail === "string" &&
      /^request failed, try new api call[.!]?$/.test(
        detail.trim().toLowerCase(),
      )
      ? [stage, "provider-job-failed"]
      : undefined;
  }

  if (message === STT_UPSTREAM_ERROR) {
    const text = field("error");
    const dailyCap =
      field("upstreamErrorCode") === "api_key_usd_limit" ||
      (typeof text === "string" &&
        /"code"\s*:\s*"api_key_usd_limit"/.test(text));
    return field("target") === "nanoGPT" && field("status") === 429 && dailyCap
      ? ["nanoGPT", "api_key_usd_limit"]
      : undefined;
  }

  if (CHAT_PARENT_REPORTS.has(message)) {
    const lookup = field("parentLookup");
    const count = field("threadMessageCount");
    const detail = fields.get("streamFailureEvidence");
    if (
      (lookup !== "missing" &&
        lookup !== "belongs-to-other-thread" &&
        lookup !== "committed-after-first-read") ||
      typeof count !== "number" ||
      !isEvidenceRecord(detail)
    ) {
      return undefined;
    }
    const recovery = fingerprintFields([detail]);
    const runActive = evidenceValue(recovery.get("threadRunActive"));
    if (typeof runActive !== "boolean") {
      return undefined;
    }
    const priorWrites = evidenceValue(recovery.get("priorLandedWrites"));
    return [
      lookup,
      field("threadRootFolderId"),
      field("threadStreamingState"),
      count === 0,
      typeof field("resolvedParentId") === "string",
      field("lastCommittedRole"),
      runActive,
      evidenceValue(recovery.get("writePhase")),
      evidenceValue(recovery.get("sequencePresent")),
      typeof priorWrites === "number" ? priorWrites > 0 : null,
    ];
  }

  if (message === PROXY_BODY_READ_FAILURE) {
    const method = field("method");
    const endpoint = normalizeEndpointTemplate(field("path"));
    const nativeError = field("error");
    if (
      field("clientDisconnected") !== true ||
      typeof method !== "string" ||
      endpoint === null ||
      typeof nativeError !== "string"
    ) {
      return undefined;
    }
    return [method, endpoint, nativeError];
  }

  if (message === PROVIDER_ERROR_FINISH || PROVIDER_ERROR_PARTS.has(message)) {
    const finish = message === PROVIDER_ERROR_FINISH;
    const provider = field("apiProvider");
    const detail = field(finish ? "providerError" : "error");
    const detailText = typeof detail === "string" ? detail : null;
    const upstreamStatus = field("upstreamStatus");
    const status = typeof upstreamStatus === "number"
      ? upstreamStatus
      : explicitUpstreamHttpStatus(detailText);
    const cause =
      field(finish ? "providerFailureKey" : "upstreamReason") ??
      providerErrorTranslationKey(detailText, status);
    if (typeof provider !== "string") {
      return undefined;
    }
    if (finish && field("providerErrorPartReceived") === false) {
      return [provider, "missing-error-part", field("providerNativeFinishReason")];
    }
    // Unknown provider errors still need investigation. A generic class here
    // would hide unrelated failures behind the same finish reason.
    if (typeof cause !== "string") {
      return undefined;
    }
    return finish
      ? [provider, cause]
      : [
          provider,
          cause,
          cause === "errors.providerBusy" && typeof status === "number"
            ? upstreamHttpFailureClass(status)
            : null,
        ];
  }

  if (UPSTREAM_BODY_READ_FAILURE.test(message)) {
    const detail = fields.get("streamFailureEvidence");
    const kind = field("errorName");
    if (!isEvidenceRecord(detail) || typeof kind !== "string") {
      return undefined;
    }
    if ("fallbackEnabled" in detail) {
      return [kind, "openrouter-guard", field("errorCode")];
    }
    if (!("upstreamAborted" in detail)) {
      return undefined;
    }
    const text = field("errorMessage");
    const nativeCode =
      evidenceValue(detail.nativeErrorCode) ?? evidenceValue(detail.nativeCauseCode);
    const abort = evidenceValue(detail.abortReason);
    const oldTransportError =
      typeof text === "string" &&
      /^(?:terminated|fetch failed|The socket connection was closed unexpectedly\.?|Connection closed\.?)$/i.test(text)
        ? text.toLowerCase().replace(/\.$/, "")
        : null;
    if (nativeCode === null && abort === null && oldTransportError === null) {
      return undefined;
    }
    return [
      kind,
      "tool-call-buffer",
      abort,
      evidenceValue(detail.nativeErrorCode),
      evidenceValue(detail.nativeCauseCode),
      evidenceValue(detail.nativeCauseName),
      nativeCode === null && abort === null ? oldTransportError : null,
    ];
  }

  if (UPSTREAM_INTERRUPTED.test(message)) {
    return [field("upstreamReason"), field("retryBlockedBy")];
  }

  // The provider labeled a stalled connection as busy before we recognized
  // this wire message. Match the known text so real overload stays separate.
  if (message === OPENUNCENSORED_BUSY) {
    return field("upstreamMessage") === "stream stalled (ReadTimeout)"
      ? ["errors.upstreamConnectionClosed", field("retryBlockedBy")]
      : undefined;
  }

  if (message === TURN_WITHOUT_ANSWER) {
    const failure = fields.get("streamFailureEvidence");
    const provider = field("apiProvider");
    if (typeof provider !== "string" || !isEvidenceRecord(failure)) {
      return undefined;
    }
    const presentedKey =
      "presentedErrorKey" in failure
        ? evidenceValue(failure.presentedErrorKey)
        : null;
    if (typeof presentedKey !== "string") {
      return undefined;
    }
    return [
      provider,
      field("finishReason"),
      presentedKey,
      "providerFailureKey" in failure
        ? evidenceValue(failure.providerFailureKey)
        : null,
      field("stepLimitReached") === true,
      field("forcedAnswerStep") === true,
    ];
  }

  if (message === CHAT_DELETE_CACHE_MISS) {
    const cachedRow = field("cachedRow");
    const source = field("messageSource");
    const errorKey = field("errorKey");
    if (
      (cachedRow !== "present" && cachedRow !== "absent") ||
      typeof source !== "string" ||
      typeof errorKey !== "string"
    ) {
      return undefined;
    }
    return [
      source,
      errorKey,
      cachedRow,
      field("cachedRole"),
      field("cachedIsLeaf"),
    ];
  }

  if (TTS_PLAYBACK_ERRORS.test(message)) {
    const kind = field("failureKind");
    const source = field("srcKind");
    return typeof kind === "string" &&
      kind !== "unknown" &&
      typeof source === "string"
      ? [kind, field("mediaErrorCode"), source]
      : undefined;
  }

  if (message === REDIS_WARMUP) {
    // All imports run at the same synchronous warm-up site. Keep the module
    // and both time measurements on the sample for profiling.
    return typeof field("step") === "string" ? ["sync-redis-import"] : undefined;
  }

  if (message === VIDEO_TERMINAL_FAILURE) {
    const kind = field("failureKind");
    const code = field("providerErrorCode");
    const download = field("referenceDownloadStatus");
    const status = field("status");
    return typeof kind === "string" ||
      code !== null ||
      download !== null ||
      status === "expired" ||
      status === "cancelled"
      ? [status, kind, code, download]
      : undefined;
  }

  if (message === WS_SUBSCRIBE_DENIED) {
    const reason = field("denialReason");
    return typeof reason === "string"
      ? [
          normalizeEndpointTemplate(field("endpoint")),
          reason,
          field("identityMismatch"),
          field("socketAuthSource"),
          field("isPublic"),
        ]
      : undefined;
  }

  if (message === IMAGE_NOT_FOUND) {
    const stage = field("stage");
    return typeof stage === "string"
      ? [stage, field("sourceKind"), field("accessContext"), field("sameThread")]
      : undefined;
  }

  if (message === STREAM_NETWORK_FAILURE) {
    const error = field("errorName");
    return typeof error === "string"
      ? [error, field("operation"), field("errorKey")]
      : undefined;
  }

  if (STREAM_REQUEST_FAILURES.has(message)) {
    const key = field("errorKey");
    const operation = field("operation");
    return typeof key === "string" && typeof operation === "string"
      ? [key, operation]
      : undefined;
  }

  if (STREAM_ROLLBACKS.has(message)) {
    const stage = field("stage");
    return typeof stage === "string" ? [stage, field("errorKey")] : undefined;
  }

  if (message === STREAM_UPLOAD_BLOCKED) {
    const operation = field("operation");
    return typeof operation === "string" ? [operation] : undefined;
  }

  if (message === REMOTE_INLINE_TIMEOUT) {
    const tool = field("toolName");
    return typeof tool === "string" ? [tool] : undefined;
  }

  if (WS_IDLE_CLOSES.has(message)) {
    const delivery = field("heartbeatDelivery");
    return typeof delivery === "string"
      ? [
          delivery,
          field("idleEvidence"),
          field("connector"),
          field("lastPingBackpressured"),
        ]
      : undefined;
  }

  if (message === PROTECTED_CONTEXT_OVERFLOW) {
    return [field("errorKey")];
  }

  if (message === PROMPT_CONTEXT_REFUSAL) {
    return [field("skippedCompactionForProtectedInput") === true];
  }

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

  // One schema mismatch or envelope mistake is one row. Model, family,
  // provider and the redacted arguments stay in the stored sample
  // (2026-12-04: tool x model family opened 21 rows in a day, mostly 1 each).
  if (message === INVALID_MODEL_TOOL_ARGS) {
    const kind = field("issueKind");
    if (typeof kind !== "string") {
      return undefined;
    }
    const cause = field("validationCause");
    if (typeof cause !== "string") {
      // The same envelope mistake on any target tool.
      return [kind];
    }
    return [kind, field("targetToolName") ?? field("toolName"), cause];
  }

  // Offsets, lengths and the raw markup excerpts differ on every failure and
  // stay in the stored sample.
  if (message === TOOL_CALLS_JSON_FAILURE) {
    const stage = field("parserStage");
    const kind = field("parserFailureKind");
    return typeof stage === "string" && typeof kind === "string"
      ? [stage, kind, field("startsWithArray"), field("endsWithArray")]
      : undefined;
  }

  // Provider (in the message) and markup shape; model and sizes stay in the
  // stored sample.
  if (TOOL_MARKUP_UNPARSED.test(message)) {
    const stage = field("parseStage");
    return typeof stage === "string"
      ? [
          stage,
          field("markupBodyKind"),
          field("finishReason"),
          field("hasJsonNameField"),
          field("hasJsonArgumentsField"),
          field("containsNamedCall"),
          field("hasCodeFence"),
        ]
      : undefined;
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

  if (message === NANO_GPT_API_ERROR && field("status") === 429) {
    const responseKind = field("upstreamResponseKind");
    const errorCode = field("upstreamErrorCode");
    // The verified USD cap is shared by the NanoGPT credential across models.
    // Other API and edge 429s retain the model because they can be model limits.
    return errorCode === "api_key_usd_limit"
      ? [429, responseKind, errorCode]
      : [429, responseKind, errorCode, field("model")];
  }

  if (message === NANO_GPT_API_ERROR || message === OPENUNCENSORED_API_ERROR) {
    const status = field("status");
    const failure =
      typeof status === "number" ? upstreamHttpFailureClass(status) : null;
    return failure ? [failure] : undefined;
  }

  if (message === SLOW_TURN_PHASE) {
    const phase = field("slowPhase");
    return typeof phase === "string" ? [phase] : undefined;
  }

  if (message === WS_IDENTITY_MISSING) {
    const identityMode = field("identityMode");
    return typeof identityMode === "string"
      ? [
          identityMode,
          field("originRelation"),
          field("leadCookieState"),
          field("leadQueryState"),
          field("sessionCookieState"),
          field("hasQueryToken"),
        ]
      : undefined;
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
      field("hiddenTabRecovered") === true,
      field("leadNetworkPattern") === "per-request-rotation",
    ];
  }

  if (BROWSER_CALL_FAILED.test(message)) {
    const kind = field("networkFailureKind");
    if (field("failurePhase") !== "response-body") {
      return undefined;
    }
    if (typeof kind === "string") {
      return [kind, "response-body", field("status"), field("keepalive")];
    }
    const key = field("errorKey");
    return field("responseReceived") === true && typeof key === "string"
      ? [
          "response",
          key,
          field("status"),
          field("causeKey"),
          field("responseTypeMissing") === true,
        ]
      : undefined;
  }

  if (message === NON_JSON_RESPONSE) {
    const endpoint = normalizeEndpointTemplate(field("endpoint"));
    const status = field("status");
    const contentType = field("contentType");
    return endpoint && typeof status === "number"
      ? [
          endpoint,
          status,
          typeof contentType === "string"
            ? (contentType.split(";", 1)[0]?.trim().toLowerCase() ?? null)
            : null,
          field("responseType"),
          field("proxyTimingStage"),
          field("haUpstreamObserved") === true,
          field("hasVibeCors") === true,
          field("networkFilter"),
          field("redirected") === true,
        ]
      : undefined;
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
    const code = field("code");
    const observed = field("dropCause");
    // Older pages still post this shape. Infer the background or offline
    // class only when the sample says the socket had actually opened.
    const legacyEstablished = code === 1006 && typeof field("connectedForMs") === "number";
    const cause =
      observed ??
      (legacyEstablished && field("online") === false
        ? "browser-offline"
        : legacyEstablished &&
            field("online") === true &&
            field("hiddenAtClose") === true
          ? "background-tab"
          : null);
    if (typeof cause !== "string" || typeof code !== "number") {
      return undefined;
    }
    return [
      cause === "background-suspended" ? "background-tab" : cause,
      code,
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
  if (message.startsWith("[TTS] ")) {
    const fields = fingerprintFields(metadata);
    const provider = evidenceValue(fields.get("provider"));
    const failureClass = evidenceValue(fields.get("providerFailureClass"));
    if (typeof provider === "string" && typeof failureClass === "string") {
      return createHash("sha256")
        .update(JSON.stringify(["evidence", "tts-provider", level, provider, failureClass]))
        .digest("base64url")
        .slice(0, 16);
    }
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
    message !== NON_JSON_RESPONSE &&
    !message.startsWith(RESOURCE_LOAD_PREFIX) &&
    !WS_DROPS.has(message) &&
    !CHUNK_REPORTS.has(message) &&
    !EVENT_LOOP_REPORTS.has(message) &&
    !PROVIDER_ERROR_PARTS.has(message) &&
    message !== STREAM_ERROR &&
    !message.startsWith(`${STREAM_ERROR}: `) &&
    message !== MODELSLAB_RETRY_EXHAUSTED &&
    message !== STT_UPSTREAM_ERROR &&
    message !== PROVIDER_ERROR_FINISH &&
    message !== PROVIDER_CONTENT_FILTER &&
    !CHAT_PARENT_REPORTS.has(message) &&
    message !== PROXY_BODY_READ_FAILURE &&
    !UPSTREAM_BODY_READ_FAILURE.test(message) &&
    !UPSTREAM_INTERRUPTED.test(message) &&
    message !== OPENUNCENSORED_BUSY &&
    message !== TURN_WITHOUT_ANSWER &&
    message !== CHAT_DELETE_CACHE_MISS &&
    !TTS_PLAYBACK_ERRORS.test(message) &&
    message !== REDIS_WARMUP &&
    message !== VIDEO_TERMINAL_FAILURE &&
    message !== WS_SUBSCRIBE_DENIED &&
    message !== IMAGE_NOT_FOUND &&
    message !== STREAM_NETWORK_FAILURE &&
    !STREAM_REQUEST_FAILURES.has(message) &&
    !STREAM_ROLLBACKS.has(message) &&
    message !== STREAM_UPLOAD_BLOCKED &&
    message !== REMOTE_INLINE_TIMEOUT &&
    !WS_IDLE_CLOSES.has(message) &&
    message !== PROTECTED_CONTEXT_OVERFLOW &&
    message !== PROMPT_CONTEXT_REFUSAL &&
    message !== SKILL_LOOKUP_REFUSAL &&
    message !== SCRAPER_FAILURE &&
    message !== SCRAPER_SITE_REFUSAL &&
    message !== OPENROUTER_IMAGE_FAILURE &&
    message !== OPENROUTER_IMAGE_REFUSAL &&
    message !== INVALID_MODEL_TOOL_ARGS &&
    message !== TOOL_CALLS_JSON_FAILURE &&
    !TOOL_MARKUP_UNPARSED.test(message) &&
    !GUEST_LEAD_DEADLINE_REPORTS.has(message) &&
    message !== UPSTREAM_HTTP_FAILURE &&
    message !== TOOL_PERMISSION_REFUSAL &&
    message !== MODEL_CHARGE_SHORTFALL &&
    message !== MICROPHONE_UNAVAILABLE &&
    !SCRAPER_RECOVERIES.has(message) &&
    message !== HUB_WS_ERROR &&
    message !== WS_UPGRADE_FAILED &&
    message !== WS_IDENTITY_MISSING &&
    message !== NANO_GPT_API_ERROR &&
    message !== OPENUNCENSORED_API_ERROR &&
    message !== SLOW_TURN_PHASE &&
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
  let groupMessage = message;
  if (
    GUEST_LEAD_DEADLINE_REPORTS.has(message) &&
    message !== GUEST_LEAD_ATTRIBUTION_REPORT
  ) {
    groupMessage = GUEST_LEAD_DB_DEADLINE;
  } else if (message === OPENUNCENSORED_BUSY) {
    groupMessage = OPENUNCENSORED_INTERRUPTED;
  } else if (message.startsWith(`${STREAM_ERROR}: `)) {
    groupMessage = STREAM_ERROR;
  } else if (TTS_PLAYBACK_ERRORS.test(message)) {
    groupMessage = message.replace(/\bchunk \d+\b/i, "chunk");
  }
  // The typed response supplies the class. The browser error wrapper can
  // change its constructor name across releases.
  const groupErrorType =
    STREAM_REQUEST_FAILURES.has(message) ||
    TTS_PLAYBACK_ERRORS.test(message) ||
    groupMessage === STREAM_ERROR
      ? null
      : errorType;
  return createHash("sha256")
    .update(
      JSON.stringify([
        "evidence",
        level,
        groupErrorType,
        groupMessage,
        evidence,
      ]),
    )
    .digest("base64url")
    .slice(0, 16);
}
