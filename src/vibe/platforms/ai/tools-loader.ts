/**
 * AI Tools Loader
 * ONLY file in AI folder - creates AI SDK CoreTool objects from endpoints
 * All other logic (discovery, filtering, execution) is in shared/
 */

import "server-only";

import { asSchema, jsonSchema, type JSONSchema7, tool, type ToolSet } from "ai";
import { type ToolExecutionContext } from "next-vibe/core/execution-context";
import { z } from "zod";

import { getEndpoint } from "@/generated/endpoints/endpoint";

import { claimExecuteToolCallId } from "../../agent/ai-stream/repository/core/stream";
import { normalizeExecuteToolArgs } from "../../agent/ai-stream/repository/loop/execute-tool-args";
import {
  AI_RUN_ALIAS,
  hasAiRunModelSource,
} from "../../agent/ai-stream/run/constants";
import {
  FOLDER_ALLOWS_REMOTE_TOOLS,
  FOLDER_BLOCKED_CALLBACK_MODES,
} from "../../agent/chat/config";
import { withMediaMarkdownLink } from "../../agent/chat/storage/storage-url";
import { THREAD_RENAME_ALIAS } from "../../agent/chat/threads/rename/constants";
import {
  CORTEX_EDIT_ALIAS,
  CORTEX_READ_ALIAS,
  CORTEX_WRITE_ALIAS,
} from "../../agent/cortex/constants";
import { getEnvAvailability } from "../../agent/env-availability";
import { FETCH_URL_ALIAS } from "../../agent/fetch-url-content/constants";
import { publicFetchUrlSchema } from "../../agent/fetch-url-content/public-url";
import { IMAGE_GEN_ALIAS } from "../../agent/image-generation/constants";
import { getUnavailableModelIds } from "../../agent/models/all-models";
import { VIDEO_GEN_ALIAS } from "../../agent/video-generation/constants";
import { AGENT_VIEW_IMAGE_ALIAS } from "../../agent/view-image/constants";
import { viewImageToolReferenceSchema } from "../../agent/view-image/reference";
import { WEB_SEARCH_ALIAS } from "../../agent/web-search/constants";
import {
  endpointToToolName,
  getPreferredToolName,
} from "../../core/core-utils/path";
import type { CreateApiEndpointAny } from "../../core/definition/endpoint-base";
import { FieldUsage } from "../../core/definition/enums";
import type { CountryLanguage } from "../../core/i18n/core/config";
import { permissionsRegistry } from "../../core/permissions/registry";
import { ErrorResponseTypes, fail } from "../../core/route/response.schema";
import { type WidgetData } from "../../core/utils/json";
import { parseError } from "../../core/utils/parse-error";
import {
  CallbackMode,
  CallbackModeDB,
  type CallbackModeValue,
  EXECUTE_TOOL_ALIAS,
} from "../../execute-tool/constants";
import type { JwtPayloadType } from "../../identity/auth/types";
import { filterUserPermissionRoles } from "../../identity/roles/enum";
import type { EndpointLogger } from "../../logger/types";
import { RunningTaskRegistry } from "../../tasks/watchdog/registry";
import {
  collectServerDefaults,
  generateSchemaForUsage,
} from "../../unified-ui/_shared/utils";
import { Platform } from "../platforms";
import {
  EXECUTE_TOOL_ENVELOPE_HINT,
  rawToolArgumentSchema,
  toolCallbackModes,
  toolFieldEvidence,
  toolSchemaSummary,
  unknownToolFields,
} from "./tool-arguments";
import { dropEnumValues, toolInputToJsonSchema } from "./tool-json-schema";

/**
 * CoreTool type from AI SDK
 * This is the ONLY tool type we use - no custom wrappers or conversions
 * The actual types are inferred by the tool() function at creation time
 * We don't specify generic parameters - they're inferred from the tool() call
 */
export type CoreTool = ToolSet[string];

type RouteModelArgs = (
  args: Record<string, WidgetData>,
) => Record<string, WidgetData>;

const LOCAL_CATALOG_SLICE_MS = 8;

/**
 * Create AI SDK CoreTool from endpoint
 * This is the ONLY AI-specific logic - converting to AI SDK format
 */
export function createToolFromEndpoint(
  endpoint: CreateApiEndpointAny,
  context: {
    user: JwtPayloadType;
    locale: CountryLanguage;
    logger: EndpointLogger;
    toolExecutionContext: ToolExecutionContext;
    requiresConfirmation: boolean;
    routeModelArgs?: RouteModelArgs;
  },
): CoreTool {
  const { t } = endpoint.scopedTranslation.scopedT(context.locale);
  // Generate description
  const description = t(endpoint.description || endpoint.title);

  // Generate Zod schema from fields (with transforms)
  // Pass caller roles so `visibleFor`-gated fields are excluded from the AI tool schema
  const permissionRoles = filterUserPermissionRoles(context.user.roles);
  const zodSchemaWithTransforms = generateInputSchema(
    endpoint,
    permissionRoles,
  );

  // Provider-safe draft-7 JSON Schema (recursive refs inlined, see tool-json-schema.ts)
  const jsonSchemaObject = toolInputToJsonSchema(zodSchemaWithTransforms);

  // Preferred name (alias if available): Used for AI SDK, execution, and all lookups
  const toolName = getPreferredToolName(endpoint);

  // Inject optional control parameters into the JSON schema so the AI knows
  // it can pass them alongside regular tool args. These are stripped during
  // validation and handled separately by tool-call-handler and the execute handler.
  //
  // Skip injection for:
  // - await-task: has its own stream-pause mechanism, callbackMode would interfere
  // - execute-tool: has callbackMode as a native field in its definition schema
  const schemaObj = jsonSchemaObject as JSONSchema7 & {
    properties?: Record<string, JSONSchema7>;
  };
  if (toolName === EXECUTE_TOOL_ALIAS) {
    // The shared endpoint defaults omitted input for zero-argument calls.
    // Tell the model to supply the target's input explicitly, even if empty.
    schemaObj.required = [...new Set([...(schemaObj.required ?? []), "input"])];
  }
  const blockedModes = new Set(
    FOLDER_BLOCKED_CALLBACK_MODES[context.toolExecutionContext.rootFolderId] ??
      [],
  );
  // execute-tool's callbackMode is a native definition field - its generated
  // enum still lists every mode. Narrow it to what this folder allows and say
  // so in the description, otherwise the model picks e.g. wakeUp in incognito
  // and only learns at execution time that the mode is blocked.
  const nativeCallbackMode = schemaObj.properties?.callbackMode;
  if (
    toolName === EXECUTE_TOOL_ALIAS &&
    blockedModes.size > 0 &&
    nativeCallbackMode &&
    Array.isArray(nativeCallbackMode.enum)
  ) {
    nativeCallbackMode.enum = nativeCallbackMode.enum.filter(
      (m) => typeof m !== "string" || !blockedModes.has(m),
    );
    nativeCallbackMode.description =
      `${nativeCallbackMode.description ?? ""} Not available in this conversation: ${[...blockedModes].join(", ")}.`.trim();
  }
  if (toolName !== "await-task" && toolName !== EXECUTE_TOOL_ALIAS) {
    // Filter out callback modes blocked for this folder type.
    const allowedModes = allCallbackModes.filter((m) => !blockedModes.has(m));

    if (!schemaObj.properties) {
      schemaObj.properties = {};
    }
    if (allowedModes.length > 0) {
      schemaObj.properties.callbackMode = {
        type: "string",
        enum: allowedModes,
        description:
          "OMIT for normal tool calls - result is returned synchronously, loop continues. " +
          "Only set when you need async: " +
          "'detach' - fire-and-forget, returns {taskId}, use await-task later. " +
          "'wakeUp' - fire-and-forget, result auto-injected when ready, do NOT call await-task. " +
          "'endLoop' - stops entire AI turn after this batch, use ONLY as final action. " +
          "'approve' - requires user confirmation before executing.",
      };
    }
  }

  // Wrap JSON Schema in AI SDK's jsonSchema() function
  // This creates a FlexibleSchema that the AI SDK can use
  const argumentSchema = rawToolArgumentSchema(
    schemaObj,
    zodSchemaWithTransforms,
    toolName === EXECUTE_TOOL_ALIAS ? normalizeExecuteToolArgs : undefined,
  ).superRefine(async (raw, ctx) => {
    if (toolName !== EXECUTE_TOOL_ALIAS) {
      if (endpoint.aliases?.includes(AI_RUN_ALIAS)) {
        for (const message of aiRunModelSourceIssues(raw)) {
          ctx.addIssue({ code: "custom", path: ["skill"], message });
        }
      }
      return;
    }
    const normalized = normalizeExecuteToolArgs(raw);
    const {
      toolName: targetName,
      input,
      instanceId,
    } = context.routeModelArgs?.(normalized) ?? normalized;
    if (typeof targetName !== "string") {
      return;
    }
    if (targetName === EXECUTE_TOOL_ALIAS && !instanceId) {
      ctx.addIssue({
        code: "custom",
        path: ["toolName"],
        message: `Nested execute-tool envelope is ambiguous. ${EXECUTE_TOOL_ENVELOPE_HINT}`,
      });
      return;
    }
    if (targetName.includes("__") || instanceId) {
      // The receiving instance validates against its own deployed target.
      return;
    }
    for (const message of await modelTargetIssues(
      targetName,
      input,
      context.user,
    )) {
      ctx.addIssue({ code: "custom", path: ["input"], message });
    }
  });
  // Some provider adapters invoke execute directly. Validate those calls too,
  // while avoiding a second target-schema lookup for the SDK's validated input.
  const validatedCalls = new WeakSet<Record<string, WidgetData>>();
  const inputSchema = jsonSchema<Record<string, WidgetData>>(jsonSchemaObject, {
    validate: async (value) => {
      const result = await argumentSchema.safeParseAsync(value);
      if (!result.success) {
        return { success: false, error: result.error };
      }
      validatedCalls.add(result.data);
      return { success: true, value: result.data };
    },
  });

  return tool({
    description:
      toolName === EXECUTE_TOOL_ALIAS
        ? `${description} ${EXECUTE_TOOL_ENVELOPE_HINT}`
        : description,
    inputSchema,
    execute: async (params, options) => {
      if (!validatedCalls.delete(params)) {
        const checked = await argumentSchema.safeParseAsync(params);
        if (!checked.success) {
          const { scopedTranslation } = await import("./i18n");
          return fail({
            message: scopedTranslation
              .scopedT(context.locale)
              .t("executor.errors.parameterValidationFailed", {
                errors: checked.error.message,
              }),
            errorType: ErrorResponseTypes.VALIDATION_ERROR,
          });
        }
      }
      // Extract callbackMode from params - async modes (detach, wakeUp) route through
      // RouteExecuteRepository which handles task creation, backfill, and resume-stream.
      // For execute-tool itself, callbackMode must stay in restParams so the route
      // handler receives it (execute-tool handles all callbackModes natively).
      const normalized =
        toolName === EXECUTE_TOOL_ALIAS
          ? normalizeExecuteToolArgs(params)
          : params;
      if (normalized !== params) {
        context.logger.info("[ToolsLoader] Normalized model tool arguments", {
          toolName,
          callbackMode: CallbackModeDB.find(
            (mode) => mode === normalized["callbackMode"],
          ),
        });
      }
      const dispatchArgs = context.routeModelArgs?.(normalized) ?? normalized;
      const { callbackMode: callbackModeParam, ...strippedParams } =
        dispatchArgs;
      const baseParams =
        toolName === EXECUTE_TOOL_ALIAS && callbackModeParam !== undefined
          ? { ...strippedParams, callbackMode: callbackModeParam }
          : strippedParams;

      // Apply field-level serverDefault callbacks for hidden fields.
      // Fields with hiddenForPlatforms are stripped from the AI tool schema,
      // but serverDefault resolves trusted values from request context.
      const serverDefaults = collectServerDefaults(
        endpoint.fields,
        permissionRoles,
        Platform.AI,
      );
      const serverDefaultPatch: Record<string, WidgetData> = {};
      if (Object.keys(serverDefaults).length > 0) {
        const ctx = {
          user: context.user,
          locale: context.locale,
          platform: Platform.AI as Platform,
          toolExecutionContext: context.toolExecutionContext,
        };
        for (const [key, resolver] of Object.entries(serverDefaults)) {
          const resolved = await resolver(ctx);
          if (resolved !== undefined) {
            serverDefaultPatch[key] = resolved;
          }
        }
      }

      const restParams: Record<string, WidgetData> = {
        ...baseParams,
        ...serverDefaultPatch,
      };

      // CallbackMode is imported at the top of the file - use it directly (no async import needed)
      const callbackMode = CallbackModeDB.find(
        (mode) => mode === callbackModeParam,
      );

      context.logger.debug("[ToolsLoader] CoreTool execute called", {
        toolName,
        callbackMode,
        threadId: context.toolExecutionContext.threadId,
        aiMessageId: context.toolExecutionContext.aiMessageId,
        toolExecutionContextRef: !!context.toolExecutionContext,
      });
      // Defense in depth: reject callback modes blocked for this folder type
      // even if the AI bypassed the schema enum restriction.
      const folderBlockedModes =
        FOLDER_BLOCKED_CALLBACK_MODES[
          context.toolExecutionContext.rootFolderId
        ] ?? [];
      if (callbackMode && folderBlockedModes.includes(callbackMode)) {
        context.logger.warn(
          "[ToolsLoader] Blocked callbackMode for restricted folder",
          {
            toolName,
            callbackMode,
            rootFolderId: context.toolExecutionContext.rootFolderId,
          },
        );
        return {
          error:
            "This callback mode is not available in this conversation type.",
          hint: "Use synchronous execution (omit callbackMode) instead.",
        };
      }

      // Race tool execution against the abort signal so cancellation
      // kills even long-running tool calls immediately.
      const streamSignal = context.toolExecutionContext.abortSignal;
      const callSignal = options?.abortSignal;
      const abortSignal =
        streamSignal && callSignal
          ? AbortSignal.any([streamSignal, callSignal])
          : (streamSignal ?? callSignal);
      const executeToolInline = async (): Promise<WidgetData> => {
        // Detach and wakeUp need task creation + backfill + resume-stream scheduling.
        // Route through RouteExecuteRepository which handles both modes.
        // execute-tool always routes through RouteExecuteRepository directly
        // so callerToolCallId (options.toolCallId) is available for deduplication.
        // If this tool requires confirmation, do NOT execute it.
        // The stream layer sets stepHasToolsAwaitingConfirmation=true and aborts at finish-step.
        // Confirmation UI shows, user confirms, then tool-confirmation-handler executes.
        // Return a placeholder so the AI SDK has a result and the stream ends cleanly.
        if (context.requiresConfirmation) {
          context.logger.info(
            "[ToolsLoader] tool requires confirmation - returning placeholder without executing",
            { toolName, callbackMode },
          );
          return {
            status: "waiting_for_confirmation",
            hint: "Waiting for user confirmation before executing.",
          };
        }

        // All tools route through RouteExecuteRepository so execute-tool is the single
        // execution path. This covers WAIT, END_LOOP, DETACH, WAKE_UP, APPROVE, and
        // plain synchronous tools with no callbackMode.
        //
        // For WAIT/END_LOOP modes: eagerly mark waitingForRemoteResult on the SHARED
        // toolExecutionContext SYNCHRONOUSLY (before any await). The AI SDK can emit finish-step
        // concurrently with async tool execution. If we wait until after DB operations in
        // RouteExecuteRepository.execute(), FinishStep fires while waitingForRemoteResult
        // is still undefined and skips the REMOTE_TOOL_WAIT abort, leaving thread "idle".
        // We eagerly set it now, then reset it after execute() if no WAIT task was created.
        // For execute-tool: effective callbackMode is in restParams.callbackMode.
        const earlyCallbackMode =
          toolName === EXECUTE_TOOL_ALIAS
            ? (restParams.callbackMode ?? CallbackMode.WAIT)
            : callbackMode;
        // For execute-tool: only eagerly set waitingForRemoteResult when there IS a remote
        // instanceId (remote WAIT creates a task that blocks the stream). For local inline
        // execution (no instanceId), execute-tool runs generate_image etc. synchronously and
        // the result is returned inline — setting waitingForRemoteResult=true here would cause
        // processToolResult to skip writing the result to DB (it checks the flag before execute()
        // returns and resets it), leaving the thread with a tool-call but no tool-result →
        // AI_MissingToolResultsError on the next step.
        const isRemoteExecuteToolWait =
          toolName === EXECUTE_TOOL_ALIAS &&
          restParams.instanceId !== undefined &&
          restParams.instanceId !== null;
        const didEagerlySetWaiting =
          (earlyCallbackMode === CallbackMode.WAIT ||
            earlyCallbackMode === CallbackMode.END_LOOP) &&
          !!context.toolExecutionContext &&
          (toolName !== EXECUTE_TOOL_ALIAS || isRemoteExecuteToolWait);
        if (didEagerlySetWaiting) {
          context.toolExecutionContext.waitingForRemoteResult = true;
        }

        // Inject the correct toolMessageId for this specific parallel tool call.
        // pendingToolMessages is keyed by an EFFECTIVE toolCallId - populated
        // by the loop's tool-call handler under the raw id normally, or under
        // a de-duplicated key when the provider reused the raw id for two
        // calls in one step (see duplicateToolCallKeys on toolExecutionContext).
        // claimExecuteToolCallId resolves which one THIS execute()
        // invocation corresponds to (executeClaimCount tracks how many times
        // we've claimed for this raw id so far - shared with no one else).
        // The AI SDK may call execute() before stream-part-handler processes the tool-call event,
        // so spin-wait up to 200ms (20 × 10ms) for the entry to appear.
        // Resolve per-call toolMessageId BEFORE touching shared toolExecutionContext.
        // Two parallel tools each have a distinct options.toolCallId.
        // We must NOT write to context.toolExecutionContext.callerToolCallId (shared) here —
        // that would race with the sibling call and both would end up with the same ID.
        // Instead, resolve the values locally and pass a per-call context snapshot.
        let perCallToolMessageId: string | undefined;
        let perCallLeafMessageId: string | null = null;
        let effectiveToolCallId = options?.toolCallId;
        let perCallPending: PendingToolEntry | undefined;

        if (options?.toolCallId && context.toolExecutionContext) {
          effectiveToolCallId = claimExecuteToolCallId(
            context.toolExecutionContext,
            options.toolCallId,
          );
          let pending =
            context.toolExecutionContext.pendingToolMessages?.get(
              effectiveToolCallId,
            );
          if (!pending) {
            // Brief spin-wait: stream-part-handler is processing the tool-call event concurrently.
            // In practice this resolves within 1-2 ticks; 200ms cap is a generous safety bound.
            for (let i = 0; i < 20 && !pending; i++) {
              await new Promise<void>((resolve) => {
                setTimeout(resolve, 10);
              });
              pending =
                context.toolExecutionContext.pendingToolMessages?.get(
                  effectiveToolCallId,
                );
            }
          }
          if (pending) {
            perCallPending = pending;
            perCallToolMessageId = pending.messageId;
            perCallLeafMessageId =
              pending.toolCallData?.parentId ??
              context.toolExecutionContext.leafMessageId ??
              null;
          }
        }

        const { RouteExecuteRepository } =
          await import("../../execute-tool/repository");
        const { scopedTranslation: executeScopedT } = await import("./i18n");
        const { t: execT } = executeScopedT.scopedT(context.locale);

        // execute-tool: restParams already has the correct shape ({ toolName, input, callbackMode, instanceId? })
        // Other tools: wrap in { toolName, input: restParams, callbackMode }
        const { default: dispatchDefinition } =
          await import("../../execute-tool/definition");
        // Apply the schema's execution defaults only here. The SDK call and
        // history keep the original model arguments, including an omitted mode.
        const executeData = dispatchDefinition.POST.requestSchema.safeParse(
          toolName === EXECUTE_TOOL_ALIAS
            ? restParams
            : { toolName, input: restParams, callbackMode },
        );
        if (!executeData.success) {
          return fail({
            message: execT("executor.errors.parameterValidationFailed", {
              errors: executeData.error.message,
            }),
            errorType: ErrorResponseTypes.VALIDATION_ERROR,
          });
        }

        // Build a per-call context snapshot with the resolved IDs.
        // Reset waitingForRemoteResult to false in the copy so we can detect whether
        // RouteExecuteRepository.execute() actually created a WAIT task (sets it to true).
        // This avoids mutating the shared toolExecutionContext which would race with sibling parallel calls.
        const perCalltoolExecutionContext = context.toolExecutionContext
          ? {
              ...context.toolExecutionContext,
              abortSignal,
              waitingForRemoteResult: false as boolean | undefined,
              // Effective (possibly de-duplicated) id, not the raw SDK id -
              // nested lookups (local.ts, remote.ts, guards.ts) read this
              // field back out of pendingToolMessages, so it must match
              // whatever key the entry actually lives under.
              callerToolCallId: effectiveToolCallId,
              currentToolMessageId:
                perCallToolMessageId ??
                context.toolExecutionContext.currentToolMessageId,
              leafMessageId:
                perCallLeafMessageId ??
                context.toolExecutionContext.leafMessageId,
              // Pass the tool's configured stream timeout so execute-tool/escalateToTask
              // can use it instead of the hardcoded 90s default.
              // undefined = not set on definition → callers use default 90_000.
              callerTimeoutMs: endpoint.streamTimeoutMs,
            }
          : context.toolExecutionContext;

        context.logger.debug(
          "[ToolsLoader] executing via RouteExecuteRepository",
          {
            toolName,
            callbackMode,
            callerToolCallId: options?.toolCallId,
            currentToolMessageId:
              perCalltoolExecutionContext?.currentToolMessageId,
            aiMessageId: context.toolExecutionContext.aiMessageId,
          },
        );

        const result = await RouteExecuteRepository.execute(
          executeData.data,
          context.user,
          context.locale,
          context.logger,
          execT,
          perCalltoolExecutionContext ?? context.toolExecutionContext,
          Platform.AI,
        );

        // Propagate waitingForRemoteResult back to the shared toolExecutionContext.
        // perCalltoolExecutionContext started with waitingForRemoteResult=false; execute() sets it
        // to true only when a real remote WAIT/END_LOOP task was created.
        // If execute() did NOT create a WAIT task, reset the eager flag we set above.
        // Propagate the confirmation gate back to the shared toolExecutionContext.
        // execute-tool's gate sets the flag on the per-call snapshot; stopWhen
        // and finish-step read the shared context - without this the stream
        // would start the AI-response turn despite the pending confirmation.
        if (
          perCalltoolExecutionContext?.stepHasToolsAwaitingConfirmation &&
          context.toolExecutionContext
        ) {
          context.toolExecutionContext.stepHasToolsAwaitingConfirmation = true;
        }

        // Record THIS call's own outcome on its pending entry: the result
        // handler must not read a parallel sibling's remote wait as its own
        // (a rename-thread next to a remote endLoop call lost its result and
        // stayed pending forever).
        if (perCallPending) {
          perCallPending.remoteWait =
            perCalltoolExecutionContext?.waitingForRemoteResult === true;
        }
        if (perCalltoolExecutionContext?.waitingForRemoteResult) {
          // Confirm: a real WAIT task was created - keep the shared flag true
          if (context.toolExecutionContext) {
            context.toolExecutionContext.waitingForRemoteResult = true;
          }
        } else if (didEagerlySetWaiting && context.toolExecutionContext) {
          // No WAIT task created (e.g. local execution, direct HTTP, dedup) - reset
          context.toolExecutionContext.waitingForRemoteResult = false;
        }

        if (!result.success) {
          return result;
        }

        // Media results get a ready-to-paste markdown link: models rebuilding
        // the link from the bare URL drop the /files segment.
        return withMediaMarkdownLink(result.data as WidgetData);
      };

      // If no abort signal, just run inline
      if (!abortSignal) {
        return executeToolInline();
      }

      // Already aborted - bail immediately
      if (abortSignal.aborted) {
        context.logger.info(
          "[ToolsLoader] Stream already cancelled - skipping tool",
          { toolName },
        );
        return { error: "Stream cancelled" };
      }

      // Race: tool execution vs abort signal
      // When abort fires, the promise rejects immediately with AbortError.
      // The tool may keep running in the background but the stream moves on.
      return Promise.race([
        executeToolInline(),
        new Promise<never>((...[, reject]) => {
          const onAbort = (): void => {
            reject(new Error("User cancelled stream"));
          };
          abortSignal.addEventListener("abort", onAbort, { once: true });
        }),
      ]);
    },
  });
}

/** One entry of the stream's pendingToolMessages map. */
type PendingToolEntry =
  NonNullable<ToolExecutionContext["pendingToolMessages"]> extends Map<
    string,
    infer Entry
  >
    ? Entry
    : never;

const allCallbackModes = ["detach", "wakeUp", "endLoop", "approve"];
const AI_RUN_MODEL_SOURCE_HINT =
  "Include an existing skill or favoriteId inside input to select the model for ai-run. Use a favorite ID returned by favorites.";
const AI_RUN_SKILL_REFERENCE_HINT =
  "Use the exact skill ID returned by skills, such as 'thea' or 'thea__cheap-smart'.";
const aiRunModelSourceSchema = z
  .object({
    skill: z.string().optional(),
    favoriteId: z.string().optional(),
  })
  .refine(hasAiRunModelSource);

function aiRunModelSourceIssues(input: WidgetData): string[] {
  const result = aiRunModelSourceSchema.safeParse(input);
  if (!result.success) {
    return [AI_RUN_MODEL_SOURCE_HINT];
  }
  const { favoriteId, skill } = result.data;
  // A favorite supplies its own skill. Leave identifiers without separators
  // to the resolver, which supports UUIDs, legacy aliases and model IDs.
  if (!favoriteId?.trim() && skill && /[\s/\\]/.test(skill)) {
    return [AI_RUN_SKILL_REFERENCE_HINT];
  }
  return [];
}

/**
 * Generate Zod input schema from endpoint fields
 * Combines RequestData and RequestUrlParams for AI tools
 * @param userRoles - Caller roles for field-level visibility enforcement
 */
export function generateInputSchema(
  endpoint: CreateApiEndpointAny,
  userRoles: ReturnType<typeof filterUserPermissionRoles>,
): z.ZodObject<Record<string, z.ZodTypeAny>> {
  if (!endpoint.fields) {
    return z.object({});
  }

  try {
    // Combine request data and URL params
    // Pass Platform.AI so fields with hiddenForPlatforms including AI are excluded
    const requestDataSchema = generateSchemaForUsage<
      typeof endpoint.fields,
      FieldUsage.RequestData
    >(endpoint.fields, FieldUsage.RequestData, userRoles, Platform.AI) as
      | z.ZodObject<Record<string, z.ZodTypeAny>>
      | z.ZodNever;

    const urlPathParamsSchema = generateSchemaForUsage<
      typeof endpoint.fields,
      FieldUsage.RequestUrlParams
    >(endpoint.fields, FieldUsage.RequestUrlParams, userRoles, Platform.AI) as
      | z.ZodObject<Record<string, z.ZodTypeAny>>
      | z.ZodNever;

    const combinedShape: { [key: string]: z.ZodTypeAny } = {};

    if (requestDataSchema instanceof z.ZodObject) {
      Object.assign(combinedShape, requestDataSchema.shape);
    }

    if (urlPathParamsSchema instanceof z.ZodObject) {
      Object.assign(combinedShape, urlPathParamsSchema.shape);
    }

    if (Object.keys(combinedShape).length === 0) {
      return z.object({});
    }

    return z.object(combinedShape);
  } catch {
    return z.object({});
  }
}

async function getAccessibleModelTarget(
  toolName: string,
  user: JwtPayloadType,
): Promise<CreateApiEndpointAny | null> {
  // Match the executor's supported aliases, including older prefixed route IDs.
  const name = toolName.trim();
  const endpoint =
    (await getEndpoint(name)) ??
    (name.includes("_")
      ? await getEndpoint(name.replaceAll("_", "-"))
      : null) ??
    (!name.startsWith("vibe_") ? await getEndpoint(`vibe_${name}`) : null);
  return endpoint &&
    permissionsRegistry.validateEndpointAccess(endpoint, user, Platform.AI)
      .allowed
    ? endpoint
    : null;
}

/** Source fields of a failed local model call, before dispatch defaults. */
export async function modelTargetFieldEvidence(
  toolName: string,
  input: WidgetData,
  user: JwtPayloadType,
): Promise<ReturnType<typeof toolFieldEvidence> | undefined> {
  const endpoint = await getAccessibleModelTarget(toolName, user);
  if (!endpoint) {
    return undefined;
  }
  const schema = generateInputSchema(
    endpoint,
    filterUserPermissionRoles(user.roles),
  );
  return toolFieldEvidence(toolInputToJsonSchema(schema), input);
}

/** Validate the model's own target fields before confirmation, dispatch or caller defaults. */
export async function modelTargetIssues(
  toolName: string,
  input: WidgetData,
  user: JwtPayloadType,
  source: "model" | "remote-dispatch" = "model",
): Promise<string[]> {
  const endpoint = await getAccessibleModelTarget(toolName, user);
  if (!endpoint) {
    return [];
  }
  const schema = generateInputSchema(
    endpoint,
    filterUserPermissionRoles(user.roles),
  );
  let modelInput = input;
  if (
    source === "remote-dispatch" &&
    input &&
    typeof input === "object" &&
    !Array.isArray(input) &&
    !(input instanceof Date)
  ) {
    // The caller may already have resolved hidden fields (e.g. the threadId
    // for rename-thread). They still go through the receiving route's filter.
    const declared =
      endpoint.requestSchema instanceof z.ZodObject
        ? endpoint.requestSchema.shape
        : {};
    modelInput = Object.fromEntries(
      Object.entries(input).filter(
        ([key]) =>
          Object.hasOwn(schema.shape, key) || !Object.hasOwn(declared, key),
      ),
    );
  }
  const offeredSchema = toolInputToJsonSchema(schema);
  const issues = unknownToolFields(offeredSchema, modelInput, "input");
  if (
    source === "model" &&
    endpoint.aliases?.some(
      (alias) =>
        alias === WEB_SEARCH_ALIAS ||
        alias === THREAD_RENAME_ALIAS ||
        alias === CORTEX_READ_ALIAS ||
        alias === CORTEX_WRITE_ALIAS ||
        alias === CORTEX_EDIT_ALIAS ||
        alias === FETCH_URL_ALIAS,
    )
  ) {
    // These tools require their target in the model's own input. Name the
    // missing field before dispatch so the next call can supply it.
    const { missingRequiredFields } = toolFieldEvidence(
      offeredSchema,
      modelInput,
    );
    issues.push(
      ...missingRequiredFields.map((field) => `input.${field}: required`),
    );
  }
  if (
    modelInput &&
    typeof modelInput === "object" &&
    !Array.isArray(modelInput) &&
    !(modelInput instanceof Date) &&
    Object.hasOwn(modelInput, "url")
  ) {
    const urlSchema = endpoint.aliases?.includes(FETCH_URL_ALIAS)
      ? publicFetchUrlSchema
      : endpoint.aliases?.includes(AGENT_VIEW_IMAGE_ALIAS)
        ? viewImageToolReferenceSchema
        : null;
    const urlResult = urlSchema?.safeParse(modelInput["url"]);
    if (urlResult && !urlResult.success) {
      issues.push(
        ...urlResult.error.issues.map((issue) => `input.url: ${issue.message}`),
      );
    }
  }
  if (source === "model" && endpoint.aliases?.includes(AI_RUN_ALIAS)) {
    // The AI field schema omits model and is rebuilt from individual fields.
    // Restore this endpoint's cross-field requirement for model arguments.
    issues.push(...aiRunModelSourceIssues(modelInput));
  }
  return issues;
}

/**
 * Build a compact one-line schema summary for a tool catalog entry.
 * Extracts property names and their JSON Schema types from a Zod schema.
 * Returns empty string if the schema has no properties.
 */
function buildSchemaSummary(
  endpoint: CreateApiEndpointAny,
  userRoles: ReturnType<typeof filterUserPermissionRoles>,
  unavailableModelIds: ReadonlySet<string>,
): string {
  try {
    const zodSchema = generateInputSchema(endpoint, userRoles);
    const jsonSchemaObj = toolInputToJsonSchema(zodSchema);
    // Model / voice ids no configured provider can serve are not offered.
    dropEnumValues(jsonSchemaObj, unavailableModelIds);
    return toolSchemaSummary(jsonSchemaObj);
  } catch {
    return "{}";
  }
}

/**
 * Build a tool catalog string for injection into the system prompt.
 * The AI uses this to know which tools are available and what inputs they expect.
 * Native registrations advertise their input schemas directly. The other tools
 * are called through execute-tool.
 */
function buildToolCatalog(
  localEntries: Array<{
    preferredName: string;
    label: string;
    description: string;
    credits: number;
    schemaSummary: string;
    requiresConfirmation: boolean;
    native: boolean;
  }>,
  remoteEntries: Array<{
    fullName: string;
    label: string;
    description: string;
    credits: number;
  }>,
  callbackModes: readonly CallbackModeValue[],
): string {
  const modeDescriptions: Record<CallbackModeValue, string> = {
    [CallbackMode.WAIT]: "wait for a remote result",
    [CallbackMode.DETACH]: "return a taskId, then use await-task if needed",
    [CallbackMode.WAKE_UP]: "resume automatically when the result is ready",
    [CallbackMode.END_LOOP]: "stop the turn after this final action",
    [CallbackMode.APPROVE]: "request confirmation before execution",
  };
  const supportsCallbacks = callbackModes.length > 0;
  const hasNativeTools = localEntries.some((entry) => entry.native);
  const lines: string[] = [
    "<tool-catalog>",
    ...(hasNativeTools
      ? [
          "Call tools marked [native] directly by their exact name with their fields at the top level.",
        ]
      : []),
    `${hasNativeTools ? "Call the remaining tools" : "Execute any tool"} via: execute-tool({ toolName, input${supportsCallbacks ? ", callbackMode?" : ""} })`,
    EXECUTE_TOOL_ENVELOPE_HINT,
    "Omit instanceId for local tools. For remote tools, use the full name shown with its instance prefix.",
    supportsCallbacks
      ? `Omit callbackMode for a synchronous result. Set it alongside toolName when needed. Use async modes for long tasks whose result can arrive later. Choose from ${callbackModes.map((mode) => `${mode} (${modeDescriptions[mode]})`).join(", ")}.`
      : "Tool calls run synchronously in this conversation. Omit callbackMode.",
    "",
  ];
  for (const e of localEntries) {
    const native = e.native ? " [native]" : "";
    const confirm = e.requiresConfirmation ? " [confirm]" : "";
    const credits = e.credits > 0 ? ` | ${e.credits} credits` : "";
    const sourceHint =
      e.preferredName === AI_RUN_ALIAS
        ? ` ${AI_RUN_MODEL_SOURCE_HINT} ${AI_RUN_SKILL_REFERENCE_HINT}`
        : "";
    lines.push(
      `${e.preferredName}${native}${confirm} — ${e.description}${sourceHint} | input: ${e.schemaSummary}${credits}`,
    );
    if (e.preferredName === WEB_SEARCH_ALIAS) {
      lines.push(
        e.native
          ? 'Call web-search with {"query":"Vienna train schedules"}.'
          : 'Send the search terms in input.query. Example arguments: {"toolName":"web-search","input":{"query":"Vienna train schedules"}}.',
      );
    } else if (e.preferredName === CORTEX_WRITE_ALIAS) {
      lines.push(
        e.native
          ? 'Call cortex-write with {"path":"/documents/notes/plan.md","content":"# Plan\\n\\nDraft the outline."}. Include the complete file text in content.'
          : 'Cortex write needs both the destination path and the complete file text as a JSON string. Use hyphens in file and folder names in place of underscores or percent signs. Example arguments: {"toolName":"cortex-write","input":{"path":"/documents/notes/plan.md","content":"# Plan\\n\\nDraft the outline."}}',
      );
    } else if (e.preferredName === CORTEX_EDIT_ALIAS) {
      lines.push(
        e.native
          ? 'Call cortex-edit with the complete path and one edit form. For a text edit, use {"path":"/documents/notes/plan.md","find":"Draft","replace":"Final"}. For a line edit, use {"path":"/documents/notes/plan.md","startLine":8,"endLine":8,"newContent":"Final"}. Line numbers start at 1. Omit fields from the other edit form.'
          : 'Use input.path with the complete file path. For a text edit send find and replace. For a line edit send startLine, endLine, and newContent. Use one form per call. Example arguments: {"toolName":"cortex-edit","input":{"path":"/documents/notes/plan.md","find":"Draft","replace":"Final"}}',
      );
    } else if (e.preferredName === CORTEX_READ_ALIAS) {
      lines.push(
        e.native
          ? 'Call cortex-read with {"path":"/documents/notes/plan.md"}. For an excerpt, set startLine to the first line to read, counting from 1, and use maxLines to limit the result.'
          : 'Send the tool name and path in one call. Example: {"toolName":"cortex-read","input":{"path":"/documents/notes/plan.md"}}.',
      );
      if (!e.native) {
        lines.push(
          "Send the complete file path in input.path. Use maxLines to limit the number of lines returned. Omit startLine.",
        );
      }
    } else if (e.preferredName === THREAD_RENAME_ALIAS) {
      lines.push(
        e.native
          ? 'Call rename-thread with {"title":"Trip plans","description":"The user is comparing train routes."}. Omit threadId.'
          : 'Rename the current thread. Omit threadId. Example arguments: {"toolName":"rename-thread","input":{"title":"Trip plans","description":"The user is comparing train routes."}}',
      );
    } else if (e.preferredName === IMAGE_GEN_ALIAS) {
      lines.push(
        e.native
          ? 'Call generate_image with {"prompt":"A goldfinch on a garden fence"}.'
          : 'Example arguments: {"toolName":"generate_image","input":{"prompt":"A goldfinch on a garden fence"}}',
      );
    } else if (e.preferredName === VIDEO_GEN_ALIAS) {
      lines.push(
        'For text-to-video, put the scene and motion in input.prompt. Example arguments: {"toolName":"generate_video","input":{"prompt":"A goldfinch takes off from a garden fence."}}. For image-to-video, include frameReferences inside input as an array of objects with url and role. Use role "first" for the starting image. Set input.duration in seconds only when the user asks for a length; it snaps to the nearest length the model supports. Omit aspectRatio and resolution. Video settings supply them.',
      );
    }
  }
  if (remoteEntries.length > 0) {
    lines.push("");
    for (const e of remoteEntries) {
      const credits = e.credits > 0 ? ` | ${e.credits} credits` : "";
      lines.push(
        `${e.fullName} [remote] — ${e.description} | input: any${credits}`,
      );
    }
  }
  lines.push("</tool-catalog>");
  return lines.join("\n");
}

/**
 * Load tools for AI streaming.
 * Registers execute-tool and any explicitly promoted local tool schemas.
 * All tool metadata is collected into toolsMeta for UI/billing.
 * A tool catalog is injected into the system prompt so the AI knows available tools.
 */
export async function loadTools(params: {
  requestedTools: string[] | null | undefined;
  nativeToolAliases?: readonly string[];
  user: JwtPayloadType;
  locale: CountryLanguage;
  logger: EndpointLogger;
  systemPrompt: string;
  /** Map of tool IDs to their confirmation requirements (from API request) */
  toolConfirmationConfig?: Map<string, boolean>;
  /** Stream context - rootFolderId, threadId, aiMessageId, etc. */
  toolExecutionContext: ToolExecutionContext;
  /** A relay may route unprefixed tool names to the caller's catalog. */
  routeModelArgs?: RouteModelArgs;
}): Promise<{
  tools: ToolSet | undefined;
  toolsMeta: Map<
    string,
    { requiresConfirmation: boolean; credits: number; label: string }
  >;
  systemPrompt: string;
}> {
  // Empty array = explicitly no tools
  if (
    Array.isArray(params.requestedTools) &&
    params.requestedTools.length === 0
  ) {
    params.logger.debug("Empty tools array, skipping tool loading");
    return {
      tools: undefined,
      toolsMeta: new Map(),
      systemPrompt: params.systemPrompt,
    };
  }

  let stage = "model-availability";
  let activeTool: string | null = null;
  try {
    const toolNames = params.requestedTools ?? [];

    // Split into local and remote tool names
    // Remote tools are prefixed: "instanceId__toolName"
    const localToolNames: string[] = [];
    const remoteToolNames: string[] = [];
    for (const n of toolNames) {
      if (n.includes("__")) {
        remoteToolNames.push(n);
      } else {
        localToolNames.push(n);
      }
    }

    const toolsMeta = new Map<
      string,
      { requiresConfirmation: boolean; credits: number; label: string }
    >();

    const permissionRoles = filterUserPermissionRoles(params.user.roles);
    const unavailableModelIds = getUnavailableModelIds(
      await getEnvAvailability(),
    );

    // ── Local tools — build toolsMeta + catalog entries ───────────────────────
    stage = "local-endpoint-discovery";
    const loaded: CreateApiEndpointAny[] = [];
    const endDiscovery = params.toolExecutionContext.cronTaskId
      ? RunningTaskRegistry.beginPhase("ai-run:tool-definition-discovery")
      : undefined;
    try {
      for (const name of localToolNames) {
        activeTool = name;
        const endpoint = await getEndpoint(name);
        if (endpoint) {
          loaded.push(endpoint);
        }
      }
    } finally {
      endDiscovery?.();
    }
    activeTool = null;
    stage = "local-endpoint-permissions";
    const enabledEndpoints = loaded.filter(
      (e): e is CreateApiEndpointAny =>
        e !== null &&
        permissionsRegistry.validateEndpointAccess(e, params.user, Platform.AI)
          .allowed,
    );

    params.logger.debug("[Tools Loader] Loading requested tools", {
      requested: toolNames.length,
      local: enabledEndpoints.length,
      remote: remoteToolNames.length,
    });

    // Track the execute-tool endpoint for CoreTool creation
    let executeToolEndpoint: CreateApiEndpointAny | undefined;
    const nativeTools: ToolSet = {};

    const localCatalogEntries: Array<{
      preferredName: string;
      label: string;
      description: string;
      credits: number;
      schemaSummary: string;
      requiresConfirmation: boolean;
      native: boolean;
    }> = [];

    stage = "local-tool-catalog";
    const endCatalog = params.toolExecutionContext.cronTaskId
      ? RunningTaskRegistry.beginPhase("ai-run:local-tool-catalog")
      : undefined;
    try {
      let sliceStartedAt = performance.now();
      for (const endpoint of enabledEndpoints) {
        // Cold locale loading and tool schema generation both run synchronously.
        // Large catalogs must leave time for proxy traffic and stream timers.
        if (performance.now() - sliceStartedAt >= LOCAL_CATALOG_SLICE_MS) {
          await new Promise<void>((resolve) => {
            setImmediate(resolve);
          });
          sliceStartedAt = performance.now();
        }
        const internalToolName = endpointToToolName(endpoint);
        const preferredToolName = getPreferredToolName(endpoint);

        const requiresConfirmation =
          params.toolConfirmationConfig?.get(preferredToolName) ??
          params.toolConfirmationConfig?.get(internalToolName) ??
          endpoint.requiresConfirmation ??
          false;

        const { t: tEndpoint } = endpoint.scopedTranslation.scopedT(
          params.locale,
        );
        const label = tEndpoint(endpoint.title);
        const description = tEndpoint(endpoint.description ?? endpoint.title);

        toolsMeta.set(preferredToolName, {
          requiresConfirmation,
          credits: endpoint.credits ?? 0,
          label,
        });

        if (preferredToolName === EXECUTE_TOOL_ALIAS) {
          executeToolEndpoint = endpoint;
          // execute-tool itself does not appear in the catalog — it IS the call mechanism
          continue;
        }

        const native =
          params.nativeToolAliases?.includes(preferredToolName) ?? false;
        if (native) {
          nativeTools[preferredToolName] = createToolFromEndpoint(endpoint, {
            user: params.user,
            locale: params.locale,
            logger: params.logger,
            toolExecutionContext: params.toolExecutionContext,
            requiresConfirmation,
          });
        }
        localCatalogEntries.push({
          preferredName: preferredToolName,
          label,
          description,
          credits: endpoint.credits ?? 0,
          schemaSummary: buildSchemaSummary(
            endpoint,
            permissionRoles,
            unavailableModelIds,
          ),
          requiresConfirmation,
          native,
        });
      }
    } finally {
      endCatalog?.();
    }

    // ── Remote tools — build toolsMeta + catalog entries ──────────────────────
    const remoteCatalogEntries: Array<{
      fullName: string;
      label: string;
      description: string;
      credits: number;
    }> = [];

    activeTool = null;
    stage = "remote-tool-catalog";
    if (
      remoteToolNames.length > 0 &&
      !params.user.isPublic &&
      FOLDER_ALLOWS_REMOTE_TOOLS[params.toolExecutionContext.rootFolderId] !==
        false
    ) {
      // Group by instanceId so we fetch capabilities once per instance
      const byInstance = new Map<string, string[]>();
      for (const n of remoteToolNames) {
        const sepIdx = n.indexOf("__");
        const instanceId = n.slice(0, sepIdx);
        const existing = byInstance.get(instanceId) ?? [];
        existing.push(n);
        byInstance.set(instanceId, existing);
      }

      const { RemoteConnectionRepository } =
        await import("../../remote-connection/repository");

      for (const [instanceId, names] of byInstance) {
        const toolNameParts = names.map((fullName) =>
          fullName.slice(instanceId.length + 2),
        );
        const capabilities =
          await RemoteConnectionRepository.getCapabilitiesForTools(
            params.user.id,
            instanceId,
            toolNameParts,
          );
        if (!capabilities) {
          params.logger.debug("[Tools Loader] No capabilities for instance", {
            instanceId,
          });
          continue;
        }

        const capMap = new Map(capabilities.map((c) => [c.toolName, c]));

        for (const fullName of names) {
          // fullName = "hermes__ssh_exec_POST", toolName = "ssh_exec_POST"
          const toolNamePart = fullName.slice(instanceId.length + 2);
          const cap = capMap.get(toolNamePart);
          if (!cap) {
            params.logger.debug("[Tools Loader] Remote tool not in snapshot", {
              fullName,
              instanceId,
            });
            continue;
          }

          const requiresConfirmation =
            params.toolConfirmationConfig?.get(fullName) ?? false;

          toolsMeta.set(fullName, {
            requiresConfirmation,
            credits: cap.credits ?? 0,
            label: cap.title ?? fullName,
          });

          remoteCatalogEntries.push({
            fullName,
            label: cap.title ?? fullName,
            description: cap.description || cap.title,
            credits: cap.credits ?? 0,
          });
        }
      }
    }

    const totalToolCount =
      localCatalogEntries.length + remoteCatalogEntries.length;

    if (totalToolCount === 0 && !executeToolEndpoint) {
      return {
        tools: undefined,
        toolsMeta: new Map(),
        systemPrompt: params.systemPrompt,
      };
    }

    // The catalog exposes the rest of the available tools through execute-tool.
    activeTool = EXECUTE_TOOL_ALIAS;
    stage = "dispatch-endpoint-discovery";
    if (!executeToolEndpoint) {
      // execute-tool was not in the requested list — load it directly (it must always be available)
      const etEndpoint = await getEndpoint(EXECUTE_TOOL_ALIAS);
      if (etEndpoint) {
        executeToolEndpoint = etEndpoint;
      }
    }

    if (!executeToolEndpoint) {
      params.logger.error(
        "[Tools Loader] execute-tool endpoint not found — cannot register single-path tool",
        {},
      );
      return {
        tools: undefined,
        toolsMeta,
        systemPrompt: params.systemPrompt,
      };
    }

    stage = "dispatch-tool-schema";
    const executeTool = createToolFromEndpoint(executeToolEndpoint, {
      user: params.user,
      locale: params.locale,
      logger: params.logger,
      toolExecutionContext: params.toolExecutionContext,
      requiresConfirmation: false,
      routeModelArgs: params.routeModelArgs,
    });

    const tools: ToolSet = {
      [EXECUTE_TOOL_ALIAS]: executeTool,
      ...nativeTools,
    };

    // ── Inject tool catalog into system prompt ─────────────────────────────────
    stage = "dispatch-json-schema";
    const executeToolSchema = await asSchema(executeTool.inputSchema)
      .jsonSchema;
    const catalogText = buildToolCatalog(
      localCatalogEntries,
      remoteCatalogEntries,
      toolCallbackModes(executeToolSchema),
    );
    const enrichedSystemPrompt = `${params.systemPrompt}\n\n${catalogText}`;

    params.logger.debug("Tools created (single execute-tool path)", {
      catalogLocal: localCatalogEntries.length,
      catalogRemote: remoteCatalogEntries.length,
      toolsMeta: toolsMeta.size,
    });

    return { tools, toolsMeta, systemPrompt: enrichedSystemPrompt };
  } catch (error) {
    params.logger.error("Failed to load tools", parseError(error), {
      stage,
      toolAlias:
        activeTool && /^[a-z\d_-]{1,120}$/i.test(activeTool)
          ? activeTool
          : null,
    });
    return {
      tools: undefined,
      toolsMeta: new Map(),
      systemPrompt: params.systemPrompt,
    };
  }
}
