/**
 * AI Stream Constants
 * Shared constants for AI streaming functionality
 */

/**
 * Default token threshold for triggering history compacting.
 * When estimated input tokens exceed this, older messages are summarized before the next AI call.
 * Overridable per skill or favorite (cascade: favorite → skill → this default).
 * The effective trigger is Math.min(COMPACT_TRIGGER, floor(contextWindow * COMPACT_TRIGGER_PERCENTAGE))
 * so the percentage cap always wins for small-context models.
 */
export const COMPACT_TRIGGER = 32_000;

/**
 * Maximum fraction of the model's context window allowed before compacting is forced.
 * Acts as a ceiling on the effective trigger: even if COMPACT_TRIGGER is set higher,
 * compacting will fire once input tokens reach this fraction of the model's context window.
 * Ensures at least (1 - COMPACT_TRIGGER_PERCENTAGE) of the window is reserved for the response.
 */
export const COMPACT_TRIGGER_PERCENTAGE = 0.7;

/**
 * Error type strings written to chatMessages.errorType for stream-generated error messages.
 * Used server-side (emitErrorMessage) and client-side (ErrorMessageBubble) to determine rendering.
 */
export enum StreamErrorType {
  /** Unhandled/unexpected stream failure - shown as a bug-reportable error */
  STREAM_ERROR = "STREAM_ERROR",
  /** Stream timed out waiting for a response */
  TIMEOUT_ERROR = "TIMEOUT_ERROR",
  /** User explicitly cancelled the generation - shown as a neutral "stopped" indicator */
  STREAM_INTERRUPTED = "STREAM_INTERRUPTED",
  TURN_STEP_LIMIT = "TURN_STEP_LIMIT",
  /** Paused: the provider reached its output limit after writing part of an answer. */
  TURN_OUTPUT_LIMIT = "TURN_OUTPUT_LIMIT",
  /** Paused: the turn spent the user's per-turn credit limit. */
  TURN_CREDIT_LIMIT = "TURN_CREDIT_LIMIT",
  /** Paused: the model repeated an identical tool call with an identical outcome. */
  TURN_REPEATED_TOOL_CALL = "TURN_REPEATED_TOOL_CALL",
  MEDIA_ROUTE_UNAVAILABLE = "MEDIA_ROUTE_UNAVAILABLE",
  /**
   * The provider's content filter refused the turn. The server logs it once
   * ("[AI Stream] Provider content filter triggered", with provider, model,
   * finish reasons and request ids); the bubble does not re-report it as a fault.
   */
  CONTENT_FILTERED = "CONTENT_FILTERED",
  /**
   * The model fell into a repetition loop ("Done. Done. ..."): the stream cut
   * the repeated text, stopped the provider request and kept the answer so
   * far. Shown as a neutral "stopped" notice, not a fault.
   */
  REPETITION_LOOP = "REPETITION_LOOP",
}

/** Finish reason stored on an answer the repetition-loop guard stopped. */
export const REPETITION_LOOP_FINISH_REASON = "repetition-loop";

/**
 * Stream abort reasons - typed enum for control flow.
 * Used as the `reason` property on StreamAbortError.
 */
export enum AbortReason {
  CLIENT_DISCONNECTED = "client_disconnected",
  TOOL_CONFIRMATION = "tool_confirmation",
  REMOTE_TOOL_WAIT = "remote_tool_wait",
  LOOP_STOP = "loop_stop",
  USER_CANCELLED = "user_cancelled",
  SUPERSEDED = "superseded",
  STREAM_TIMEOUT = "stream_timeout",
  /** Provider sent no meaningful output within its first-token budget (after auto-retry). */
  PROVIDER_FIRST_TOKEN_TIMEOUT = "provider_first_token_timeout",
  /** Provider stopped sending output mid-stream for longer than its stall budget. */
  PROVIDER_STALL_TIMEOUT = "provider_stall_timeout",
  CONTEXT_WINDOW_GUARD = "context_window_guard",
  /** A credit deduction failed after retry — stop before the next billed step */
  BILLING_FAILED = "billing_failed",
  /** A task credit cap (per task / per day / per goal) was reached */
  BUDGET_EXCEEDED = "budget_exceeded",
  /** The task watchdog stopped the run (duration, turn or tool-call ceiling) */
  TASK_WATCHDOG = "task_watchdog",
  /**
   * The node is shutting down (rolling deploy / scale-in) and the graceful
   * drain timed out waiting for this loop to finish. Treated like a user cancel
   * for persistence (partial content saved, credits settled, UI shows a
   * "stopped" indicator) — the client reconnects to a surviving node and can
   * resume/retry.
   */
  SERVER_SHUTDOWN = "server_shutdown",
  /**
   * The model's answer fell into a repetition loop. The provider request is
   * aborted like a user stop so the looping tokens are no longer generated or
   * billed; the delivered answer is kept and the cut step bills what streamed.
   */
  REPETITION_LOOP = "repetition_loop",
}

const streamAbortMarker = Symbol.for("next-vibe.agent.StreamAbortError");

/** Structured timing details attached to provider timeout aborts. */
export interface StreamTimeoutDetail {
  readonly kind: "first-token" | "stall";
  readonly timeoutMs: number;
  readonly elapsedMs: number;
  readonly retryAttempted: boolean;
  readonly provider: string;
  readonly model?: string;
}

/**
 * Typed error for stream aborts - no string matching needed.
 * Use `isStreamAbort` to check, then `.reason` for the enum.
 *
 * `name` is "AbortError" on purpose: the AI SDK and provider packages detect
 * aborts by name (`isAbortError`). Any other name makes them wrap our cancel
 * as `AI_APICallError: Failed to process successful response` and take the
 * error path instead of the clean abort path.
 */
export class StreamAbortError extends Error {
  readonly [streamAbortMarker] = true;
  readonly reason: AbortReason;
  readonly detail?: StreamTimeoutDetail;
  constructor(
    reason: AbortReason,
    detail?: StreamTimeoutDetail,
    readonly cancelSource?:
      | "replacement"
      | "cancel-request"
      | "watchdog"
      | "legacy-control"
      | "local-request"
      | "request-signal"
      | "response-body"
      | "thread-gone",
  ) {
    super(reason);
    this.name = "AbortError";
    this.reason = reason;
    this.detail = detail;
  }

  get isToolPause(): boolean {
    return (
      this.reason === AbortReason.TOOL_CONFIRMATION ||
      this.reason === AbortReason.REMOTE_TOOL_WAIT
    );
  }

  get isLoopStop(): boolean {
    return this.reason === AbortReason.LOOP_STOP;
  }
}

/** True when a StreamAbortError came from a provider first-token or stall timeout. */
export function isProviderTimeoutAbort(error: StreamAbortError): boolean {
  return (
    error.reason === AbortReason.PROVIDER_FIRST_TOKEN_TIMEOUT ||
    error.reason === AbortReason.PROVIDER_STALL_TIMEOUT
  );
}

/**
 * Check if an error is a graceful stream abort.
 */
export function isStreamAbort(error: Error): error is StreamAbortError {
  // Cancellation crosses Next.js bundle layers sharing one run registry. Each
  // layer can have its own constructor but shares the process symbol registry.
  return (
    typeof error === "object" &&
    error !== null &&
    streamAbortMarker in error &&
    error[streamAbortMarker] === true
  );
}
