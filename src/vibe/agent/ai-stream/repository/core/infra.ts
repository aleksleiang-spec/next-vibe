/**
 * AI provider factory — resolves the correct provider client for a model,
 * binding the fixture record/replay fetch and injecting Anthropic prompt-cache
 * breakpoints on the OpenRouter path.
 * (Client-safe constants stay in ./constants.ts — widgets import them.)
 */

import "server-only";

import type { LanguageModelV4 } from "@ai-sdk/provider";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import type { JSONValue } from "ai";
import type { EndpointLogger } from "next-vibe/logger/types";

import type { ToolExecutionContext } from "../../../../core/execution-context";
import { agentEnv } from "../../../env";
import { ApiProvider, type ModelOptionBase } from "../../../models/models";
import { createDbGenerationAttemptRecorder } from "../../provider-costs/recorder";
import { createFreedomGPT } from "../../providers/freedomgpt";
import { createGabAI } from "../../providers/gab-ai";
import { createNanoGPT } from "../../providers/nano-gpt";
import { createNativeAgent } from "../../providers/native-agent/provider";
import type { NativeTurnSession } from "../../providers/native-agent/session";
import { nativeWorkspaceRoot } from "../../providers/native-agent/workspace";
import {
  fetchWithGarbledGuard,
  GARBLED_REPLACE_HEADER,
} from "../../providers/openrouter/garbled-guard";
import { OpenRouterGenerationAttempts } from "../../providers/openrouter/generation-attempts";
import {
  applyClientCache,
  applyPriceRouting,
  isChatCompletionBody,
  isJsonRecord,
  type JsonRecord,
  withIgnoredProvider,
} from "../../providers/openrouter/routing";
import { createOpenUncensored } from "../../providers/openuncensored";
import { createRefuseless } from "../../providers/refuseless";
import { logProviderRequest } from "../../providers/shared/debug-file-logger";
import type { ClientPromptCache } from "../../providers/shared/prompt-cache";
import { waitForProviderStream } from "../../providers/shared/stream-transport";
import {
  preserveMalformedOpenRouterToolInput,
  withBufferedToolCalls,
} from "../../providers/shared/tool-call-delta-buffer";
import { createUncensoredAI } from "../../providers/uncensored-ai";
import { createVeniceAI } from "../../providers/venice-ai";
import { createFixtureFetch } from "../../testing/fetch-cache";
import { sortObjectKeysPreservingStrings } from "../loop/helpers";
import type { NativeRunMeterPort } from "./native-run-meter";
import type { TurnTiming } from "./turn-timing";

export class ProviderFactory {
  static getProviderForModel(
    modelOption: ModelOptionBase,
    logger: EndpointLogger,
    /**
     * Fixture record/replay context of the execution chain (tests only) —
     * bound ONCE here into the provider's fetch. Absent = plain live fetch.
     */
    toolExecutionContext: ToolExecutionContext,
    /** API clients control their own cache boundaries. The SDK omits tool markers. */
    clientCache?: ClientPromptCache,
    mode?: "chat-stream",
    timing?: TurnTiming,
    /** Native agent turn: the loop's usage meter (grant, billing, stop). */
    nativeMeter: NativeRunMeterPort | null = null,
    nativeSession?: NativeTurnSession,
    nativeRepository?: string,
  ):
    | ReturnType<
        | typeof createUncensoredAI
        | typeof createFreedomGPT
        | typeof createGabAI
        | typeof createVeniceAI
        | typeof createNanoGPT
        | typeof createOpenUncensored
        | typeof createRefuseless
        | typeof createNativeAgent
      >
    | {
        chat: (modelId: string) => LanguageModelV4;
        /** Every OpenRouter HTTP attempt of this provider (ids, streamed cost). */
        generationAttempts: OpenRouterGenerationAttempts;
      } {
    const rawFetchImpl = createFixtureFetch(toolExecutionContext, logger);
    const fetchImpl =
      mode === "chat-stream"
        ? waitForProviderStream(rawFetchImpl, timing)
        : rawFetchImpl;
    switch (modelOption.apiProvider) {
      case ApiProvider.CLAUDE_CODE:
      case ApiProvider.NATIVE_AGENT:
        return createNativeAgent(logger, toolExecutionContext, {
          meter: nativeMeter,
          session: nativeSession,
          repository: nativeRepository,
          workspaceRoot: nativeWorkspaceRoot(
            agentEnv.NATIVE_AGENT_WORKSPACE_ROOT,
          ),
        });

      case ApiProvider.UNCENSORED_AI:
        return createUncensoredAI(logger, fetchImpl, modelOption);

      case ApiProvider.FREEDOMGPT:
        return createFreedomGPT(logger, fetchImpl);

      case ApiProvider.GAB_AI:
        return createGabAI(logger, fetchImpl);

      case ApiProvider.VENICE_AI:
        return createVeniceAI(logger, fetchImpl, clientCache);

      case ApiProvider.NANO_GPT:
        return createNanoGPT(logger, fetchImpl, clientCache);

      case ApiProvider.OPENUNCENSORED:
        return createOpenUncensored(
          logger,
          fetchImpl,
          clientCache,
          modelOption,
          rawFetchImpl,
        );

      case ApiProvider.REFUSELESS:
        return createRefuseless(logger, fetchImpl, clientCache);

      default: {
        // Records every chat-completion attempt (resends included) the
        // moment its headers arrive, with its streamed cost.
        const generationAttempts = new OpenRouterGenerationAttempts({
          recorder: createDbGenerationAttemptRecorder(logger),
          modelId: modelOption.id,
          context: (): {
            threadId: string | undefined;
            messageId: string | undefined;
          } => ({
            threadId: toolExecutionContext.threadId,
            messageId: toolExecutionContext.aiMessageId,
          }),
        });
        // Custom fetch wrapper that normalizes request body for stable caching
        const customFetch = async (
          url: string | Request | URL,
          options?: RequestInit,
        ): Promise<Response> => {
          // Numbers this SDK request's HTTP attempts (2+ = resend).
          const requestFetch = generationAttempts.scope(fetchImpl);
          // Sort all object keys in request body for stable caching
          let normalizedBody = options?.body;
          if (options?.body && typeof options.body === "string") {
            const parsed = JSON.parse(options.body) as JSONValue;

            // 1. Inject cache_control to last tool for Anthropic prompt caching
            // AI SDK doesn't support tool-level cache_control, so we inject it here
            if (
              parsed &&
              typeof parsed === "object" &&
              !Array.isArray(parsed) &&
              !clientCache &&
              "tools" in parsed &&
              Array.isArray(parsed.tools) &&
              parsed.tools.length > 0
            ) {
              const tools = parsed.tools as Array<Record<string, JSONValue>>;
              const lastTool = tools[tools.length - 1];

              if (lastTool && typeof lastTool === "object") {
                lastTool.cache_control = {
                  type: "ephemeral",
                  ttl: "1h",
                };
              }
            }

            // 2. Inject cache_control with strategic breakpoints for 20-block lookback
            // Strategy: 3 fixed markers every ~20 messages + 1 moving marker on last message
            // This handles Anthropic's 20-block lookback limit (max 4 markers total)
            if (
              parsed &&
              typeof parsed === "object" &&
              !Array.isArray(parsed) &&
              !clientCache &&
              "messages" in parsed &&
              Array.isArray(parsed.messages) &&
              parsed.messages.length > 0
            ) {
              const messages = parsed.messages as Array<
                Record<string, JSONValue>
              >;

              // Remove ALL cache_control from messages (clean slate)
              for (const msg of messages) {
                if (msg && typeof msg === "object" && "cache_control" in msg) {
                  delete msg.cache_control;
                }
              }

              const cacheControl = {
                type: "ephemeral" as const,
                ttl: "1h" as const,
              };

              // Anthropic allows max 4 cache_control blocks total.
              // The system prompt already gets one via providerOptions (loop.ts).
              // Plus the last tool gets one above. That's 2 already.
              // We add at most 2 more on messages here.

              // Marker 1: Position ~20 (bridge for 20-block lookback)
              // Only add if we have 30+ messages
              if (
                messages.length > 30 &&
                messages[20] &&
                typeof messages[20] === "object"
              ) {
                messages[20].cache_control = cacheControl;
              }

              // Marker 2: LAST message (moving marker) - ALWAYS
              const lastIdx = messages.length - 1;
              const lastMessage = messages[lastIdx];
              if (lastMessage && typeof lastMessage === "object") {
                lastMessage.cache_control = cacheControl;
              }
            }

            // 3. Chat completions: route by price + garbled-output guard.
            if (isJsonRecord(parsed) && isChatCompletionBody(parsed)) {
              if (clientCache) {
                applyClientCache(parsed, clientCache);
              }
              applyPriceRouting(parsed);
              logProviderRequest(
                "openrouter",
                JSON.stringify(sortObjectKeysPreservingStrings(parsed)),
              );
              // The chat loop opts in to the replace marker per call via a
              // header; it is stripped here and never reaches OpenRouter.
              const headers = new Headers(options?.headers);
              const replaceAfterRelease =
                headers.get(GARBLED_REPLACE_HEADER) === "1";
              headers.delete(GARBLED_REPLACE_HEADER);
              const guardOptions = {
                fetchImpl: requestFetch,
                logger,
                serialize: (body: JsonRecord): string =>
                  JSON.stringify(sortObjectKeysPreservingStrings(body)),
                replaceAfterRelease,
              };
              const init = { ...options, headers };
              const guarded = await fetchWithGarbledGuard(
                url,
                init,
                parsed,
                guardOptions,
              );
              // Hold tool-call deltas until the call is complete: the SDK
              // finalizes a call on its first parsable prefix. A host that
              // ends the stream with a malformed-tool-call or busy error part
              // ("tool call with mismatched argument tags. Retry the request.",
              // prod 2026-11-30 MiniMax M3.1 Flash on Inferact) gets one
              // re-send, routed past that host when fallbacks are allowed.
              // Without it the turn ended in an error bubble mid-task.
              const providerPreferences = parsed["provider"];
              const allowFallback =
                !isJsonRecord(providerPreferences) ||
                providerPreferences["allow_fallbacks"] !== false;
              return withBufferedToolCalls(guarded, {
                provider: "OpenRouter",
                logger,
                retry: {
                  replaceVisible: replaceAfterRelease,
                  signal: options?.signal,
                  routesPastHost: allowFallback,
                  resend: (failedHost) =>
                    fetchWithGarbledGuard(
                      url,
                      init,
                      failedHost !== null && allowFallback
                        ? withIgnoredProvider(parsed, failedHost)
                        : parsed,
                      guardOptions,
                    ),
                },
              });
            }

            const sorted = sortObjectKeysPreservingStrings(parsed);
            normalizedBody = JSON.stringify(sorted);
          }

          logProviderRequest(
            "openrouter",
            (normalizedBody as string) ?? "null",
          );

          return requestFetch(url, { ...options, body: normalizedBody });
        };

        const provider = createOpenRouter({
          apiKey: agentEnv.OPENROUTER_API_KEY,
          // eslint-disable-next-line @typescript-eslint/no-explicit-any -- OpenRouter expects typeof fetch but we need custom wrapper
          fetch: customFetch as any,
          headers: {
            "HTTP-Referer": "https://unbottled.ai",
            "X-Title": "Unbottled AI",
            "X-OpenRouter-Categories": "general-chat,roleplay,personal-agent",
          },
        });
        return {
          chat: (modelId) =>
            preserveMalformedOpenRouterToolInput(provider.chat(modelId)),
          generationAttempts,
        };
      }
    }
  }
}
