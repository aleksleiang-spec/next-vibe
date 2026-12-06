/**
 * Non-local orchestration seam.
 *
 * WHAT THIS IS
 * Everything execute-tool does BEYOND "run the handler here, now, inline":
 *   - remote dispatch (instanceId → another instance, via remote-connection transports)
 *   - the model cascade needed by remote/WAKE_UP (via ./completion)
 *   - APPROVE (confirmation placeholder; the real result arrives via resume-stream)
 *   - DETACH / WAKE_UP (task rows + fire-and-forget, via ./local-async)
 *
 * WHY IT IS ONE FILE
 * These four branches are the ONLY reason the execute-tool entry graph reaches the
 * task system (tasks/cron), remote-connection, realtime signalling and the agent
 * chat DB. The plain local WAIT path — the common case for CLI and MCP — needs
 * none of it.
 *
 * Keeping them behind a single seam means a deployment that only ever runs tools
 * LOCALLY (CLI + MCP, no task system, no remote instances) swaps ONE import in
 * ./index.ts for ./orchestration-local and drops this file plus remote.ts,
 * completion.ts and local-async.ts — without touching the executor itself.
 *
 * CONTRACT: return a ResponseType to short-circuit; return null to fall through
 * to the local WAIT path. `resolvedModelId` is threaded back because ./index.ts
 * builds the shared ctx from it.
 */

import "server-only";

import type { ChatModelId } from "../../agent/ai-stream/models";
import type { ResponseType } from "../../core/route/response.schema";
import { success } from "../../core/route/response.schema";
import type { WidgetData } from "../../core/utils/json";
import type { JwtPayloadType } from "../../identity/auth/types";
import type { EndpointLogger } from "../../logger/types";
import type { CallbackModeValue } from "../constants";
import { CallbackMode } from "../constants";
import type {
  RouteExecuteRequestOutput,
  RouteExecuteResponseOutput,
} from "../definition";
import type { RouteExecuteDispatchContext } from "./types-dispatch";

/**
 * Resolve the active chat model from the favorite/skill cascade — LAZY:
 * only remote dispatch (media-model + capability context) and WAKE_UP
 * (wakeUpModelId for revival routing) need it. Plain local WAIT/endLoop/
 * detach/approve must not pay the dynamic imports + DB lookups per call.
 */
export async function resolveModelIdIfNeeded(params: {
  instanceId: string | undefined;
  callbackMode: CallbackModeValue | null;
  user: JwtPayloadType;
  toolExecutionContext: RouteExecuteDispatchContext["toolExecutionContext"];
}): Promise<ChatModelId | null> {
  const needsCascade =
    Boolean(params.instanceId && !params.user.isPublic) ||
    params.callbackMode === CallbackMode.WAKE_UP;
  if (!needsCascade) {
    return null;
  }
  return await import("./completion").then((m) =>
    m.TaskCompletion.resolveStreamModelId(
      params.toolExecutionContext,
      params.user,
    ),
  );
}

/**
 * Run the non-local branches. Returns a response to short-circuit, or null when
 * the call is a plain local WAIT and ./index.ts should execute it inline.
 */
export async function orchestrateNonLocal(params: {
  ctx: RouteExecuteDispatchContext;
  data: RouteExecuteRequestOutput;
  input: Record<string, WidgetData>;
  instanceId: string | undefined;
  callbackMode: CallbackModeValue | null;
  user: JwtPayloadType;
  logger: EndpointLogger;
  toolName: string;
}): Promise<ResponseType<RouteExecuteResponseOutput> | null> {
  const { ctx, data, input, instanceId, callbackMode, user, logger, toolName } =
    params;

  if (instanceId && !user.isPublic) {
    const { RemoteDispatch } = await import("./remote");
    const remoteResult = await RemoteDispatch.dispatch({
      ctx,
      data,
      input,
      instanceId,
    });
    if (remoteResult.kind === "return") {
      return remoteResult.value;
    }
  }

  // APPROVE: validate target input before parking so a broken call (e.g.
  // wrong field type on a wrapped tool) returns VALIDATION_ERROR to the model
  // now instead of failing after the user approves the confirmation dialog.
  // Valid calls return the waiting_for_confirmation placeholder, which
  // onToolResult promotes to waitingForConfirmation=true + finish-step abort.
  if (callbackMode === CallbackMode.APPROVE) {
    const { validateBeforeConfirmation } = await import("./confirm-validate");
    const invalid = await validateBeforeConfirmation({ ctx, input });
    if (invalid) {
      logger.debug(
        "[RouteExecute] APPROVE call failed validation - not parked for confirmation",
        { toolName },
      );
      return invalid;
    }
    logger.debug(
      "[RouteExecute] APPROVE mode - returning placeholder (stream aborts at finish-step)",
      { toolName },
    );
    return success({
      result: { status: "waiting_for_confirmation", toolName },
    });
  }

  // Local async (DETACH / WAKE_UP): RUNNING task row + fire-and-forget
  // goroutine, returns { taskId } to the AI immediately. One shared flow —
  // the modes differ only in the completion policy (detach: no revival,
  // no backfill; wakeUp: revival with deferred result). See ./local-async.ts.
  if (
    callbackMode === CallbackMode.DETACH ||
    callbackMode === CallbackMode.WAKE_UP
  ) {
    const { LocalExecutionAsync } = await import("./local-async");
    return await LocalExecutionAsync.executeAsync({
      ctx,
      input,
      mode: callbackMode,
    });
  }

  return null;
}
