/**
 * Tool-call / tool-result / tool-error part handlers for the StreamLoop.
 */

import "server-only";

import { createHash } from "node:crypto";

import { getErrorMessage } from "@ai-sdk/provider";
import type { JSONValue } from "ai";
import { errorResponseSchema } from "next-vibe/core/route/error-response.schema";
import {
  type ErrorResponseType,
  ErrorResponseTypes,
  fail,
} from "next-vibe/core/route/response.schema";
import type { WidgetData } from "next-vibe/core/utils/json";
import { parseError } from "next-vibe/core/utils/parse-error";
import {
  CallbackMode,
  EXECUTE_TOOL_ALIAS,
} from "next-vibe/execute-tool/constants";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import { httpFailureSource } from "next-vibe/logger/security-event";
import {
  EXECUTE_TOOL_ENVELOPE_HINT,
  loggedToolName,
  safeToolIssues,
  toolArgsForLog,
} from "next-vibe/platforms/ai/tool-arguments";
import { Platform } from "next-vibe/platforms/platforms";

import { getEndpoint } from "@/generated/endpoints/endpoint";

import type { ToolCall } from "../../../chat/db";
import {
  isStorageUrl,
  mediaUrlSchema,
} from "../../../chat/storage/storage-url";
import { DESCRIBE_IMAGE_ALIAS } from "../../../describe-image/constants";
import { IMAGE_GEN_ALIAS } from "../../../image-generation/constants";
import { ApiProvider } from "../../../models/models";
import { parseNativeToolName } from "../../providers/native-agent/tool-name";
import { takeToolCallWireEvidence } from "../../providers/shared/tool-call-delta-buffer";
import type { PendingToolData } from "../core/stream";
import {
  isSdkToolValidationMessage,
  toolValidationReceipt,
} from "../core/tool-validation-delivery";
import { modelFamily } from "../handlers/vision-fallback";
import { resolveToolParentId } from "./chain-tip";
import {
  describeExecuteToolInputEncoding,
  describeExecuteToolValidationStage,
  describeNestedExecuteToolArgs,
  describeToolArgShape,
  modelDispatchControls,
  normalizeExecuteToolArgs,
} from "./execute-tool-args";
import {
  endLoopNeedsAnswerStep,
  isThreadRenameCall,
  isValidToolResult,
  sortObjectKeys,
} from "./helpers";
import type { StreamLoopState } from "./state";

function isPlainRecord(
  v: WidgetData | undefined,
): v is { [key: string]: WidgetData } {
  return (
    typeof v === "object" &&
    v !== null &&
    !Array.isArray(v) &&
    !(v instanceof Date)
  );
}

/**
 * Run the TARGET tool's `requestDefaults` on the args the AI emitted and fold the
 * server-authoritative fields it resolves (e.g. a media-gen `model` from the
 * favorite/skill cascade) back into the recorded args — so the tool message shows
 * what actually ran, not just the AI's partial input. For `execute-tool` the
 * target is the WRAPPED tool and its input is nested under `input`. Never fatal:
 * a resolver hiccup just leaves the recorded args as the AI sent them.
 */
async function enrichToolArgsWithRequestDefaults(
  outerToolName: string,
  toolCallArgs: WidgetData,
  state: StreamLoopState,
  logger: StreamLoopState["p"]["logger"],
): Promise<WidgetData> {
  if (!isPlainRecord(toolCallArgs)) {
    return toolCallArgs;
  }
  const isExecuteWrapper = outerToolName === "execute-tool";
  const targetToolName = isExecuteWrapper
    ? typeof toolCallArgs["toolName"] === "string"
      ? toolCallArgs["toolName"]
      : null
    : outerToolName;
  const targetInput = isExecuteWrapper ? toolCallArgs["input"] : toolCallArgs;
  if (!targetToolName || !isPlainRecord(targetInput)) {
    return toolCallArgs;
  }
  try {
    const { getRouteHandler } = await import("@/generated/routes/handlers");
    const handler = await getRouteHandler(targetToolName).catch(() => null);
    if (!handler?.requestDefaults) {
      return toolCallArgs;
    }
    const patch = await handler.requestDefaults(
      {
        user: state.p.user,
        locale: state.p.locale,
        platform: Platform.AI,
        toolExecutionContext: state.p.toolExecutionContext,
      },
      { requestData: targetInput, urlPathParams: {} },
    );
    if (!patch || Object.keys(patch).length === 0) {
      return toolCallArgs;
    }
    const enrichedInput: { [key: string]: WidgetData } = {
      ...targetInput,
      ...(patch as { [key: string]: WidgetData }),
    };
    return isExecuteWrapper
      ? { ...toolCallArgs, input: enrichedInput }
      : enrichedInput;
  } catch (err) {
    logger.warn("[AI Stream] requestDefaults enrich failed (non-fatal)", {
      targetToolName,
      error: err instanceof Error ? err.message : String(err),
    });
    return toolCallArgs;
  }
}

/**
 * Locale-independent class of a rejected tool call, from the raw arguments.
 * The localized validation text lives in the turn evidence, so one class is
 * one error_logs row instead of one per UI language and argument variant
 * (2026-11-27: 47 rows for a handful of classes).
 */
function validationIssueKind(toolName: string, raw: WidgetData): string {
  if (!isPlainRecord(raw)) {
    return "arguments-not-object";
  }
  if (toolName !== EXECUTE_TOOL_ALIAS) {
    return Object.keys(raw).length === 0
      ? "arguments-empty"
      : "arguments-rejected";
  }
  const normalized = normalizeExecuteToolArgs(raw);
  const target = normalized["toolName"];
  if (typeof target !== "string" || target.length === 0) {
    return "wrapper-target-missing";
  }
  if (
    Object.keys(normalized).some(
      (key) =>
        !["toolName", "input", "instanceId", "callbackMode"].includes(key),
    )
  ) {
    return "wrapper-unknown-field";
  }
  const input = normalized["input"];
  if (
    target !== EXECUTE_TOOL_ALIAS &&
    !target.endsWith(`__${EXECUTE_TOOL_ALIAS}`) &&
    isPlainRecord(input) &&
    Object.hasOwn(input, "callbackMode")
  ) {
    return "wrapper-callback-inside-input";
  }
  if (input === undefined) {
    return Object.keys(raw).length === 1
      ? "wrapper-only-target"
      : "wrapper-input-missing";
  }
  if (!isPlainRecord(input)) {
    return "wrapper-input-not-object";
  }
  return Object.keys(input).length === 0
    ? "wrapper-input-empty"
    : "target-input-rejected";
}

function mediaReferenceFormat(
  input: WidgetData,
  field: "fileUrl" | "inputMediaUrl",
): string | undefined {
  if (!isPlainRecord(input) || !Object.hasOwn(input, field)) {
    return undefined;
  }
  const value = input[field];
  if (typeof value !== "string") {
    return describeToolArgShape(value);
  }
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return "empty";
  }
  if (/^!?\[[^\]\n]*\]\(/.test(trimmed)) {
    return "markdown-link";
  }
  if (/^[`"'(<]/.test(trimmed)) {
    return "wrapped-text";
  }
  if (isStorageUrl(value)) {
    return "storage-file";
  }
  if (isStorageUrl(trimmed)) {
    return "storage-file-with-surrounding-whitespace";
  }
  if (trimmed.startsWith("/uploads/")) {
    if (!mediaUrlSchema.safeParse(trimmed).success) {
      return "unrecognized-upload-path";
    }
    return value === trimmed
      ? "cortex-upload-path"
      : "cortex-upload-path-with-surrounding-whitespace";
  }
  if (trimmed.startsWith("data:")) {
    return "inline-data-url";
  }
  if (trimmed.startsWith("/")) {
    return "relative-path";
  }
  return URL.canParse(trimmed) ? "absolute-url" : "other-text";
}

/** Issue kinds where the target's own fields were rejected. */
const FIELD_LEVEL_ISSUE_KINDS: ReadonlySet<string> = new Set([
  "target-input-rejected",
  "arguments-rejected",
]);

/**
 * The top-level field of `• fieldPath: message` (route validator) or
 * `input.fieldPath: message` lines. Nested segments can be record keys the
 * model chose, so they stay out of the class.
 */
const ISSUE_FIELD_PATH =
  /^\s*(?:•\s*|input\.)([A-Za-z_$][\w$]*)(?:\.[\w$]+|\[\d*\])*:\s/gm;
const MAX_CAUSE_FIELDS = 3;

/**
 * The rejected field class of a target-level failure: unknown fields, the
 * missing required fields, the fields with rejected values, or a handler
 * refusal. Built from schema field names only, never from values or the
 * localized message text, so one schema mismatch is one error_logs row across
 * models, languages and argument values (2026-12-04: 30 open rows, 21 opened
 * in one day, keyed by tool x model family). Envelope-level kinds return
 * undefined: the same envelope mistake on any target is one cause.
 */
export function toolValidationCause(
  issueKind: string,
  targetFields:
    | {
        missingRequiredFields: readonly string[];
        unrecognizedFieldCount: number;
      }
    | undefined,
  issues: string,
): string | undefined {
  if (!FIELD_LEVEL_ISSUE_KINDS.has(issueKind)) {
    return undefined;
  }
  if (
    /\bUnknown keys? '/.test(issues) ||
    (targetFields?.unrecognizedFieldCount ?? 0) > 0
  ) {
    return "unknown-field";
  }
  if (targetFields && targetFields.missingRequiredFields.length > 0) {
    return `missing:${targetFields.missingRequiredFields
      .toSorted()
      .slice(0, MAX_CAUSE_FIELDS)
      .join(",")}`;
  }
  const paths = new Set<string>();
  for (const match of issues.matchAll(ISSUE_FIELD_PATH)) {
    const field = match[1];
    if (field && field !== "input" && field !== "arguments") {
      paths.add(field);
    }
  }
  return paths.size > 0
    ? `invalid:${[...paths].toSorted().slice(0, MAX_CAUSE_FIELDS).join(",")}`
    : "refused";
}

async function logValidationFailure(
  state: StreamLoopState,
  call: ToolCall,
  issues: string,
  evidence: {
    toolMessageId: string;
    source:
      | "recorded-input"
      | "provider-input"
      | "tool-result"
      | "fallback-result";
    response?: ErrorResponseType;
    modelError?: string;
  },
): Promise<string> {
  const raw = call.rawArgs ?? call.args;
  const wire = takeToolCallWireEvidence(
    call.toolCallId.split("::dup")[0] ?? "",
  );
  const invalidJson = wire?.repair === "unparsable";
  const detail = invalidJson
    ? "Tool arguments arrived as invalid JSON. Send one complete JSON object matching the tool argument schema."
    : issues;
  const target = invalidJson
    ? undefined
    : modelDispatchControls(call.toolName, raw).wrappedToolName;
  const input = isPlainRecord(raw) ? raw["input"] : undefined;
  const isExecuteWrapper = call.toolName === EXECUTE_TOOL_ALIAS;
  const normalized =
    isExecuteWrapper && isPlainRecord(raw)
      ? normalizeExecuteToolArgs(raw)
      : undefined;
  const targetInput = isExecuteWrapper ? normalized?.["input"] : raw;
  const schemaTarget = isExecuteWrapper ? target : call.toolName;
  const localSelfTarget =
    isExecuteWrapper &&
    target === EXECUTE_TOOL_ALIAS &&
    !normalized?.["instanceId"] &&
    detail.includes(EXECUTE_TOOL_ENVELOPE_HINT);
  const schemaInput =
    !isExecuteWrapper && isPlainRecord(targetInput)
      ? Object.fromEntries(
          Object.entries(targetInput).filter(([key]) => key !== "callbackMode"),
        )
      : targetInput;
  const targetFields =
    !invalidJson &&
    !localSelfTarget &&
    schemaTarget &&
    !schemaTarget.includes("__") &&
    !normalized?.["instanceId"]
      ? await import("next-vibe/platforms/ai/tools-loader")
          .then(({ modelTargetFieldEvidence }) =>
            modelTargetFieldEvidence(schemaTarget, schemaInput, state.p.user),
          )
          .catch(() => undefined)
      : undefined;
  const arrayInput =
    isPlainRecord(input) && typeof input["toolName"] === "string"
      ? input["input"]
      : input;
  const issueKind = invalidJson
    ? "arguments-invalid-json"
    : localSelfTarget
      ? "wrapper-target-self"
      : validationIssueKind(call.toolName, raw);
  const validationCause = toolValidationCause(issueKind, targetFields, detail);
  const metadata = {
    model: state.p.model,
    modelFamily: modelFamily(state.p.model),
    toolName: loggedToolName(call.toolName),
    targetToolName: target ? loggedToolName(target) : undefined,
    issueKind,
    validationCause,
    args: toolArgsForLog(raw),
    toolValidationTurnEvidence: {
      turnTag: createHash("sha256")
        .update(state.p.ctx.sequenceId)
        .digest("base64url")
        .slice(0, 12),
      // Join this rejection to its persisted call before assessing later calls.
      toolMessageTag: createHash("sha256")
        .update(evidence.toolMessageId)
        .digest("base64url")
        .slice(0, 12),
      historyExpected: !state.p.isIncognito,
      source: evidence.source,
      responseErrorKey: evidence.response?.errorType.errorKey,
      causeErrorKey: evidence.response?.cause?.errorType.errorKey,
      offeredTool: Object.hasOwn(state.p.tools ?? {}, call.toolName),
      wrappedTargetOffered: target
        ? Object.hasOwn(state.p.tools ?? {}, target)
        : null,
      wrappedTargetRemote: Boolean(normalized?.["instanceId"]),
      inspectedTargetSchema: targetFields !== undefined,
      issues: invalidJson ? detail : safeToolIssues(detail, raw),
      mediaReferenceFormat: invalidJson
        ? undefined
        : mediaReferenceFormat(
            targetInput,
            schemaTarget === DESCRIBE_IMAGE_ALIAS ? "fileUrl" : "inputMediaUrl",
          ),
      targetFields,
      wrapperInputEncoding: isExecuteWrapper
        ? describeExecuteToolInputEncoding(input)
        : undefined,
      wrapperInputShape: isExecuteWrapper
        ? describeToolArgShape(input)
        : undefined,
      ...(isExecuteWrapper ? describeNestedExecuteToolArgs(input) : {}),
      ...(isExecuteWrapper && Array.isArray(arrayInput)
        ? {
            wrapperInputArrayLength: arrayInput.length,
            wrapperInputArrayElements: arrayInput.slice(0, 4).map((value) => ({
              shape: describeToolArgShape(value),
              encoding: describeExecuteToolInputEncoding(value),
            })),
            wrapperInputSingletonShape:
              arrayInput.length === 1
                ? describeToolArgShape(arrayInput[0])
                : undefined,
            wrapperInputSingletonEncoding:
              arrayInput.length === 1
                ? describeExecuteToolInputEncoding(arrayInput[0])
                : undefined,
          }
        : {}),
      normalizedWrapperValidationStage: normalized
        ? describeExecuteToolValidationStage(normalized)
        : undefined,
      normalizedWrapperInputShape: normalized
        ? describeToolArgShape(normalized["input"])
        : undefined,
      wrapperFieldsMovedIntoInput:
        normalized && isPlainRecord(raw) && isPlainRecord(targetInput)
          ? Object.keys(raw).filter(
              (key) =>
                !Object.hasOwn(normalized, key) &&
                Object.hasOwn(targetInput, key),
            ).length
          : undefined,
      apiProvider: state.p.modelConfig.apiProvider,
      providerModel: state.p.modelConfig.providerModel,
      offeredToolCount: Object.keys(state.p.tools ?? {}).length,
      answerVisible: state.p.ctx.turnHasAnswerText,
      completedSteps: state.p.ctx.tokenStepCount,
      forcedAnswerStep: state.p.ctx.forcedAnswerStepUsed,
      // How the call arrived on the wire (delta count, where its arguments
      // first parsed, final size, repair): separates a model that really
      // sent these arguments from a host that split or truncated them.
      wire: wire ? { ...wire } : null,
    },
  };
  const { logger, timing } = state.p;
  if (
    timing &&
    metadata.modelFamily === "glm" &&
    wire?.repair === "none" &&
    !call.toolCallId.includes("::dup") &&
    !isThreadRenameCall(call.toolName, target)
  ) {
    const sdkError = evidence.modelError;
    const resultError =
      evidence.source === "tool-result" &&
      (validationCause === "unknown-field" ||
        (targetFields?.missingRequiredFields.length ?? 0) > 0)
        ? evidence.response?.message
        : undefined;
    const receipt =
      sdkError && isSdkToolValidationMessage(sdkError, call.toolName)
        ? toolValidationReceipt(call.toolCallId, "sdk", sdkError)
        : resultError !== undefined
          ? toolValidationReceipt(call.toolCallId, "result", resultError)
          : undefined;
    if (receipt) {
      timing.reportToolValidation(receipt, (delivered) => {
        if (delivered) {
          logger.info(
            OperationalOutcome.MODEL_TOOL_VALIDATION_DELIVERED,
            metadata,
          );
        } else {
          logger.warn("[AI Stream] Invalid model tool arguments", metadata);
        }
      });
      return detail;
    }
  }
  logger.warn("[AI Stream] Invalid model tool arguments", metadata);
  return detail;
}

function applyEndLoop(state: StreamLoopState, call: ToolCall): void {
  if (call.callbackMode !== CallbackMode.END_LOOP) {
    return;
  }
  const { ctx } = state.p;
  const { wrappedToolName } = modelDispatchControls(
    call.toolName,
    call.rawArgs ?? call.args,
  );
  if (
    !ctx.turnHasAnswerText &&
    isThreadRenameCall(call.toolName, wrappedToolName) &&
    endLoopNeedsAnswerStep(state.p.toolExecutionContext)
  ) {
    ctx.endLoopAwaitingAnswer = true;
  } else {
    ctx.shouldStopLoop = true;
  }
}

/** Return type for onToolCall */
export interface ToolCallResult {
  currentAssistantMessageId: string | null;
  currentAssistantContent: string;
  isInReasoningBlock: boolean;
  currentParentId: string | null;
  requiresConfirmation: boolean;
  pendingToolMessage: {
    messageId: string;
    validationIssues?: string;
    toolCallData: {
      toolCall: ToolCall;
      parentId: string | null;
    };
  };
}

/**
 * Process tool-call event from stream
 */
export async function onToolCall(
  state: StreamLoopState,
  part: {
    type: "tool-call";
    toolCallId: string;
    toolName: string;
    input?: WidgetData;
    validationIssues?: string;
  },
): Promise<ToolCallResult> {
  const {
    ctx,
    threadId,
    model,
    modelConfig,
    skill,
    userId,
    toolsConfig,
    logger,
  } = state.p;
  const { sequenceId, dbWriter } = ctx;
  const nativeTool =
    modelConfig.apiProvider === ApiProvider.NATIVE_AGENT ||
    modelConfig.apiProvider === ApiProvider.CLAUDE_CODE
      ? parseNativeToolName(part.toolName)
      : undefined;

  // Get tool arguments from the AI SDK part.input
  const rawArgs = part.input === undefined ? {} : part.input;
  const toolCallArgs =
    part.validationIssues || nativeTool
      ? rawArgs
      : await enrichToolArgsWithRequestDefaults(
          part.toolName,
          rawArgs,
          state,
          logger,
        );
  const { callbackMode: callbackModeArg } =
    part.validationIssues || nativeTool
      ? {}
      : modelDispatchControls(part.toolName, rawArgs);

  // All tool metadata comes from toolsConfig built during setup
  const toolConfig = toolsConfig.get(part.toolName);
  const creditCost = toolConfig?.credits ?? 0;
  // execute-tool validates its target tool's input during execute() before
  // parking an APPROVE call; onToolResult promotes the waiting placeholder to
  // waitingForConfirmation=true and sets stepHasToolsAwaitingConfirmation.
  const deferredExecuteToolApprove =
    part.toolName === EXECUTE_TOOL_ALIAS &&
    callbackModeArg === CallbackMode.APPROVE;
  // requiresConfirmation from toolsConfig takes precedence; callbackMode can also request it
  const requiresConfirmation =
    !part.validationIssues &&
    !deferredExecuteToolApprove &&
    ((toolConfig?.requiresConfirmation ?? false) ||
      callbackModeArg === CallbackMode.APPROVE);

  const prep = await state.ensureAssistantMessage(ctx.currentParentId);

  // Normally the step's assistant; the summary only in the compacting race
  // (see chain-tip.ts resolveToolParentId).
  const toolParentId = resolveToolParentId(ctx, prep.currentParentId);

  logger.debug("[AI Stream] Tool confirmation check", {
    toolName: part.toolName,
    toolConfigFound: !!toolConfig,
    requiresConfirmation,
    toolsConfigSize: toolsConfig.size,
    creditCost,
  });

  const toolCallId = part.toolCallId;
  const toolCallData: ToolCall = {
    toolCallId,
    toolName: part.toolName,
    ...(nativeTool &&
      !nativeTool.tool.startsWith("mcp:") && { native: nativeTool }),
    args: toolCallArgs,
    ...(toolCallArgs !== rawArgs && { rawArgs }),
    creditsUsed: creditCost,
    requiresConfirmation,
    isConfirmed: false,
    waitingForConfirmation: requiresConfirmation,
    ...(callbackModeArg ? { callbackMode: callbackModeArg } : {}),
  };

  const toolMessageId = crypto.randomUUID();

  // Emit MESSAGE_CREATED + TOOL_CALL SSE events + create DB row
  await dbWriter.emitToolCall({
    toolMessageId,
    threadId,
    parentId: toolParentId,
    userId,
    model,
    skill,
    sequenceId,
    toolCall: toolCallData,
  });

  if (requiresConfirmation) {
    logger.debug(
      "[AI Stream] Tool requires confirmation - stream continues, batch aborts at finish-step",
      {
        messageId: toolMessageId,
        toolName: part.toolName,
        isIncognito: state.p.isIncognito,
      },
    );

    return {
      currentAssistantMessageId: prep.currentAssistantMessageId,
      currentAssistantContent: prep.currentAssistantContent,
      isInReasoningBlock: prep.isInReasoningBlock,
      currentParentId: toolParentId,
      requiresConfirmation: true,
      pendingToolMessage: {
        messageId: toolMessageId,
        toolCallData: {
          toolCall: toolCallData,
          parentId: toolParentId,
        },
      },
    };
  }

  logger.debug(
    "[AI Stream] Tool does NOT require confirmation - AI SDK will execute automatically",
    { messageId: toolMessageId, toolName: part.toolName, toolCallId },
  );

  return {
    currentAssistantMessageId: prep.currentAssistantMessageId,
    currentAssistantContent: prep.currentAssistantContent,
    isInReasoningBlock: prep.isInReasoningBlock,
    currentParentId: toolParentId,
    requiresConfirmation: false,
    pendingToolMessage: {
      messageId: toolMessageId,
      validationIssues: part.validationIssues,
      toolCallData: {
        toolCall: toolCallData,
        parentId: toolParentId,
      },
    },
  };
}

/**
 * Process tool-result event from stream
 */
export async function onToolResult(
  state: StreamLoopState,
  part: {
    type: "tool-result";
    toolCallId: string;
    toolName: string;
    output?: JSONValue;
    isError?: boolean;
  },
  pendingToolMessage: PendingToolData | undefined,
): Promise<{
  currentParentId: string | null;
} | null> {
  const {
    ctx,
    toolExecutionContext,
    threadId,
    isIncognito,
    userId,
    emittedToolResultIds,
    logger,
    t,
    model,
    skill,
  } = state.p;
  const { sequenceId, dbWriter } = ctx;

  if (!pendingToolMessage) {
    logger.error(
      "[AI Stream] Tool result received but no pending message found",
      {
        toolCallId: part.toolCallId,
        toolName: part.toolName,
      },
    );
    return null;
  }

  const { messageId: toolMessageId, toolCallData } = pendingToolMessage;

  const output = "output" in part ? part.output : undefined;
  const isError = "isError" in part ? part.isError : false;

  // Detect ErrorResponseType returned as a "successful" tool result.
  // When a tool returns fail({...}) without throwing, the AI SDK treats it as
  // isError=false, but the output is {success: false, message: ..., errorType: ...}.
  const errorMessage =
    output !== null &&
    output !== undefined &&
    typeof output === "object" &&
    !Array.isArray(output) &&
    "success" in output &&
    output.success === false &&
    "message" in output &&
    typeof output.message === "string"
      ? output.message
      : undefined;
  const isErrorResponse = errorMessage !== undefined;

  const effectiveIsError = isError || isErrorResponse;

  const structured = isErrorResponse
    ? errorResponseSchema.safeParse(output).data
    : undefined;
  const toolError = effectiveIsError
    ? (structured ??
      fail({
        message: isErrorResponse
          ? t("errors.toolExecutionErrorDetail", { error: errorMessage })
          : t("errors.toolExecutionError"),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      }))
    : undefined;

  if (
    toolError?.errorType.errorKey ===
    ErrorResponseTypes.VALIDATION_ERROR.errorKey
  ) {
    await logValidationFailure(
      state,
      toolCallData.toolCall,
      toolError.message,
      {
        toolMessageId,
        source: "tool-result",
        response: toolError,
      },
    );
  } else {
    applyEndLoop(state, toolCallData.toolCall);
  }

  const cleanedOutput: JSONValue | undefined =
    output !== null && output !== undefined
      ? sortObjectKeys(JSON.parse(JSON.stringify(output)) as JSONValue)
      : undefined;

  const validatedOutput: WidgetData | undefined =
    cleanedOutput !== undefined && isValidToolResult(cleanedOutput)
      ? cleanedOutput
      : undefined;

  // detach: fire-and-forget, AI gets taskId immediately, result arrives later
  // wakeUp: original message is never modified - deferred message carries the real result
  // Both start as "pending" - handleTaskCompletion/resume-stream backfill when done
  const isBackground =
    !effectiveIsError &&
    (toolCallData.toolCall.callbackMode === "detach" ||
      toolCallData.toolCall.callbackMode === "wakeUp");
  // Mark as "pending" for remote wait when:
  // 1. toolExecutionContext.waitingForRemoteResult=true - set by escalateToTask or remote queue WAIT/END_LOOP
  //    before processToolResult is called. This covers escalated tools (e.g. claude-code) whose
  //    own output shape doesn't signal pending.
  // 2. Output shape {status: "status.pending"} - set by execute-tool for remote queue WAIT/wakeUp.
  //    tools-loader unwraps success().data, so output is {status: "status.pending"} directly.
  // NOTE: detach mode also returns {taskId, status: "status.pending"} but that IS the final result
  // (the task was detached successfully). Do NOT treat detach as isWaitingForRemote - its result
  // must be written to DB so handleTaskCompletion can attach the deferred result later.
  const isDetach = toolCallData.toolCall.callbackMode === "detach";
  // Prefer this call's own recorded outcome; the shared flag may have been
  // raised by a parallel sibling still waiting on its remote task.
  let isWaitingForRemote =
    !effectiveIsError &&
    !isDetach &&
    (pendingToolMessage.remoteWait ??
      toolExecutionContext.waitingForRemoteResult === true);
  if (
    !isWaitingForRemote &&
    !effectiveIsError &&
    !isDetach &&
    output !== null &&
    output !== undefined
  ) {
    if (
      typeof output === "object" &&
      !Array.isArray(output) &&
      "status" in output &&
      output.status === "status.pending"
    ) {
      isWaitingForRemote = true;
    } else if (typeof output === "string") {
      try {
        const parsed = JSON.parse(output) as JSONValue;
        if (
          typeof parsed === "object" &&
          parsed !== null &&
          !Array.isArray(parsed) &&
          "status" in parsed &&
          parsed.status === "status.pending"
        ) {
          isWaitingForRemote = true;
        }
      } catch {
        // Not JSON, ignore
      }
    }
    // A tool that signals pending via its OUTPUT SHAPE (execute-tool's remote
    // queue WAIT / wakeUp — the loop-remote path where the executor's own
    // execute-tool returns {status:"status.pending"} rather than going through
    // escalateToTask) must ALSO raise the SHARED toolExecutionContext flag. The
    // finish-step abort (REMOTE_TOOL_WAIT) and the SDK stopWhen predicate both
    // key off `toolExecutionContext.waitingForRemoteResult`; without setting it the loop
    // starts another model turn with a pending (result-less) tool message and the
    // AI SDK throws AI_NoOutputGeneratedError → the whole turn surfaces as a
    // STREAM_ERROR instead of cleanly parking in "waiting" for the revival.
    if (isWaitingForRemote) {
      toolExecutionContext.waitingForRemoteResult = true;
    }
  }

  // For wait/wakeUp-escalated tools (isWaitingForRemote=true): the tool message
  // stays in "executing" state with no result - the real result arrives via
  // handleTaskCompletion → resume-stream when the background task completes.
  // Do NOT emit any result now; leave the message as-is in DB.
  // Only on cancel will a "failed/cancelled" result be written (by cancel/repository.ts).
  // A `waiting_for_confirmation` placeholder is NOT a remote-pending result — it
  // is the confirmation gate's/APPROVE mode's authoritative "halt, await user"
  // marker that MUST be written to the tool message (the abort at finish-step +
  // the phase-2 re-execution both key off it). When this tool runs in a PARALLEL
  // batch alongside a genuinely remote-pending sibling, toolExecutionContext's shared
  // `waitingForRemoteResult` flag leaks onto it and would wrongly skip the write,
  // leaving the approve tool message result-less. Never skip a confirmation
  // placeholder.
  const isConfirmationPlaceholder =
    output !== null &&
    typeof output === "object" &&
    !Array.isArray(output) &&
    ((): boolean => {
      const rec = output as Record<string, JSONValue>;
      const inner = rec["result"];
      return (
        rec["status"] === "waiting_for_confirmation" ||
        (typeof inner === "object" &&
          inner !== null &&
          !Array.isArray(inner) &&
          (inner as Record<string, JSONValue>)["status"] ===
            "waiting_for_confirmation")
      );
    })();
  // A wakeUp DISPATCH result carries a `taskId` — the phase-1 acknowledgement the
  // model MUST see (its two-phase judgement keys off "the dispatch returned a
  // taskId and no responsePath yet"). Unlike `wait` (which has no result at all
  // until revival), wakeUp's `{taskId, status:pending}` IS a real phase-1 result,
  // exactly like detach. On loop-remote the executor's execute-tool returns this
  // via the {status:pending} shape, so isWaitingForRemote is set and the write
  // was SKIPPED — leaving the phase-1 tool message result NULL. The model then
  // read a taskId-less dispatch and (correctly, given the data) judged phase-2
  // FAILED. Write the dispatch result when it carries a taskId; the real output
  // still arrives later as the DEFERRED message via revival.
  const outputHasTaskId =
    output !== null &&
    typeof output === "object" &&
    !Array.isArray(output) &&
    typeof (output as Record<string, JSONValue>)["taskId"] === "string";
  if (
    isWaitingForRemote &&
    !effectiveIsError &&
    !isConfirmationPlaceholder &&
    !outputHasTaskId
  ) {
    logger.debug(
      "[AI Stream] Skipping tool result emit - tool is waiting for remote task",
      {
        toolMessageId,
        toolName: part.toolName,
      },
    );
    return { currentParentId: toolMessageId };
  }

  // Confirmation-gate marker: execute-tool's requiresConfirmation gate returns
  // { result: { status: "waiting_for_confirmation", toolName } } WITHOUT
  // executing. The gate also mutates the pendingToolMessages entry, but the AI
  // SDK may run execute() before the tool-call event registers that entry
  // (spin-wait race) — then the mutation lands nowhere and the message would
  // finalize as an ordinary completed result, silently skipping the approval
  // UI. The marker in the output is authoritative: force the parked shape.
  // (Same detection as the isWaitingForRemote-skip guard above — reuse it.)
  const gateParked = !effectiveIsError && isConfirmationPlaceholder;

  const toolCallWithResult: ToolCall = {
    ...toolCallData.toolCall,
    ...(gateParked
      ? {
          requiresConfirmation: true,
          waitingForConfirmation: true,
          isConfirmed: false,
        }
      : effectiveIsError
        ? { waitingForConfirmation: false }
        : {}),
    result: effectiveIsError ? undefined : validatedOutput,
    error: toolError,
    isPartial: false,
    status: effectiveIsError
      ? "failed"
      : isBackground
        ? "pending"
        : "completed",
  };
  if (gateParked) {
    // Mirror of the gate's stream-side effect — guarantees the abort at
    // finish-step even if the per-call snapshot propagation was missed.
    ctx.stepHasToolsAwaitingConfirmation = true;
  }

  try {
    await dbWriter.emitToolResult({
      toolMessageId,
      threadId,
      parentId: toolCallData.parentId,
      userId,
      model,
      skill,
      sequenceId,
      toolCall: toolCallWithResult,
      toolName: part.toolName,
      result: validatedOutput,
      error: toolError,
      skipSseEmit: emittedToolResultIds?.has(toolMessageId),
    });
  } catch (e) {
    logger.error("[AI Stream] Failed to process tool result", parseError(e));
    return null;
  }

  logger.debug("[AI Stream] TOOL MESSAGE_CREATED event sent", {
    messageId: toolMessageId,
    toolName: part.toolName,
    isIncognito,
  });

  // Note: for detach tasks, the execute-tool goroutine handles its own
  // handleTaskCompletion call (WS event, optional wakeUp revival). Do NOT
  // call handleTaskCompletion here - it would race with the goroutine and
  // overwrite the initial { taskId, status, hint } result with null.
  //
  // For wakeUp tools (local or remote): revival is handled by ONE code path:
  // goroutine finishes → handleTaskCompletion → resume-stream → deferred + revival.
  // Do NOT publish wakeUp signals here - that would create duplicate revivals.

  return {
    currentParentId: toolMessageId,
  };
}

/**
 * Process tool-error event from stream.
 *
 * When the AI model calls a tool not in the visible tools set (e.g. discovered
 * via tool-help), the AI SDK emits a tool-error. This handler catches that
 * case and either:
 * 1. Executes the tool via execute-tool (RouteExecuteRepository) if it's in availableTools
 * 2. Returns a "tool disabled by user" error to the model (if not in availableTools)
 * 3. Handles confirmation requirements (if tool requires confirmation)
 *
 * Checks permissions (activeToolNames) and confirmation requirements (toolsConfig)
 * before executing the tool. Mirrors the behavior of a regular tool-call + tool-result
 * flow for tools discovered via tool-help.
 */
export async function onToolError(
  state: StreamLoopState,
  part: {
    type: "tool-error";
    toolCallId: string;
    toolName: string;
    /** Raw input from the AI SDK — present even when validation fails before execute(). */
    input?: JSONValue;
    error?: JSONValue;
  },
  pendingToolMessage: PendingToolData | undefined,
): Promise<{
  currentParentId: string | null;
} | null> {
  const {
    ctx,
    threadId,
    userId,
    activeToolNames,
    toolsConfig,
    toolExecutionContext,
    logger,
    t,
    model,
    skill,
  } = state.p;
  const { sequenceId, dbWriter } = ctx;

  if (!pendingToolMessage) {
    // tool-error arrived without a preceding tool-call (e.g. validation failed
    // at the AI SDK layer before our execute() ran). Recover using the input the
    // SDK carries on the error part so the original payload is preserved in DB.
    if (part.input === undefined) {
      logger.warn(
        "[AI Stream] Tool error with no pending message and no input",
        {
          toolName: part.toolName,
          toolCallId: part.toolCallId,
        },
      );
      return null;
    }
    const prep = await state.ensureAssistantMessage(ctx.currentParentId);
    const toolCallId = part.toolCallId;
    const recoveredToolCall: ToolCall = {
      toolCallId,
      toolName: part.toolName,
      args: part.input as WidgetData,
      creditsUsed: 0,
      requiresConfirmation: false,
      isConfirmed: false,
      waitingForConfirmation: false,
      isPartial: false,
      status: "failed",
    };
    const toolMessageId = crypto.randomUUID();
    const parentId = prep.currentParentId;
    await dbWriter.emitToolCall({
      toolMessageId,
      threadId,
      parentId,
      userId,
      model,
      skill,
      sequenceId,
      toolCall: recoveredToolCall,
    });
    const recovered = { toolCall: recoveredToolCall, parentId };
    if (
      typeof part.error === "string" &&
      isSdkToolValidationMessage(part.error, part.toolName)
    ) {
      // Some transports send only tool-error. The SDK's string embeds raw
      // input before the issue details. Exclude that echo from telemetry.
      const issueStart = part.error.lastIndexOf("\nError message: ");
      const issues =
        issueStart >= 0
          ? part.error.slice(issueStart + "\nError message: ".length)
          : "Expected a JSON object matching the tool argument schema.";
      return emitOriginalToolError(
        state,
        {
          ...part,
          error: await logValidationFailure(state, recoveredToolCall, issues, {
            toolMessageId,
            source: "provider-input",
            modelError: part.error,
          }),
        },
        toolMessageId,
        recovered,
        ErrorResponseTypes.VALIDATION_ERROR,
      );
    }
    return emitOriginalToolError(state, part, toolMessageId, recovered);
  }

  const { messageId: toolMessageId, toolCallData } = pendingToolMessage;

  if (pendingToolMessage.validationIssues) {
    const issues = await logValidationFailure(
      state,
      toolCallData.toolCall,
      pendingToolMessage.validationIssues,
      {
        toolMessageId,
        source: "recorded-input",
        modelError: getErrorMessage(part.error),
      },
    );
    return emitOriginalToolError(
      state,
      { ...part, error: issues },
      toolMessageId,
      toolCallData,
      ErrorResponseTypes.VALIDATION_ERROR,
    );
  }

  // Step 1: Check if tool is allowed (activeToolNames permission layer).
  // null = all tools allowed. If set and tool not in it, it's disabled for this user.
  if (activeToolNames !== null && !activeToolNames.has(part.toolName)) {
    // Could be unknown tool or just disabled - check if it exists at all
    const unknownEndpoint = await getEndpoint(part.toolName);
    if (!unknownEndpoint) {
      // Tool doesn't exist at all - emit the original error
      return emitOriginalToolError(state, part, toolMessageId, toolCallData);
    }

    logger.debug(
      "[AI Stream] Tool not in availableTools - returning disabled error to model",
      {
        toolName: part.toolName,
        toolCallId: part.toolCallId,
        messageId: toolMessageId,
      },
    );

    const disabledError = fail({
      message: t("errors.toolDisabledByUser"),
      errorType: ErrorResponseTypes.FORBIDDEN,
    });

    const toolCallWithError: ToolCall = {
      ...toolCallData.toolCall,
      error: disabledError,
      isPartial: false,
      // Terminal state: without it the tool message stays status-null
      // forever — a permanently-"pending" dead end in the thread.
      status: "failed",
    };

    await dbWriter.emitToolResult({
      toolMessageId,
      threadId,
      parentId: toolCallData.parentId,
      userId,
      model,
      skill,
      sequenceId,
      toolCall: toolCallWithError,
      toolName: part.toolName,
      result: undefined,
      error: disabledError,
      skipSseEmit: false,
    });

    return { currentParentId: toolMessageId };
  }

  // Step 2: Check confirmation requirements.
  // toolsConfig already has the resolved value from setup.
  // For fallback tools (not in pinnedTools), lazy-load to get definition default.
  const toolConfig = toolsConfig.get(part.toolName);
  let requiresConfirmation = toolConfig?.requiresConfirmation;
  if (requiresConfirmation === undefined) {
    const endpoint = await getEndpoint(part.toolName);
    requiresConfirmation = endpoint?.requiresConfirmation ?? false;
  }

  const args = toolCallData.toolCall.rawArgs ?? toolCallData.toolCall.args;
  let invalidConfirmation: ErrorResponseType | null = null;
  let repairedConfirmationArgs: Record<string, WidgetData> | undefined;
  if (requiresConfirmation) {
    const { validateBeforeConfirmation } =
      await import("next-vibe/execute-tool/repository/confirm-validate");
    const { user, locale } = state.p;
    let input: Record<string, WidgetData> | null = null;
    if (isPlainRecord(args)) {
      const { callbackMode, ...directInput } = args;
      input = directInput;
      const repaired = normalizeDiscoveredImageInput(
        part.toolName,
        directInput,
      );
      if (repaired !== directInput) {
        invalidConfirmation = await discoveredToolInputError(
          state,
          part.toolName,
          repaired,
          callbackMode !== undefined &&
            !modelDispatchControls(part.toolName, args).callbackMode,
        );
        // Confirmation dispatches the stored direct args to the endpoint.
        repairedConfirmationArgs = repaired;
        input = repaired;
      }
    }
    invalidConfirmation ??= input
      ? await validateBeforeConfirmation({
          ctx: {
            toolName: part.toolName,
            user,
            locale,
            logger,
            toolExecutionContext,
            platform: Platform.AI,
          },
          input,
        })
      : fail({
          message: t("errors.toolExecutionErrorDetail", {
            error: "Expected a JSON object matching the tool argument schema.",
          }),
          errorType: ErrorResponseTypes.VALIDATION_ERROR,
        });
  }

  if (requiresConfirmation && !invalidConfirmation) {
    logger.debug(
      "[AI Stream] Fallback tool requires confirmation - emitting TOOL_WAITING",
      {
        toolName: part.toolName,
        toolCallId: part.toolCallId,
        messageId: toolMessageId,
      },
    );

    // Update the tool call data with confirmation info
    const toolCallWithConfirmation: ToolCall = {
      ...toolCallData.toolCall,
      ...(repairedConfirmationArgs && {
        args: repairedConfirmationArgs,
        rawArgs: args,
      }),
      requiresConfirmation: true,
      waitingForConfirmation: true,
      isConfirmed: false,
    };

    // Re-emit the tool call with confirmation data and emit TOOL_WAITING
    await dbWriter.emitToolResult({
      toolMessageId,
      threadId,
      parentId: toolCallData.parentId,
      userId,
      model,
      skill,
      sequenceId,
      toolCall: toolCallWithConfirmation,
      toolName: part.toolName,
      result: undefined,
      error: undefined,
      skipSseEmit: false,
    });

    return {
      currentParentId: toolMessageId,
    };
  }

  // Step 4: Execute the tool (same as regular tool execution)
  const fallbackResult = invalidConfirmation
    ? { error: invalidConfirmation }
    : await executeFallbackTool(state, part.toolName, args);

  if (fallbackResult && "data" in fallbackResult) {
    applyEndLoop(state, toolCallData.toolCall);
    logger.debug(
      "[AI Stream] Tool fallback execution succeeded (discovered via tool-help)",
      {
        toolName: part.toolName,
        toolCallId: part.toolCallId,
        messageId: toolMessageId,
      },
    );

    const toolCallWithResult: ToolCall = {
      ...toolCallData.toolCall,
      result: fallbackResult.data,
      creditsUsed: toolsConfig.get(part.toolName)?.credits ?? 0,
      isPartial: false,
    };

    await dbWriter.emitToolResult({
      toolMessageId,
      threadId,
      parentId: toolCallData.parentId,
      userId,
      model,
      skill,
      sequenceId,
      toolCall: toolCallWithResult,
      toolName: part.toolName,
      result: fallbackResult.data,
      error: undefined,
      skipSseEmit: false,
    });

    logger.debug("[AI Stream] TOOL_RESULT event sent (fallback)", {
      messageId: toolMessageId,
      toolName: part.toolName,
      isIncognito: state.p.isIncognito,
    });

    return {
      currentParentId: toolMessageId,
    };
  }

  // Execution failed with a known error - emit it as a tool result so the model can retry
  if (fallbackResult && "error" in fallbackResult) {
    // executeFallbackTool already logged the failure at the right level.
    logger.debug("[AI Stream] Emitting tool error result to model", {
      toolName: part.toolName,
      errorKey: fallbackResult.error.errorType.errorKey,
      toolCallId: part.toolCallId,
    });

    // Pass the actual error message from the tool so the model gets actionable context,
    // not a generic "please try again" that hides what went wrong.
    const errorResponse = fallbackResult.error;
    if (
      errorResponse.errorType.errorKey ===
      ErrorResponseTypes.VALIDATION_ERROR.errorKey
    ) {
      await logValidationFailure(
        state,
        toolCallData.toolCall,
        errorResponse.message,
        {
          toolMessageId,
          source: "fallback-result",
          response: errorResponse,
        },
      );
    }
    const toolCallWithError: ToolCall = {
      ...toolCallData.toolCall,
      error: errorResponse,
      isPartial: false,
      status: "failed",
    };

    await dbWriter.emitToolResult({
      toolMessageId,
      threadId,
      parentId: toolCallData.parentId,
      userId,
      model,
      skill,
      sequenceId,
      toolCall: toolCallWithError,
      toolName: part.toolName,
      result: undefined,
      error: toolCallWithError.error,
      skipSseEmit: false,
    });

    return {
      currentParentId: toolMessageId,
    };
  }

  // Unknown failure - emit original SDK error
  return emitOriginalToolError(state, part, toolMessageId, toolCallData);
}

/** A discovered image tool takes its fields directly, even outside execute-tool. */
function normalizeDiscoveredImageInput(
  toolName: string,
  args: Record<string, WidgetData>,
): Record<string, WidgetData> {
  if (toolName !== IMAGE_GEN_ALIAS) {
    return args;
  }
  const { input, ...direct } = args;
  if (!isPlainRecord(input) || Object.hasOwn(input, "callbackMode")) {
    return args;
  }
  // A direct prompt can arrive alongside the repeated envelope. Keep both
  // sources when their fields agree and leave conflicting inputs for validation.
  if (
    typeof (direct["prompt"] ?? input["prompt"]) !== "string" ||
    Object.entries(input).some(
      ([key, value]) => Object.hasOwn(direct, key) && direct[key] !== value,
    )
  ) {
    return args;
  }
  return { ...input, ...direct };
}

async function discoveredToolInputError(
  state: StreamLoopState,
  toolName: string,
  input: Record<string, WidgetData>,
  invalidCallbackMode: boolean,
): Promise<ErrorResponseType | null> {
  const { modelTargetIssues } =
    await import("next-vibe/platforms/ai/tools-loader");
  const issues = await modelTargetIssues(toolName, input, state.p.user);
  if (invalidCallbackMode) {
    issues.push(
      `callbackMode: expected ${Object.values(CallbackMode).join("|")}`,
    );
  }
  return issues.length > 0
    ? fail({
        message: state.p.t("errors.toolExecutionErrorDetail", {
          error: issues.join(". "),
        }),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      })
    : null;
}

/**
 * Execute a discovered tool via execute-tool (the single execution path).
 * Returns { data } on success, { error } on failure so callers can forward errors to the model.
 */
async function executeFallbackTool(
  state: StreamLoopState,
  toolName: string,
  args: WidgetData | undefined,
): Promise<{ data: WidgetData } | { error: ErrorResponseType } | null> {
  const { user, locale, logger, toolExecutionContext, model, skill } = state.p;

  try {
    logger.debug(
      "[AI Stream] Attempting fallback execution for discovered tool",
      { toolName },
    );

    const { runEndpointByName } =
      await import("next-vibe/execute-tool/repository/run-endpoint-by-name");

    // Tool-call args are always a JSON object; narrow the loose WidgetData type.
    if (args !== undefined && !isPlainRecord(args)) {
      return {
        error: fail({
          message: state.p.t("errors.toolExecutionErrorDetail", {
            error: "Expected a JSON object matching the tool argument schema.",
          }),
          errorType: ErrorResponseTypes.VALIDATION_ERROR,
        }),
      };
    }
    const rawArgs = args ?? {};
    const controls = modelDispatchControls(toolName, rawArgs);
    const { callbackMode: requestedMode, ...targetArgs } = rawArgs;
    const wrapper = toolName === EXECUTE_TOOL_ALIAS;
    const inputArgs = wrapper
      ? normalizeExecuteToolArgs(rawArgs)
      : normalizeDiscoveredImageInput(toolName, targetArgs);
    const inputError = await discoveredToolInputError(
      state,
      toolName,
      inputArgs,
      !wrapper && requestedMode !== undefined && !controls.callbackMode,
    );
    if (inputError) {
      return { error: inputError };
    }
    const callbackMode = wrapper
      ? CallbackMode.WAIT
      : (controls.callbackMode ?? CallbackMode.WAIT);
    const result = await runEndpointByName({
      toolName,
      input: inputArgs,
      callbackMode,
      user,
      locale,
      logger,
      toolExecutionContext,
      platform: Platform.AI,
    });

    if (!result.success) {
      // The error goes back to the model as its tool result. Bad input /
      // denied / not-found are usually the model's mistake, but schema bugs (enum keys,
      // nested execute-tool args) surfaced here too - keep warn; errorKey splits them.
      const isServerFailure = result.errorType.errorCode >= 500;
      const catalogToolName = loggedToolName(toolName);
      const failureSource = httpFailureSource(result);
      (isServerFailure ? logger.error : logger.warn).bind(logger)(
        "[AI Stream] Fallback tool execution failed",
        {
          toolName: catalogToolName,
          threadId: state.p.threadId,
          // A tool still dispatched after the user cancelled means the cancel
          // did not stop the loop (pairs with the client's cancel timeout).
          streamAborted: state.p.streamAbortController.signal.aborted,
          error: safeToolIssues(
            catalogToolName === "[unrecognized]" && toolName.length > 0
              ? result.message.replaceAll(toolName, catalogToolName)
              : result.message,
            rawArgs,
          ),
          errorKey: result.errorType.errorKey,
          errorCode: result.errorType.errorCode,
          causeKey: result.cause?.errorType.errorKey ?? null,
          fallbackToolRefusal: {
            stage: failureSource?.stage ?? null,
            denialCode: failureSource?.denialCode ?? null,
            allowanceScope: result.allowance?.scope ?? null,
            publicRoleDenial: result.publicRoleDenial ?? false,
            callbackMode,
          },
          fallbackToolOffer: {
            included: Object.hasOwn(state.p.tools ?? {}, toolName),
            localCatalogMatch: catalogToolName !== "[unrecognized]",
            count: Object.keys(state.p.tools ?? {}).length,
            apiProvider: state.p.modelConfig.apiProvider,
            providerModel: state.p.modelConfig.providerModel,
            finishedSteps: state.p.ctx.tokenStepCount,
          },
          argsShape: describeToolArgShape(args),
          // Top-level key names only (never values): shows whether the model
          // sent a field under another name (repairable) or left it out.
          argKeys: Object.keys(rawArgs).slice(0, 12).join(", "),
          dispatchedArgsShape: describeToolArgShape(inputArgs),
          executeToolTargetShape:
            toolName === EXECUTE_TOOL_ALIAS
              ? describeToolArgShape(rawArgs["toolName"])
              : undefined,
          executeToolInputShape:
            toolName === EXECUTE_TOOL_ALIAS
              ? describeToolArgShape(rawArgs["input"])
              : undefined,
          executeToolInputEncoding:
            toolName === EXECUTE_TOOL_ALIAS
              ? describeExecuteToolInputEncoding(rawArgs["input"])
              : undefined,
          normalizedInputShape:
            toolName === EXECUTE_TOOL_ALIAS
              ? describeToolArgShape(inputArgs["input"])
              : undefined,
          executeToolValidationStage:
            toolName === EXECUTE_TOOL_ALIAS &&
            result.errorType.errorKey === "errorTypes.validation_error"
              ? describeExecuteToolValidationStage(inputArgs)
              : undefined,
          ...(toolName === EXECUTE_TOOL_ALIAS
            ? describeNestedExecuteToolArgs(rawArgs["input"])
            : {}),
          // Which model keeps sending malformed calls (tool-description fix
          // vs model quirk); `repaired` = normalizeExecuteToolArgs changed them.
          model,
          skill: skill ?? null,
          // Only the execute-tool wrapper is normalized; a direct tool call
          // always dispatches a copy without callbackMode, which is no repair.
          repaired: wrapper && inputArgs !== rawArgs,
        },
      );
      // Detail that used to arrive via messageParams is now interpolated into
      // the message itself, so it needs no separate append.
      return { error: result };
    }

    // runInProcess wraps success data as { result: actualData } for MCP/AI display.
    // Unwrap it here so the stored tool result matches what tools-loader returns for
    // direct tool calls (the AI sees { tools, ... } not { result: { tools, ... } }).
    const rawData = result.data as Record<string, WidgetData> | null;
    const effectiveData =
      rawData !== null &&
      typeof rawData === "object" &&
      "result" in rawData &&
      rawData["result"] !== null &&
      typeof rawData["result"] === "object" &&
      !Array.isArray(rawData["result"])
        ? (rawData["result"] as WidgetData)
        : result.data;
    return { data: effectiveData };
  } catch (error) {
    logger.warn("[AI Stream] Fallback tool execution threw", {
      toolName,
      error: error instanceof Error ? error.message : String(error),
    });
    return null;
  }
}

/**
 * Emit the original error result when fallback is not possible.
 */
async function emitOriginalToolError(
  state: StreamLoopState,
  part: {
    type: "tool-error";
    toolCallId: string;
    toolName: string;
    error?: JSONValue;
  },
  toolMessageId: string,
  toolCallData: {
    toolCall: ToolCall;
    parentId: string | null;
  },
  errorType = ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
): Promise<{
  currentParentId: string | null;
}> {
  const { ctx, threadId, isIncognito, userId, logger, t, model, skill } =
    state.p;
  const { sequenceId, dbWriter } = ctx;

  // Build a proper ErrorResponseType from the SDK error.
  // The SDK's part.error is JSONValue - it may be a string, object, or anything.
  // We never trust it to be ErrorResponseType; always wrap via fail().
  const sdkError = "error" in part ? part.error : undefined;
  const sdkErrorMessage =
    sdkError &&
    typeof sdkError === "object" &&
    sdkError !== null &&
    "message" in sdkError &&
    typeof sdkError.message === "string"
      ? sdkError.message
      : typeof sdkError === "string"
        ? sdkError
        : undefined;

  const error: ErrorResponseType = sdkErrorMessage
    ? fail({
        message: t("errors.toolExecutionErrorDetail", {
          error: sdkErrorMessage,
        }),
        errorType,
      })
    : fail({
        message: t("errors.toolExecutionFailed"),
        errorType,
      });

  logger.debug("[AI Stream] Tool error event received", {
    toolName: part.toolName,
    error,
    toolCallId: part.toolCallId,
    messageId: toolMessageId,
  });

  const toolCallWithError: ToolCall = {
    ...toolCallData.toolCall,
    error,
    isPartial: false,
    // Terminal state: without it the tool message stays status-null
    // forever — a permanently-"pending" dead end in the thread.
    status: "failed",
  };

  await dbWriter.emitToolResult({
    toolMessageId,
    threadId,
    parentId: toolCallData.parentId,
    userId,
    model,
    skill,
    sequenceId,
    toolCall: toolCallWithError,
    toolName: part.toolName,
    result: undefined,
    error,
    skipSseEmit: false,
  });

  logger.debug("[AI Stream] TOOL_RESULT event sent (error)", {
    messageId: toolMessageId,
    toolName: part.toolName,
    isIncognito,
  });

  return {
    currentParentId: toolMessageId,
  };
}
