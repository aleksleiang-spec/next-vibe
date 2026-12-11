/**
 * Run a vision description with ONE fallback model.
 *
 * Used by the describe-image / describe-video tools. The resolved model runs
 * first; when it throws (moderation block or any other failure) or returns a
 * refusal / empty / content-filtered answer, the fallback model gets one try.
 * Every refusal and failure is logged with the model id and reason. The caller
 * gets either a real description (and the model that produced it, for
 * billing) or an explicit failure reason, never placeholder text.
 */

import "server-only";

import { APICallError, type generateText } from "ai";
import type {
  ErrorResponseType,
  ResponseType,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import type { EndpointLogger } from "next-vibe/logger/types";

import {
  ApiProvider,
  type ModelOptionTokenBased,
} from "../../../models/models";
import type { FixtureDownloadEvidence } from "../../../shared/fixture-download";
import { AbortReason, isStreamAbort } from "../core/constants";
import { detectVisionRefusal, isModerationError } from "./vision-refusal";

type VisionGenerateResult = Awaited<ReturnType<typeof generateText>>;

type VisionFailureAttempt = {
  apiProvider: string;
  providerModel: string;
  isFallback: boolean;
  outcome: "unusable-output" | "moderation" | "deadline" | "provider-error";
  finishReason?: VisionGenerateResult["finishReason"];
  outputEmpty?: boolean;
  upstreamStatus?: number;
  upstreamRetryable?: boolean;
  errorName?: string;
};

export type VisionDescribeOutcome<TOption extends ModelOptionTokenBased> =
  | {
      ok: true;
      model: TOption;
      result: VisionGenerateResult;
      text: string;
    }
  | {
      ok: false;
      reason: string;
      creditRefusal?: ErrorResponseType;
      cancelledByUser?: true;
    };

export async function describeWithVisionFallback<
  TOption extends ModelOptionTokenBased,
>(params: {
  model: TOption;
  mediaSource: "inline-upload" | "storage-file" | "remote-url";
  /** Non-PII diagnostics for remote media URLs (host + file extension). */
  mediaContext?: {
    remoteHost?: string;
    urlExt?: string | null;
    mimeType?: string;
  };
  readMediaDownload?: () =>
    | (FixtureDownloadEvidence & { requestedMimeType: string })
    | undefined;
  /** Second-chance model after `failedId` refused/failed; null = none. */
  resolveFallback: (failedId: string) => TOption | null;
  checkCredits?: (model: TOption) => Promise<ResponseType<number>>;
  attemptBudget?: { timeoutMs: number; callerSignal: AbortSignal };
  run: (model: TOption, signal?: AbortSignal) => Promise<VisionGenerateResult>;
  logger: EndpointLogger;
  /** Log prefix, e.g. "[DescribeImage]". */
  logTag: string;
}): Promise<VisionDescribeOutcome<TOption>> {
  const {
    model,
    mediaSource,
    mediaContext,
    readMediaDownload,
    resolveFallback,
    attemptBudget,
    run,
    logger,
    logTag,
  } = params;
  const reasons: string[] = [];
  const attemptedModels: string[] = [];
  const failedAttempts: VisionFailureAttempt[] = [];
  let current: TOption | null = model;
  let isFallback = false;

  while (current) {
    if (attemptBudget?.callerSignal.aborted) {
      return { ok: false, reason: "Vision description cancelled" };
    }
    const gate = await params.checkCredits?.(current);
    if (gate && !gate.success) {
      return { ok: false, reason: gate.message, creditRefusal: gate };
    }
    let reason: string;
    const startedAt = Date.now();
    attemptedModels.push(current.id);
    const attemptRoute = {
      apiProvider: current.apiProvider,
      providerModel: current.providerModel,
      isFallback,
    };
    const deadline = attemptBudget
      ? AbortSignal.timeout(attemptBudget.timeoutMs)
      : undefined;
    const signal =
      attemptBudget && deadline
        ? AbortSignal.any([attemptBudget.callerSignal, deadline])
        : undefined;
    try {
      const result = await run(current, signal);
      const text = result.text.trim();
      const refusal = detectVisionRefusal(text, result.finishReason);
      if (!refusal) {
        if (isFallback) {
          logger.info(`${logTag} Fallback vision model succeeded`, {
            modelId: current.id,
            failedModelId: model.id,
          });
        }
        return { ok: true, model: current, result, text };
      }
      reason = refusal;
      failedAttempts.push({
        ...attemptRoute,
        outcome: "unusable-output",
        finishReason: result.finishReason,
        outputEmpty: text.length === 0,
      });
      logger.warn(`${logTag} Vision model refused`, {
        modelId: current.id,
        mediaSource,
        finishReason: result.finishReason,
        reason,
        ...mediaContext,
        visionAttempt: {
          ...attemptRoute,
          elapsedMs: Date.now() - startedAt,
          outputEmpty: text.length === 0,
          mediaDownload: readMediaDownload?.(),
        },
      });
    } catch (error) {
      const callerSignal = attemptBudget?.callerSignal;
      const cancelled =
        callerSignal?.aborted === true &&
        signal?.reason === callerSignal.reason;
      const timedOut =
        deadline?.aborted === true && signal?.reason === deadline.reason;
      reason = cancelled
        ? "Vision description cancelled"
        : timedOut
          ? "Vision model attempt timed out"
          : parseError(error).message;
      const upstreamError = APICallError.isInstance(error) ? error : undefined;
      const moderation = isModerationError(reason);
      const failedAttempt = {
        ...attemptRoute,
        upstreamStatus: upstreamError?.statusCode,
        upstreamRetryable: upstreamError?.isRetryable,
        errorName:
          error instanceof Error &&
          /^[A-Za-z][A-Za-z0-9_]{0,59}$/.test(error.name)
            ? error.name
            : undefined,
      };
      const abort = callerSignal?.reason;
      // This route only charges after a successful description. Preserve
      // diagnostics for provider errors, deadlines and attempts with earlier work.
      if (
        cancelled &&
        !isFallback &&
        current.apiProvider === ApiProvider.NANO_GPT &&
        abort instanceof Error &&
        isStreamAbort(abort) &&
        abort.reason === AbortReason.USER_CANCELLED &&
        abort.cancelSource === "cancel-request" &&
        error instanceof Error &&
        error.name === "AbortError"
      ) {
        logger.info(OperationalOutcome.VISION_DESCRIPTION_USER_CANCELLED, {
          modelId: current.id,
          mediaSource,
          visionAttempt: {
            ...failedAttempt,
            elapsedMs: Date.now() - startedAt,
            endReason: "caller-cancelled",
          },
        });
        return { ok: false, reason, cancelledByUser: true };
      }
      logger.warn(
        moderation
          ? `${logTag} Vision model refused by provider moderation`
          : `${logTag} Vision model failed`,
        {
          modelId: current.id,
          visionAttempt: {
            ...failedAttempt,
            elapsedMs: Date.now() - startedAt,
            deadlineMs: attemptBudget?.timeoutMs,
            endReason: cancelled
              ? "caller-cancelled"
              : timedOut
                ? "deadline"
                : undefined,
            mediaDownload: readMediaDownload?.(),
          },
          mediaSource,
          ...mediaContext,
          error: reason,
        },
      );
      if (cancelled) {
        return { ok: false, reason };
      }
      failedAttempts.push({
        ...failedAttempt,
        outcome: timedOut
          ? "deadline"
          : moderation
            ? "moderation"
            : "provider-error",
      });
    }
    reasons.push(`${current.id}: ${reason}`);
    if (isFallback) {
      break;
    }
    isFallback = true;
    current = resolveFallback(model.id);
    if (current) {
      logger.warn(`${logTag} Retrying with fallback vision model`, {
        failedModelId: model.id,
        mediaSource,
        ...mediaContext,
        fallbackModelId: current.id,
        visionAttempt: {
          failedProvider: model.apiProvider,
          fallbackProvider: current.apiProvider,
          failedAttempt: failedAttempts.at(-1),
          elapsedMs: Date.now() - startedAt,
        },
      });
    }
  }

  const reason = reasons.join("; ");
  logger.error(`${logTag} No vision model produced a description`, {
    reason,
    mediaSource,
    visionAttempt: { attemptedModels, failedAttempts },
    ...mediaContext,
  });
  return { ok: false, reason };
}
