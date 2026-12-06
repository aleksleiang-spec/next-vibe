/**
 * Credits - DB deduction + running total tracking for the db-writer.
 * MessageDbWriter.deductAndEmitCredits delegates here; tool and compacting
 * modules call it directly.
 */

import "server-only";

import type { JwtPayloadType } from "next-vibe/identity/auth/types";

import type {
  UsageAttribution,
  UsageCacheTokens,
  UsageUpstreamCost,
} from "@/credits/db";

import type { ChatModelId } from "../../../models";
import type {
  AudioVisionModelId,
  ImageVisionModelId,
  VideoVisionModelId,
} from "../../../vision-models";
import type { DbWriterState } from "./shared";

/** Params for deductAndEmitCredits - model usage or tool usage. */
export type DeductAndEmitCreditsParams =
  | {
      user: JwtPayloadType;
      amount: number;
      feature: string;
      type: "model";
      model:
        | ChatModelId
        | ImageVisionModelId
        | VideoVisionModelId
        | AudioVisionModelId;
      /** Real upstream cost behind this charge, stored on the ledger rows. */
      upstreamCost?: UsageUpstreamCost;
      tokenUsage?: UsageCacheTokens;
      apiProvider?: UsageAttribution["apiProvider"];
      turnBudget?: {
        startingCredits: number;
        trackedModelSteps: number;
        settlement: "completed-turn" | "ended-early";
        lastStepOutputTokenLimit: number | null;
        totalInputTokens: number;
        totalOutputTokens: number;
      };
      /**
       * This charge bills the turn's model requests: it settles (deletes)
       * the turn's live credit holds in the same transaction as the debit.
       */
      settlesTurnHolds?: boolean;
      /** Provider request/generation ID(s) for matching provider dashboard charges. */
      providerJob?: {
        providerJobId?: string;
        providerJobIds?: string[];
      };
    }
  | {
      user: JwtPayloadType;
      amount: number;
      feature: string;
      type: "tool";
      model: ChatModelId | undefined;
    };

/**
 * Background-task streams (cronTaskId) log every billed step to the task spend
 * ledger and check run limits + budget caps right away. A breach aborts the
 * stream before the next billed step. Interactive chat has no cronTaskId and
 * skips this entirely.
 */
async function guardTaskStep(
  w: DbWriterState,
  params: DeductAndEmitCreditsParams,
): Promise<void> {
  const taskId = w.toolExecutionContext.cronTaskId;
  if (!taskId) {
    return;
  }
  const { TaskGuard } = await import("next-vibe/tasks/watchdog/guard");
  const { SpendKind } = await import("next-vibe/tasks/watchdog/enum");
  const verdict = await TaskGuard.afterBilledStep(
    {
      taskId,
      threadId: w.lastThreadId,
      kind: params.type === "model" ? SpendKind.MODEL : SpendKind.TOOL,
      amount: params.amount,
    },
    w.deps.logger,
  );
  if (!verdict.ok) {
    w.deps.logger.warn(
      "[MessageDbWriter] Task guard tripped - stopping stream",
      {
        taskId,
        threadId: w.lastThreadId,
        abortReason: verdict.abortReason,
        incidentType: verdict.incidentType,
        reason: verdict.reason,
        streamFailureEvidence: {
          chargeKind: params.type,
          billedStepCredits: params.amount,
          cancelHandlerRegistered: w.onTaskGuardTripped !== undefined,
          streamAlreadyAborted: w.toolExecutionContext.abortSignal.aborted,
        },
      },
    );
    w.onTaskGuardTripped?.(verdict.abortReason, verdict.reason);
  }
}

/** Pause before the single deduction retry */
const BILLING_RETRY_DELAY_MS = 250;

/**
 * Deduct credits in DB (one retry). On final failure the writer is marked
 * billingFailed and the owning stream is aborted — fail closed.
 */
export async function deductAndEmitCredits(
  w: DbWriterState,
  params: DeductAndEmitCreditsParams,
): Promise<void> {
  // Taken once: the retry below settles the same holds (already deleted
  // holds are a no-op), and a later charge never re-settles them.
  const holdIds =
    params.type === "model" && params.settlesTurnHolds
      ? w.creditHoldIds.splice(0)
      : [];
  const { CreditRepository } = await import("@/credits/repository");

  if (params.amount <= 0) {
    await CreditRepository.releaseCreditHolds(holdIds, w.deps.logger);
    // Free steps still count toward a task's turn / tool-call ceilings.
    await guardTaskStep(w, params);
    return;
  }

  const deduct = (): ReturnType<
    typeof CreditRepository.deductCreditsForFeature
  > =>
    params.type === "model"
      ? CreditRepository.deductCreditsForModelUsage(
          params.user,
          params.amount,
          params.model,
          w.deps.logger,
          w.deps.creditsT,
          w.deps.locale,
          params.upstreamCost,
          params.apiProvider,
          params.tokenUsage,
          params.providerJob,
          holdIds,
        )
      : CreditRepository.deductCreditsForFeature(
          params.user,
          params.amount,
          params.feature,
          w.deps.logger,
          w.deps.creditsT,
          w.deps.locale,
        );

  // One retry absorbs transient DB failures (pool hiccup, lock timeout).
  let deductResult = await deduct();
  const retriedDeduction = !deductResult.success;
  const firstDeductionError = deductResult.success
    ? null
    : deductResult.errorType.errorKey;
  if (retriedDeduction) {
    await new Promise<void>((resolve) => {
      setTimeout(resolve, BILLING_RETRY_DELAY_MS);
    });
    deductResult = await deduct();
  }

  if (deductResult.success) {
    const deducted = deductResult.data?.deducted ?? params.amount;
    if (params.type === "model" && deducted + 1e-9 < params.amount) {
      // Provider usage is already incurred. Keep the capped debit and expose
      // any shortfall from estimation error or another spend on the wallet.
      const turnBudget = params.turnBudget;
      const creditsDeductedBeforeCharge = w.totalCreditsDeducted;
      w.deps.logger.warn(
        "[AI Stream] Model charge exceeded spendable balance",
        {
          model: params.model,
          apiProvider: params.apiProvider,
          threadId: w.lastThreadId,
          requestedCredits: params.amount,
          deductedCredits: deducted,
          shortfallCredits: params.amount - deducted,
          creditsDeductedBeforeCharge,
          turnBudget,
          balanceEvidence: {
            settlesTurnHolds: params.settlesTurnHolds ?? false,
            submittedHoldCount: holdIds.length,
            retriedDeduction,
            firstDeductionError,
            billingLedgerMessageId: deductResult.data?.messageId ?? null,
            ledgerReportedPartial: deductResult.data?.partialDeduction ?? null,
            billingBasis: params.upstreamCost?.billingBasis ?? "listed-price",
            upstreamCostUsd: params.upstreamCost?.upstreamCostUsd ?? null,
            fallbackCostUsd: params.upstreamCost?.fallbackCostUsd ?? null,
            cachedInputTokens: params.tokenUsage?.cachedInputTokens ?? null,
            cacheWriteTokens: params.tokenUsage?.cacheWriteTokens ?? null,
            providerRequestCount:
              params.providerJob?.providerJobIds?.length ??
              (params.providerJob?.providerJobId ? 1 : 0),
            providerRequestIds: (
              params.providerJob?.providerJobIds ??
              (params.providerJob?.providerJobId
                ? [params.providerJob.providerJobId]
                : [])
            )
              .filter((id) => /^[\w.:-]{1,128}$/.test(id))
              .slice(-4),
          },
          ...(turnBudget
            ? {
                chargeExceedsTurnBudget:
                  creditsDeductedBeforeCharge + params.amount >
                  turnBudget.startingCredits + 1e-9,
                // The capped debit took everything left, so whatever the turn
                // started with and neither this turn nor this charge used was
                // spent elsewhere while it ran (a parallel turn, a tool or
                // memory charge on the same wallet). 2026-11-27: 13 of 28.2
                // went to two other requests at the same second.
                spentElsewhereDuringTurn:
                  Math.round(
                    (turnBudget.startingCredits -
                      creditsDeductedBeforeCharge -
                      deducted) *
                      100,
                  ) / 100,
              }
            : {}),
        },
      );
    }
    w.totalCreditsDeducted += deducted;
    await guardTaskStep(w, params);
    return;
  }

  // The failed debit did not delete the holds it was to settle, and they
  // already left creditHoldIds (the loop's releaseAll no longer sees them):
  // free them now or they block the pool until they expire.
  await CreditRepository.releaseCreditHolds(holdIds, w.deps.logger);

  // Fail closed: an unbilled turn must not become a free loop. The output
  // already streamed cannot be recalled, so stop the stream before any
  // further billed step/tool and leave a full record for reconciliation.
  w.billingFailed = true;
  w.deps.logger.error(
    "[MessageDbWriter] Credit deduction failed after retry — stopping stream (fail closed)",
    {
      amount: params.amount,
      feature: params.feature,
      type: params.type,
      model: params.type === "model" ? params.model : (params.model ?? null),
      userId: params.user.isPublic ? null : params.user.id,
      leadId: params.user.leadId,
      threadId: w.lastThreadId,
      messageId: w.lastAssistantMessageId,
      totalCreditsDeductedSoFar: w.totalCreditsDeducted,
      firstDeductionError,
      error: deductResult.message,
      errorType: deductResult.errorType?.errorKey ?? null,
    },
  );
  w.onBillingFailed?.();
}
