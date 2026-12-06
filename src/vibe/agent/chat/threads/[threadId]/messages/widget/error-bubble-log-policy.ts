import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";

import { StreamErrorType } from "../../../../../ai-stream/repository/core/constants";

export interface ErrorBubbleLogClassification {
  level: "info" | "warn" | "error";
  message: string;
}

/**
 * Determine how an ErrorMessageBubble presentation should be logged.
 *
 * - Credit refusals render as `OutOfCreditsCard` (logged at `info`).
 * - Server-persisted provider content-filter refusals (`CONTENT_FILTERED`,
 *   `isLocalOnly !== true`) are already logged once server-side with full
 *   provider/model/finish-reason/runId diagnostics (`finalize.ts`), verified
 *   unbilled, and rendered with localized refusal copy plus Retry and
 *   Try-another-model actions: count them as a client operational outcome
 *   instead of opening a duplicate warning row.
 * - All other errors stay at `error` (or `warn` for a local-only refusal).
 */
export function classifyErrorBubbleLog({
  errorType,
  isCreditRefusal,
  isLocalOnly,
  isExpectedClientFailure = false,
  isReportedByTransport = false,
}: {
  errorType: string | null | undefined;
  isCreditRefusal: boolean;
  isLocalOnly: boolean;
  isExpectedClientFailure?: boolean;
  isReportedByTransport?: boolean;
}): ErrorBubbleLogClassification {
  if (isCreditRefusal) {
    return {
      level: "info",
      message: "Chat: Error message bubble shown to user",
    };
  }
  if (
    errorType === "HTTP_ERROR" &&
    (isExpectedClientFailure || (isLocalOnly && isReportedByTransport))
  ) {
    return {
      level: "info",
      message: "Chat: Error message bubble shown to user",
    };
  }
  if (errorType === StreamErrorType.CONTENT_FILTERED) {
    if (!isLocalOnly) {
      return {
        level: "info",
        message: OperationalOutcome.CONTENT_FILTER_BUBBLE_SHOWN,
      };
    }
    return {
      level: "warn",
      message: "Chat: Error message bubble shown to user",
    };
  }
  return {
    level: "error",
    message: "Chat: Error message bubble shown to user",
  };
}
