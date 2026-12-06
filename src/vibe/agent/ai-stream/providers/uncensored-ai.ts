/**
 * Uncensored AI Provider
 * Adapts an OpenAI-compatible API with custom fetch to handle tool calling.
 *
 * Two modes controlled by USE_NATIVE_TOOLS:
 * - true:  Pass tools array natively to the API (if they now support it)
 * - false: Prompt engineering approach - inject tool instructions into system message,
 *          parse <tool_calls> markup from responses
 */

import "server-only";

import { AsyncLocalStorage } from "node:async_hooks";

import {
  type MetadataExtractor,
  OpenAICompatibleChatLanguageModel,
} from "@ai-sdk/openai-compatible";
import { APICallError } from "@ai-sdk/provider";
import type { EndpointLogger } from "next-vibe/logger/types";
import { z } from "zod";

import { CREDIT_VALUE_USD } from "@/products/constants";

import { resolveUncensoredAiApiKey } from "../../env";
import {
  ApiProvider,
  calculateTokenCostUsd,
  type ModelOptionBase,
} from "../../models/models";
import { readCacheUsage } from "../repository/loop/token-accumulator";
import { logProviderRequest } from "./shared/debug-file-logger";
import { indexPromptTools } from "./shared/prompt-tool-call-parser";
import {
  type OpenAIResponse as StreamingChunk,
  processStreamingResponseWithToolCalls,
} from "./shared/streaming-tool-call-processor";
import {
  convertDeveloperToSystemMessages,
  convertToolMessagesToUserMessages,
  injectToolInstructions,
  type OpenAIMessage,
  type OpenAITool,
  type OpenAIToolCall,
  parseToolCalls,
} from "./shared/tool-calling-prompt-engineering";
import { readUncensoredAiCostUsd } from "./shared/upstream-cost";

/**
 * Toggle: try native tool calling vs prompt engineering
 * Set to true to test if Uncensored AI now supports OpenAI-compatible tools array
 */
// eslint-disable-next-line i18next/no-literal-string
const USE_NATIVE_TOOLS = false;

/**
 * Output budget sent when the AI SDK sets none (it only does when the wallet
 * caps the step). Without it the upstream applies its own default of 1,000
 * tokens: prod 2026-11-25 06:00 a reply stopped at finishReason=length after
 * ~3,300 chars, cutting its tool call mid-markup ("Tool-call markup did not
 * parse"); the 03:45 context-overflow error confirmed "you requested 1000
 * output tokens". Matches the 4,096 tokens truncation reserves for output.
 */
const DEFAULT_MAX_OUTPUT_TOKENS = 4096;

function normalizeStreamRole(chunk: StreamingChunk): StreamingChunk | void {
  // This endpoint streams only assistant output. A provider-specific role
  // label on a text delta otherwise invalidates the entire chunk in the SDK.
  if (!Array.isArray(chunk.choices)) {
    return;
  }
  let changed = false;
  const choices = chunk.choices.map((choice) => {
    const { delta } = choice;
    const role = delta?.role;
    if (
      role === undefined ||
      role === null ||
      role === "" ||
      role === "assistant"
    ) {
      return choice;
    }
    changed = true;
    return { ...choice, delta: { ...delta, role: "assistant" } };
  });
  return changed ? { ...chunk, choices } : undefined;
}

const providerErrorEnvelope = z.object({
  error: z.object({
    type: z.literal("invalid_request_error"),
    message: z.string(),
  }),
});
const upstreamConcurrencyError = z.object({
  error: z.object({
    code: z.union([z.literal(429), z.literal("429")]),
    type: z.literal("rate_limit_exceeded"),
    message: z.string().regex(/^concurrent request limit reached\b/i),
  }),
});

/** This proxy wraps its upstream admission refusal in an HTTP 400. */
async function isWrappedConcurrencyRefusal(
  response: Response,
): Promise<boolean> {
  if (response.status !== 400) {
    return false;
  }
  try {
    const envelope = providerErrorEnvelope.safeParse(
      await response.clone().json(),
    );
    if (!envelope.success) {
      return false;
    }
    const upstream = /^[^:\n]{1,80}: 429 - (\{[\s\S]*\})$/.exec(
      envelope.data.error.message,
    )?.[1];
    return (
      upstream !== undefined &&
      upstreamConcurrencyError.safeParse(JSON.parse(upstream)).success
    );
  } catch {
    return false;
  }
}

/**
 * Marks a response that customFetch restored from the proxy's wrapped 400 to
 * the upstream 429 account concurrency refusal. Value = the proxy status.
 */
const CONCURRENCY_REFUSAL_HEADER = "x-vibe-uncensored-concurrency-refusal";

/**
 * Retry budget for the account-wide concurrency limit (prod 2026-11-29: a
 * refused Uncensored LM turn, no Retry-After sent). Total attempts including
 * the first; total wait across retries. Without a Retry-After the waits are
 * ~1.5 s then ~3 s. The AI SDK's own retry is switched off for this error
 * once the budget is spent, so attempts never multiply.
 */
export const CONCURRENCY_RETRY = {
  maxAttempts: 3,
  maxTotalWaitMs: 12_000,
  baseDelayMs: 1_500,
  minDelayMs: 250,
} as const;

function readRetryAfterMs(
  headers: Record<string, string> | undefined,
): number | null {
  const retryAfterMs = Number.parseFloat(headers?.["retry-after-ms"] ?? "");
  if (Number.isFinite(retryAfterMs) && retryAfterMs >= 0) {
    return retryAfterMs;
  }
  const retryAfter = headers?.["retry-after"];
  if (!retryAfter) {
    return null;
  }
  const seconds = Number.parseFloat(retryAfter);
  if (Number.isFinite(seconds) && seconds >= 0) {
    return seconds * 1000;
  }
  const date = Date.parse(retryAfter);
  return Number.isFinite(date) ? Math.max(0, date - Date.now()) : null;
}

/** Next wait, or null when the budget cannot cover it (give up now). */
export function nextConcurrencyRetryDelayMs(
  failedAttempt: number,
  retryAfterMs: number | null,
  waitedMs: number,
  jitter: number = 0.8 + Math.random() * 0.4,
): number | null {
  if (failedAttempt >= CONCURRENCY_RETRY.maxAttempts) {
    return null;
  }
  const remaining = CONCURRENCY_RETRY.maxTotalWaitMs - waitedMs;
  const delay =
    retryAfterMs === null
      ? Math.min(
          remaining,
          Math.round(
            CONCURRENCY_RETRY.baseDelayMs * 2 ** (failedAttempt - 1) * jitter,
          ),
        )
      : Math.max(CONCURRENCY_RETRY.minDelayMs, Math.ceil(retryAfterMs));
  return delay > remaining || delay < CONCURRENCY_RETRY.minDelayMs
    ? null
    : delay;
}

function waitMs(
  ms: number,
  abortSignal: AbortSignal | undefined,
): Promise<void> {
  return new Promise((resolve) => {
    if (abortSignal?.aborted) {
      resolve();
      return;
    }
    const onAbort = (): void => {
      clearTimeout(timer);
      resolve();
    };
    const timer = setTimeout(() => {
      abortSignal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    abortSignal?.addEventListener("abort", onAbort, { once: true });
  });
}

interface ConcurrencyRetryState {
  attempt: number;
  waitedMs: number;
  retryAfterMs: (number | null)[];
}

/**
 * Runs a model call (doStream/doGenerate resolve only after the response
 * status was checked, so no byte has been streamed yet) and retries the
 * upstream account concurrency refusal within CONCURRENCY_RETRY. Logs the
 * outcome once: recovered (info) or exhausted (error). An exhausted refusal
 * is returned non-retryable so the AI SDK does not start another round; its
 * text still carries the 429 so the user sees "provider busy".
 */
async function retryConcurrencyRefusals<T>(
  call: () => Promise<T>,
  context: {
    logger: EndpointLogger;
    model: string;
    stream: boolean;
    abortSignal: AbortSignal | undefined;
  },
  state: ConcurrencyRetryState = { attempt: 1, waitedMs: 0, retryAfterMs: [] },
): Promise<T> {
  let outcome:
    | { kind: "value"; value: T }
    | { kind: "refusal"; error: APICallError }
    | { kind: "failure"; error: Error };
  try {
    outcome = { kind: "value", value: await call() };
  } catch (error) {
    outcome =
      APICallError.isInstance(error) &&
      error.statusCode === 429 &&
      error.responseHeaders?.[CONCURRENCY_REFUSAL_HEADER] !== undefined
        ? { kind: "refusal", error }
        : {
            kind: "failure",
            error: error instanceof Error ? error : new Error(String(error)),
          };
  }
  if (outcome.kind === "failure") {
    return Promise.reject(outcome.error);
  }
  const evidence = {
    model: context.model,
    stream: context.stream,
    upstreamStatus: 429,
    attempts: state.attempt,
    waitedMs: state.waitedMs,
    retryAfterMs: state.retryAfterMs,
  };
  if (outcome.kind === "value") {
    if (state.attempt > 1) {
      context.logger.info(
        "[UncensoredAI] Upstream concurrency limit cleared after retry",
        { ...evidence, outcome: "recovered" },
      );
    }
    return outcome.value;
  }
  const refusal = outcome.error;
  const retryAfterMs = readRetryAfterMs(refusal.responseHeaders);
  const delay = context.abortSignal?.aborted
    ? null
    : nextConcurrencyRetryDelayMs(state.attempt, retryAfterMs, state.waitedMs);
  const retryAfterHistory = [...state.retryAfterMs, retryAfterMs];
  if (delay === null) {
    context.logger.error(
      "[UncensoredAI] Upstream concurrency limit persisted after retries",
      {
        ...evidence,
        retryAfterMs: retryAfterHistory,
        outcome: context.abortSignal?.aborted ? "aborted" : "exhausted",
        proxyStatus: Number(
          refusal.responseHeaders?.[CONCURRENCY_REFUSAL_HEADER] ?? 0,
        ),
        hasRetryAfter: retryAfterHistory.some((ms) => ms !== null),
        nextRetryAfterMs: retryAfterMs,
        budgetMs: CONCURRENCY_RETRY.maxTotalWaitMs,
      },
    );
    return Promise.reject(
      new APICallError({
        message: refusal.message,
        url: refusal.url,
        requestBodyValues: refusal.requestBodyValues,
        statusCode: refusal.statusCode,
        responseHeaders: refusal.responseHeaders,
        responseBody: refusal.responseBody,
        cause: refusal,
        isRetryable: false,
        data: refusal.data,
      }),
    );
  }
  await waitMs(delay, context.abortSignal);
  return retryConcurrencyRefusals(call, context, {
    attempt: state.attempt + 1,
    waitedMs: state.waitedMs + delay,
    retryAfterMs: retryAfterHistory,
  });
}

/** Per-call reported USD cost captured before SSE re-emission strips unknown fields. */
interface UncensoredAiCallCapture {
  costUsd: number | null;
}

const uncensoredAiCalls = new AsyncLocalStorage<UncensoredAiCallCapture>();

const uncensoredAiCostExtractor: MetadataExtractor = {
  extractMetadata: ({ parsedBody }) =>
    Promise.resolve({
      [ApiProvider.UNCENSORED_AI]: {
        reportedCost: readUncensoredAiCostUsd(parsedBody),
      },
    }),
  createStreamExtractor() {
    let cost: number | null = null;
    return {
      processChunk(chunk) {
        cost = readUncensoredAiCostUsd(chunk) ?? cost;
      },
      buildMetadata() {
        return { [ApiProvider.UNCENSORED_AI]: { reportedCost: cost } };
      },
    };
  },
};

type ChatConfig = ConstructorParameters<
  typeof OpenAICompatibleChatLanguageModel
>[1];
type CallOptions = Parameters<OpenAICompatibleChatLanguageModel["doStream"]>[0];
type GenerateResult = Awaited<
  ReturnType<OpenAICompatibleChatLanguageModel["doGenerate"]>
>;
type StreamResult = Awaited<
  ReturnType<OpenAICompatibleChatLanguageModel["doStream"]>
>;
type StreamPart =
  StreamResult["stream"] extends ReadableStream<infer Part> ? Part : never;
type ModelUsage = GenerateResult["usage"];
type PromptPart = Exclude<
  CallOptions["prompt"][number]["content"],
  string
>[number];

function promptPartChars(part: PromptPart): number {
  const mediaChars = 400 * 3.5;
  switch (part.type) {
    case "text":
    case "reasoning":
      return part.text.length;
    case "file":
      return mediaChars;
    case "tool-call":
      return part.toolName.length + JSON.stringify(part.input ?? null).length;
    case "tool-result":
      return part.output.type === "content"
        ? part.output.value.reduce(
            (sum, item) =>
              sum + (item.type === "text" ? item.text.length : mediaChars),
            part.toolName.length,
          )
        : part.toolName.length + JSON.stringify(part.output).length;
    default:
      return JSON.stringify(part).length;
  }
}

function estimatePromptTokens(options: CallOptions): number {
  const chars = options.prompt.reduce(
    (sum, message) =>
      sum +
      (typeof message.content === "string"
        ? message.content.length
        : message.content.reduce<number>(
            (partSum, part) => partSum + promptPartChars(part),
            0,
          )),
    0,
  );
  const toolChars = options.tools ? JSON.stringify(options.tools).length : 0;
  return Math.ceil(chars / 3.5) + Math.ceil(toolChars / 2.5);
}

function readBillableUsage(
  usage: ModelUsage,
  outputChars = 0,
  estimatedPromptTokens = 0,
): {
  inputTokens: number;
  outputTokens: number;
  cachedInputTokens: number;
  cacheWriteTokens: number;
  estimatedInput: boolean;
  estimatedOutput: boolean;
  usageReported: boolean;
  usageComplete: boolean;
} {
  const reportedOutput = Math.max(0, usage.outputTokens.total ?? 0);
  const estimatedOutput = reportedOutput === 0 && outputChars > 0;
  const estimatedInput =
    (usage.inputTokens.total ?? 0) <= 0 &&
    estimatedPromptTokens > 0 &&
    (reportedOutput > 0 || estimatedOutput);
  const inputTokens = estimatedInput
    ? estimatedPromptTokens
    : Math.max(0, usage.inputTokens.total ?? 0);
  const cache = readCacheUsage({
    inputTokenDetails: {
      cacheReadTokens: usage.inputTokens.cacheRead,
      cacheWriteTokens: usage.inputTokens.cacheWrite,
    },
    raw: usage.raw,
  });
  const cachedInputTokens = Math.min(
    inputTokens,
    Math.max(0, cache.cachedInputTokens),
  );
  return {
    inputTokens,
    outputTokens: estimatedOutput
      ? Math.ceil(outputChars / 3.5)
      : reportedOutput,
    cachedInputTokens,
    cacheWriteTokens: Math.min(
      inputTokens - cachedInputTokens,
      Math.max(0, cache.cacheWriteTokens),
    ),
    estimatedInput,
    estimatedOutput,
    usageReported:
      usage.inputTokens.total !== undefined ||
      usage.outputTokens.total !== undefined,
    usageComplete:
      usage.inputTokens.total !== undefined &&
      usage.outputTokens.total !== undefined &&
      !estimatedOutput &&
      !estimatedInput,
  };
}

class UncensoredAiChatModel extends OpenAICompatibleChatLanguageModel {
  constructor(
    modelId: string,
    config: ChatConfig,
    private readonly logger: EndpointLogger,
    private readonly listedRoute?: ModelOptionBase,
  ) {
    super(modelId, config);
  }

  private resolveStepPricing(
    reportedCost: number | null,
    tokens: ReturnType<typeof readBillableUsage>,
    finishReason?: string,
  ): {
    cost: number | null;
    estimatedCost: number | null;
    costBasis: string;
    isTokenPriced: boolean;
  } {
    if (reportedCost !== null) {
      return {
        cost: reportedCost,
        estimatedCost: null,
        costBasis: "provider-reported",
        isTokenPriced: false,
      };
    }
    const route = this.listedRoute;
    if (typeof route?.creditCost === "number") {
      const flatUsd = route.creditCost * CREDIT_VALUE_USD;
      // Uncensored.ai deducts 1 credit on successful completion; an errored
      // stream may not have been deducted upstream, so mark it as an estimate.
      if (finishReason === "error") {
        return {
          cost: null,
          estimatedCost: flatUsd,
          costBasis: "stream-error-flat-estimate",
          isTokenPriced: false,
        };
      }
      return {
        cost: flatUsd,
        estimatedCost: null,
        costBasis: "flat-request-tariff",
        isTokenPriced: false,
      };
    }
    if (
      route?.inputTokenCost !== undefined &&
      route?.outputTokenCost !== undefined
    ) {
      const erroredPartialEstimate =
        finishReason === "error" && tokens.estimatedOutput;
      if (!tokens.usageReported && !erroredPartialEstimate) {
        return {
          cost: null,
          estimatedCost: null,
          costBasis: "usage-missing",
          isTokenPriced: true,
        };
      }
      const computed = calculateTokenCostUsd(
        route,
        tokens.inputTokens,
        tokens.outputTokens,
        tokens.cachedInputTokens,
        tokens.cacheWriteTokens,
      );
      const usd = Number.isFinite(computed) ? computed : null;
      return tokens.usageComplete
        ? {
            cost: usd,
            estimatedCost: null,
            costBasis: "usage-tariff",
            isTokenPriced: true,
          }
        : {
            cost: null,
            estimatedCost: usd,
            costBasis: "estimated-usage-tariff",
            isTokenPriced: true,
          };
    }
    return {
      cost: null,
      estimatedCost: null,
      costBasis: "route-unconfigured",
      isTokenPriced: false,
    };
  }

  override async doGenerate(options: CallOptions): Promise<GenerateResult> {
    const capture: UncensoredAiCallCapture = { costUsd: null };
    const result = await retryConcurrencyRefusals(
      () => uncensoredAiCalls.run(capture, () => super.doGenerate(options)),
      {
        logger: this.logger,
        model: this.modelId,
        stream: false,
        abortSignal: options.abortSignal,
      },
    );
    const metaReported =
      result.providerMetadata?.[ApiProvider.UNCENSORED_AI]?.reportedCost;
    const reportedCost =
      capture.costUsd ??
      (typeof metaReported === "number" ? metaReported : null);
    const tokens = readBillableUsage(
      result.usage,
      0,
      estimatePromptTokens(options),
    );
    const pricing = this.resolveStepPricing(
      reportedCost,
      tokens,
      result.finishReason.unified,
    );
    return {
      ...result,
      providerMetadata: {
        ...result.providerMetadata,
        [ApiProvider.UNCENSORED_AI]: {
          ...result.providerMetadata?.[ApiProvider.UNCENSORED_AI],
          provider: ApiProvider.UNCENSORED_AI,
          model: this.modelId,
          usage: {
            ...tokens,
            costBasis: pricing.costBasis,
            cost: pricing.cost,
            estimatedCost: pricing.estimatedCost,
            ...(pricing.cost === null
              ? { finishReason: result.finishReason.unified }
              : {}),
          },
        },
      },
    };
  }

  override async doStream(options: CallOptions): Promise<StreamResult> {
    const capture: UncensoredAiCallCapture = { costUsd: null };
    const result = await retryConcurrencyRefusals(
      () => uncensoredAiCalls.run(capture, () => super.doStream(options)),
      {
        logger: this.logger,
        model: this.modelId,
        stream: true,
        abortSignal: options.abortSignal,
      },
    );
    let outputChars = 0;

    return {
      ...result,
      stream: result.stream.pipeThrough(
        new TransformStream<StreamPart, StreamPart>({
          transform: (part, controller): void => {
            if (part.type === "text-delta" || part.type === "reasoning-delta") {
              outputChars += part.delta.length;
            } else if (part.type === "tool-call") {
              outputChars += part.toolName.length + part.input.length;
            }
            if (part.type !== "finish") {
              controller.enqueue(part);
              return;
            }
            const metaReported =
              part.providerMetadata?.[ApiProvider.UNCENSORED_AI]?.reportedCost;
            const reportedCost =
              capture.costUsd ??
              (typeof metaReported === "number" ? metaReported : null);
            const tokens = readBillableUsage(
              part.usage,
              outputChars,
              estimatePromptTokens(options),
            );
            const pricing = this.resolveStepPricing(
              reportedCost,
              tokens,
              part.finishReason.unified,
            );
            const replaceMissingCounts =
              pricing.isTokenPriced &&
              (tokens.estimatedInput || tokens.estimatedOutput);
            controller.enqueue({
              ...part,
              usage: replaceMissingCounts
                ? {
                    ...part.usage,
                    inputTokens: tokens.estimatedInput
                      ? { ...part.usage.inputTokens, total: tokens.inputTokens }
                      : part.usage.inputTokens,
                    outputTokens: tokens.estimatedOutput
                      ? {
                          ...part.usage.outputTokens,
                          total: tokens.outputTokens,
                        }
                      : part.usage.outputTokens,
                  }
                : part.usage,
              providerMetadata: {
                ...part.providerMetadata,
                [ApiProvider.UNCENSORED_AI]: {
                  ...part.providerMetadata?.[ApiProvider.UNCENSORED_AI],
                  provider: ApiProvider.UNCENSORED_AI,
                  model: this.modelId,
                  usage: {
                    ...tokens,
                    costBasis: pricing.costBasis,
                    cost: pricing.cost,
                    estimatedCost: pricing.estimatedCost,
                    ...(pricing.cost === null
                      ? { finishReason: part.finishReason.unified }
                      : {}),
                  },
                },
              },
            });
          },
        }),
      ),
    };
  }
}

/**
 * Create an Uncensored AI provider compatible with AI SDK V2
 * Uses the compatibility adapter so tool schemas reach the prompt formatter
 * before any OpenAI-specific schema restrictions can change them.
 *
 * @returns Provider object with chat() method
 */
export function createUncensoredAI(
  logger: EndpointLogger,
  // Explicit fetch — the fixture engine binds record/replay per execution
  // chain (createFixtureFetch); plain live fetch otherwise. Never global.
  fetchImpl: typeof globalThis.fetch,
  listedRoute?: ModelOptionBase,
): {
  chat: (modelId: string) => OpenAICompatibleChatLanguageModel;
} {
  const apiKey = resolveUncensoredAiApiKey();
  const provider = ApiProvider.UNCENSORED_AI;

  const customFetch = async (
    input: RequestInfo | URL,
    init?: RequestInit,
  ): Promise<Response> => {
    if (!init?.body) {
      logger.error("No request body provided to Uncensored AI fetch override");
      return new Response(
        JSON.stringify({ error: "No request body provided" }),
        {
          status: 400,
        },
      );
    }

    const parsedBody = JSON.parse(init.body as string) as OpenAIRequestBody;
    parsedBody.max_tokens ??= DEFAULT_MAX_OUTPUT_TOKENS;
    const allowTools =
      parsedBody.tool_choice !== "none" &&
      Boolean(parsedBody.tools && parsedBody.tools.length > 0);

    let bodyString: string;

    if (USE_NATIVE_TOOLS) {
      // Native mode: pass tools directly, only convert developer→system messages
      const { messages, ...restBody } = parsedBody;
      let modifiedMessages = convertDeveloperToSystemMessages(messages);
      modifiedMessages = normalizeMessageContent(modifiedMessages);

      bodyString = JSON.stringify(
        {
          ...restBody,
          messages: modifiedMessages,
          stream_options: parsedBody.stream
            ? { include_usage: true }
            : undefined,
        },
        null,
        2,
      );
    } else {
      // Prompt engineering mode: strip tools, inject instructions into system
      // prompt only when tool calls are allowed (tool_choice !== "none").
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { tools, tool_choice, messages, ...restBody } = parsedBody;

      let modifiedMessages = convertDeveloperToSystemMessages(messages);
      modifiedMessages = convertToolMessagesToUserMessages(modifiedMessages);
      if (allowTools && tools) {
        modifiedMessages = injectToolInstructions(modifiedMessages, tools);
      }
      modifiedMessages = normalizeMessageContent(modifiedMessages);

      bodyString = JSON.stringify(
        {
          ...restBody,
          messages: modifiedMessages,
          stream_options: parsedBody.stream
            ? { include_usage: true }
            : undefined,
        },
        null,
        2,
      );
    }

    // Debug: log the full request payload
    // eslint-disable-next-line i18next/no-literal-string
    logProviderRequest(
      `uncensored-ai-${USE_NATIVE_TOOLS ? "native" : "prompt"}`,
      bodyString,
    );

    // Update request body
    const modifiedInit: RequestInit = {
      ...init,
      body: bodyString,
    };

    // Read per-call capture before any await so concurrent calls stay isolated.
    const costCapture = uncensoredAiCalls.getStore();

    // Make the actual request to uncensored AI API
    const response = await fetchImpl(input, modifiedInit);

    if (!response.ok) {
      if (await isWrappedConcurrencyRefusal(response)) {
        const retryAfter = response.headers.get("retry-after") ?? "";
        const retryAfterMs = response.headers.get("retry-after-ms") ?? "";
        // Restore the real status (429) so the error reads as a rate limit.
        // The model's retry wrapper (retryConcurrencyRefusals) retries it
        // before any byte is streamed and logs the outcome once.
        logger.debug("[UncensoredAI] Upstream concurrency limit refusal", {
          proxyStatus: response.status,
          retryAfter: retryAfter || null,
          retryAfterMs: retryAfterMs || null,
        });
        const headers = new Headers(response.headers);
        headers.set(CONCURRENCY_REFUSAL_HEADER, String(response.status));
        return new Response(response.body, {
          status: 429,
          statusText: "Too Many Requests",
          headers,
        });
      }
      return response;
    }

    const isStreamRequest = parsedBody.stream === true;
    const contentType = response.headers.get("content-type") ?? "";

    if (USE_NATIVE_TOOLS) {
      // Native mode: pass response through as-is (API handles tool calls natively)
      return response;
    }

    // Prompt engineering mode: process responses for <tool_calls> markup
    if (isStreamRequest && contentType.includes("text/event-stream")) {
      logger.debug(
        "Uncensored AI: API returned native SSE stream, processing with tool call detection",
      );
      return processStreamingResponseWithToolCalls(
        response,
        logger,
        "UncensoredAI",
        true,
        (chunk): StreamingChunk | void => {
          if (costCapture) {
            costCapture.costUsd =
              readUncensoredAiCostUsd(chunk) ?? costCapture.costUsd;
          }
          return normalizeStreamRole(chunk);
        },
        allowTools,
        parsedBody.tools,
      );
    }

    // Get the complete JSON response (legacy non-streaming API behavior)
    const jsonResponse = (await response.json()) as OpenAIResponse;
    if (costCapture) {
      costCapture.costUsd =
        readUncensoredAiCostUsd(jsonResponse) ?? costCapture.costUsd;
    }

    if (!isStreamRequest) {
      return new Response(JSON.stringify(jsonResponse), {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
      });
    }

    // For streaming request with JSON response, convert to SSE format
    return createStreamingResponse(jsonResponse, logger, parsedBody.tools);
  };

  return {
    chat: (modelId: string) => {
      return new UncensoredAiChatModel(
        modelId || "uncensored-lm",
        {
          provider: provider,
          headers: () => ({
            "Content-Type": "application/json",
            ...(apiKey
              ? {
                  // eslint-disable-next-line i18next/no-literal-string
                  Authorization: `Bearer ${apiKey}`,
                }
              : {}),
          }),
          includeUsage: true,
          metadataExtractor: uncensoredAiCostExtractor,
          url: () =>
            "https://mkstqjtsujvcaobdksxs.functions.supabase.co/functions/v1/uncensoredlm-api",
          fetch: Object.assign(customFetch, {
            preconnect: fetchImpl.preconnect,
          }),
        },
        logger,
        listedRoute,
      );
    },
  };
}

/**
 * OpenAI API Types
 */

type JSONValue =
  | string
  | number
  | boolean
  | null
  | JSONValue[]
  | { [key: string]: JSONValue };

/**
 * The provider requires strings, including for turns with no text parts.
 * Concatenate the text descriptions produced by gap-fill along with text parts.
 */
function normalizeMessageContent(messages: OpenAIMessage[]): OpenAIMessage[] {
  return messages.map((msg) => {
    if (typeof msg.content === "string") {
      return msg;
    }
    const text = msg.content
      ?.flatMap((part) =>
        part.type === "text" && part.text ? [part.text] : [],
      )
      .join("\n");
    return { ...msg, content: text ?? "" };
  });
}

interface OpenAIRequestBody {
  model: string;
  messages: OpenAIMessage[];
  tools?: OpenAITool[];
  tool_choice?: string | JSONValue;
  temperature?: number;
  max_tokens?: number;
  stream?: boolean;
}

interface OpenAIChoice {
  index: number;
  message?: {
    role?: string;
    content?: string;
    tool_calls?: OpenAIToolCall[];
  };
  finish_reason?: string;
}

interface OpenAIResponse {
  id?: string;
  object?: string;
  created?: number;
  model?: string;
  choices?: OpenAIChoice[];
  usage?: StreamingChunk["usage"];
}

/**
 * Convert JSON response to Server-Sent Events (SSE) streaming format
 * Used only in prompt engineering mode for non-streaming API responses
 */
function createStreamingResponse(
  jsonResponse: OpenAIResponse,
  logger: EndpointLogger,
  tools: OpenAITool[] | undefined,
): Response {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller): void {
      const baseId = jsonResponse.id || `chatcmpl-${Date.now()}`;
      const created = jsonResponse.created || Math.floor(Date.now() / 1000);
      const model = jsonResponse.model || "uncensored-lm";

      let finalFinishReason = "stop";

      for (const choice of jsonResponse.choices || []) {
        const content = choice.message?.content || "";
        const { textContent, toolCalls } = parseToolCalls(
          content,
          logger,
          indexPromptTools(tools),
        );

        // Send role chunk
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({
              id: baseId,
              object: "chat.completion.chunk",
              created,
              model,
              choices: [
                {
                  index: choice.index || 0,
                  delta: { role: "assistant" },
                  finish_reason: null,
                },
              ],
            })}\n\n`,
          ),
        );

        // Send text content if present
        if (textContent) {
          controller.enqueue(
            encoder.encode(
              `data: ${JSON.stringify({
                id: baseId,
                object: "chat.completion.chunk",
                created,
                model,
                choices: [
                  {
                    index: choice.index || 0,
                    delta: { content: textContent },
                    finish_reason: null,
                  },
                ],
              })}\n\n`,
            ),
          );
        }

        // Send tool calls if present
        if (toolCalls && toolCalls.length > 0) {
          const formattedToolCalls = toolCalls.map((tc, idx) => ({
            index: idx,
            id: `call_${Date.now()}_${idx}`,
            type: "function",
            function: {
              name: tc.name,
              arguments: tc.rawArguments ?? JSON.stringify(tc.arguments),
            },
          }));

          controller.enqueue(
            encoder.encode(
              `data: ${JSON.stringify({
                id: baseId,
                object: "chat.completion.chunk",
                created,
                model,
                choices: [
                  {
                    index: choice.index || 0,
                    delta: { tool_calls: formattedToolCalls },
                    finish_reason: null,
                  },
                ],
              })}\n\n`,
            ),
          );

          finalFinishReason = "tool_calls";
        }
      }

      // Send finish chunk
      controller.enqueue(
        encoder.encode(
          `data: ${JSON.stringify({
            id: baseId,
            object: "chat.completion.chunk",
            created,
            model,
            choices:
              jsonResponse.choices?.map((choice) => ({
                index: choice.index || 0,
                delta: {},
                finish_reason: finalFinishReason,
              })) || [],
            ...(jsonResponse.usage ? { usage: jsonResponse.usage } : {}),
          })}\n\n`,
        ),
      );
      controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      controller.close();
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      "Content-Type": "text/event-stream",
    },
  });
}
