/**
 * Streamed tool-call buffer (fetch layer, OpenAI-style SSE).
 *
 * The AI SDK chat providers (OpenRouter, OpenAI-compatible) finalize a tool
 * call the moment its accumulated `arguments` string parses as JSON, and
 * ignore every later delta for that call. Prod 2026-11-26/27: Kimi K3 on the
 * Wafer host (OpenRouter) produced 120+ calls whose recorded arguments were
 * exactly `{"toolName": "<tool>"}`, the nested `input` missing, across
 * rename-thread, cortex-write, cortex-read, cortex-search and web-search.
 * A host that sends a complete JSON object first and the rest afterwards
 * (a prematurely closed object, or the whole call repeated) loses the real
 * arguments that way.
 *
 * This transform holds every `tool_calls` delta back and emits each call
 * ONCE, with its complete accumulated arguments, right before the chunk that
 * carries the finish reason (or at the end of the stream). Text, reasoning,
 * usage and finish chunks pass through unchanged. Nothing in the app streams
 * partial tool input, so holding the deltas costs no visible latency.
 *
 * On the way it:
 *   - repairs a prematurely closed object (`{"a":1}, "b":2}`) and a repeated
 *     object (`{...}{...}`), logging which repair was applied,
 *   - drops a call that never got a function name (the SDK throws
 *     "Expected 'function.name' to be a string." and the whole turn fails),
 *     logging its argument keys,
 *   - records per-call wire evidence (delta count, where the arguments first
 *     parsed, final size, repair) that the chat loop attaches to an
 *     "Invalid model tool arguments" log for the same call id,
 *   - optionally re-sends the request ONCE when the upstream ends the stream
 *     with a "malformed tool call" error part (NanoGPT: "Partial response
 *     received, but the final tool call was malformed and was not
 *     executed."). Held tool deltas make that safe: the SDK never saw the
 *     broken call. Visible text already forwarded is replaced through the
 *     in-band replace marker the chat loop consumes.
 */

import "server-only";

import { AsyncLocalStorage } from "node:async_hooks";

import type {
  LanguageModelV4,
  LanguageModelV4StreamPart,
} from "@ai-sdk/provider";
import { type JSONValue, wrapLanguageModel } from "ai";
import type { EndpointLogger } from "next-vibe/logger/types";
import { z } from "zod";

import { AbortReason, isStreamAbort } from "../../repository/core/constants";
import { providerErrorTranslationKey } from "../../repository/errors/provider-error-key";
import {
  GARBLED_RETRY_MARKER_KEY,
  MALFORMED_TOOL_CALL_RETRY_RULE,
  PROVIDER_BUSY_RETRY_RULE,
  UPSTREAM_BODY_READ_RETRY_RULE,
} from "../openrouter/garbled-guard";
import type { RouteStallEvidence } from "../route-stall-breaker";
import { openCancellableStreamReader } from "./cancellable-reader";

/** Pause before re-sending an attempt the upstream reported busy. */
export const BUSY_RETRY_DELAY_MS = 1500;

/** Wire facts about one streamed tool call (no argument content). */
export interface ToolCallWireEvidence {
  readonly provider: string;
  readonly host: string | null;
  readonly deltaCount: number;
  /** Length at which the accumulated arguments first parsed as JSON. */
  readonly firstParsableChars: number | null;
  readonly finalChars: number;
  readonly repair:
    | "none"
    | "premature-close"
    | "repeated-object"
    | "unparsable"
    | "empty";
  readonly streamBoundary?:
    | "tool-calls"
    | "length"
    | "stop"
    | "other-finish"
    | "done"
    | "eof";
  readonly jsonFailure?:
    | "unexpected-end"
    | "unterminated-string"
    | "trailing-content"
    | "invalid-syntax";
}

const MAX_EVIDENCE_ENTRIES = 500;
/** A busy error part that names a timeout (not overload or rate limit). */
const UPSTREAM_TIMEOUT_PATTERN = /\btimed? ?out\b|\btimeout\b|\b504\b/i;
const wireEvidence = new Map<string, ToolCallWireEvidence>();

const openRouterMalformedInputs = new AsyncLocalStorage<Map<string, string>>();

/**
 * OpenRouter's SDK replaces invalid tool input with {} at the end of a
 * tool-calls stream. Pass a valid JSON placeholder through its parser and
 * restore the malformed input before the application SDK validates the call.
 */
export function preserveMalformedOpenRouterToolInput(
  model: LanguageModelV4,
): LanguageModelV4 {
  return wrapLanguageModel({
    model,
    middleware: {
      specificationVersion: "v4",
      async wrapStream({
        doStream,
      }): Promise<Awaited<ReturnType<LanguageModelV4["doStream"]>>> {
        const malformed = new Map<string, string>();
        const result = await openRouterMalformedInputs.run(malformed, doStream);
        const stream = result.stream.pipeThrough(
          new TransformStream<
            LanguageModelV4StreamPart,
            LanguageModelV4StreamPart
          >({
            transform(part, controller): void {
              if (part.type === "tool-call") {
                const raw = malformed.get(part.input);
                if (raw !== undefined) {
                  malformed.delete(part.input);
                  controller.enqueue({ ...part, input: raw });
                  return;
                }
              }
              if (part.type === "tool-input-delta") {
                const raw = malformed.get(part.delta);
                if (raw !== undefined) {
                  controller.enqueue({ ...part, delta: raw });
                  return;
                }
              }
              controller.enqueue(part);
            },
          }),
        );
        return { ...result, stream };
      },
    },
  });
}

function rememberEvidence(id: string, evidence: ToolCallWireEvidence): void {
  wireEvidence.delete(id);
  wireEvidence.set(id, evidence);
  while (wireEvidence.size > MAX_EVIDENCE_ENTRIES) {
    const oldest = wireEvidence.keys().next().value;
    if (oldest === undefined) {
      break;
    }
    wireEvidence.delete(oldest);
  }
}

/** Wire evidence for a provider tool-call id (consumed on read). */
export function takeToolCallWireEvidence(
  toolCallId: string,
): ToolCallWireEvidence | undefined {
  const evidence = wireEvidence.get(toolCallId);
  if (evidence) {
    wireEvidence.delete(toolCallId);
  }
  return evidence;
}

const toolCallDeltaSchema = z.looseObject({
  index: z.number().nullish(),
  id: z.string().nullish(),
  type: z.string().nullish(),
  function: z
    .looseObject({
      name: z.string().nullish(),
      arguments: z.string().nullish(),
    })
    .nullish(),
});

const chunkSchema = z.looseObject({
  id: z.string().nullish(),
  object: z.string().nullish(),
  created: z.number().nullish(),
  model: z.string().nullish(),
  provider: z.string().nullish(),
  error: z.looseObject({ message: z.string().nullish() }).nullish(),
  choices: z
    .array(
      z.looseObject({
        index: z.number().nullish(),
        finish_reason: z.string().nullish(),
        delta: z
          .looseObject({
            content: z.string().nullish(),
            reasoning: z.string().nullish(),
            reasoning_content: z.string().nullish(),
            tool_calls: z.array(toolCallDeltaSchema).nullish(),
          })
          .nullish(),
      }),
    )
    .nullish(),
});

type Chunk = z.infer<typeof chunkSchema>;
type ToolCallDelta = z.infer<typeof toolCallDeltaSchema>;

interface PendingCall {
  index: number;
  id: string | null;
  name: string | null;
  arguments: string;
  deltaCount: number;
  firstParsableChars: number | null;
  /** Provider extras on the first delta (e.g. Gemini thought signatures). */
  extra: { [key: string]: JSONValue };
}

function parsesAsJson(text: string): boolean {
  try {
    JSON.parse(text);
    return true;
  } catch {
    return false;
  }
}

function describeJsonFailure(
  text: string,
  firstParsableChars: number | null,
): NonNullable<ToolCallWireEvidence["jsonFailure"]> {
  if (
    firstParsableChars !== null &&
    text.trimEnd().length > firstParsableChars
  ) {
    return "trailing-content";
  }
  try {
    JSON.parse(text);
  } catch (error) {
    // Parser messages can include argument characters. Keep only fixed labels.
    if (error instanceof SyntaxError) {
      if (/unexpected (?:end|eof)/i.test(error.message)) {
        return "unexpected-end";
      }
      if (/unterminated string/i.test(error.message)) {
        return "unterminated-string";
      }
    }
  }
  return "invalid-syntax";
}

function finishBoundary(
  reason: string | null | undefined,
): NonNullable<ToolCallWireEvidence["streamBoundary"]> {
  switch (reason) {
    case "tool_calls":
    case "function_call":
      return "tool-calls";
    case "length":
      return "length";
    case "stop":
      return "stop";
    default:
      return "other-finish";
  }
}

function topLevelKeyCount(text: string): number {
  const parsed = z.record(z.string(), z.json()).safeParse(JSON.parse(text));
  return parsed.success ? Object.keys(parsed.data).length : 0;
}

const MAX_SPLIT_CANDIDATES = 64;

/**
 * Repair arguments that are not one JSON value. Only two shapes are touched,
 * both seen from streaming hosts: an object closed too early whose remaining
 * members follow (`{"a":1}, "b":{...}}`), and a complete object followed by
 * another complete object (the call sent twice). Anything else is returned
 * unchanged and reported as unparsable.
 */
export function repairToolArguments(raw: string): {
  text: string;
  repair: ToolCallWireEvidence["repair"];
} {
  const trimmed = raw.trim();
  if (trimmed === "") {
    return { text: raw, repair: "empty" };
  }
  if (parsesAsJson(trimmed)) {
    return { text: raw, repair: "none" };
  }
  let candidates = 0;
  for (
    let at = trimmed.indexOf("}");
    at >= 0;
    at = trimmed.indexOf("}", at + 1)
  ) {
    candidates += 1;
    if (candidates > MAX_SPLIT_CANDIDATES) {
      break;
    }
    const head = trimmed.slice(0, at + 1);
    if (!head.startsWith("{") || !parsesAsJson(head)) {
      continue;
    }
    const rest = trimmed.slice(at + 1).trimStart();
    if (rest.startsWith(",")) {
      const joined = `${trimmed.slice(0, at)}${rest}`;
      if (parsesAsJson(joined)) {
        return { text: joined, repair: "premature-close" };
      }
    }
    if (rest.startsWith("{")) {
      const tail = repairToolArguments(rest);
      if (tail.repair === "none" || tail.repair === "repeated-object") {
        const best =
          topLevelKeyCount(tail.text) >= topLevelKeyCount(head)
            ? tail.text
            : head;
        return { text: best, repair: "repeated-object" };
      }
    }
  }
  return { text: raw, repair: "unparsable" };
}

interface SseEvent {
  readonly raw: string;
  /** JSON payload of the event's data line, when it parsed. */
  readonly chunk: Chunk | null;
  readonly done: boolean;
}

function parseEvent(raw: string): SseEvent {
  const dataLines = raw
    .split(/\r?\n/)
    .filter((line) => line.startsWith("data:"))
    .map((line) => line.slice(5).trimStart());
  if (dataLines.length !== 1) {
    return { raw, chunk: null, done: false };
  }
  const data = dataLines[0] ?? "";
  if (data === "[DONE]") {
    return { raw, chunk: null, done: true };
  }
  try {
    const parsed = chunkSchema.safeParse(JSON.parse(data));
    return { raw, chunk: parsed.success ? parsed.data : null, done: false };
  } catch {
    return { raw, chunk: null, done: false };
  }
}

async function* readSseEvents(
  body: ReadableStream<Uint8Array>,
  signal: AbortSignal,
  countBytes: (bytes: number) => void,
): AsyncGenerator<string> {
  const reader = openCancellableStreamReader(body, signal, () => undefined);
  const decoder = new TextDecoder();
  let buffer = "";
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) {
        break;
      }
      countBytes(value.byteLength);
      buffer += decoder.decode(value, { stream: true });
      let boundary = /\r?\n\r?\n/.exec(buffer);
      while (boundary) {
        const end = boundary.index + boundary[0].length;
        yield buffer.slice(0, end);
        buffer = buffer.slice(end);
        boundary = /\r?\n\r?\n/.exec(buffer);
      }
    }
    buffer += decoder.decode();
    if (buffer.trim() !== "") {
      yield buffer;
    }
  } finally {
    reader.close();
  }
}

function sseData(
  payload: Chunk | { [key: string]: JSONValue | undefined },
): string {
  return `data: ${JSON.stringify(payload)}\n\n`;
}

export interface ToolCallBufferOptions {
  /** Provider label for logs and evidence ("openrouter", "nano-gpt"). */
  readonly provider: string;
  /** The provider promises a finish reason or SSE [DONE] before EOF. */
  readonly requiresTerminalEvent?: boolean;
  /** Serving host from a provider-specific response header. */
  readonly responseHost?: string;
  readonly providerRequestId?: string;
  readonly providerEdgeId?: string;
  /** Read the serving host of a replacement response independently. */
  readonly readResponseHost?: (response: Response) => string | undefined;
  readonly logger: EndpointLogger;
  /**
   * Re-send the same request once after a malformed-tool-call error part.
   * Absent = no retry. `replaceVisible` = the consumer understands the
   * replace marker (chat loop); without it a retry only happens while no
   * visible text was forwarded.
   */
  readonly retry?: {
    /** `failedHost`: the upstream host that served the failed attempt, if known. */
    readonly resend: (failedHost: string | null) => Promise<Response>;
    readonly replaceVisible: boolean;
    /** Never replay a body read failure after receiving any response bytes. */
    readonly bodyReadBeforeFirstByteOnly?: boolean;
    /** The caller's signal: an aborted request is never re-sent. */
    readonly signal?: AbortSignal | null;
    /**
     * `resend(failedHost)` routes past that host (OpenRouter with fallbacks).
     * Only then is a host-specific context overflow worth one re-send.
     */
    readonly routesPastHost?: boolean;
  };
  /**
   * The upstream stalled: an in-band interrupted/stalled error part, a body
   * the upstream terminated without any abort on our side, or EOF before the
   * terminal event. Fires once per failed attempt (route-stall-breaker.ts).
   */
  readonly onUpstreamStall?: (evidence: RouteStallEvidence) => void;
}

function nonEmpty(text: string | null | undefined): boolean {
  return typeof text === "string" && text !== "";
}

/**
 * Wrap an SSE chat-completion body: hold tool-call deltas until the finish
 * chunk, emit each call once with repaired arguments. See the file header.
 */
export function bufferToolCallDeltas(
  body: ReadableStream<Uint8Array>,
  opts: ToolCallBufferOptions,
): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  const malformedInputs =
    opts.provider === "OpenRouter"
      ? openRouterMalformedInputs.getStore()
      : undefined;
  const cancellation = new AbortController();
  const { signal } = cancellation;
  const events = transformEvents(body, opts, malformedInputs, signal);
  let started = false;
  return new ReadableStream<Uint8Array>({
    async pull(controller): Promise<void> {
      started = true;
      const next = await events.next();
      if (signal.aborted) {
        return;
      }
      if (next.done) {
        controller.close();
        return;
      }
      controller.enqueue(encoder.encode(next.value));
    },
    async cancel(reason): Promise<void> {
      // Async-generator return is queued behind a pending next(). Cancel the
      // active body read first so a quiet provider cannot block both calls.
      cancellation.abort(reason);
      if (started) {
        await events.return(undefined);
      } else {
        await body.cancel(reason);
      }
    },
  });
}

function newReadProgress(): {
  lastEventAt: number | null;
  bodyBytes: number;
  parsedEvents: number;
  finishBoundary: ReturnType<typeof finishBoundary> | null;
  answerChars: number;
  reasoningChars: number;
  usageEvents: number;
} {
  return {
    lastEventAt: null,
    bodyBytes: 0,
    parsedEvents: 0,
    finishBoundary: null,
    answerChars: 0,
    reasoningChars: 0,
    usageEvents: 0,
  };
}

async function* transformEvents(
  first: ReadableStream<Uint8Array>,
  opts: ToolCallBufferOptions,
  malformedInputs: Map<string, string> | undefined,
  signal: AbortSignal,
): AsyncGenerator<string> {
  let pending = new Map<number, PendingCall>();
  let lastIndex: number | null = null;
  let host: string | null = null;
  let responseHost = opts.responseHost;
  let providerRequestId = opts.providerRequestId;
  let providerEdgeId = opts.providerEdgeId;
  let firstFailure:
    | {
        kind: string;
        host: string | null;
        elapsedMs: number;
        providerRequestId?: string;
      }
    | undefined;
  let firstBodyReadFailure:
    | (ReturnType<typeof describeBodyReadCause> & {
        providerEdgeId: string | null;
      })
    | undefined;
  let model: string | null = null;
  let template: Chunk | null = null;
  let visibleForwarded = false;
  let retried = false;
  let reportedError = false;
  let openedAt = performance.now();
  let readProgress = newReadProgress();
  const countBytes = (bytes: number): void => {
    readProgress.bodyBytes += bytes;
  };
  let source = readSseEvents(first, signal, countBytes);

  const noRetryReason = (): string | null =>
    !opts.retry
      ? "no-retry-transport"
      : opts.retry.signal?.aborted
        ? "request-aborted"
        : retried
          ? "attempt-already-retried"
          : visibleForwarded && !opts.retry.replaceVisible
            ? "cannot-replace-forwarded-output"
            : null;

  function absorb(delta: ToolCallDelta): void {
    const index =
      typeof delta.index === "number" ? delta.index : (lastIndex ?? 0);
    lastIndex = index;
    const current = pending.get(index) ?? {
      index,
      id: null,
      name: null,
      arguments: "",
      deltaCount: 0,
      firstParsableChars: null,
      extra: {},
    };
    if (current.deltaCount === 0) {
      for (const [key, value] of Object.entries(delta)) {
        if (!["index", "id", "type", "function"].includes(key)) {
          const json = z.json().safeParse(value);
          if (json.success) {
            current.extra[key] = json.data;
          }
        }
      }
    }
    current.deltaCount += 1;
    current.id ??= nonEmpty(delta.id) ? (delta.id ?? null) : null;
    current.name ??= nonEmpty(delta.function?.name)
      ? (delta.function?.name ?? null)
      : null;
    current.arguments += delta.function?.arguments ?? "";
    if (
      current.firstParsableChars === null &&
      current.arguments.trimEnd().endsWith("}") &&
      parsesAsJson(current.arguments)
    ) {
      current.firstParsableChars = current.arguments.length;
    }
    pending.set(index, current);
  }

  function* flush(
    streamBoundary: NonNullable<ToolCallWireEvidence["streamBoundary"]>,
  ): Generator<string> {
    if (pending.size === 0) {
      return;
    }
    const calls = [...pending.values()].toSorted((a, b) => a.index - b.index);
    pending = new Map();
    lastIndex = null;
    const toolCalls: Array<{
      [key: string]: JSONValue;
    }> = [];
    for (const call of calls) {
      const { text, repair } = repairToolArguments(call.arguments);
      const evidence: ToolCallWireEvidence = {
        provider: opts.provider,
        host: responseHost ?? host,
        deltaCount: call.deltaCount,
        firstParsableChars: call.firstParsableChars,
        finalChars: call.arguments.length,
        repair,
        ...(repair === "unparsable" && {
          streamBoundary,
          jsonFailure: describeJsonFailure(text, call.firstParsableChars),
        }),
      };
      if (call.id) {
        rememberEvidence(call.id, evidence);
      }
      if (!call.name) {
        opts.logger.warn(
          `[${opts.provider}] Streamed tool call without a function name dropped`,
          {
            ...evidence,
            model,
            argumentKeys: argumentKeys(text),
          },
        );
        continue;
      }
      if (repair === "premature-close" || repair === "repeated-object") {
        opts.logger.warn(
          `[${opts.provider}] Repaired streamed tool-call arguments`,
          {
            ...evidence,
            model,
            toolName: call.name,
          },
        );
      } else if (
        repair === "none" &&
        call.firstParsableChars !== null &&
        call.firstParsableChars < call.arguments.trimEnd().length
      ) {
        opts.logger.info(
          `[${opts.provider}] Tool-call arguments parsed before the call finished streaming`,
          { ...evidence, model, toolName: call.name },
        );
      } else if (repair === "unparsable") {
        opts.logger.warn(
          `[${opts.provider}] Streamed tool-call arguments are not valid JSON`,
          {
            ...evidence,
            model,
            toolName: call.name,
            providerRequestId,
            providerEdgeId,
            streamFailureEvidence: {
              attempt: retried ? 2 : 1,
              selectedToolIndex: call.index,
              pendingToolCalls: calls.length,
              parsedEvents: readProgress.parsedEvents,
              usageEvents: readProgress.usageEvents,
              visibleForwarded,
            },
          },
        );
      }
      let args = text;
      if (repair === "unparsable" && malformedInputs) {
        args = JSON.stringify(crypto.randomUUID());
        malformedInputs.set(args, text);
      }
      toolCalls.push({
        ...call.extra,
        index: toolCalls.length,
        id: call.id ?? `call_${crypto.randomUUID()}`,
        type: "function",
        function: { name: call.name, arguments: args },
      });
    }
    if (toolCalls.length === 0) {
      return;
    }
    // Only fields the upstream sent: provider schemas reject nulls here.
    yield sseData({
      ...(template?.id ? { id: template.id } : {}),
      object: template?.object ?? "chat.completion.chunk",
      ...(typeof template?.created === "number"
        ? { created: template.created }
        : {}),
      ...(template?.model ? { model: template.model } : {}),
      ...(host ? { provider: host } : {}),
      choices: [
        {
          index: 0,
          delta: { role: "assistant", tool_calls: toolCalls },
          finish_reason: null,
        },
      ],
    });
  }

  try {
    while (true) {
      const next = await source.next().catch((error: Error) => error);
      if (signal.aborted) {
        return;
      }
      if (next instanceof Error) {
        // The upstream closed the socket mid-body ("terminated", "other side
        // closed": prod 2026-11-26/27 NanoGPT GLM 5.3, the turn failed with
        // "Failed to process successful response"). Re-send once.
        const retry = opts.retry;
        const upstreamAborted = retry?.signal?.aborted ?? false;
        const reason: Error | undefined = retry?.signal?.reason;
        const abort =
          reason instanceof Error && isStreamAbort(reason) ? reason : null;
        const abortReason =
          abort?.reason ??
          (reason instanceof DOMException && reason.name === "TimeoutError"
            ? "signal_timeout"
            : null);
        const failedAt = performance.now();
        const bodyReadCause = describeBodyReadCause(next);
        const retryBlockedBy =
          noRetryReason() ??
          (retry?.bodyReadBeforeFirstByteOnly && readProgress.bodyBytes > 0
            ? "response-bytes-received"
            : null);
        const canRetry = retry !== undefined && retryBlockedBy === null;
        const userCancelled =
          upstreamAborted &&
          next.name === "AbortError" &&
          abortReason === AbortReason.USER_CANCELLED;
        // The repetition-loop guard stopped the request on purpose.
        const loopStopped =
          upstreamAborted &&
          next.name === "AbortError" &&
          abortReason === AbortReason.REPETITION_LOOP;
        const clientDisconnected =
          upstreamAborted &&
          next.name === "AbortError" &&
          abortReason === AbortReason.CLIENT_DISCONNECTED &&
          abort?.cancelSource === "request-signal";
        if (!upstreamAborted && !signal.aborted && next.name !== "AbortError") {
          opts.onUpstreamStall?.({
            kind: "body-terminated",
            providerRequestId: providerRequestId ?? null,
            attemptElapsedMs: Math.round(failedAt - openedAt),
            lastEventAgeMs:
              readProgress.lastEventAt === null
                ? null
                : Math.round(failedAt - readProgress.lastEventAt),
          });
        }
        const log =
          canRetry || userCancelled || loopStopped || clientDisconnected
            ? opts.logger.info.bind(opts.logger)
            : opts.logger.warn.bind(opts.logger);
        log(
          userCancelled
            ? `[${opts.provider}] User cancelled upstream response body read`
            : loopStopped
              ? `[${opts.provider}] Repetition-loop stop ended upstream response body read`
              : clientDisconnected
                ? `[${opts.provider}] Client disconnected during upstream response body read`
                : `[${opts.provider}] Upstream response body read failed`,
          {
            model,
            host,
            errorName: next.name,
            errorMessage: next.message.slice(0, 200),
            visibleForwarded,
            heldToolCalls: pending.size,
            retrying: canRetry,
            alreadyRetried: retried,
            retryBlockedBy,
            attemptElapsedMs: Math.round(failedAt - openedAt),
            responseHost,
            providerRequestId,
            firstFailure,
            streamFailureEvidence: {
              enabled: retry !== undefined,
              upstreamAborted,
              abortReason,
              transportSignalAborted: signal.aborted,
              callerSignalAborted: retry?.signal?.aborted ?? null,
              mayReplaceVisible: retry?.replaceVisible ?? false,
              timeout: abort?.detail ? { ...abort.detail } : null,
              cancelSource: abort?.cancelSource ?? null,
              providerEdgeId: providerEdgeId ?? null,
              ...bodyReadCause,
              firstBodyReadFailure,
              bodyBytes: readProgress.bodyBytes,
              parsedEvents: readProgress.parsedEvents,
              finishBoundary: readProgress.finishBoundary,
              answerChars: readProgress.answerChars,
              reasoningChars: readProgress.reasoningChars,
              usageEvents: readProgress.usageEvents,
              lastEventAgeMs:
                readProgress.lastEventAt === null
                  ? null
                  : Math.round(failedAt - readProgress.lastEventAt),
            },
          },
        );
        if (!canRetry || !retry) {
          return Promise.reject(next);
        }
        retried = true;
        firstFailure = {
          kind: "body-read",
          host: responseHost ?? host,
          elapsedMs: Math.round(failedAt - openedAt),
          providerRequestId,
        };
        firstBodyReadFailure = {
          providerEdgeId: providerEdgeId ?? null,
          ...bodyReadCause,
        };
        const response = await retry
          .resend(host)
          .catch((error: Error) => error);
        if (signal.aborted) {
          if (response instanceof Response) {
            void response.body?.cancel(signal.reason).catch(() => undefined);
          }
          return;
        }
        if (!(response instanceof Response) || !response.ok || !response.body) {
          opts.logger.warn(
            `[${opts.provider}] Mid-stream retry could not start`,
            {
              model,
              status: response instanceof Response ? response.status : null,
              error: response instanceof Response ? null : response.message,
              firstFailure,
            },
          );
          if (response instanceof Response) {
            void response.body?.cancel().catch(() => undefined);
          }
          return Promise.reject(next);
        }
        pending = new Map();
        lastIndex = null;
        responseHost = opts.readResponseHost?.(response);
        providerRequestId = readResponseRequestId(response);
        providerEdgeId = readResponseEdgeId(response);
        host = null;
        source = readSseEvents(response.body, signal, countBytes);
        openedAt = performance.now();
        readProgress = newReadProgress();
        if (visibleForwarded) {
          yield sseData({
            choices: [],
            [GARBLED_RETRY_MARKER_KEY]: {
              rule: UPSTREAM_BODY_READ_RETRY_RULE,
              host: firstFailure.host ?? opts.provider,
            },
          });
        }
        continue;
      }
      if (next.done) {
        break;
      }
      const event = parseEvent(next.value);
      readProgress.lastEventAt = performance.now();
      if (event.done) {
        yield* flush("done");
        yield event.raw;
        // [DONE] closes the completion. Reading again ties delivery to the
        // lifetime of the transport after the provider finished the turn.
        return;
      }
      const chunk = event.chunk;
      if (!chunk) {
        yield event.raw;
        continue;
      }
      readProgress.parsedEvents++;
      if (chunk.usage !== undefined && chunk.usage !== null) {
        readProgress.usageEvents++;
      }
      template ??= chunk;
      host = chunk.provider ?? host;
      model = chunk.model ?? model;

      const errorMessage = chunk.error?.message ?? null;
      if (errorMessage !== null) {
        const errorKey = providerErrorTranslationKey(errorMessage);
        const malformed = errorKey === "errors.malformedToolCall";
        // Busy/overloaded/timed out mid-stream: the AI SDK only retries the
        // initial request, so without this the turn ended in an error
        // bubble (prod 2026-11-25..27: NanoGPT GLM 5.3, DeepSeek V4.1,
        // Artemis 31B). One delayed re-send, same rules as malformed.
        const busy = errorKey === "errors.providerBusy";
        const retry = opts.retry;
        const interrupted = errorKey === "errors.upstreamConnectionClosed";
        // One host rejecting a prompt that fits the model's listed window
        // (prod 2026-11-29: Grok 4.7 on Amazon Bedrock refused a prompt whose
        // tool result held a 1.2 MB screenshot, "Your input exceeds the
        // context window"; the xAI endpoints list the same 500k window).
        // Re-sent once past that host, before any output; a prompt that is
        // really too long fails the same way there and surfaces as before.
        const hostOverflow =
          errorKey === "errors.contextTooLong" &&
          host !== null &&
          retry?.routesPastHost === true &&
          !visibleForwarded;
        if (errorKey === "errors.contextTooLong") {
          opts.logger.info(
            `[${opts.provider}] Upstream host rejected the prompt as over its context window`,
            {
              model,
              host,
              retryingPastHost: hostOverflow && !retried,
              alreadyRetried: retried,
              visibleForwarded,
              upstreamMessage: errorMessage.slice(0, 200),
            },
          );
        }
        const retryBlockedBy =
          readProgress.finishBoundary !== null
            ? "terminal-event-forwarded"
            : reportedError
              ? "error-event-forwarded"
              : noRetryReason();
        const canRetry =
          (malformed || busy || hostOverflow || interrupted) &&
          retryBlockedBy === null;
        // An in-band upstream timeout ("Request timed out", HTTP 504) after
        // the stream opened: the host behind the route stalled (prod
        // 2026-12-06 w15dH4IzUTC69eCl, NanoGPT Kimi abliterated: 63 s gap,
        // then "Request timed out" at 133 s). The busy retry still runs; the
        // NEXT turn of the model fails over (orchestrator 2026-12-06).
        const upstreamTimedOut =
          busy && UPSTREAM_TIMEOUT_PATTERN.test(errorMessage);
        if (interrupted || upstreamTimedOut) {
          opts.onUpstreamStall?.({
            kind: interrupted ? "interrupted" : "upstream-timeout",
            providerRequestId: providerRequestId ?? null,
            attemptElapsedMs: Math.round(performance.now() - openedAt),
          });
        }
        if (malformed || busy || interrupted) {
          // Recovered attempts are info (the retry's outcome is logged by
          // the chat loop); an unrecoverable one stays a warning.
          (canRetry ? opts.logger.info : opts.logger.warn).bind(opts.logger)(
            malformed
              ? `[${opts.provider}] Upstream reported a malformed tool call`
              : busy
                ? `[${opts.provider}] Upstream reported busy mid-stream`
                : `[${opts.provider}] Upstream reported an interrupted stream`,
            {
              model,
              host,
              heldToolCalls: pending.size,
              heldArgumentChars: [...pending.values()].reduce(
                (sum, call) => sum + call.arguments.length,
                0,
              ),
              visibleForwarded,
              retrying: canRetry,
              alreadyRetried: retried,
              retryBlockedBy,
              providerRequestId,
              ...(interrupted ? { upstreamReason: errorKey } : {}),
              attemptElapsedMs: Math.round(performance.now() - openedAt),
              responseHost,
              firstFailure,
              streamFailureEvidence: {
                providerEdgeId,
                parsedEvents: readProgress.parsedEvents,
                usageEvents: readProgress.usageEvents,
                finishBoundary: readProgress.finishBoundary,
                answerChars: readProgress.answerChars,
                reasoningChars: readProgress.reasoningChars,
              },
              ...(busy ? { upstreamMessage: errorMessage.slice(0, 200) } : {}),
            },
          );
        }
        if (canRetry && retry) {
          retried = true;
          firstFailure = {
            kind: malformed
              ? "malformed-tool-call"
              : busy
                ? "busy"
                : interrupted
                  ? "upstream-interruption"
                  : "context-overflow",
            host: responseHost ?? host,
            elapsedMs: Math.round(performance.now() - openedAt),
            providerRequestId,
          };
          if (busy) {
            await new Promise((resolve) => {
              setTimeout(resolve, BUSY_RETRY_DELAY_MS);
            });
          }
          const response = await retry
            .resend(host)
            .catch((error: Error) => error);
          if (signal.aborted) {
            if (response instanceof Response) {
              void response.body?.cancel(signal.reason).catch(() => undefined);
            }
            return;
          }
          if (response instanceof Response && response.ok && response.body) {
            pending = new Map();
            lastIndex = null;
            await source.return(undefined);
            responseHost = opts.readResponseHost?.(response);
            providerRequestId = readResponseRequestId(response);
            providerEdgeId = readResponseEdgeId(response);
            host = null;
            source = readSseEvents(response.body, signal, countBytes);
            openedAt = performance.now();
            readProgress = newReadProgress();
            if (visibleForwarded) {
              yield sseData({
                choices: [],
                [GARBLED_RETRY_MARKER_KEY]: {
                  rule: malformed
                    ? MALFORMED_TOOL_CALL_RETRY_RULE
                    : interrupted
                      ? UPSTREAM_BODY_READ_RETRY_RULE
                      : PROVIDER_BUSY_RETRY_RULE,
                  host: firstFailure.host ?? opts.provider,
                },
              });
            }
            continue;
          }
          if (response instanceof Response) {
            void response.body?.cancel().catch(() => undefined);
          }
          opts.logger.warn(
            `[${opts.provider}] Mid-stream retry could not start`,
            {
              model,
              status: response instanceof Response ? response.status : null,
              error: response instanceof Response ? null : response.message,
              firstFailure,
            },
          );
        }
        // The SDK never executes a call after an error part; partial calls
        // the error interrupted are dropped with it.
        pending = new Map();
        lastIndex = null;
        reportedError = true;
        yield event.raw;
        continue;
      }

      const choices = chunk.choices ?? [];
      const choice = choices[0];
      readProgress.answerChars += choice?.delta?.content?.length ?? 0;
      readProgress.reasoningChars +=
        (choice?.delta?.reasoning || choice?.delta?.reasoning_content)
          ?.length ?? 0;
      if (nonEmpty(choice?.finish_reason)) {
        readProgress.finishBoundary = finishBoundary(choice?.finish_reason);
      }
      const toolDeltas = choice?.delta?.tool_calls ?? [];
      if (
        choice?.delta &&
        (nonEmpty(choice.delta.content) ||
          nonEmpty(choice.delta.reasoning) ||
          nonEmpty(choice.delta.reasoning_content))
      ) {
        visibleForwarded = true;
      }
      if (toolDeltas.length === 0) {
        if (nonEmpty(choice?.finish_reason)) {
          yield* flush(finishBoundary(choice?.finish_reason));
        }
        yield event.raw;
        continue;
      }
      for (const delta of toolDeltas) {
        absorb(delta);
      }
      // Same delta without its tool calls (undefined keys are not serialized).
      const restDelta = { ...choice?.delta, tool_calls: undefined };
      const finishing = nonEmpty(choice?.finish_reason);
      const keepsContent =
        nonEmpty(restDelta.content) ||
        nonEmpty(restDelta.reasoning) ||
        nonEmpty(restDelta.reasoning_content) ||
        chunk.usage !== undefined;
      if (finishing) {
        // Content in the finish chunk goes first, then the calls, then finish.
        if (keepsContent) {
          yield sseData({
            ...chunk,
            choices: [{ ...choice, delta: restDelta, finish_reason: null }],
            usage: undefined,
          });
        }
        yield* flush(finishBoundary(choice?.finish_reason));
        yield sseData({
          ...chunk,
          choices: [{ ...choice, delta: {} }],
        });
        continue;
      }
      if (keepsContent) {
        yield sseData({
          ...chunk,
          choices: [{ ...choice, delta: restDelta }],
        });
      }
    }
    if (opts.requiresTerminalEvent && !readProgress.finishBoundary) {
      if (!reportedError && !opts.retry?.signal?.aborted) {
        if (!signal.aborted) {
          opts.onUpstreamStall?.({
            kind: "eof-before-finish",
            providerRequestId: providerRequestId ?? null,
            attemptElapsedMs: Math.round(performance.now() - openedAt),
          });
        }
        yield sseData({
          error: {
            message: "Upstream connection closed before the completion event",
          },
        });
      }
      return;
    }
    yield* flush("eof");
  } finally {
    await source.return(undefined);
  }
}

function argumentKeys(text: string): string[] {
  try {
    const parsed = z.record(z.string(), z.json()).safeParse(JSON.parse(text));
    return parsed.success ? Object.keys(parsed.data).slice(0, 10) : [];
  } catch {
    return [];
  }
}

function readResponseRequestId(response: Response): string | undefined {
  const id = response.headers.get("x-request-id");
  return id && /^[a-z0-9_.:-]{1,128}$/i.test(id) ? id : undefined;
}

function readResponseEdgeId(response: Response): string | undefined {
  return response.headers
    .get("cf-ray")
    ?.match(/^[0-9a-f]{16,32}-[a-z]{3}$/i)?.[0];
}

function readNativeErrorCode(error: Error): string | null {
  return "code" in error &&
    typeof error.code === "string" &&
    /^[A-Z][A-Z0-9_]{1,63}$/.test(error.code)
    ? error.code
    : null;
}

function describeBodyReadCause(error: Error): {
  nativeErrorCode: string | null;
  nativeCauseCode: string | null;
  nativeCauseName: string | null;
} {
  const cause = error.cause instanceof Error ? error.cause : null;
  return {
    nativeErrorCode: readNativeErrorCode(error),
    nativeCauseCode: cause ? readNativeErrorCode(cause) : null,
    nativeCauseName:
      cause?.name.match(/^[a-z][a-z0-9_.-]{0,63}$/i)?.[0] ?? null,
  };
}

/**
 * Apply {@link bufferToolCallDeltas} to a streamed chat-completion response.
 * Errors, JSON bodies and non-SSE responses pass through untouched.
 */
export function withBufferedToolCalls(
  response: Response,
  opts: ToolCallBufferOptions,
): Response {
  const contentType = response.headers.get("content-type") ?? "";
  if (
    !response.ok ||
    !response.body ||
    !contentType.includes("text/event-stream")
  ) {
    return response;
  }
  return new Response(
    bufferToolCallDeltas(response.body, {
      ...opts,
      providerRequestId: readResponseRequestId(response),
      providerEdgeId: readResponseEdgeId(response),
    }),
    {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
    },
  );
}
