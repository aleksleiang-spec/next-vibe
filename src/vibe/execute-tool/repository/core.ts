/**
 * Execute-tool CORE — the low-level route executor every platform converges on.
 *
 * LEAN BY CONTRACT: this module's import graph must stay minimal (platform
 * enum, i18n, response schema, generated-endpoint lookup). It pulls in NONE of
 * execute-tool's orchestration (guards / local / remote / completion) — the
 * next-route hot path, where the handler and definition are already loaded,
 * uses it (via `preloadedHandler`) without dragging the executor graph into the
 * route bundle. Orchestration (callback modes, transports, task lifecycle)
 * layers on top in ./index.ts.
 *
 * Called only from inside execute-tool (index + handlers) — external code
 * goes through RouteExecuteRepository.execute / runInProcessTyped.
 */

import "server-only";

import type { ToolExecutionContext } from "next-vibe/core/execution-context";

import { scopedTranslation as systemScopedTranslation } from "@/_pages/shared/i18n";
import { getEndpoint } from "@/generated/endpoints/endpoint";

import { getFullPath } from "../../core/core-utils/path";
import type { CreateApiEndpointAny } from "../../core/definition/endpoint-base";
import type { CountryLanguage } from "../../core/i18n/core/config";
import type { GenericHandlerBase } from "../../core/route/handler";
import type { ResponseType } from "../../core/route/response.schema";
import {
  ErrorResponseTypes,
  fail,
  isContentResponse,
  isFileResponse,
  isStreamingResponse,
  success,
} from "../../core/route/response.schema";
import type { WidgetData } from "../../core/utils/json";
import { parseError } from "../../core/utils/parse-error";
import type { JwtPayloadType } from "../../identity/auth/types";
import {
  httpValidationEvidence,
  logRejectedAuthorityKeys,
  withHttpFailureSource,
} from "../../logger/security-event";
import type { EndpointLogger } from "../../logger/types";
import { isCliPlatform, Platform } from "../../platforms/platforms";
import { scopedTranslation as executeToolScopedTranslation } from "../i18n";
import {
  auditInputKeys,
  isEveryKeyUnknown,
  splitUrlPathArgs,
} from "./input-keys";
import {
  createPaidCallDedupe,
  paidCallKey,
  withZeroCreditCost,
} from "./paid-call-dedupe";
import { toAiToolResult } from "./result-ai-parts";

/** Identical paid calls in one thread/turn run once (see ./paid-call-dedupe). */
const paidCalls =
  createPaidCallDedupe<Awaited<ReturnType<GenericHandlerBase>>>();

export class RouteExecutionExecutor {
  /**
   * Execute generic handler - THE method ALL platforms use
   * toolName is the full path with method or alias - no parsing needed
   *
   * Standard handler signature: { data, urlPathParams, user, locale, logger, platform }
   *
   * urlPathParams is optional. When omitted (AI / MCP / run paths), args are
   * automatically split from `data` using the endpoint's requestUrlPathParamsSchema.
   * Callers that already have pre-split params (CLI) can pass urlPathParams directly.
   */
  public static async executeGenericHandler<TResult>(params: {
    toolName: string;
    data: Record<string, WidgetData>;
    /** Pre-split URL path params. If omitted, auto-split from data. */
    urlPathParams?: Record<string, WidgetData>;
    user: JwtPayloadType;
    locale: CountryLanguage;
    logger: EndpointLogger;
    platform: Platform;
    /** Stream context - rootFolderId, threadId, aiMessageId, etc. */
    toolExecutionContext: ToolExecutionContext;
    /** Pre-loaded route handler - avoids a second dynamic import when caller already loaded it */
    preloadedHandler?: GenericHandlerBase | null;
    /** Task row ID when the handler runs as a tracked async task (goroutine) */
    cronTaskId?: string;
  }): Promise<ResponseType<TResult>> {
    const { t } = systemScopedTranslation.scopedT(params.locale);
    // Some AI providers mangle tool names: underscores instead of hyphens, or
    // leading/trailing whitespace (e.g. " execute-tool", "execute_tool").
    // Normalize before lookup so the model variant doesn't matter — but only
    // as a fallback: canonical ids (`user_public_signup_POST`) ARE underscored.
    const trimmedToolName = params.toolName.trim();
    const hyphenatedToolName = trimmedToolName.replaceAll("_", "-");
    const underscoredToolName = trimmedToolName.replaceAll("-", "_");
    let effectiveToolName = trimmedToolName;
    try {
      let handlerResult = params.preloadedHandler ?? null;
      if (params.preloadedHandler === undefined) {
        // Retry with a short backoff: concurrent dynamic imports of a large
        // cyclic route graph can observe a PARTIAL module namespace (`.tools`
        // still undefined → TypeError) while another import of the same graph
        // is mid-evaluation. A beat later the fully-evaluated module is cached
        // and the same import succeeds.
        const { getRouteHandler, isRouteExcludedFromBuild } =
          await import("@/generated/routes/handlers");
        // Bundle-ignored routes (WEB_OFF, fs-scanning tools) are not part of
        // the Next.js server build: importing them can only fail with a
        // module-resolution error. Answer as the platform gate would.
        if (
          isRouteExcludedFromBuild(trimmedToolName) ||
          isRouteExcludedFromBuild(hyphenatedToolName) ||
          isRouteExcludedFromBuild(underscoredToolName) ||
          isRouteExcludedFromBuild(`vibe_${trimmedToolName}`)
        ) {
          params.logger.warn(
            "[Route Execution Executor] Tool not part of this server build",
            { toolName: params.toolName, platform: params.platform },
          );
          return fail({
            message: t("cli.vibe.errors.routeUnavailableOnServer", {
              toolName: params.toolName,
            }),
            errorType: ErrorResponseTypes.FORBIDDEN,
          });
        }
        // 8 attempts x 100ms backoff (2800ms total window). More, shorter
        // retries beat fewer, longer ones here: the partial-namespace window is
        // brief, so retrying sooner usually succeeds on attempt 2-3, while the
        // wider total window still covers a slow cold evaluation.
        for (let attempt = 0; attempt < 8; attempt++) {
          if (attempt > 0) {
            await new Promise((resolve) => {
              setTimeout(resolve, 100 * attempt);
            });
          }
          try {
            handlerResult = await getRouteHandler(trimmedToolName);
            if (!handlerResult && hyphenatedToolName !== trimmedToolName) {
              handlerResult = await getRouteHandler(hyphenatedToolName);
              if (handlerResult) {
                effectiveToolName = hyphenatedToolName;
              }
            }
            if (!handlerResult && underscoredToolName !== trimmedToolName) {
              handlerResult = await getRouteHandler(underscoredToolName);
              if (handlerResult) {
                effectiveToolName = underscoredToolName;
              }
            }
            // Canonical ids stored before the framework moved under src/vibe/
            // (graph nodes, skill tool lists) lack the "vibe_" segment, e.g.
            // "agent_chat_data-sources_chat-downvotes-total_POST". Resolve
            // them to the moved endpoint instead of failing the call.
            const legacyVibeToolName = `vibe_${trimmedToolName}`;
            if (!handlerResult && !trimmedToolName.startsWith("vibe_")) {
              handlerResult = await getRouteHandler(legacyVibeToolName);
              if (handlerResult) {
                effectiveToolName = legacyVibeToolName;
              }
            }
            break;
          } catch (importError) {
            if (attempt === 7) {
              // oxlint-disable-next-line restricted-syntax -- re-throw into the existing catch
              throw importError;
            }
          }
        }
      }

      if (!handlerResult) {
        return withHttpFailureSource(
          params.logger,
          fail({
            message: t("cli.vibe.errors.routeNotFound", {
              toolName: params.toolName,
            }),
            errorType: ErrorResponseTypes.INVALID_REQUEST_ERROR,
          }),
          "handler-result",
          "tool-route-not-in-local-catalog",
          {
            lookupSource:
              params.preloadedHandler === null
                ? "preloaded-miss"
                : "generated-registry",
            hasExplicitPathParams: params.urlPathParams !== undefined,
            lookupPlatform: params.platform,
          },
        );
      }

      // Split args: if urlPathParams was not provided by the caller, derive it
      // automatically from data using the endpoint schema.
      let resolvedData: Record<string, WidgetData> = params.data;
      let resolvedUrlPathParams: Record<string, WidgetData> =
        params.urlPathParams ?? {};

      const definition =
        await RouteExecutionExecutor.resolveDefinition(effectiveToolName);
      if (params.urlPathParams === undefined) {
        const split = RouteExecutionExecutor.splitArgs(definition, params.data);
        resolvedData = split.data;
        resolvedUrlPathParams = split.urlPathParams;
      }

      // Undeclared argument names are stripped by the target's schema before
      // validation, so a misnamed argument surfaces only as "field: received
      // undefined" (prod 2026-11-26: credits/admin-add got receivedKeys "").
      // Name them, never their values.
      const keyAudit = definition
        ? auditInputKeys({
            definition,
            data: resolvedData,
            urlPathParams: resolvedUrlPathParams,
          })
        : null;
      const { t: tExecuteTool } = executeToolScopedTranslation.scopedT(
        params.locale,
      );
      if (keyAudit) {
        const unknownKeys = keyAudit.unknownKeys.join(", ");
        const expectedKeys = keyAudit.expectedKeys.join(", ");
        const rejected =
          isEveryKeyUnknown(keyAudit) && params.platform !== Platform.CRON
            ? fail({
                message: tExecuteTool("errors.unknownInputKeys.noneReached", {
                  toolName: effectiveToolName,
                  unknownKeys,
                  expectedKeys,
                }),
                errorType: ErrorResponseTypes.VALIDATION_ERROR,
              })
            : null;
        if (
          rejected &&
          params.platform === Platform.NEXT_API &&
          logRejectedAuthorityKeys(
            params.logger,
            effectiveToolName,
            keyAudit.unknownKeys,
            rejected,
          )
        ) {
          return rejected;
        }
        // The CLI user and the AI model read the returned error inline.
        const logUnknown =
          isCliPlatform(params.platform) || params.platform === Platform.AI
            ? params.logger.debug.bind(params.logger)
            : params.logger.warn.bind(params.logger);
        logUnknown("[Route Execution Executor] Unknown input keys", {
          toolName: effectiveToolName,
          platform: params.platform,
          unknownKeys,
          expectedKeys,
          refusalDetail: {
            knownKeyCount: keyAudit.knownKeyCount,
            explicitPathParams: params.urlPathParams !== undefined,
            pathParamCount: Object.keys(resolvedUrlPathParams).length,
            bodyKeyCount: Object.keys(resolvedData).length,
          },
          ...httpValidationEvidence(
            params.logger,
            rejected ? "rejected" : "forwarded",
          ),
        });
        // Not one argument reaches the target: running it would use defaults
        // only. Stored cron inputs keep running (their target validates).
        if (rejected) {
          return rejected;
        }
      }

      // Execute handler - once per identical paid call in this thread/turn.
      // The handler owns billing, so a joined/reused duplicate is free.
      const handler = handlerResult;
      const { result, duplicate } = await paidCalls.run({
        key: await paidCallKey({
          toolName: effectiveToolName,
          data: resolvedData,
          urlPathParams: resolvedUrlPathParams,
          user: params.user,
          toolExecutionContext: params.toolExecutionContext,
        }),
        runId: params.toolExecutionContext.streamRunId,
        execute: () =>
          handler({
            data: resolvedData,
            urlPathParams: resolvedUrlPathParams,
            user: params.user,
            locale: params.locale,
            logger: params.logger,
            platform: params.platform,
            cronTaskId: params.cronTaskId,
            toolExecutionContext: params.toolExecutionContext,
          }),
        isReusable: (r) =>
          !isStreamingResponse(r) &&
          !isFileResponse(r) &&
          (isContentResponse(r) || r.success),
        logger: params.logger,
        toolName: effectiveToolName,
      });

      // Streaming responses are not supported in CLI/AI/MCP platforms
      if (isStreamingResponse(result)) {
        return fail({
          message: t("cli.vibe.errors.executionFailed"),
          errorType: ErrorResponseTypes.INTERNAL_ERROR,
        });
      }

      // File responses are not supported in CLI/AI/MCP platforms
      if (isFileResponse(result)) {
        return fail({
          message: t("cli.vibe.errors.executionFailed"),
          errorType: ErrorResponseTypes.INTERNAL_ERROR,
        });
      }

      // Content responses carry mixed content blocks (text + images). Every
      // surface but AI takes them as-is; AI needs the SDK's structured part
      // shape (see ./result-ai-parts for why).
      if (isContentResponse(result)) {
        if (params.platform === Platform.AI) {
          return success(toAiToolResult<TResult>(result.content));
        }
        return success(result as TResult);
      }

      if (result.success) {
        return success(
          duplicate ? withZeroCreditCost(result.data) : result.data,
          {
            ...(result.isErrorResponse && { isErrorResponse: true }),
            ...(result.performance && { performance: result.performance }),
          },
        );
      }

      // A validation failure next to dropped argument names: say which names
      // were dropped and which ones the target takes.
      if (
        keyAudit &&
        result.errorType.errorKey ===
          ErrorResponseTypes.VALIDATION_ERROR.errorKey
      ) {
        return fail({
          message: tExecuteTool("errors.unknownInputKeys.dropped", {
            error: result.message,
            unknownKeys: keyAudit.unknownKeys.join(", "),
            expectedKeys: keyAudit.expectedKeys.join(", "),
          }),
          errorType: result.errorType,
          cause: result,
        });
      }

      // Return the original error from the handler
      return result;
    } catch (error) {
      const parsedError = parseError(error);
      params.logger.error(
        "[Route Execution Executor] Handler execution failed",
        parsedError,
        {
          toolName: params.toolName,
          error: parsedError.message,
        },
      );
      // `cli.vibe.errors.unknownError` is rendered bare as the CLI error
      // formatter's fallback label, so the cause goes in its own key.
      return fail({
        message: t("cli.vibe.errors.unknownErrorDetail", {
          error: parsedError.message,
        }),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Resolve toolName / alias to its endpoint definition (null when unknown).
   */
  private static async resolveDefinition(
    toolName: string,
  ): Promise<CreateApiEndpointAny | null> {
    const path = getFullPath(toolName);
    return path === null ? null : await getEndpoint(path);
  }

  /**
   * Split a flat merged-args object into urlPathParams + data using the
   * endpoint's requestUrlPathParamsSchema.
   *
   * When an AI model or MCP client calls a tool, all arguments arrive as a
   * single flat object (the intersection of requestSchema +
   * requestUrlPathParamsSchema). This splits them back into the two buckets
   * the handler expects:
   *  1. Resolve toolName / alias → canonical path via getFullPath
   *  2. Load the endpoint definition via getEndpoint
   *  3. safeParse mergedArgs through requestUrlPathParamsSchema - matching keys go to urlPathParams
   *  4. Everything else goes to data
   *
   * If the endpoint cannot be resolved the entire object is passed as data
   * (safe fallback).
   */
  private static splitArgs(
    definition: CreateApiEndpointAny | null,
    mergedArgs: Record<string, WidgetData>,
  ): {
    urlPathParams: Record<string, WidgetData>;
    data: Record<string, WidgetData>;
  } {
    if (!definition) {
      return { urlPathParams: {}, data: mergedArgs ?? {} };
    }
    return splitUrlPathArgs(definition, mergedArgs ?? {});
  }
}
