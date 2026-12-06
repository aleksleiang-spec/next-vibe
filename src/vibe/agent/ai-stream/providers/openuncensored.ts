/**
 * OpenUncensored Provider
 * OpenAI-compatible router (https://api.openuncensored.com/v1) for abliterated
 * and uncensored open-weight models (GLM 5.3, DeepSeek V4.1 Flash, MiMo, ...).
 * It routes each model across several hosts itself. Native tool calling and
 * streamed usage pass through, so like NanoGPT the request goes out untouched
 * (OpenAI-compatible chat model: reasoning deltas surface, no strict-schema
 * normalisation of tool schemas).
 *
 * Routing compares the cheapest eligible host price. On a stream, bill the
 * final usage at the actual serving host's rates. Non-streamed responses
 * report their own cost in `ou.cost_usd`.
 */

import "server-only";

import {
  type MetadataExtractor,
  OpenAICompatibleChatLanguageModel,
} from "@ai-sdk/openai-compatible";
import {
  InvalidResponseDataError,
  JSONParseError,
  TypeValidationError,
} from "@ai-sdk/provider";
import { safeParseJSON } from "@ai-sdk/provider-utils";
import type { JSONValue } from "ai";
import { parseError } from "next-vibe/core/utils/parse-error";
import type { EndpointLogger } from "next-vibe/logger/types";
import { z } from "zod";

import type {
  UsageCacheTokens,
  UsageProviderRequest,
  UsageRequestType,
  UsageUpstreamCost,
} from "@/credits/db";

import { agentEnv } from "../../env";
import {
  fetchOpenUncensoredHostPrice,
  fetchOpenUncensoredPricedHost,
  OPENUNCENSORED_BASE_URL,
} from "../../models/model-prices/providers/openuncensored";
import {
  ApiProvider,
  calculateTokenCostUsd,
  type ModelOptionBase,
  upstreamCostToCredits,
} from "../../models/models";
import { mergeProviderJobIds } from "../../shared/provider-job-id";
import { AbortReason } from "../repository/core/constants";
import { readCacheUsage } from "../repository/loop/token-accumulator";
import { GARBLED_REPLACE_HEADER } from "./openrouter/garbled-guard";
import { applyClientCache, isJsonRecord } from "./openrouter/routing";
import {
  type OpenUncensoredAttempt,
  OpenUncensoredAttempts,
} from "./openuncensored-attempts";
import { OPENUNCENSORED_SETTLEMENT_MULTIPLIER } from "./openuncensored-pricing";
import { recordRouteStall } from "./route-stall-breaker";
import { logProviderRequest } from "./shared/debug-file-logger";
import type { ClientPromptCache } from "./shared/prompt-cache";
import { withBufferedToolCalls } from "./shared/tool-call-delta-buffer";
import { readOpenUncensoredReceipt } from "./shared/upstream-cost";
import {
  summarizeUpstreamError,
  upstreamErrorResponse,
} from "./shared/upstream-error";

/** Routing strategy header: cheapest host, matching the listed price. */
const OPENUNCENSORED_STRATEGY = "cheapest";
/** These models have returned the router's name with no matching tariff. */
const MODELS_REQUIRING_PRICED_HOST = new Set([
  "glm-5.3-uncensored",
  "kimi-k3.1-pro-uncensored",
  "mimo-v2.6-flash-abliterated",
]);

const costExtractor: MetadataExtractor = {
  extractMetadata: ({ parsedBody }) => {
    const receipt = readOpenUncensoredReceipt(parsedBody);
    return Promise.resolve({
      [ApiProvider.OPENUNCENSORED]: {
        reportedCost: receipt.cost,
        reportedHost: receipt.host ?? null,
      },
    });
  },
  createStreamExtractor() {
    let cost: number | null = null;
    let host: string | undefined;
    return {
      processChunk(chunk) {
        const receipt = readOpenUncensoredReceipt(chunk);
        cost = receipt.cost ?? cost;
        host = receipt.host ?? host;
      },
      buildMetadata() {
        return {
          [ApiProvider.OPENUNCENSORED]: {
            reportedCost: cost,
            reportedHost: host ?? null,
          },
        };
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

type HostPriceLookup = Awaited<ReturnType<typeof fetchOpenUncensoredHostPrice>>;
type ModelUsage = GenerateResult["usage"];

type PromptPart = Exclude<
  CallOptions["prompt"][number]["content"],
  string
>[number];

export interface OpenUncensoredCharge {
  credits: number;
  upstreamCost: UsageUpstreamCost;
  tokenUsage: UsageCacheTokens;
  providerJob: ReturnType<typeof mergeProviderJobIds>;
  requestCount: number;
}

/** Returns null for a different provider and a zero charge for an unused OU model. */
export async function takeOpenUncensoredCharge(
  model: string | { provider: string },
  operation: UsageRequestType,
): Promise<OpenUncensoredCharge | null> {
  return model instanceof OpenUncensoredChatModel
    ? model.takeCharge(operation)
    : null;
}

/** Chars of one prompt part; media counts as a fixed vision overhead. */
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

/**
 * Prompt size of a request whose stream never reported input usage (stalled
 * or cut-off upstream). The host still bills the prompt, so the step must
 * too; same char heuristics as estimateInputTokens (text /3.5, tools /2.5).
 */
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
  // Output without any reported prompt = the usage chunk never arrived; the
  // prompt was still processed upstream.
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

function wireTokenCount(value: JSONValue | undefined): number | undefined {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0
    ? value
    : undefined;
}

function mergeSingleAttemptStreamUsage(
  sdkUsage: ModelUsage,
  attempt: Readonly<OpenUncensoredAttempt> | undefined,
): ModelUsage {
  if (!attempt || attempt.usagePayloadCount < 2 || attempt.usageEstimated) {
    return sdkUsage;
  }
  const raw = attempt.usage;
  const input = wireTokenCount(raw.prompt_tokens);
  const output = wireTokenCount(raw.completion_tokens);
  if (input === undefined || output === undefined) {
    return sdkUsage;
  }
  const cache = readCacheUsage({ raw });
  const cacheRead = Math.min(input, cache.cachedInputTokens);
  const cacheWrite = Math.min(input - cacheRead, cache.cacheWriteTokens);
  const details = isJsonRecord(raw.completion_tokens_details)
    ? raw.completion_tokens_details
    : undefined;
  const reasoning = wireTokenCount(details?.reasoning_tokens) ?? 0;
  if (reasoning > output) {
    return sdkUsage;
  }
  return {
    inputTokens: {
      total: input,
      noCache: input - cacheRead - cacheWrite,
      cacheRead,
      cacheWrite,
    },
    outputTokens: { total: output, text: output - reasoning, reasoning },
    raw,
  };
}

function streamErrorKind(
  error: Extract<StreamPart, { type: "error" }>["error"],
): "read-timeout" | "eof-before-finish" | "invalid-chunk" | "error-part" {
  if (
    JSONParseError.isInstance(error) ||
    TypeValidationError.isInstance(error)
  ) {
    return "invalid-chunk";
  }
  const { message } = parseError(error);
  if (
    InvalidResponseDataError.isInstance(error) &&
    message === "Response stream ended without a finish reason."
  ) {
    return "eof-before-finish";
  }
  return /\bread(?:[ -]?timeout| timed out)\b/i.test(message)
    ? "read-timeout"
    : "error-part";
}

/** Only bounded routing identifiers from the provider may enter billing logs. */
function missingPriceEvidence(
  headers: Headers,
  lookup: HostPriceLookup | undefined,
): {
  missingHost: string | null;
  providerRequestId: string | null;
  upstreamModelHeader: string | null;
  catalogHosts: string[] | null;
} {
  const rawHost = headers.get("x-ou-provider")?.trim() ?? "";
  const id = headers.get("x-request-id") ?? "";
  const upstreamModel = headers.get("x-ou-upstream-model") ?? "";
  return {
    missingHost: /^[a-z0-9_.-]{1,64}$/i.test(rawHost) ? rawHost : null,
    providerRequestId: /^[a-z0-9_.:-]{1,128}$/i.test(id) ? id : null,
    upstreamModelHeader: /^[a-z0-9_./:-]{1,160}$/i.test(upstreamModel)
      ? upstreamModel
      : null,
    catalogHosts:
      lookup && "catalogHosts" in lookup ? (lookup.catalogHosts ?? null) : null,
  };
}

class OpenUncensoredChatModel extends OpenAICompatibleChatLanguageModel {
  private readonly hostPrices = new Map<
    string,
    ReturnType<OpenUncensoredChatModel["lookupHostPrice"]>
  >();

  constructor(
    modelId: string,
    config: ChatConfig,
    private readonly logger: EndpointLogger,
    private readonly fetchImpl: typeof globalThis.fetch,
    private readonly attempts: OpenUncensoredAttempts,
    private readonly listedRoute?: ModelOptionBase,
  ) {
    super(modelId, config);
  }

  async takeCharge(operation: UsageRequestType): Promise<OpenUncensoredCharge> {
    const attempts = this.attempts.take();
    const charges = await Promise.all(
      attempts.map((attempt) => this.priceAttempt(attempt, operation)),
    );
    let upstreamCostUsd = 0;
    let fallbackCostUsd = 0;
    let upstreamProvider: string | null = null;
    let measured = false;
    let estimated = false;
    let cachedInputTokens = 0;
    let cacheWriteTokens = 0;
    const providerRequests: UsageProviderRequest[] = [];
    for (const charge of charges) {
      providerRequests.push(charge.receipt);
      if (charge.receipt.billingBasis === "no-charge-evidence") {
        continue;
      }
      if (charge.receipt.billingBasis === "estimate") {
        estimated = true;
        fallbackCostUsd += charge.receipt.usd;
      } else {
        measured = true;
        upstreamCostUsd += charge.receipt.usd;
      }
      upstreamProvider = charge.host ?? upstreamProvider;
      cachedInputTokens += charge.cachedInputTokens;
      cacheWriteTokens += charge.cacheWriteTokens;
    }
    return {
      credits: upstreamCostToCredits(upstreamCostUsd + fallbackCostUsd),
      upstreamCost: {
        upstreamCostUsd,
        fallbackCostUsd,
        upstreamProvider,
        billingBasis: measured
          ? estimated
            ? "mixed"
            : "upstream_cost"
          : "token_price",
        requestType: operation,
        providerRequests,
      },
      tokenUsage: { cachedInputTokens, cacheWriteTokens },
      providerJob: mergeProviderJobIds(
        attempts.map((attempt) => attempt.requestId ?? undefined),
      ),
      requestCount: attempts.length,
    };
  }

  private async priceAttempt(
    attempt: OpenUncensoredAttempt,
    operation: UsageRequestType,
  ): Promise<
    UsageCacheTokens & { receipt: UsageProviderRequest; host: string | null }
  > {
    const { headers, usage, status, requestId, costUsd, endedBy, abortReason } =
      attempt;
    const { routingQuote } = attempt;
    const disconnected =
      abortReason === AbortReason.CLIENT_DISCONNECTED &&
      attempt.cancelSource === "request-signal" &&
      (attempt.readErrorName === "AbortError" || endedBy === "cancelled");
    const model = headers.get("x-ou-model")?.trim() || this.modelId;
    const headerHost = readResponseHost(headers);
    const host = servingHost(headerHost, attempt.reportedHost);
    const upstreamModel = headers.get("x-ou-upstream-model")?.trim() ?? "";
    const readErrorName = attempt.readErrorName ?? "";
    const rawInput = wireTokenCount(usage.prompt_tokens);
    const rawOutput = wireTokenCount(usage.completion_tokens);
    const rawTotal = wireTokenCount(usage.total_tokens);
    const outputDetails = isJsonRecord(usage.completion_tokens_details)
      ? usage.completion_tokens_details
      : undefined;
    const reasoningTokens = wireTokenCount(outputDetails?.reasoning_tokens);
    const usagePresent = [rawInput, rawOutput, rawTotal, reasoningTokens].some(
      (count) => (count ?? 0) > 0,
    );
    const receiptBase = {
      id: requestId,
      status,
      endedBy,
      ...(abortReason ? { abortReason } : {}),
      ...(/^[a-z][a-z0-9_.-]{0,63}$/i.test(readErrorName)
        ? { readErrorName }
        : {}),
      ...(/^[a-z0-9_./:-]{1,160}$/i.test(upstreamModel)
        ? { upstreamModel }
        : {}),
      startedAt: attempt.startedAt,
      endedAt: attempt.endedAt,
      toolOutput: attempt.toolOutput,
      attempt: attempt.attempt,
    };
    const evidence = {
      operation,
      model,
      host,
      responseHeaderHost: headerHost ?? null,
      responseBodyHost: attempt.reportedHost ?? null,
      status,
      endedBy,
      abortReason,
      cancelSource: attempt.cancelSource,
      bodyKind: attempt.bodyKind,
      sawSseDone: attempt.sawSseDone,
      upstreamModel: receiptBase.upstreamModel,
      readErrorName: receiptBase.readErrorName,
      ...(attempt.transportFailure
        ? { transportFailure: attempt.transportFailure }
        : {}),
      startedAt: attempt.startedAt,
      endedAt: attempt.endedAt,
      toolOutput: attempt.toolOutput,
      attempt: attempt.attempt,
      streamFailureEvidence: {
        providerRequestId: requestId,
        responseHeadersReceived: status !== null,
        wireBodyBytes: attempt.wireBodyBytes,
        outputBytes: attempt.outputBytes,
        upstreamCostReported: costUsd !== null,
        wireInputTokens: rawInput ?? null,
        wireOutputTokens: rawOutput ?? null,
        wireTotalTokens: rawTotal ?? null,
        wireReasoningTokens: reasoningTokens ?? null,
        wireUsagePayloadCount: attempt.usagePayloadCount,
        invalidDataEventCount: attempt.invalidDataEventCount,
        pinnedRouteUsed: attempt.pinnedHost !== undefined,
        ...(attempt.timeout ? { timeout: { ...attempt.timeout } } : {}),
      },
    };
    const accepted = status !== null && status >= 200 && status < 300;
    const failedBeforeBody =
      endedBy === "body-error" &&
      attempt.bodyKind === "sse" &&
      attempt.transportFailure?.signalAborted === false &&
      attempt.wireBodyBytes === 0;
    // Transport may fail after headers and before any response bytes. A
    // missing receipt at that boundary cannot justify an estimated debit.
    // An accepted request expressly cancelled by its caller can bill input.
    if ((!accepted || failedBeforeBody) && costUsd === null && !usagePresent) {
      const log =
        (status === null || failedBeforeBody) &&
        abortReason !== AbortReason.USER_CANCELLED &&
        abortReason !== AbortReason.REPETITION_LOOP &&
        !disconnected
          ? this.logger.warn.bind(this.logger)
          : this.logger.info.bind(this.logger);
      log(
        disconnected
          ? "[OpenUncensored] Disconnected chat attempt has no charge evidence"
          : "[OpenUncensored] Chat attempt has no charge evidence",
        evidence,
      );
      return {
        receipt: {
          ...receiptBase,
          host,
          usd: 0,
          billingBasis: "no-charge-evidence",
        },
        host,
        cachedInputTokens: 0,
        cacheWriteTokens: 0,
      };
    }

    const derivedInput =
      rawTotal !== undefined && rawOutput !== undefined && rawTotal > rawOutput
        ? rawTotal - rawOutput
        : undefined;
    const observedInput =
      rawInput === undefined || rawInput === 0 ? derivedInput : rawInput;
    const estimatedInput =
      observedInput === undefined || attempt.usageEstimated;
    const inputTokens = estimatedInput
      ? Math.max(attempt.estimatedInputTokens, observedInput ?? 0)
      : observedInput;
    const outputEstimate = Math.ceil(attempt.outputBytes / 3);
    const derivedOutput =
      observedInput !== undefined &&
      rawTotal !== undefined &&
      rawTotal >= observedInput
        ? rawTotal - observedInput
        : undefined;
    const observedOutput = Math.max(rawOutput ?? 0, derivedOutput ?? 0);
    const estimatedOutput =
      attempt.usageEstimated ||
      (rawOutput === undefined && derivedOutput === undefined) ||
      (rawOutput !== undefined && observedOutput > rawOutput) ||
      observedOutput < (reasoningTokens ?? 0) ||
      (observedOutput === 0 && outputEstimate > 0);
    const outputTokens = estimatedOutput
      ? Math.max(observedOutput, reasoningTokens ?? 0, outputEstimate)
      : observedOutput;
    const usageEstimated = estimatedInput || estimatedOutput;
    const cache = readCacheUsage({ raw: usage });
    const cachedInputTokens = !estimatedInput
      ? Math.min(inputTokens, cache.cachedInputTokens)
      : 0;
    const cacheWriteTokens = Math.min(
      inputTokens - cachedInputTokens,
      cache.cacheWriteTokens,
    );
    const quoted = routingQuote?.status === "found" ? routingQuote : undefined;
    const pinnedRates =
      quoted && attempt.pinnedHost === quoted.rates.name
        ? this.agreedRates(quoted, model, host, upstreamModel)
        : undefined;
    const lookup =
      costUsd === null && !pinnedRates && host
        ? await this.getHostPrice(model, host, upstreamModel || undefined)
        : undefined;
    const rates = pinnedRates ?? lookup?.rates;
    const resolvedHost = rates?.name ?? host;
    const estimated = costUsd === null && (usageEstimated || !rates);
    const settlementMultiplier =
      costUsd === null ? OPENUNCENSORED_SETTLEMENT_MULTIPLIER : 1;
    const usd =
      costUsd ??
      calculateTokenCostUsd(
        rates
          ? {
              inputTokenCost: rates.input,
              outputTokenCost: rates.output,
              cacheReadTokenCost: rates.cacheRead,
            }
          : (this.listedRoute ?? {}),
        inputTokens,
        outputTokens,
        cachedInputTokens,
        cacheWriteTokens,
        0,
        0,
        attempt.startedAt,
        !estimatedInput,
      ) * settlementMultiplier;
    const cancelledByUser = abortReason === AbortReason.USER_CANCELLED;
    // The repetition-loop guard stopped the request (a deliberate stop like
    // the user's, see StreamLoop.cutAnswerRepetitionLoop).
    const loopStopped = abortReason === AbortReason.REPETITION_LOOP;
    const log =
      estimated && !((cancelledByUser || loopStopped || disconnected) && rates)
        ? this.logger.warn.bind(this.logger)
        : this.logger.info.bind(this.logger);
    const billingBasis =
      costUsd !== null
        ? "reported-cost"
        : estimated
          ? "estimate"
          : "host-tariff";
    log(
      estimated
        ? cancelledByUser && rates
          ? "[OpenUncensored] User-cancelled chat attempt billed from estimated usage"
          : loopStopped && rates
            ? "[OpenUncensored] Loop-stopped chat attempt billed from estimated usage"
            : disconnected && rates
              ? "[OpenUncensored] Disconnected chat attempt billed from estimated usage"
              : "[OpenUncensored] Chat attempt billed from estimated usage or tariff"
        : "[OpenUncensored] Chat attempt measured",
      {
        ...evidence,
        streamFailureEvidence: {
          ...evidence.streamFailureEvidence,
          pricingSource:
            costUsd !== null
              ? "provider-cost"
              : pinnedRates
                ? "agreed-tariff"
                : rates
                  ? "serving-host-tariff"
                  : "listed-route",
          catalogModel: lookup?.catalogModel ?? null,
          responseModelLookup: lookup?.responseModelLookup ?? null,
          requestedModel: this.modelId,
        },
        host: resolvedHost,
        inputTokens,
        outputTokens,
        cachedInputTokens,
        cacheWriteTokens,
        reasoningTokens,
        estimatedInput,
        estimatedOutput,
        reportedInputTokens: rawInput,
        reportedOutputTokens: rawOutput,
        reportedTotalTokens: rawTotal,
        upstreamCostUsd: usd,
        billingBasis,
        settlementMultiplier,
        ...(estimated && {
          estimatePricingInputs: {
            rateSource: pinnedRates
              ? "agreed-tariff"
              : rates
                ? "serving-host-tariff"
                : "listed-route",
            inputPerMillion:
              rates?.input ?? this.listedRoute?.inputTokenCost ?? null,
            outputPerMillion:
              rates?.output ?? this.listedRoute?.outputTokenCost ?? null,
            cacheReadPerMillion: rates
              ? (rates.cacheRead ?? rates.input)
              : (this.listedRoute?.cacheReadTokenCost ?? null),
            requestStartedAt: attempt.startedAt,
          },
        }),
        hostPriceStatus: rates ? "found" : (lookup?.status ?? null),
        catalogFailure:
          lookup && "catalogFailure" in lookup
            ? { ...lookup.catalogFailure }
            : undefined,
        routingQuote: {
          status: routingQuote?.status ?? null,
          quotedHost:
            routingQuote?.status === "found"
              ? boundedHost(routingQuote.rates.name)
              : null,
          pinnedHost: boundedHost(attempt.pinnedHost),
          catalogFailure:
            routingQuote?.status === "catalog-unavailable"
              ? { ...routingQuote.catalogFailure }
              : undefined,
        },
        usageEstimated,
        streamUsageRequested: attempt.streamUsageRequested,
        providerMarkedUsageEstimated: attempt.usageEstimated,
        usagePayloadCount: attempt.usagePayloadCount,
        invalidDataEventCount: attempt.invalidDataEventCount,
      },
    );
    return {
      receipt: {
        ...receiptBase,
        host: resolvedHost,
        usd,
        billingBasis,
        settlementMultiplier,
        tokens: {
          input: inputTokens,
          output: outputTokens,
          reportedInput: rawInput ?? null,
          reportedOutput: rawOutput ?? null,
          reportedTotal: rawTotal ?? null,
          reasoning: reasoningTokens ?? null,
          cacheRead: cachedInputTokens,
          cacheWrite: cacheWriteTokens,
          estimatedInput,
          estimatedOutput,
        },
        ...(rates && {
          tariff: {
            input: rates.input,
            output: rates.output,
            cacheRead: rates.cacheRead ?? rates.input,
            cacheWrite: rates.input,
          },
        }),
      },
      host: resolvedHost,
      cachedInputTokens,
      cacheWriteTokens,
    };
  }

  private getHostPrice(
    model: string,
    host: string,
    upstreamModel?: string,
  ): ReturnType<OpenUncensoredChatModel["lookupHostPrice"]> {
    const key = JSON.stringify([model, host, upstreamModel]);
    const cached = this.hostPrices.get(key);
    if (cached) {
      return cached;
    }
    const lookup = this.lookupHostPrice(model, host, upstreamModel).then(
      (result) => {
        if (!result.rates) {
          this.hostPrices.delete(key);
        }
        return result;
      },
    );
    this.hostPrices.set(key, lookup);
    return lookup;
  }

  private priceUsage(
    usage: ReturnType<typeof readBillableUsage>,
    rates: HostPriceLookup["rates"],
  ): { cost: number | null; estimatedCost: number | null } {
    // A stream can deliver output and finish normally or at a length limit
    // without sending the usage chunk. Price the estimates at the known rate
    // and keep them separate from exact upstream cost.
    if (!usage.usageReported && !usage.estimatedOutput) {
      return { cost: null, estimatedCost: null };
    }
    if (rates) {
      const cost =
        calculateTokenCostUsd(
          {
            inputTokenCost: rates.input,
            outputTokenCost: rates.output,
            cacheReadTokenCost: rates.cacheRead,
          },
          usage.inputTokens,
          usage.outputTokens,
          usage.cachedInputTokens,
          usage.cacheWriteTokens,
        ) * OPENUNCENSORED_SETTLEMENT_MULTIPLIER;
      const usd = Number.isFinite(cost) ? cost : null;
      return usage.usageComplete
        ? { cost: usd, estimatedCost: null }
        : { cost: null, estimatedCost: usd };
    }
    const route = this.listedRoute;
    if (
      route?.providerModel !== this.modelId ||
      route.inputTokenCost === undefined ||
      route.outputTokenCost === undefined
    ) {
      return { cost: null, estimatedCost: null };
    }
    // A generic router header can hide several different tariffs. Keep the
    // existing listed-price billing basis until we can identify the host.
    return {
      cost: null,
      estimatedCost:
        calculateTokenCostUsd(
          route,
          usage.inputTokens,
          usage.outputTokens,
          usage.cachedInputTokens,
          usage.cacheWriteTokens,
        ) * OPENUNCENSORED_SETTLEMENT_MULTIPLIER,
    };
  }

  private async lookupHostPrice(
    model: string,
    host: string,
    upstreamModel?: string,
  ): Promise<
    HostPriceLookup & {
      catalogModel: string;
      responseModelLookup: HostPriceLookup["status"] | null;
    }
  > {
    const lookup = await fetchOpenUncensoredHostPrice(
      model,
      host,
      this.fetchImpl,
      upstreamModel,
    );
    if (lookup.rates || model === this.modelId) {
      return { ...lookup, catalogModel: model, responseModelLookup: null };
    }
    // Some responses identify the serving model by its upstream alias.
    // The router can publish the same host's tariff under the requested ID.
    const requested = await fetchOpenUncensoredHostPrice(
      this.modelId,
      host,
      this.fetchImpl,
      upstreamModel,
    );
    return {
      ...requested,
      catalogModel: this.modelId,
      responseModelLookup: lookup.status,
    };
  }

  private agreedRates(
    quote: Extract<OpenUncensoredAttempt["routingQuote"], { status: "found" }>,
    model: string,
    host: string | null,
    upstreamModel: string | undefined,
  ): HostPriceLookup["rates"] {
    const name = host?.toLowerCase();
    const matchesHost = name === quote.rates.name.toLowerCase();
    const matchesGenericHost =
      (!name || name === "openuncensored") &&
      (!upstreamModel ||
        upstreamModel === quote.upstreamModel ||
        upstreamModel === this.modelId);
    return model === this.modelId && (matchesHost || matchesGenericHost)
      ? quote.rates
      : undefined;
  }

  private async beginPricedCall(options: CallOptions): Promise<{
    options: CallOptions;
    quote: OpenUncensoredAttempt["routingQuote"];
  }> {
    const quote =
      this.listedRoute?.providerModel === this.modelId &&
      MODELS_REQUIRING_PRICED_HOST.has(this.modelId) &&
      options.providerOptions?.[ApiProvider.OPENUNCENSORED]?.routing ===
        undefined
        ? await fetchOpenUncensoredPricedHost(
            this.modelId,
            this.fetchImpl,
            options.abortSignal,
          )
        : undefined;
    this.attempts.beginCall(quote);
    if (quote?.status !== "found") {
      return { options, quote };
    }
    return {
      options: {
        ...options,
        providerOptions: {
          ...options.providerOptions,
          [ApiProvider.OPENUNCENSORED]: {
            ...options.providerOptions?.[ApiProvider.OPENUNCENSORED],
            routing: {
              only: [quote.rates.name],
              allow_fallbacks: false,
            },
          },
        },
      },
      quote,
    };
  }

  override async doGenerate(options: CallOptions): Promise<GenerateResult> {
    const call = await this.beginPricedCall(options);
    const result = await super.doGenerate(call.options);
    const headers = new Headers(result.response?.headers);
    const providerMetadata =
      result.providerMetadata?.[ApiProvider.OPENUNCENSORED];
    const host = servingHost(
      readResponseHost(headers),
      providerMetadata?.reportedHost,
    );
    const model = headers.get("x-ou-model")?.trim() || this.modelId;
    const reportedCost =
      result.providerMetadata?.[ApiProvider.OPENUNCENSORED]?.reportedCost;
    if (typeof reportedCost === "number") {
      return {
        ...result,
        providerMetadata: {
          ...result.providerMetadata,
          [ApiProvider.OPENUNCENSORED]: {
            ...result.providerMetadata?.[ApiProvider.OPENUNCENSORED],
            provider: host,
            model,
            usage: { cost: reportedCost },
          },
        },
      };
    }

    // Non-streamed calls (e.g. vision bridge, describe_image) may omit
    // `ou.cost_usd`; compute the serving host's cost from headers + usage,
    // matching doStream().
    const upstreamModel = headers.get("x-ou-upstream-model")?.trim();
    const agreedRates =
      call.quote?.status === "found"
        ? this.agreedRates(call.quote, model, host, upstreamModel)
        : undefined;
    const lookup =
      !agreedRates && host
        ? await this.getHostPrice(model, host, upstreamModel)
        : undefined;
    const rates = agreedRates ?? lookup?.rates;
    const pricedHost = rates?.name ?? host;
    const tokens = readBillableUsage(
      result.usage,
      0,
      estimatePromptTokens(options),
    );
    const pricing = this.priceUsage(tokens, rates);
    const usage = {
      ...(lookup && "catalogFailure" in lookup
        ? { catalogFailure: { ...lookup.catalogFailure } }
        : {}),
      ...tokens,
      hostPriceFound: rates !== undefined,
      hostPriceStatus: agreedRates
        ? "found"
        : (lookup?.status ?? "host-header-missing"),
      catalogModel: lookup?.catalogModel ?? null,
      responseModelLookup: lookup?.responseModelLookup ?? null,
      ...(rates ? {} : missingPriceEvidence(headers, lookup)),
      ...pricing,
    };
    if (pricing.cost !== null) {
      this.logger.info("[OpenUncensored] Generate host cost", {
        model,
        host: pricedHost,
        inputTokenCost: rates?.input,
        outputTokenCost: rates?.output,
        cacheReadTokenCost: rates?.cacheRead ?? rates?.input,
        settlementMultiplier: OPENUNCENSORED_SETTLEMENT_MULTIPLIER,
        providerRequestId: missingPriceEvidence(headers, lookup)
          .providerRequestId,
        ...usage,
      });
    }
    return {
      ...result,
      providerMetadata: {
        ...result.providerMetadata,
        [ApiProvider.OPENUNCENSORED]: {
          ...result.providerMetadata?.[ApiProvider.OPENUNCENSORED],
          provider: pricedHost,
          model,
          usage,
        },
      },
    };
  }

  override async doStream(options: CallOptions): Promise<StreamResult> {
    const call = await this.beginPricedCall(options);
    const result = await super.doStream(call.options);
    const { quote } = call;
    const quoted = quote?.status === "found" ? quote : undefined;
    const headersAt = performance.now();
    const headers = new Headers(result.response?.headers);
    const host = readResponseHost(headers) ?? null;
    const model = headers.get("x-ou-model")?.trim() || this.modelId;
    const upstreamModel = headers.get("x-ou-upstream-model")?.trim();
    const agreedRates = quoted
      ? this.agreedRates(quoted, model, host, upstreamModel)
      : undefined;
    // A generic header may be resolved by the final OU event. Defer that
    // lookup until its serving provider is known.
    const hostPrice =
      !agreedRates && host && host.toLowerCase() !== "openuncensored"
        ? this.getHostPrice(model, host, upstreamModel)
        : undefined;
    const { logger } = this;
    const requestIdHeader = headers.get("x-request-id") ?? "";
    const requestId = /^[a-z0-9_.:-]{1,128}$/i.test(requestIdHeader)
      ? requestIdHeader
      : null;
    let outputChars = 0;
    let lastOutputAt: number | null = null;
    let firstErrorKind: ReturnType<typeof streamErrorKind> | undefined;
    const { attempts } = this;

    return {
      ...result,
      stream: result.stream.pipeThrough(
        new TransformStream<StreamPart, StreamPart>({
          transform: async (part, controller): Promise<void> => {
            if (part.type === "text-delta" || part.type === "reasoning-delta") {
              outputChars += part.delta.length;
              lastOutputAt = performance.now();
            } else if (part.type === "tool-call") {
              outputChars += part.toolName.length + part.input.length;
              lastOutputAt = performance.now();
            } else if (part.type === "error") {
              firstErrorKind ??= streamErrorKind(part.error);
            }
            if (
              part.type === "text-start" ||
              part.type === "reasoning-start" ||
              part.type === "tool-input-start"
            ) {
              // An interrupted step never reaches finish. Make the response
              // header available as soon as its first output block opens.
              controller.enqueue({
                ...part,
                providerMetadata: {
                  ...part.providerMetadata,
                  [ApiProvider.OPENUNCENSORED]: {
                    ...part.providerMetadata?.[ApiProvider.OPENUNCENSORED],
                    requestId,
                  },
                },
              });
              return;
            }
            if (part.type !== "finish") {
              controller.enqueue(part);
              return;
            }

            const providerMetadata =
              part.providerMetadata?.[ApiProvider.OPENUNCENSORED];
            const reportedCost = providerMetadata?.reportedCost;
            const resolvedHost = servingHost(
              host,
              providerMetadata?.reportedHost,
            );
            const pinnedRates =
              resolvedHost === host ||
              resolvedHost?.toLowerCase() === agreedRates?.name.toLowerCase()
                ? agreedRates
                : undefined;
            // The SDK retains the last usage payload. The wire observer
            // merges fragments, but only one attempt is safe to match here.
            const attempt = attempts.singleStreamAttempt();
            const streamUsage = mergeSingleAttemptStreamUsage(
              part.usage,
              attempt,
            );
            const tokens = readBillableUsage(
              streamUsage,
              outputChars,
              estimatePromptTokens(options),
            );
            // The SDK supplies zero totals for absent fields in a partial
            // usage frame. Read the original counts for evidence only.
            const rawUsage = isJsonRecord(part.usage.raw)
              ? part.usage.raw
              : null;
            const streamEndedAt = performance.now();
            const streamFailureEvidence =
              tokens.estimatedOutput || tokens.estimatedInput
                ? {
                    endKind:
                      firstErrorKind ??
                      (part.finishReason.unified === "error"
                        ? "error-finish"
                        : "finish"),
                    requestId,
                    requestAborted: options.abortSignal?.aborted ?? false,
                    elapsedMs: Math.round(streamEndedAt - headersAt),
                    lastOutputAgeMs:
                      lastOutputAt === null
                        ? null
                        : Math.round(streamEndedAt - lastOutputAt),
                    receivedUsage: rawUsage !== null,
                    wireAttempts: attempts.streamAttemptEvidence(),
                    reportedInputTokens:
                      typeof rawUsage?.prompt_tokens === "number"
                        ? rawUsage.prompt_tokens
                        : null,
                    reportedOutputTokens:
                      typeof rawUsage?.completion_tokens === "number"
                        ? rawUsage.completion_tokens
                        : null,
                    wireUsage: attempt
                      ? {
                          usagePayloadCount: attempt.usagePayloadCount,
                          invalidDataEventCount: attempt.invalidDataEventCount,
                          sawSseDone: attempt.sawSseDone ?? false,
                          endedBy: attempt.endedBy,
                          providerMarkedEstimated: attempt.usageEstimated,
                          inputTokens:
                            wireTokenCount(attempt.usage.prompt_tokens) ?? null,
                          outputTokens:
                            wireTokenCount(attempt.usage.completion_tokens) ??
                            null,
                        }
                      : null,
                  }
                : null;
            const lookup =
              typeof reportedCost === "number" || pinnedRates || !resolvedHost
                ? undefined
                : await (hostPrice ??
                    this.getHostPrice(model, resolvedHost, upstreamModel));
            const rates = pinnedRates ?? lookup?.rates;
            const pricing =
              typeof reportedCost === "number"
                ? { cost: reportedCost, estimatedCost: null }
                : this.priceUsage(tokens, rates);
            const {
              inputTokens,
              outputTokens,
              estimatedInput,
              estimatedOutput,
            } = tokens;
            const usage = {
              ...(lookup && "catalogFailure" in lookup
                ? { catalogFailure: { ...lookup.catalogFailure } }
                : {}),
              ...tokens,
              hostPriceFound: rates !== undefined,
              hostPriceStatus:
                typeof reportedCost === "number"
                  ? "reported-cost"
                  : pinnedRates
                    ? "found"
                    : (lookup?.status ?? "host-header-missing"),
              catalogModel: pinnedRates
                ? model
                : (lookup?.catalogModel ?? null),
              responseModelLookup: lookup?.responseModelLookup ?? null,
              quotedHost: quoted?.rates.name ?? null,
              quoteStatus: quote?.status ?? null,
              ...(quote?.status === "catalog-unavailable"
                ? { quoteCatalogFailure: { ...quote.catalogFailure } }
                : {}),
              hostAttribution: pinnedRates
                ? "agreed-route"
                : resolvedHost
                  ? "serving-host-catalog"
                  : "no-serving-host",
              responseHeaderHost: host,
              responseBodyHost: providerMetadata?.reportedHost ?? null,
              servingModelDiffersFromRequested: model !== this.modelId,
              ...(streamFailureEvidence ? { streamFailureEvidence } : {}),
              ...(pricing.cost === null
                ? {
                    finishReason: part.finishReason.unified,
                    ...missingPriceEvidence(headers, lookup),
                  }
                : {}),
              ...pricing,
            };
            if (estimatedOutput || estimatedInput) {
              logger.warn("[OpenUncensored] Stream missing output usage", {
                model,
                host: rates?.name ?? resolvedHost,
                inputTokens,
                estimatedInput,
                estimatedOutput,
                estimatedOutputTokens: outputTokens,
                outputChars,
                finishReason: part.finishReason.unified,
                hostPriceStatus: usage.hostPriceStatus,
                missingUsageFields: {
                  input: estimatedInput,
                  output: estimatedOutput,
                },
                costPresent: typeof reportedCost === "number",
                providerReceiptId: requestId,
                estimatePricingInputs: {
                  hostAttribution: usage.hostAttribution,
                  catalogModel: usage.catalogModel,
                  costUsd: pricing.cost,
                  estimatedCostUsd: pricing.estimatedCost,
                },
                streamFailureEvidence,
              });
            }
            if (pricing.cost !== null) {
              logger.info("[OpenUncensored] Stream cost", {
                model,
                host: rates?.name ?? resolvedHost,
                inputTokenCost: rates?.input,
                outputTokenCost: rates?.output,
                cacheReadTokenCost: rates?.cacheRead ?? rates?.input,
                providerRequestId: requestId,
                settlementMultiplier:
                  typeof reportedCost === "number"
                    ? 1
                    : OPENUNCENSORED_SETTLEMENT_MULTIPLIER,
                ...usage,
              });
            }
            controller.enqueue({
              ...part,
              // Estimated counts replace the missing ones so the step's
              // token record (and any fallback price) covers prompt + output.
              usage:
                estimatedOutput || estimatedInput
                  ? {
                      ...streamUsage,
                      inputTokens: estimatedInput
                        ? { ...streamUsage.inputTokens, total: inputTokens }
                        : streamUsage.inputTokens,
                      outputTokens: estimatedOutput
                        ? { ...streamUsage.outputTokens, total: outputTokens }
                        : streamUsage.outputTokens,
                    }
                  : streamUsage,
              providerMetadata: {
                ...part.providerMetadata,
                [ApiProvider.OPENUNCENSORED]: {
                  ...part.providerMetadata?.[ApiProvider.OPENUNCENSORED],
                  provider: rates?.name ?? resolvedHost,
                  model,
                  requestId,
                  usage,
                },
              },
            });
          },
        }),
      ),
    };
  }
}

function readResponseHost(headers: Headers): string | undefined {
  return boundedHost(headers.get("x-ou-provider")?.trim()) ?? undefined;
}

function servingHost(
  header: string | null | undefined,
  reported: JSONValue | undefined,
): string | null {
  if (header && header.toLowerCase() !== "openuncensored") {
    return header;
  }
  return (
    (typeof reported === "string" ? boundedHost(reported) : null) ??
    header ??
    null
  );
}

function boundedHost(host: string | undefined): string | null {
  return host && /^[a-z0-9_.-]{1,64}$/i.test(host) ? host : null;
}

const failureReceiptId = z.string().regex(/^[a-z0-9_.:-]{1,128}$/i);
const failureCode = z.string().regex(/^[a-z][a-z0-9_.-]{0,63}$/i);
/**
 * OpenUncensored's own key-check throttle (prod 2026-12-06 17:41,
 * shupm-3yesiojRtK): HTTP 429 "Too many requests with unrecognised API keys
 * right now. Retry shortly." while the same key billed six other turns that
 * minute. The AI SDK retries a 429 (default maxRetries 2, so 3 attempts per
 * request); when all of them hit this throttle the turn fails with
 * errors.providerBusy and the route is held so the NEXT turn of the model
 * starts on its next route (no mid-turn switch).
 */
const KEYCHECK_THROTTLE_MESSAGE = /unrecogni[sz]ed api keys/i;
export const OU_KEYCHECK_THROTTLE_ATTEMPTS = 3;

/**
 * Failures that, when every SDK attempt of one request hits them, mean the
 * route could not serve the turn at all: the key-check throttle above, and
 * (prod 2026-12-06 19:25, fcEQJtMenMDBTMTI) the OpenUncensored front proxy
 * answering HTTP 503 with an empty body and a `via` header in ~100 ms, i.e.
 * before any model host was reached. Orchestrator decision 2026-12-06: both
 * hold the route so the NEXT turn starts on the model's next route.
 */
function routeBlockingFailureKind(
  status: number,
  envelopeMessage: string | null | undefined,
  bodyLength: number,
): "keycheck-throttled" | "front-proxy-unavailable" | null {
  if (status === 429 && KEYCHECK_THROTTLE_MESSAGE.test(envelopeMessage ?? "")) {
    return "keycheck-throttled";
  }
  if (status === 503 && bodyLength === 0) {
    return "front-proxy-unavailable";
  }
  return null;
}

const failureEnvelope = z.object({
  error: z
    .object({
      code: z.union([failureCode, z.number().int()]).nullish().catch(null),
      type: failureCode.nullish().catch(null),
      message: z.string().max(512).nullish().catch(null),
    })
    .optional()
    .catch(undefined),
  ou: z
    .object({ request_id: failureReceiptId.nullish().catch(null) })
    .optional()
    .catch(undefined),
});

/**
 * Create an OpenUncensored provider using the OpenAI-compatible Chat API.
 */
export function createOpenUncensored(
  logger: EndpointLogger,
  // Explicit fetch — the fixture engine binds record/replay per execution
  // chain (createFixtureFetch); plain live fetch otherwise. Never global.
  fetchImpl: typeof globalThis.fetch,
  clientCache?: ClientPromptCache,
  listedRoute?: ModelOptionBase,
  catalogFetch = fetchImpl,
): {
  chat: (modelId: string) => OpenAICompatibleChatLanguageModel;
} {
  const createFetch = (
    fetchChatAttempt: typeof globalThis.fetch,
    modelId: string,
  ): ((input: RequestInfo | URL, init?: RequestInit) => Promise<Response>) => {
    // Route-blocking failures of one kind in a row on this model instance:
    // the SDK retries a request by calling this fetch again, so the count
    // lives out here.
    let blockingFailures = 0;
    let blockingKind: "keycheck-throttled" | "front-proxy-unavailable" | null =
      null;
    return async (
      input: RequestInfo | URL,
      init?: RequestInit,
    ): Promise<Response> => {
      let replaceVisibleRequested = false;
      if (clientCache && typeof init?.body === "string") {
        const parsed = await safeParseJSON({
          text: init.body,
          schema: z.json(),
        });
        if (parsed.success && isJsonRecord(parsed.value)) {
          applyClientCache(parsed.value, clientCache);
          init = { ...init, body: JSON.stringify(parsed.value) };
        }
      }
      if (init?.headers) {
        // Internal opt-in header (chat loop): never sent upstream.
        const outgoing = new Headers(init.headers);
        if (outgoing.has(GARBLED_REPLACE_HEADER)) {
          replaceVisibleRequested =
            outgoing.get(GARBLED_REPLACE_HEADER) === "1";
          outgoing.delete(GARBLED_REPLACE_HEADER);
          init = { ...init, headers: outgoing };
        }
      }
      if (typeof init?.body === "string") {
        logProviderRequest("openuncensored", init.body);
      }
      const request = async (
        kind: "sdk-request" | "mid-stream-retry",
      ): Promise<Response> => {
        const startedAt = performance.now();
        const response = await fetchChatAttempt(input, init);
        if (response.ok) {
          blockingFailures = 0;
          blockingKind = null;
          return response;
        }
        const upstreamError = summarizeUpstreamError(
          "OpenUncensored",
          response.status,
          response.headers,
          await response.text(),
        );
        // The supplier can return its receipt in the JSON envelope without a
        // request-id header. Only parse small errors and retain typed fields.
        const parsed =
          !upstreamError.isHtmlPage && upstreamError.body.length <= 8192
            ? await safeParseJSON({
                text: upstreamError.body,
                schema: failureEnvelope,
              })
            : undefined;
        const envelope = parsed?.success ? parsed.value : undefined;
        const headerId = failureReceiptId.safeParse(
          response.headers.get("x-request-id"),
        ).data;
        const bodyId = envelope?.ou?.request_id;
        logger.error("[OpenUncensored] API Error", {
          status: response.status,
          statusText: response.statusText,
          body: upstreamError.summary,
          upstreamResponseKind: upstreamError.isHtmlPage ? "edge-html" : "api",
          cfRay: upstreamError.cfRay,
          // Which model/host OpenUncensored tried, for routing complaints.
          ouModel: response.headers.get("x-ou-model"),
          ouProvider: response.headers.get("x-ou-provider"),
          requestAborted: init?.signal?.aborted ?? false,
          retryAfter: response.headers.get("retry-after"),
          providerStepEvidence: {
            providerRequestId: headerId ?? bodyId ?? null,
            receiptSource: headerId ? "header" : bodyId ? "body" : null,
            requestedModel: modelId,
            attemptKind: kind,
            responseElapsedMs: Math.round(performance.now() - startedAt),
            responseHeaders: {
              cloudflareServer:
                response.headers.get("server")?.toLowerCase() === "cloudflare",
              via: response.headers.has("via"),
              proxyStatus: response.headers.has("proxy-status"),
            },
            responseBodyKind: upstreamError.isHtmlPage
              ? "html"
              : envelope
                ? envelope.error
                  ? "json-error"
                  : "json-object"
                : upstreamError.body.length === 0
                  ? "empty"
                  : "other",
            upstreamErrorType: envelope?.error?.type ?? null,
            upstreamErrorCode: envelope?.error?.code ?? null,
            requestBytes:
              typeof init?.body === "string"
                ? Buffer.byteLength(init.body)
                : null,
          },
        });
        const failureKind =
          kind === "sdk-request"
            ? routeBlockingFailureKind(
                response.status,
                envelope?.error?.message,
                upstreamError.body.length,
              )
            : null;
        if (failureKind) {
          blockingFailures =
            failureKind === blockingKind ? blockingFailures + 1 : 1;
          blockingKind = failureKind;
          if (blockingFailures === OU_KEYCHECK_THROTTLE_ATTEMPTS) {
            const record = recordRouteStall(
              ApiProvider.OPENUNCENSORED,
              modelId,
              {
                kind: failureKind,
                providerRequestId: headerId ?? bodyId ?? null,
                attemptElapsedMs: Math.round(performance.now() - startedAt),
              },
            );
            logger.info(
              failureKind === "keycheck-throttled"
                ? "[OpenUncensored] Key-check throttle exhausted retries: route held for new turns"
                : "[OpenUncensored] Front proxy unavailable on every retry: route held for new turns",
              {
                model: modelId,
                failedAttempts: blockingFailures,
                stallsInHold: record.stalls,
              },
            );
          }
        } else {
          blockingFailures = 0;
          blockingKind = null;
        }
        return upstreamErrorResponse(response, upstreamError);
      };
      const response = await request("sdk-request");
      if (!response.ok) {
        return response;
      }
      return withBufferedToolCalls(response, {
        provider: "OpenUncensored",
        requiresTerminalEvent: true,
        responseHost: readResponseHost(response.headers),
        readResponseHost: (retryResponse) =>
          readResponseHost(retryResponse.headers),
        logger,
        retry: {
          replaceVisible: replaceVisibleRequested,
          bodyReadBeforeFirstByteOnly: true,
          signal: init?.signal,
          resend: () => request("mid-stream-retry"),
        },
        // New turns on this model fail over to its next route (NanoGPT,
        // then Refuseless for GLM 5.3 Uncensored) while the stall holds.
        onUpstreamStall: (evidence) => {
          const record = recordRouteStall(
            ApiProvider.OPENUNCENSORED,
            modelId,
            evidence,
          );
          logger.info(
            "[OpenUncensored] Upstream stall: route held for new turns",
            {
              model: modelId,
              ...evidence,
              stallsInHold: record.stalls,
            },
          );
        },
      });
    };
  };

  return {
    chat: (modelId: string): OpenAICompatibleChatLanguageModel => {
      const attempts = new OpenUncensoredAttempts();
      const fetchChatAttempt = attempts.wrap(fetchImpl);
      return new OpenUncensoredChatModel(
        modelId,
        {
          provider: ApiProvider.OPENUNCENSORED,
          headers: (): Record<string, string> => ({
            "Content-Type": "application/json",
            // eslint-disable-next-line i18next/no-literal-string
            Authorization: `Bearer ${agentEnv.OPENUNCENSORED_API_KEY}`,
            "X-OU-Strategy": OPENUNCENSORED_STRATEGY,
            "X-Title": "unbottled.ai",
          }),
          includeUsage: true,
          metadataExtractor: costExtractor,
          url: ({ path }) => `${OPENUNCENSORED_BASE_URL}${path}`,
          fetch: Object.assign(createFetch(fetchChatAttempt, modelId), {
            preconnect: fetchImpl.preconnect,
          }),
        },
        logger,
        catalogFetch,
        attempts,
        listedRoute,
      );
    },
  };
}
