/** The text an aborted turn leaves in the thread. */

import type { AiStreamT } from "../../stream/i18n";
import { AbortReason, type StreamAbortError } from "../core/constants";

export interface AbortMessageOptions {
  readonly modelName?: string;
  readonly hasPartialContent?: boolean;
}

export function abortInterruptionMessage(
  streamAbort: StreamAbortError | null,
  t: AiStreamT,
  opts?: AbortMessageOptions,
): ReturnType<AiStreamT> {
  switch (streamAbort?.reason) {
    case AbortReason.BILLING_FAILED:
      return t("info.billingFailed");
    case AbortReason.BUDGET_EXCEEDED:
      return t("info.budgetExceeded");
    case AbortReason.TASK_WATCHDOG:
      return t("info.taskWatchdog");
    case AbortReason.REPETITION_LOOP:
      return t("info.repetitionLoop");
    case AbortReason.PROVIDER_FIRST_TOKEN_TIMEOUT:
      return opts?.modelName
        ? t("errors.providerFirstTokenTimeout", { model: opts.modelName })
        : t("errors.timeout");
    case AbortReason.PROVIDER_STALL_TIMEOUT:
      if (!opts?.modelName) {
        return t("errors.timeout");
      }
      return opts.hasPartialContent
        ? t("errors.providerStallTimeoutPartial", { model: opts.modelName })
        : t("errors.providerStallTimeout", { model: opts.modelName });
    default:
      return t("info.streamInterrupted");
  }
}
