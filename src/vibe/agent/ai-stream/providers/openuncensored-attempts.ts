/** Observe OU's actual HTTP attempts before retries or SDK processing. */

import "server-only";

import type { JSONValue } from "ai";
import { z } from "zod";

import type { UsageProviderRequest } from "@/credits/db";

import type { fetchOpenUncensoredPricedHost } from "../../models/model-prices/providers/openuncensored";
import {
  isStreamAbort,
  type StreamTimeoutDetail,
} from "../repository/core/constants";
import {
  explicitUpstreamHttpStatus,
  providerErrorTranslationKey,
} from "../repository/errors/provider-error-key";
import { isJsonRecord } from "./openrouter/routing";
import { readOpenUncensoredReceipt } from "./shared/upstream-cost";

function identifier(value: string | null | undefined): string | null {
  return value && /^[a-z0-9_.:-]{1,128}$/i.test(value) ? value : null;
}

function outputSize(value: JSONValue | undefined): number {
  if (!isJsonRecord(value)) {
    return 0;
  }
  const strings = [value.content, value.reasoning_content ?? value.reasoning];
  let bytes = strings.reduce<number>(
    (sum, text) =>
      sum + (typeof text === "string" ? Buffer.byteLength(text) : 0),
    0,
  );
  for (const call of Array.isArray(value.tool_calls) ? value.tool_calls : []) {
    if (isJsonRecord(call) && isJsonRecord(call.function)) {
      for (const field of [call.function.name, call.function.arguments]) {
        bytes += typeof field === "string" ? Buffer.byteLength(field) : 0;
      }
    }
  }
  return bytes;
}

const requestSchema = z.object({
  messages: z.array(z.json()),
  tools: z.array(z.json()).optional(),
  stream_options: z
    .object({ include_usage: z.boolean().optional() })
    .optional()
    .catch(undefined),
  routing: z
    .object({ only: z.array(z.string()), allow_fallbacks: z.boolean() })
    .optional()
    .catch(undefined),
});

function requestInfo(
  body: RequestInit["body"],
): Pick<
  OpenUncensoredAttempt,
  "estimatedInputTokens" | "pinnedHost" | "streamUsageRequested"
> {
  const request =
    typeof body === "string"
      ? requestSchema.safeParse(decodeJson(body))
      : undefined;
  if (!request?.success) {
    return {
      estimatedInputTokens: 1,
      pinnedHost: undefined,
      streamUsageRequested: null,
    };
  }
  const {
    messages,
    tools,
    routing,
    stream_options: streamOptions,
  } = request.data;
  const bytes = messages.reduce<number>((sum, message) => {
    if (!isJsonRecord(message) || !Array.isArray(message.content)) {
      return sum + Buffer.byteLength(JSON.stringify(message));
    }
    return (
      sum +
      message.content.reduce<number>((size, part) => {
        // The serialized base64 length is not the model's media-token count.
        if (
          isJsonRecord(part) &&
          (part.type === "image_url" ||
            part.type === "input_audio" ||
            part.type === "video_url" ||
            part.type === "file")
        ) {
          return size + 1400;
        }
        return size + Buffer.byteLength(JSON.stringify(part));
      }, 64)
    );
  }, 0);
  return {
    estimatedInputTokens: Math.max(
      1,
      Math.ceil(bytes / 3.5) +
        (tools ? Math.ceil(Buffer.byteLength(JSON.stringify(tools)) / 2.5) : 0),
    ),
    pinnedHost:
      routing?.allow_fallbacks === false && routing.only.length === 1
        ? routing.only[0]
        : undefined,
    streamUsageRequested: streamOptions?.include_usage ?? false,
  };
}

function decodeJson(text: string): JSONValue | undefined {
  try {
    // JSON.parse produces JSON-native values. Check the metering fields
    // below instead of recursively revalidating every stream delta.
    const value: JSONValue = JSON.parse(text);
    return value;
  } catch {
    return undefined;
  }
}

function mergeUsageFields(
  target: Record<string, JSONValue>,
  source: Record<string, JSONValue>,
  mergeDetails = true,
): void {
  for (const [field, value] of Object.entries(source)) {
    if (
      field === "__proto__" ||
      value === null ||
      (typeof value === "number" && !Number.isFinite(value))
    ) {
      continue;
    }
    if (
      mergeDetails &&
      (field === "prompt_tokens_details" ||
        field === "completion_tokens_details")
    ) {
      if (isJsonRecord(value)) {
        const previous = target[field];
        const details = isJsonRecord(previous) ? { ...previous } : {};
        mergeUsageFields(details, value, false);
        target[field] = details;
      }
    } else {
      target[field] = value;
    }
  }
}

type HostQuote = Awaited<ReturnType<typeof fetchOpenUncensoredPricedHost>>;

const wireFinishReasonSchema = z.enum([
  "stop",
  "length",
  "tool_calls",
  "function_call",
  "content_filter",
  "error",
]);

export interface OpenUncensoredAttempt {
  headers: Headers;
  status: number | null;
  requestId: string | null;
  costUsd: number | null;
  reportedHost?: string;
  attempt: number;
  usage: Record<string, JSONValue>;
  usageEstimated: boolean;
  usagePayloadCount: number;
  sawNullUsage: boolean;
  sawNonObjectUsage: boolean;
  wireFinishReason?: z.infer<typeof wireFinishReasonSchema> | "other";
  wireError?: ReturnType<typeof wireErrorEvidence>;
  invalidDataEventCount: number;
  wireBodyBytes: number;
  outputBytes: number;
  toolOutput: boolean;
  estimatedInputTokens: number;
  pinnedHost: string | undefined;
  routingQuote?: HostQuote;
  streamUsageRequested: boolean | null;
  endedBy: UsageProviderRequest["endedBy"];
  bodyKind?: "empty" | "non-sse" | "sse";
  sawSseDone?: boolean;
  startedAt: number;
  endedAt?: number;
  signal: AbortSignal | null | undefined;
  abortReason?: string;
  cancelSource?: string;
  timeout?: StreamTimeoutDetail;
  readErrorName?: string;
  transportFailure?: {
    signalAborted: boolean;
    nativeErrorCode: string | null;
    nativeCauseCode: string | null;
  };
}

function wireErrorEvidence(error: JSONValue): {
  shape: "record" | "string" | "other";
  status: number | null;
  category: ReturnType<typeof providerErrorTranslationKey>;
} {
  const record = isJsonRecord(error) ? error : undefined;
  const message =
    typeof error === "string"
      ? error
      : typeof record?.message === "string"
        ? record.message
        : "";
  const text = message.slice(0, 2000);
  const statusField = record?.status ?? record?.code;
  const statusText =
    typeof statusField === "number" || typeof statusField === "string"
      ? String(statusField)
      : "";
  const status = /^[45]\d{2}$/.test(statusText)
    ? Number(statusText)
    : explicitUpstreamHttpStatus(text);
  return {
    shape: record ? "record" : typeof error === "string" ? "string" : "other",
    status: status ?? null,
    category: providerErrorTranslationKey(text, status),
  };
}

function readAttemptAbort(
  signal: AbortSignal | null | undefined,
): Pick<OpenUncensoredAttempt, "abortReason" | "cancelSource" | "timeout"> {
  const reason: Error | undefined = signal?.reason;
  if (reason instanceof Error && isStreamAbort(reason)) {
    return {
      abortReason: reason.reason,
      cancelSource: reason.cancelSource,
      timeout: reason.detail,
    };
  }
  return reason instanceof DOMException && reason.name === "TimeoutError"
    ? { abortReason: "signal_timeout" }
    : {};
}

function nativeErrorCode(error: Error | undefined): string | null {
  return error &&
    "code" in error &&
    typeof error.code === "string" &&
    /^[A-Z][A-Z0-9_]{1,63}$/.test(error.code)
    ? error.code
    : null;
}

function finishAttempt(
  attempt: OpenUncensoredAttempt,
  endedBy: Exclude<UsageProviderRequest["endedBy"], "settlement">,
  readError?: Error,
): void {
  attempt.endedBy = endedBy;
  attempt.endedAt = Date.now();
  const abort =
    endedBy === "body" ? undefined : readAttemptAbort(attempt.signal);
  attempt.abortReason = abort?.abortReason;
  attempt.cancelSource = abort?.cancelSource;
  attempt.timeout = abort?.timeout;
  attempt.readErrorName = readError?.name;
  if (endedBy === "transport-error" || endedBy === "body-error") {
    attempt.transportFailure = {
      signalAborted: attempt.signal?.aborted ?? false,
      nativeErrorCode: nativeErrorCode(readError),
      nativeCauseCode: nativeErrorCode(
        readError?.cause instanceof Error ? readError.cause : undefined,
      ),
    };
  }
}

/** One model instance belongs to one inference scope. Drain snapshots once. */
export class OpenUncensoredAttempts {
  private readonly attempts: OpenUncensoredAttempt[] = [];
  private attemptNumber = 0;
  private routingQuote?: HostQuote;

  beginCall(routingQuote?: HostQuote): void {
    this.attemptNumber = 0;
    this.routingQuote = routingQuote;
  }

  singleStreamAttempt(): Readonly<OpenUncensoredAttempt> | undefined {
    const attempt = this.attempts.at(-1);
    if (
      this.attemptNumber === 1 &&
      attempt?.attempt === 1 &&
      attempt.bodyKind === "sse"
    ) {
      return attempt;
    }
    return undefined;
  }

  /** Show the wire state of each recent attempt without combining its usage. */
  streamAttemptEvidence(): {
    count: number;
    samples: {
      number: number;
      requestId: string | null;
      status: number | null;
      servingHost: string | null;
      endedBy: OpenUncensoredAttempt["endedBy"];
      sawSseDone: boolean;
      streamUsageRequested: boolean | null;
      usagePayloadCount: number;
      sawNullUsage: boolean;
      sawNonObjectUsage: boolean;
      wireFinishReason: NonNullable<
        OpenUncensoredAttempt["wireFinishReason"]
      > | null;
      wireError: NonNullable<OpenUncensoredAttempt["wireError"]> | null;
      invalidDataEventCount: number;
      readErrorName: string | null;
    }[];
  } {
    const sampleSize = Math.min(this.attemptNumber, 4);
    return {
      count: this.attemptNumber,
      samples:
        sampleSize === 0
          ? []
          : this.attempts.slice(-sampleSize).map((attempt) => ({
              number: attempt.attempt,
              requestId: attempt.requestId,
              status: attempt.status,
              servingHost: identifier(attempt.headers.get("x-ou-provider")),
              endedBy: attempt.endedBy,
              sawSseDone: attempt.sawSseDone ?? false,
              streamUsageRequested: attempt.streamUsageRequested,
              usagePayloadCount: attempt.usagePayloadCount,
              sawNullUsage: attempt.sawNullUsage,
              sawNonObjectUsage: attempt.sawNonObjectUsage,
              wireFinishReason: attempt.wireFinishReason ?? null,
              wireError: attempt.wireError ?? null,
              invalidDataEventCount: attempt.invalidDataEventCount,
              readErrorName: attempt.readErrorName ?? null,
            })),
    };
  }

  take(): OpenUncensoredAttempt[] {
    return this.attempts.splice(0).map((attempt) => ({
      ...attempt,
      usage: { ...attempt.usage },
      ...(attempt.endedBy === "settlement"
        ? readAttemptAbort(attempt.signal)
        : {}),
    }));
  }

  wrap(fetchImpl: typeof globalThis.fetch): typeof globalThis.fetch {
    return Object.assign(
      async (
        input: RequestInfo | URL,
        init?: RequestInit,
      ): Promise<Response> => {
        if (init?.signal?.aborted || init?.method?.toUpperCase() !== "POST") {
          return fetchImpl(input, init);
        }
        const attempt: OpenUncensoredAttempt = {
          ...requestInfo(init.body),
          routingQuote: this.routingQuote,
          headers: new Headers(),
          status: null,
          requestId: null,
          costUsd: null,
          attempt: ++this.attemptNumber,
          usage: {},
          usageEstimated: false,
          usagePayloadCount: 0,
          sawNullUsage: false,
          sawNonObjectUsage: false,
          invalidDataEventCount: 0,
          wireBodyBytes: 0,
          outputBytes: 0,
          toolOutput: false,
          endedBy: "settlement",
          startedAt: Date.now(),
          signal: init.signal,
        };
        this.attempts.push(attempt);
        const read = (payload: JSONValue | undefined): void => {
          if (!isJsonRecord(payload)) {
            return;
          }
          const { usage, ou, choices, error } = payload;
          if (isJsonRecord(usage)) {
            attempt.usagePayloadCount++;
            mergeUsageFields(attempt.usage, usage);
          } else if (usage === null) {
            attempt.sawNullUsage = true;
          } else if (usage !== undefined) {
            attempt.sawNonObjectUsage = true;
          }
          if (
            attempt.bodyKind === "sse" &&
            error !== undefined &&
            error !== null
          ) {
            attempt.wireError ??= wireErrorEvidence(error);
          }
          if (isJsonRecord(ou)) {
            const receipt = readOpenUncensoredReceipt(payload);
            attempt.costUsd = receipt.cost ?? attempt.costUsd;
            attempt.reportedHost = receipt.host ?? attempt.reportedHost;
            if (typeof ou.request_id === "string") {
              attempt.requestId ??= identifier(ou.request_id);
            }
            attempt.usageEstimated ||= ou.usage_estimated === true;
          }
          for (const choice of Array.isArray(choices) ? choices : []) {
            if (!isJsonRecord(choice)) {
              continue;
            }
            const finishReason = choice.finish_reason;
            if (
              attempt.bodyKind === "sse" &&
              finishReason !== undefined &&
              finishReason !== null
            ) {
              attempt.wireFinishReason ??=
                wireFinishReasonSchema.safeParse(finishReason).data ?? "other";
            }
            const output = choice.delta ?? choice.message;
            attempt.outputBytes += outputSize(output);
            attempt.toolOutput ||=
              isJsonRecord(output) &&
              Array.isArray(output.tool_calls) &&
              output.tool_calls.length > 0;
          }
        };

        return fetchImpl(input, init).then(
          async (response) => {
            attempt.headers = response.headers;
            attempt.status = response.status;
            attempt.requestId = identifier(
              response.headers.get("x-request-id"),
            );
            if (!response.body) {
              attempt.bodyKind = "empty";
              finishAttempt(attempt, "body");
              return response;
            }
            if (
              !response.headers
                .get("content-type")
                ?.includes("text/event-stream")
            ) {
              attempt.bodyKind = "non-sse";
              try {
                const bytes = await response.arrayBuffer();
                read(decodeJson(new TextDecoder().decode(bytes)));
                finishAttempt(attempt, "body");
                return new Response(bytes, {
                  status: response.status,
                  statusText: response.statusText,
                  headers: response.headers,
                });
              } catch (error) {
                finishAttempt(
                  attempt,
                  "body-error",
                  error instanceof Error ? error : undefined,
                );
                return Promise.reject(error);
              }
            }
            attempt.bodyKind = "sse";
            attempt.sawSseDone = false;
            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let buffer = "";
            let dataLines: string[] = [];
            let cancelled = false;
            const readLines = (chunk: string): void => {
              const text = buffer + chunk;
              let start = 0;
              let newline = text.indexOf("\n");
              while (newline >= 0) {
                const end = text[newline - 1] === "\r" ? newline - 1 : newline;
                const line = text.slice(start, end);
                start = newline + 1;
                if (line.startsWith("data:")) {
                  dataLines.push(line.slice(line[5] === " " ? 6 : 5));
                } else if (line.length === 0 && dataLines.length > 0) {
                  const data = dataLines.join("\n").trim();
                  dataLines = [];
                  if (data === "[DONE]") {
                    attempt.sawSseDone = true;
                    if (attempt.endedBy === "settlement") {
                      finishAttempt(attempt, "body");
                    }
                  } else if (data.length > 0) {
                    const payload = decodeJson(data);
                    if (payload === undefined) {
                      attempt.invalidDataEventCount++;
                    }
                    read(payload);
                  }
                }
                newline = text.indexOf("\n", start);
              }
              buffer = text.slice(start);
            };
            const body = new ReadableStream<Uint8Array>({
              async pull(controller): Promise<void> {
                try {
                  const { done, value } = await reader.read();
                  if (cancelled) {
                    return;
                  }
                  if (done) {
                    readLines(`${decoder.decode()}\n\n`);
                    if (attempt.endedBy === "settlement") {
                      finishAttempt(
                        attempt,
                        attempt.signal?.aborted ? "cancelled" : "body",
                      );
                    }
                    controller.close();
                    return;
                  }
                  attempt.wireBodyBytes += value.byteLength;
                  readLines(decoder.decode(value, { stream: true }));
                  controller.enqueue(value);
                } catch (error) {
                  if (!cancelled) {
                    if (attempt.endedBy !== "body") {
                      finishAttempt(
                        attempt,
                        "body-error",
                        error instanceof Error ? error : undefined,
                      );
                    }
                    controller.error(error);
                  }
                }
              },
              async cancel(reason): Promise<void> {
                cancelled = true;
                if (attempt.endedBy === "settlement") {
                  finishAttempt(attempt, "cancelled");
                }
                await reader.cancel(reason);
              },
            });
            return new Response(body, {
              status: response.status,
              statusText: response.statusText,
              headers: response.headers,
            });
          },
          (error) => {
            finishAttempt(
              attempt,
              "transport-error",
              error instanceof Error ? error : undefined,
            );
            return Promise.reject(error);
          },
        );
      },
      { preconnect: fetchImpl.preconnect },
    );
  }
}
