/**
 * Local async execution — DETACH / WAKE_UP paths.
 *
 * Extracted from local.ts to keep local.ts free of DB/cron imports.
 * All methods here touch the DB (cronTasks, cronTaskExecutions, chatMessages).
 * The inline WAIT path stays in local.ts; task/call id minting is shared with
 * the remote path and owned by ./task-id.
 *
 * DETACH and WAKE_UP share ONE async flow; they differ only in what happens
 * after the tool finishes:
 *   DETACH  — no revival, no backfill; the dispatch message keeps { taskId }
 *             and the result lives in task execution history (await-task
 *             retrieves it). Completion still emits TASK_COMPLETED + reconciles
 *             thread state via TaskCompletion.handle's DETACH policy.
 *   WAKE_UP — revival fires with the result (deferred message + fresh AI turn
 *             via resume-stream).
 *
 * Everything else is identical: RUNNING task row, fire-and-forget goroutine
 * with a fresh AbortController (survives parent stream death), execution
 * history insert, and the atomic claim race against await-task upgrades.
 */

import "server-only";

import { and, eq, sql } from "drizzle-orm";

import { getEndpoint } from "@/generated/endpoints/endpoint";

import {
  AbortReason,
  StreamAbortError,
} from "../../agent/ai-stream/repository/core/constants";
import { getPreferredName } from "../../core/core-utils/path";
import type { ResponseType } from "../../core/route/response.schema";
import { success } from "../../core/route/response.schema";
import type { WidgetData } from "../../core/utils/json";
import { db } from "../../database";
import type {
  JwtPayloadType,
  JwtPrivatePayloadType,
} from "../../identity/auth/types";
import { CLI_BYPASS_USER_ID } from "../../platforms/cli/auth/cli-bypass-user";
import { Platform } from "../../platforms/platforms";
import { cronTaskExecutions, cronTasks } from "../../tasks/cron/db";
import type { CronTaskStatusDB } from "../../tasks/enum";
import {
  CronTaskPriority,
  CronTaskStatus,
  TaskCategory,
  TaskOutputMode,
} from "../../tasks/enum";
import { RunningTaskRegistry } from "../../tasks/watchdog/registry";
import {
  CallbackMode,
  type CallbackModeValue,
  DISPATCH_HINTS,
} from "../constants";
import type { RouteExecuteResponseOutput } from "../definition";
import { runWithAsyncTaskDeadline } from "./async-task-deadline";
import { TaskCompletion } from "./completion";
import { RouteExecutionExecutor } from "./core";
import { PendingCalls } from "./pending-calls";
import { generateTaskId } from "./task-id";
import type { RouteExecuteContext } from "./types";
import type { GoroutineResult } from "./types-dispatch";

/**
 * cronTasks.userId is a real FK into the users table. Two cases have no
 * corresponding row and must NOT be written as a real FK value:
 *   - public users (isPublic: true) have no `id` at all, only a `leadId`
 *   - the CLI/MCP bypass identity (createCliBypassUser()) is a synthetic
 *     JwtPrivatePayloadType whose id was never inserted into `users`
 * Task ownership already has a "no owner" representation (system-owned,
 * userId: null - see tasks/cron/db.ts's TaskOwner/SYSTEM_OWNER); both map to
 * that instead of a fabricated FK value (previously caused
 * cron_tasks_user_id_users_id_fk violations).
 */
function taskOwnerUserId(user: JwtPayloadType): string | undefined {
  if (user.isPublic || user.id === CLI_BYPASS_USER_ID) {
    return undefined;
  }
  return user.id;
}

export class LocalExecutionAsync {
  /**
   * Local async execution (DETACH / WAKE_UP): RUNNING task row + fire-and-forget
   * goroutine, returns { taskId } to the AI immediately.
   */
  static async executeAsync(params: {
    ctx: RouteExecuteContext;
    input: Record<string, WidgetData> | undefined;
    mode: typeof CallbackMode.DETACH | typeof CallbackMode.WAKE_UP;
  }): Promise<ResponseType<RouteExecuteResponseOutput>> {
    const { ctx, input, mode } = params;
    const { toolName, user, logger, toolExecutionContext } = ctx;
    const isWakeUp = mode === CallbackMode.WAKE_UP;

    // Receiver side of a remote dispatch: the requester's callId IS the task
    // identity on this instance too — one ID names the work everywhere, so
    // await-task targeted at either side resolves the same task.
    const taskId =
      toolExecutionContext.remoteDispatchCallId ??
      generateTaskId(isWakeUp ? "local-wu" : "local-bg", {
        toolCallId: toolExecutionContext.callerToolCallId,
        toolExecutionContext: toolExecutionContext,
      });

    const effectiveThreadId = toolExecutionContext.threadId;

    // Resolve the tool message ID for this specific parallel tool call.
    // Priority: (1) pendingToolMessages map (set by tools-loader before execute())
    //           (2) currentToolMessageId (set by stream-part-handler, may lag)
    //           (3) DB lookup by toolCallId (authoritative fallback for races)
    //           (4) aiMessageId (last resort)
    const pendingEntry = toolExecutionContext.callerToolCallId
      ? toolExecutionContext.pendingToolMessages?.get(
          toolExecutionContext.callerToolCallId,
        )
      : undefined;

    let resolvedToolMessageId: string | undefined =
      pendingEntry?.messageId ?? toolExecutionContext.currentToolMessageId;
    let resolvedLeafMessageId: string | null =
      pendingEntry?.toolCallData?.parentId ??
      toolExecutionContext.leafMessageId ??
      null;

    if (
      !resolvedToolMessageId &&
      toolExecutionContext.callerToolCallId &&
      effectiveThreadId
    ) {
      const row = await LocalExecutionAsync.resolveToolMessageFromDb({
        callerToolCallId: toolExecutionContext.callerToolCallId,
        threadId: effectiveThreadId,
      });
      if (row) {
        resolvedToolMessageId = row.id;
        resolvedLeafMessageId = resolvedLeafMessageId ?? row.parentId;
      }
    }

    const effectiveToolMessageId =
      resolvedToolMessageId ?? toolExecutionContext.aiMessageId;
    const effectiveLeafMessageId = resolvedLeafMessageId;

    logger.debug("[RouteExecute] Creating local async task (RUNNING)", {
      toolName,
      taskId,
      mode,
      effectiveThreadId,
      effectiveToolMessageId,
    });

    // Fixture runs start the goroutine at the dispatching turn's end so its
    // external calls never race that turn for the replay ordinal. Captured
    // here, while the turn still holds its claim (testing/fixture-wakeup.ts).
    const fixtureTurnGate = await (
      await import("../../agent/ai-stream/testing/fixture-wakeup")
    ).captureFixtureTurnGate({
      threadId: effectiveThreadId,
      parentThreadId: toolExecutionContext.parentThreadId,
    });

    // RUNNING from creation: the goroutine below is already executing.
    // Streams and await-task discover in-flight work by this status.
    await LocalExecutionAsync.createLocalTask({
      taskId,
      toolName,
      callbackMode: mode,
      input,
      userId: taskOwnerUserId(user),
    });

    // Fire-and-forget goroutine — returns { taskId } to the AI immediately.
    void (async (): Promise<void> => {
      const startedAt = new Date();

      // selfEscalated: tools that call escalateToTask() self-manage revival via
      // complete-task. When set, skip all completion handling here.
      let selfEscalated = false;
      type EscalateOpts = Parameters<
        NonNullable<typeof toolExecutionContext.escalateToTask>
      >[0];
      type EscalateResult = ReturnType<
        NonNullable<typeof toolExecutionContext.escalateToTask>
      >;
      const wrappedEscalateToTask = toolExecutionContext.escalateToTask
        ? async (opts?: EscalateOpts): EscalateResult => {
            selfEscalated = true;
            return toolExecutionContext.escalateToTask!(opts);
          }
        : undefined;

      // Fresh AbortController: the goroutine survives parent stream death for
      // BOTH modes (the parent's signal fires when its stream ends; background
      // work is independent of the dispatching turn).
      const goroutineAbortController = new AbortController();
      const goroutinetoolExecutionContext: typeof toolExecutionContext = {
        ...toolExecutionContext,
        // Reset per-call fields — the goroutine is independent of the parent stream.
        currentToolMessageId: undefined,
        callerToolCallId: undefined,
        callerCallbackMode: mode,
        pendingToolMessages: undefined,
        duplicateToolCallKeys: undefined,
        executeClaimCount: undefined,
        pendingTimeoutMs: undefined,
        waitingForRemoteResult: undefined,
        onEscalatedTaskCancel: undefined,
        cancelPendingStreamTimer: undefined,
        abortSignal: goroutineAbortController.signal,
        // Budget guard + watchdog attribute every billed step to this task.
        cronTaskId: taskId,
        escalateToTask: wrappedEscalateToTask,
        // Per-dispatch identity/hook — must NOT leak into tools this goroutine
        // itself dispatches (a nested async dispatch would reuse the callId as
        // its task PK and double-fire the settled relay).
        remoteDispatchCallId: undefined,
        onAsyncTaskSettled: undefined,
      };

      let finalResult: Record<string, WidgetData> | null = null;
      let finalStatus: (typeof CronTaskStatusDB)[number] =
        CronTaskStatus.FAILED;
      let errorMessage: string | null = null;
      let deliverOutcome = true;
      let timedOutAt: Date | undefined;

      // The task watchdog / an admin cancels a runaway goroutine through this.
      RunningTaskRegistry.register(
        taskId,
        goroutineAbortController,
        `tool:${toolName}`,
      );

      try {
        await fixtureTurnGate(goroutineAbortController.signal);
        const executed = await LocalExecutionAsync.executeInGoroutine({
          ctx,
          input,
          taskId,
          startedAt,
          goroutinetoolExecutionContext,
          triggeredBy: isWakeUp ? "wakeup" : "detach",
        });
        finalResult = executed.finalResult;
        finalStatus = executed.finalStatus;
        errorMessage = executed.errorMessage;
        timedOutAt = executed.timedOut ? executed.completedAt : undefined;

        // Interactive terminal session (claude-code & co) launched for a remote
        // requester: the handler returned at LAUNCH, the real outcome arrives when
        // the session calls complete-task (which already ran the local revival
        // tail). Park until that lands, then relay the real result.
        if (
          toolExecutionContext.onAsyncTaskSettled &&
          executed.finalStatus === CronTaskStatus.COMPLETED &&
          executed.finalResult?.["terminalPending"] === true
        ) {
          selfEscalated = true;
          const session =
            await LocalExecutionAsync.awaitTerminalSession(taskId);
          finalResult = session.output;
          finalStatus = session.status;
          errorMessage = session.errorMessage;
        }

        logger.debug("[RouteExecute] Async task finished", {
          taskId,
          toolName,
          mode,
          finalStatus,
          durationMs: Date.now() - startedAt.getTime(),
        });
      } catch (err) {
        errorMessage = err instanceof Error ? err.message : String(err);
        finalResult = TaskCompletion.failedOutputFromMessage(errorMessage);
        logger.error("[RouteExecute] Async task execution failed", {
          taskId,
          toolName,
          mode,
          error: errorMessage,
        });
      } finally {
        const cancelReason = RunningTaskRegistry.unregister(
          taskId,
          goroutineAbortController,
        );
        if (cancelReason !== null) {
          // Stopped on purpose: report it as the failure it is so the parked
          // revival / await-task waiter still gets a terminal result.
          finalStatus = CronTaskStatus.FAILED;
          errorMessage = cancelReason;
          finalResult = TaskCompletion.failedOutputFromMessage(cancelReason);
        }
        if (selfEscalated) {
          if (timedOutAt) {
            // The escalation owns terminal reporting. Keep the local
            // handler's history without claiming the task from it.
            await LocalExecutionAsync.insertExecutionHistory({
              taskId,
              toolName,
              startedAt,
              completedAt: timedOutAt,
              finalStatus,
              finalResult,
              triggeredBy: isWakeUp ? "wakeup" : "detach",
              logger,
            });
          }
          logger.debug(
            "[RouteExecute] Tool self-escalated - skipping completion handling",
            { taskId, toolName, mode },
          );
        } else {
          try {
            if (timedOutAt) {
              deliverOutcome = false;
              const claimed = await LocalExecutionAsync.claimTaskDeadline({
                taskId,
                toolName,
                startedAt,
                completedAt: timedOutAt,
                finalStatus,
                finalResult,
                triggeredBy: isWakeUp ? "wakeup" : "detach",
              });
              // An explicit cancellation can settle the row before the
              // deadline claim and still rely on this worker's delivery.
              deliverOutcome = claimed || cancelReason !== null;
            } else {
              await LocalExecutionAsync.markTaskCompleted(taskId);
            }

            // If await-task parked a revival (WAIT/WAKE_UP), merge the result into
            // the parked task's taskInput and enable+fire it.
            const revived =
              deliverOutcome &&
              (await TaskCompletion.enableAndFireParkedResumeTask({
                taskId,
                status:
                  finalStatus === CronTaskStatus.COMPLETED
                    ? "completed"
                    : "failed",
                output: finalResult,
                locale: ctx.locale,
                logger,
                abortSignal: goroutineAbortController.signal,
              }));

            // For DETACH (no parked revival) or wakeUp dispatched by this goroutine
            // directly (no await-task waiter), still fire TaskCompletion.handle for
            // TASK_COMPLETED emit and thread reconcile.
            if (
              deliverOutcome &&
              !revived &&
              effectiveToolMessageId &&
              effectiveThreadId &&
              !user.isPublic
            ) {
              const ownerUser: JwtPrivatePayloadType = user;
              await TaskCompletion.handle({
                toolMessageId: effectiveToolMessageId,
                threadId: effectiveThreadId,
                callbackMode: mode,
                status: finalStatus,
                output: finalResult,
                taskId,
                modelId: null,
                skillId: toolExecutionContext.skillId ?? null,
                favoriteId: toolExecutionContext.favoriteId ?? null,
                leafMessageId: effectiveLeafMessageId,
                subAgentDepth: toolExecutionContext.subAgentDepth ?? 0,
                ownerUser,
                logger,
                directResumeLocale: ctx.locale,
                abortSignal: goroutineAbortController.signal,
              });
            }
          } catch (completionErr) {
            logger.error("[RouteExecute] Async task completion failed", {
              taskId,
              mode,
              error:
                completionErr instanceof Error
                  ? completionErr.message
                  : String(completionErr),
            });
          }
        }

        // Wake in-process await-task waiters (event-driven — no DB polling).
        // The task row is terminal and the execution result persisted by now.
        if (deliverOutcome) {
          PendingCalls.notifyTaskCompletion(taskId, finalStatus);
        }

        // Receiver side of a remote dispatch: relay the settled outcome back to
        // the requester (emits the tool-execute-result wire event). Fires for
        // self-escalated tools too — the requester still needs the result.
        if (deliverOutcome && toolExecutionContext.onAsyncTaskSettled) {
          await toolExecutionContext
            .onAsyncTaskSettled({
              taskId,
              status:
                finalStatus === CronTaskStatus.COMPLETED
                  ? "completed"
                  : "failed",
              output: finalResult,
              errorMessage,
            })
            .catch((settleErr: Error) => {
              logger.warn("[RouteExecute] onAsyncTaskSettled hook failed", {
                taskId,
                error: settleErr.message,
              });
            });
        }
      }
    })();

    // Return taskId immediately — the AI completes its current turn while the
    // task runs in the background. The hint steers the model per mode (see
    // DISPATCH_HINTS in ../constants.ts for why the wakeUp wording is load-bearing).
    return success({
      taskId,
      hint: isWakeUp ? DISPATCH_HINTS.wakeUp : DISPATCH_HINTS.detach,
    });
  }

  /**
   * Convert an ALREADY-RUNNING inline WAIT call to an async (DETACH / WAKE_UP)
   * task mid-flight — the reaction to a `detach` / `resume-when-done` control tool.
   *
   * The tool is already executing (execPromise). We must NOT re-execute it (that
   * would run the side effect twice). Instead: create the RUNNING task row, return
   * { taskId, hint } NOW so the turn ends, and in the background await the EXISTING
   * execPromise and run the same completion tail as executeAsync (revive for
   * wakeUp, reconcile-and-discard for detach). Behaviour is identical to having
   * dispatched the call in that mode from the start — the mid-flight tools mirror
   * the callback modes exactly.
   */
  static async convertInFlightToAsync(params: {
    ctx: RouteExecuteContext;
    mode: typeof CallbackMode.DETACH | typeof CallbackMode.WAKE_UP;
    input: Record<string, WidgetData> | undefined;
    execPromise: Promise<ResponseType<WidgetData>>;
    callId: string | undefined;
  }): Promise<ResponseType<RouteExecuteResponseOutput>> {
    const { ctx, mode, input, execPromise } = params;
    const { toolName, user, logger, toolExecutionContext } = ctx;
    const isWakeUp = mode === CallbackMode.WAKE_UP;

    const taskId =
      toolExecutionContext.remoteDispatchCallId ??
      generateTaskId(isWakeUp ? "local-wu" : "local-bg", {
        toolCallId: toolExecutionContext.callerToolCallId,
        toolExecutionContext,
      });

    const effectiveThreadId = toolExecutionContext.threadId;
    const pendingEntry = toolExecutionContext.callerToolCallId
      ? toolExecutionContext.pendingToolMessages?.get(
          toolExecutionContext.callerToolCallId,
        )
      : undefined;
    let resolvedToolMessageId: string | undefined =
      pendingEntry?.messageId ?? toolExecutionContext.currentToolMessageId;
    let resolvedLeafMessageId: string | null =
      pendingEntry?.toolCallData?.parentId ??
      toolExecutionContext.leafMessageId ??
      null;
    if (
      !resolvedToolMessageId &&
      toolExecutionContext.callerToolCallId &&
      effectiveThreadId
    ) {
      const row = await LocalExecutionAsync.resolveToolMessageFromDb({
        callerToolCallId: toolExecutionContext.callerToolCallId,
        threadId: effectiveThreadId,
      });
      if (row) {
        resolvedToolMessageId = row.id;
        resolvedLeafMessageId = resolvedLeafMessageId ?? row.parentId;
      }
    }
    const effectiveToolMessageId =
      resolvedToolMessageId ?? toolExecutionContext.aiMessageId;
    const effectiveLeafMessageId = resolvedLeafMessageId;

    await LocalExecutionAsync.createLocalTask({
      taskId,
      toolName,
      callbackMode: mode,
      input,
      userId: taskOwnerUserId(user),
    });

    // Background: await the EXISTING execution (no re-run), persist history, then
    // run the standard completion tail (revive for wakeUp, reconcile for detach).
    void (async (): Promise<void> => {
      const startedAt = new Date();
      const goroutineAbort = new AbortController();
      let finalResult: Record<string, WidgetData> | null = null;
      let finalStatus: (typeof CronTaskStatusDB)[number] =
        CronTaskStatus.FAILED;
      let errorMessage: string | null = null;

      try {
        const result = await execPromise;
        finalStatus = result.success
          ? CronTaskStatus.COMPLETED
          : CronTaskStatus.FAILED;
        errorMessage =
          !result.success && "message" in result
            ? String(result.message)
            : null;
        finalResult = result.success
          ? result.data !== undefined
            ? PendingCalls.toOutputObject(result.data)
            : null
          : TaskCompletion.failedOutput(result);
        await LocalExecutionAsync.insertExecutionHistory({
          taskId,
          toolName,
          startedAt,
          finalStatus,
          finalResult,
          triggeredBy: isWakeUp ? "wakeup" : "detach",
          logger,
        });
      } catch (err) {
        errorMessage = err instanceof Error ? err.message : String(err);
        finalResult = TaskCompletion.failedOutputFromMessage(errorMessage);
        logger.error("[RouteExecute] In-flight conversion execution failed", {
          taskId,
          toolName,
          mode,
          error: errorMessage,
        });
      } finally {
        try {
          await LocalExecutionAsync.markTaskCompleted(taskId);
          const revived = await TaskCompletion.enableAndFireParkedResumeTask({
            taskId,
            status:
              finalStatus === CronTaskStatus.COMPLETED ? "completed" : "failed",
            output: finalResult,
            locale: ctx.locale,
            logger,
            abortSignal: goroutineAbort.signal,
          });
          if (
            !revived &&
            effectiveToolMessageId &&
            effectiveThreadId &&
            !user.isPublic
          ) {
            const ownerUser: JwtPrivatePayloadType = user;
            await TaskCompletion.handle({
              toolMessageId: effectiveToolMessageId,
              threadId: effectiveThreadId,
              callbackMode: mode,
              status: finalStatus,
              output: finalResult,
              taskId,
              modelId: null,
              skillId: toolExecutionContext.skillId ?? null,
              favoriteId: toolExecutionContext.favoriteId ?? null,
              leafMessageId: effectiveLeafMessageId,
              subAgentDepth: toolExecutionContext.subAgentDepth ?? 0,
              ownerUser,
              logger,
              directResumeLocale: ctx.locale,
              abortSignal: goroutineAbort.signal,
            });
          }
        } catch (completionErr) {
          logger.error(
            "[RouteExecute] In-flight conversion completion failed",
            {
              taskId,
              mode,
              error:
                completionErr instanceof Error
                  ? completionErr.message
                  : String(completionErr),
            },
          );
        }
        PendingCalls.notifyTaskCompletion(taskId, finalStatus);
      }
    })();

    // Flip the ORIGINAL tool message to PENDING in the UI: patch its callbackMode
    // to the new mode + a { taskId, status: pending } result, then emit the regular
    // definition-driven `tool-result-updated` event. The message renders as pending
    // (tool-parts keys pending off callbackMode detach/wakeUp) and is updated to its
    // final state by TaskCompletion.handle's own event when the work completes.
    if (effectiveToolMessageId && effectiveThreadId && !user.isPublic) {
      await LocalExecutionAsync.emitConvertedPending({
        toolMessageId: effectiveToolMessageId,
        threadId: effectiveThreadId,
        mode,
        taskId,
        user,
        logger,
      });
    }

    logger.debug("[RouteExecute] Converted in-flight call to async", {
      toolName,
      taskId,
      mode,
    });
    return success({
      taskId,
      hint: isWakeUp ? DISPATCH_HINTS.wakeUp : DISPATCH_HINTS.detach,
    });
  }

  /* ── Internals ──────────────────────────────────────────────────────────── */

  /**
   * Patch a tool message to the PENDING state after a mid-flight conversion and
   * emit `tool-result-updated`. Sets callbackMode to the new async mode so the UI
   * renders it as pending; the completion path later emits the final result.
   */
  private static async emitConvertedPending(params: {
    toolMessageId: string;
    threadId: string;
    mode: typeof CallbackMode.DETACH | typeof CallbackMode.WAKE_UP;
    taskId: string;
    user: JwtPrivatePayloadType;
    logger: RouteExecuteContext["logger"];
  }): Promise<void> {
    const { toolMessageId, threadId, mode, taskId, user, logger } = params;
    const { chatMessages, chatThreads } = await import("../../agent/chat/db");
    const [msg] = await db
      .select({ metadata: chatMessages.metadata })
      .from(chatMessages)
      .where(eq(chatMessages.id, toolMessageId))
      .limit(1);
    if (!msg?.metadata?.toolCall) {
      return;
    }
    const patchedToolCall = {
      ...msg.metadata.toolCall,
      callbackMode: mode,
      result: { taskId, status: "status.pending" },
    };
    await db
      .update(chatMessages)
      .set({
        metadata: { ...msg.metadata, toolCall: patchedToolCall },
        updatedAt: new Date(),
      })
      .where(eq(chatMessages.id, toolMessageId));

    const [threadRow] = await db
      .select({ rootFolderId: chatThreads.rootFolderId })
      .from(chatThreads)
      .where(eq(chatThreads.id, threadId))
      .limit(1);
    if (!threadRow?.rootFolderId) {
      return;
    }
    const { createMessagesEmitter } =
      await import("../../agent/chat/threads/[threadId]/messages/emitter");
    createMessagesEmitter(logger, user, {
      threadId,
      rootFolderId: threadRow.rootFolderId,
    })("tool-result-updated", {
      responseData: {
        messages: [
          { id: toolMessageId, metadata: { toolCall: patchedToolCall } },
        ],
      },
    });
  }

  /**
   * Execute the tool inside a goroutine-local toolExecutionContext.
   * Returns the raw execution result for the caller to handle revival.
   */
  private static async executeInGoroutine(params: {
    ctx: RouteExecuteContext;
    input: Record<string, WidgetData> | undefined;
    taskId: string;
    startedAt: Date;
    goroutinetoolExecutionContext: RouteExecuteContext["toolExecutionContext"];
    triggeredBy: string;
  }): Promise<GoroutineResult> {
    const {
      ctx,
      input,
      taskId,
      startedAt,
      goroutinetoolExecutionContext,
      triggeredBy,
    } = params;
    const { toolName, logger } = ctx;

    // Keep the background backstop for ordinary handlers. Endpoints that
    // explicitly disable the handler deadline can outlive it while the task
    // still receives watchdog and operator cancellation through its signal.
    const GOROUTINE_MAX_DURATION_MS = 300_000;
    const definition = await getEndpoint(getPreferredName(toolName.trim()));
    const maxMs = definition?.timeoutMs === 0 ? 0 : GOROUTINE_MAX_DURATION_MS;
    const timeoutMessage = `Background task exceeded ${String(GOROUTINE_MAX_DURATION_MS)}ms`;
    const execution = await runWithAsyncTaskDeadline(
      (abortSignal) =>
        RouteExecutionExecutor.executeGenericHandler<
          Record<string, WidgetData>
        >({
          toolName,
          data: input ?? {},
          user: ctx.user,
          locale: ctx.locale,
          logger,
          platform: Platform.MCP,
          cronTaskId: taskId,
          toolExecutionContext: {
            ...goroutinetoolExecutionContext,
            abortSignal,
          },
        }),
      goroutinetoolExecutionContext.abortSignal,
      maxMs,
      // A task deadline stops the child run. STREAM_TIMEOUT parks an AI turn
      // for its own wake-up work, which would allow a failed task to continue.
      new StreamAbortError(AbortReason.TASK_WATCHDOG),
    );
    if (execution.timedOut) {
      logger.error(
        "[RouteExecute] Async task exceeded max duration - marking FAILED",
        { taskId, toolName, maxMs: GOROUTINE_MAX_DURATION_MS },
      );
      const timedOutAt = new Date();
      const timeoutResult =
        TaskCompletion.failedOutputFromMessage(timeoutMessage);
      return {
        finalStatus: CronTaskStatus.FAILED,
        finalResult: timeoutResult,
        errorMessage: timeoutMessage,
        completedAt: timedOutAt,
        timedOut: true,
      };
    }
    const { result } = execution;

    const completedAt = new Date();
    const finalStatus: (typeof CronTaskStatusDB)[number] = result.success
      ? CronTaskStatus.COMPLETED
      : CronTaskStatus.FAILED;
    const errorMessage =
      !result.success && "message" in result ? String(result.message) : null;
    const finalResult = result.success
      ? (result.data ?? null)
      : TaskCompletion.failedOutput(result);

    await LocalExecutionAsync.insertExecutionHistory({
      taskId,
      toolName,
      startedAt,
      completedAt,
      finalStatus,
      finalResult,
      triggeredBy,
      logger,
    });

    return { finalStatus, finalResult, errorMessage, completedAt };
  }

  /**
   * Append a cron_task_executions history row. Shared by the goroutine path
   * (executeInGoroutine) and the mid-flight conversion (convertInFlightToAsync).
   * Append-only: the timestamp tail keeps executionId unique when a deterministic
   * (fixture-mode) taskId re-runs. Non-fatal on failure — the parent cron_tasks
   * row may have been deleted (test teardown).
   */
  private static async insertExecutionHistory(params: {
    taskId: string;
    toolName: string;
    startedAt: Date;
    completedAt?: Date;
    finalStatus: (typeof CronTaskStatusDB)[number];
    finalResult: Record<string, WidgetData> | null;
    triggeredBy: string;
    logger: RouteExecuteContext["logger"];
  }): Promise<void> {
    try {
      await db
        .insert(cronTaskExecutions)
        .values(LocalExecutionAsync.executionHistoryRow(params));
    } catch (execInsertErr) {
      params.logger.warn(
        "[execute-tool] Failed to insert execution history (parent deleted?)",
        {
          taskId: params.taskId,
          error:
            execInsertErr instanceof Error
              ? execInsertErr.message
              : String(execInsertErr),
        },
      );
    }
  }

  private static executionHistoryRow(params: {
    taskId: string;
    toolName: string;
    startedAt: Date;
    completedAt?: Date;
    finalStatus: (typeof CronTaskStatusDB)[number];
    finalResult: Record<string, WidgetData> | null;
    triggeredBy: string;
  }): typeof cronTaskExecutions.$inferInsert {
    const {
      taskId,
      toolName,
      startedAt,
      finalStatus,
      finalResult,
      triggeredBy,
    } = params;
    const completedAt = params.completedAt ?? new Date();
    return {
      taskId,
      taskName: toolName,
      executionId: `${triggeredBy}-${taskId}-${startedAt.getTime()}`,
      status: finalStatus,
      priority: CronTaskPriority.HIGH,
      startedAt,
      completedAt,
      durationMs: completedAt.getTime() - startedAt.getTime(),
      result: finalResult ?? undefined,
      triggeredBy,
      config: {},
    };
  }

  /** Claim the deadline and its history together against a terminal report. */
  private static async claimTaskDeadline(
    params: Parameters<typeof LocalExecutionAsync.executionHistoryRow>[0] & {
      completedAt: Date;
    },
  ): Promise<boolean> {
    return await db.transaction(async (tx) => {
      const [claimed] = await tx
        .update(cronTasks)
        .set({
          lastExecutionStatus: params.finalStatus,
          lastExecutedAt: params.completedAt,
          updatedAt: params.completedAt,
        })
        .where(
          and(
            eq(cronTasks.id, params.taskId),
            eq(cronTasks.lastExecutionStatus, CronTaskStatus.RUNNING),
          ),
        )
        .returning({ id: cronTasks.id });
      if (!claimed) {
        return false;
      }
      await tx
        .insert(cronTaskExecutions)
        .values(LocalExecutionAsync.executionHistoryRow(params));
      return true;
    });
  }

  /**
   * Wait for an interactive terminal session to report through complete-task:
   * the task row leaves RUNNING and the report's execution record carries the
   * output. Polls the DB because complete-task lands in a different process
   * than the one holding the remote-dispatch relay hook. No deadline — an
   * interactive session may take arbitrarily long; a deleted task row ends it.
   */
  private static async awaitTerminalSession(taskId: string): Promise<{
    status: (typeof CronTaskStatusDB)[number];
    output: Record<string, WidgetData> | null;
    errorMessage: string | null;
  }> {
    const POLL_MS = 2000;
    while (true) {
      await new Promise((resolve) => {
        setTimeout(resolve, POLL_MS);
      });
      const [task] = await db
        .select({ status: cronTasks.lastExecutionStatus })
        .from(cronTasks)
        .where(eq(cronTasks.id, taskId))
        .limit(1);
      if (!task) {
        return {
          status: CronTaskStatus.CANCELLED,
          output: null,
          errorMessage: "Interactive session task was deleted",
        };
      }
      if (
        task.status === null ||
        task.status === CronTaskStatus.RUNNING ||
        task.status === CronTaskStatus.PENDING
      ) {
        continue;
      }
      const [report] = await db
        .select({ result: cronTaskExecutions.result })
        .from(cronTaskExecutions)
        .where(
          and(
            eq(cronTaskExecutions.taskId, taskId),
            eq(cronTaskExecutions.triggeredBy, "remote"),
          ),
        )
        .orderBy(sql`${cronTaskExecutions.completedAt} desc`)
        .limit(1);
      const output =
        report?.result && typeof report.result === "object"
          ? PendingCalls.toOutputObject(report.result)
          : null;
      return {
        status: task.status,
        output,
        errorMessage:
          task.status === CronTaskStatus.COMPLETED
            ? null
            : `Interactive session ended with status ${task.status}`,
      };
    }
  }

  private static async markTaskCompleted(taskId: string): Promise<void> {
    await db
      .update(cronTasks)
      .set({
        lastExecutionStatus: CronTaskStatus.COMPLETED,
        lastExecutedAt: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(cronTasks.id, taskId));
  }

  /**
   * DB fallback: resolve toolMessageId + leafMessageId from the chatMessages table
   * when the in-memory pendingToolMessages lookup missed (race with stream-part-handler).
   */
  private static async resolveToolMessageFromDb(params: {
    callerToolCallId: string;
    threadId: string;
  }): Promise<{ id: string; parentId: string | null } | null> {
    const { callerToolCallId, threadId } = params;
    const { chatMessages } = await import("../../agent/chat/db");
    const [row] = await db
      .select({ id: chatMessages.id, parentId: chatMessages.parentId })
      .from(chatMessages)
      .where(
        and(
          eq(chatMessages.threadId, threadId),
          sql`(${chatMessages.metadata}->'toolCall'->>'toolCallId') = ${callerToolCallId}`,
        ),
      )
      .orderBy(sql`${chatMessages.createdAt} DESC`)
      .limit(1);
    return row ?? null;
  }

  /**
   * Insert a cronTasks row for a local DETACH or WAKE_UP task. The mode only
   * changes the fields that depend on it (displayName, wakeUpModelId, tags).
   */
  private static async createLocalTask(params: {
    taskId: string;
    toolName: string;
    callbackMode: CallbackModeValue; // DETACH or WAKE_UP
    input: Record<string, WidgetData> | undefined;
    userId: string | undefined;
  }): Promise<void> {
    const { taskId, toolName, callbackMode, input, userId } = params;

    const isWakeUp = callbackMode === CallbackMode.WAKE_UP;

    // Idempotent on the primary key. Task ids are DETERMINISTIC under fixture mode
    // (derived from the AI SDK toolCallId, no random tail) so the SAME id recurs on
    // every replay of a given AI turn — a fresh dispatch must REUSE the existing row
    // (reset to RUNNING) rather than 23505-duplicate-key on the prior run's terminal
    // row. In production the id carries a random tail, so this conflict path is only
    // ever hit by an exact retry of the same dispatch, where overwrite is also correct.
    await db
      .insert(cronTasks)
      .values({
        id: taskId,
        shortId: taskId,
        routeId: toolName,
        displayName: isWakeUp
          ? `WakeUp: ${toolName}`
          : `Background: ${toolName}`,
        category: TaskCategory.SYSTEM,
        schedule: "* * * * *",
        priority: CronTaskPriority.HIGH,
        enabled: false,
        runOnce: true,
        lastExecutionStatus: CronTaskStatus.RUNNING,
        runStartedAt: new Date(),
        taskInput: input ?? {},
        outputMode: TaskOutputMode.STORE_ONLY,
        notificationTargets: [],
        tags: [isWakeUp ? "wakeup" : "detach", "local"],
        userId,
      })
      .onConflictDoUpdate({
        target: cronTasks.id,
        set: {
          routeId: toolName,
          lastExecutionStatus: CronTaskStatus.RUNNING,
          runStartedAt: new Date(),
          enabled: false,
          taskInput: input ?? {},
          userId,
          updatedAt: new Date(),
        },
      });
  }
}
