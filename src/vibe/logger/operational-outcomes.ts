/**
 * The counter accepts fixed names for completed operational outcomes.
 * Per-request details stay in the local diagnostic log.
 */
export const OperationalOutcome = {
  CHUNK_RELOAD: "[chunk] Page started after reload",
  CHUNK_LATER_NAVIGATION: "[chunk] Page started on a later navigation",
  CHUNK_ABORTED_ON_PAGEHIDE: "[chunk] Load aborted during page unload",
  EXTENSION_EXCEPTION: "[browser] Extension-only exception observed",
  BRAVE_WALLET_EXCEPTION: "[browser] Brave Wallet injection exception observed",
  IOS_BRAVE_OPAQUE_SCRIPT_ERROR:
    "[browser] iOS Brave opaque injected script error observed",
  WEBVIEW_BRIDGE_EXCEPTION: "[browser] Host WebView bridge exception observed",
  RESIZE_OBSERVER_SETTLED:
    "[browser] ResizeObserver deferred delivery settled within two frames",
  DOM_ADJUSTED: "[dom-guard] Foreign DOM mutation repaired",
  MARKDOWN_IMAGE_FALLBACK: "[Markdown] External image fallback rendered",
  CRAWLER_IMAGE_SKIPPED: "[browser] Automated crawler skipped image fetch",
  FOREIGN_SCRIPT_LOAD_FAILED:
    "[browser] Foreign cross-origin script failed to load",
  CONTENT_FILTER_BUBBLE_SHOWN:
    "[chat] Provider content-filter refusal rendered",
  WS_TRANSPORT_RESTORED: "[WS Client] Transport reopened after an outage",
  WS_REPLAY_RESTORED: "[WS Client] Subscriptions recovered after reconnect",
  WS_CLOSED_ON_UNLOAD: "[WS Client] Socket closed on page unload",
  WS_SESSION_COOKIES_CLEARED:
    "[WS Client] Reconnect paused after session cookies were cleared",
  WS_IDLE_REAPED: "[WS] Reaped an idle browser socket after previous pongs",
  WS_ABANDONED_HANDSHAKE_REAPED:
    "[WS] Reaped an abandoned browser handshake before first frame",
  WS_UPGRADE_CLIENT_ABORTED:
    "[WS] Browser closed the handshake before the upgrade completed",
  ATTACHMENT_LOGIN_REDIRECT: "Attachment document redirected to sign in",
  DELETED_THREAD_ATTACHMENT_NAVIGATED:
    "Deleted thread attachment navigation returned not found",
  CORTEX_LOGIN_REDIRECT: "Cortex download redirected to sign in",
  EXTERNAL_FETCHER_ATTACHMENT_REFUSED:
    "External fetcher thread attachment read refused",
  CREDENTIALLESS_CREDITS_READ:
    "API credits read refused before identity bootstrap",
  CREDENTIALLESS_SCRIPT_READ:
    "API read from an HTTP library without credentials refused",
  API_SESSION_COOKIES_CLEARED:
    "API read from the app after the browser cleared its cookies refused",
  VERIFIED_CRAWLER_API_READ: "API read from a verified search crawler refused",
  UNREGISTERED_PROBE_READ: "API probe target returned not found",
  SIGNUP_REMINDER_DEFERRED: "Signup reminder deferred to a later run",
  SIGNUP_CHALLENGE_RESUMED: "Signup reopened an active confirmation challenge",
  SIGNUP_REFERRAL_REFUSED: "Signup form refused a referral code",
  SIGNUP_ADDRESS_REFUSED: "Signup form refused an email address",
  SIGNUP_CODE_MISMATCH: "Signup confirmation refused a mismatched code",
  SIGNUP_LINK_ALREADY_CONFIRMED:
    "Signup confirmation link reused after the signup was confirmed",
  SIGNUP_PENDING_UNAVAILABLE:
    "Signup confirmation status poll hit an unavailable pending signup",
  LOGIN_CREDENTIALS_REFUSED: "Login form refused invalid credentials",
  LOGIN_ACCOUNT_SUSPENDED_REFUSED:
    "Login form refused a suspended or deactivated account",
  PASSWORD_RESET_MISMATCH: "Password reset form refused mismatched passwords",
  INVALID_SKILL_LANDING_LINK: "Public skill landing rejected a null link",
  REDIS_PUBLISHER_READY: "[PubSub] Redis publisher transport reconnected",
  REDIS_SUBSCRIBER_READY: "[PubSub] Redis subscriber transport reconnected",
  PDF_IMAGE_TOOL_REJECTED: "[AI Media] PDF sent to an image tool",
  REMOTE_IMAGE_MISSING: "[AI Media] Direct image link returned 404",
  REDIRECTED_IMAGE_MISSING:
    "[AI Media] App page image link redirected to a 404",
  VENICE_IMAGE_PROMPT_REFUSED:
    "[Venice Images] Prompt rejected by provider policy",
  CONCURRENT_CHAT_CREDIT_HOLD:
    "[AI Stream] Pool credits reserved by active replies",
  MODEL_TOOL_VALIDATION_DELIVERED:
    "[AI Stream] Model received tool argument validation result",
  ENDPOINT_CREDIT_REFUSED: "Insufficient credits for endpoint",
  AI_STEADY_LONG_GENERATION:
    "[AI Stream] Long provider generation streamed at a steady rate",
  UPSTREAM_COST_FROM_REPORTED_USAGE:
    "[AI Stream] Step billed from provider-reported tokens at listed rates",
  HEADLESS_CONTENT_FILTER: "Headless run ended with a provider content refusal",
  UNBILLED_CONTENT_FILTER_REFUSAL:
    "[AI Stream] Provider refused the turn before any output or usage",
  HEADLESS_USER_CANCELLED: "Headless child stopped before producing output",
  VISION_DESCRIPTION_USER_CANCELLED: "Vision description stopped by user",
  VENICE_BLACK_IMAGE_REFUSED:
    "[Venice Images] Black image blocked by provider policy",
  OPENROUTER_VIDEO_POLICY_REFUSED:
    "[OpenRouter Video] Provider refused generation under its content policy",
  HTTP_RETRY: "Endpoint request completed on retry",
  HTTP_READ_ABORTED_ON_PAGEHIDE: "Endpoint read aborted during page unload",
  HTTP_TELEMETRY_DROPPED_ON_HIDDEN_UNLOAD:
    "Hidden telemetry request dropped before page unload",
  NETWORK_PORTAL_INTERCEPTED:
    "[network] Third-party HTML portal intercepted API request",
  WEB_VITALS_BLOCKED:
    "[analytics] Web vitals telemetry intercepted by client content blocker",
  MICROPHONE_PERMISSION_HANDLED:
    "STT: Browser microphone denial guidance shown",
  STT_CREDIT_REFUSAL_HANDLED: "STT: Recording kept after a credit refusal",
  INDEXED_DB_REMOVE_VERIFIED:
    "[storage] IndexedDB key already absent after interrupted removal",
  HTTP_ADMISSION_RETRY: "API request completed after edge admission retry",
  FETCH_REQUEST: "Fetch URL recovered via scraper request mode",
  FETCH_NO_CONTENT: "Fetch URL target returned no content",
  FETCH_BROWSER: "Fetch URL recovered via scraper browser mode",
  HOST_CPU_STEAL: "[EventLoop] Lag coincided with host CPU steal",
  RELATED_POOL_BURST_NOTIFIED: "Anti-farming related-pool burst alert sent",
  STREAMING_THREAD_DELETED_ABORTED:
    "[thread-delete] Deleted streaming thread after local abort",
  PROXY_CLIENT_DISCONNECTED_BODY:
    "[Proxy] Client disconnected while sending request body",
  MODELSLAB_VIDEO_POLICY_REFUSED:
    "[ModelsLab Video] Provider refused generation under its content policy",
  V1_CONTENT_FILTER_REFUSED:
    "[v1] Provider refused streaming prompt under its content policy",
  COMPACTING_INPUT_UNAFFORDABLE:
    "[Compacting] Input exceeded available credits before inference",
  COMPACTING_USER_CANCELLED: "[Compacting] Summarization stopped by user",
  PUBLIC_CAP_SIGNED_IN_LEAD_REFUSED:
    "[PublicCap] lead-cap: signed-in free user request refused",
  PUBLIC_CAP_SIGNED_IN_IP_REFUSED:
    "[PublicCap] ip-cap: signed-in free user request refused",
  MEDIA_WALLET_BELOW_ESTIMATE: "[MediaGen] Wallet balance refused generation",
  GAP_FILL_BRIDGE_USER_CANCELLED: "[GapFill] Bridge call stopped by user",
  GAP_FILL_BRIDGE_REFUSAL_FALLBACK_RECOVERED:
    "[GapFill] Bridge recovered from provider content refusal via fallback",
  GAP_FILL_BRIDGE_CONTENT_REFUSED:
    "[GapFill] Bridge refused by all tried providers under content policy",
  API_LOCKED_ALLOWANCE_INSUFFICIENT:
    "Locked API account could not afford a /v1 request",
  AI_STREAM_HEADLESS_CREDIT_REFUSED:
    "[AiStream] Headless run refused for insufficient credits",
} as const;

/** The shared task runner reports closed-day infrastructure counts at warning level. */
export const HOST_CPU_STEAL_DAILY_WARNING =
  "[EventLoop] Host CPU steal daily summary";

export type OperationalOutcomeName =
  (typeof OperationalOutcome)[keyof typeof OperationalOutcome];

const OUTCOMES = new Set<string>(Object.values(OperationalOutcome));
const CLIENT_OUTCOMES = new Set<string>([
  OperationalOutcome.CHUNK_RELOAD,
  OperationalOutcome.CHUNK_LATER_NAVIGATION,
  OperationalOutcome.CHUNK_ABORTED_ON_PAGEHIDE,
  OperationalOutcome.EXTENSION_EXCEPTION,
  OperationalOutcome.BRAVE_WALLET_EXCEPTION,
  OperationalOutcome.IOS_BRAVE_OPAQUE_SCRIPT_ERROR,
  OperationalOutcome.WEBVIEW_BRIDGE_EXCEPTION,
  OperationalOutcome.RESIZE_OBSERVER_SETTLED,
  OperationalOutcome.DOM_ADJUSTED,
  OperationalOutcome.MARKDOWN_IMAGE_FALLBACK,
  OperationalOutcome.CRAWLER_IMAGE_SKIPPED,
  OperationalOutcome.FOREIGN_SCRIPT_LOAD_FAILED,
  OperationalOutcome.CONTENT_FILTER_BUBBLE_SHOWN,
  OperationalOutcome.WS_TRANSPORT_RESTORED,
  OperationalOutcome.WS_REPLAY_RESTORED,
  OperationalOutcome.WS_CLOSED_ON_UNLOAD,
  OperationalOutcome.WS_SESSION_COOKIES_CLEARED,
  OperationalOutcome.HTTP_RETRY,
  OperationalOutcome.HTTP_READ_ABORTED_ON_PAGEHIDE,
  OperationalOutcome.HTTP_TELEMETRY_DROPPED_ON_HIDDEN_UNLOAD,
  OperationalOutcome.NETWORK_PORTAL_INTERCEPTED,
  OperationalOutcome.WEB_VITALS_BLOCKED,
  OperationalOutcome.MICROPHONE_PERMISSION_HANDLED,
  OperationalOutcome.STT_CREDIT_REFUSAL_HANDLED,
  OperationalOutcome.INDEXED_DB_REMOVE_VERIFIED,
  OperationalOutcome.HTTP_ADMISSION_RETRY,
]);

// Keep the report envelope compatible with the error-log endpoint during
// deploys. The reserved message carries a counter, with no error metadata.
export const OUTCOME_REPORT_PREFIX = "[operational outcome] ";
export const MAX_OUTCOME_COUNT = 1_000;

export function isOperationalOutcome(
  message: string,
): message is OperationalOutcomeName {
  return OUTCOMES.has(message);
}

export function isClientOperationalOutcome(
  message: string,
): message is OperationalOutcomeName {
  return CLIENT_OUTCOMES.has(message);
}

export function boundedOutcomeCount(count: number): number {
  return Math.min(Math.max(1, count), MAX_OUTCOME_COUNT);
}
