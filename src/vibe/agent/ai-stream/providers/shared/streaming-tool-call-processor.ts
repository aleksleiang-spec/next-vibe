/**
 * Shared streaming processor for providers that use tool calling via prompt engineering
 * Handles real-time streaming while detecting and stripping <tool_calls> markup
 *
 * Used by: Venice.ai, FreedomGPT, Gab AI
 */

import "server-only";

import { parseError } from "next-vibe/core/utils/parse-error";
import type { EndpointLogger } from "next-vibe/logger/types";

import { isStreamAbort } from "../../repository/core/constants";
import {
  indexPromptTools,
  type PromptToolIndex,
  scanToolCalls,
  stripEchoedToolResults,
} from "./prompt-tool-call-parser";
import type {
  OpenAITool,
  OpenAIToolCall,
} from "./tool-calling-prompt-engineering";

/**
 * OpenAI Response Types
 */

interface OpenAIChoice {
  index?: number | null;
  message?: {
    role?: string;
    content?: string;
    tool_calls?: OpenAIToolCall[];
  };
  delta?: {
    role?: string;
    content?: string;
    tool_calls?: OpenAIToolCall[];
  };
  finish_reason?: string;
}

export interface OpenAIResponse {
  id?: string;
  object?: string;
  created?: number;
  model?: string;
  choices?: OpenAIChoice[];
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
    prompt_tokens_details?: {
      cached_tokens?: number;
      cache_creation_input_tokens?: number;
      cache_write_tokens?: number;
    };
  };
}

const TOOL_CALLS_TAG = "<tool_calls>";

/**
 * Cap on the held-back `<tool_calls>` markup of one response. A real call is a
 * few KB (a document-writing call a few tens of KB). Past this the model is
 * looping inside the block: prod 2026-11-16, Venice Uncensored streamed ~110k
 * hidden tokens for 5 minutes until the context ran out, and the user saw
 * nothing but was billed for all of it.
 */
export const MAX_TOOL_CALL_MARKUP_CHARS = 80_000;

/**
 * How far `content` (from `from` on) can be forwarded as visible text.
 * - `confirmed`: a tool-call block (`<tool_calls>`, or with `tools` any
 *   format in prompt-tool-call-parser.ts naming an offered tool) starts at
 *   `end`; everything after it is tool markup and is held back for parsing.
 * - otherwise markup that may still become a call (a trailing `<to`, an
 *   unclosed ```json fence starting with `{"name"`, a "Tool calls:" header)
 *   is held back from `end`; text before it is safe. Anything that can no
 *   longer become a call ("a < b", "<table>", a JSON answer) is plain text.
 */
export function forwardableEnd(
  content: string,
  from: number,
  tools: PromptToolIndex | null = null,
): { end: number; confirmed: boolean } {
  const scan = scanToolCalls(content, from, tools, false, null);
  const block = scan.blocks[0];
  if (block) {
    return { end: block.start, confirmed: true };
  }
  return { end: scan.holdFrom ?? content.length, confirmed: false };
}

function readStreamTraceId(value: string | null): string | null {
  return value && /^[a-zA-Z0-9_.:-]{1,128}$/.test(value) ? value : null;
}

/**
 * Process streaming response from API that uses prompt engineering for tool calls
 * Handles:
 * - Real-time streaming of content
 * - Holding back <tool_calls> markup (and a possible partial tag) from the
 *   visible stream; a false alarm ("a < b") is released as text
 * - Parsing tool calls at the end
 * - Cutting a runaway tool-call block off at MAX_TOOL_CALL_MARKUP_CHARS
 * - Including usage data in final chunk (if available)
 */
export async function processStreamingResponseWithToolCalls(
  response: Response,
  logger: EndpointLogger,
  providerName: string,
  waitForUsage = false,
  /** Observe the original chunk for billing. A replacement is forwarded when
   * an adapter needs to normalize its provider's response. */
  onUpstreamChunk?: (chunk: OpenAIResponse) => OpenAIResponse | void,
  /** When false (e.g. tool_choice: "none"), strip any `<tool_calls>` markup
   *  the model echoed from history instead of emitting tool_calls chunks that
   *  would violate toolChoice="none" in the AI SDK. */
  allowToolCalls = true,
  /** Tools offered on this request: non-canonical call formats only count
   *  when they name one of these (no false positives on JSON answers). */
  tools?: readonly OpenAITool[],
  requestedModel?: string,
): Promise<Response> {
  const toolIndex = indexPromptTools(tools);
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  let accumulatedContent = "";
  let baseId = "";
  let created = 0;
  let model = "";
  let usage: OpenAIResponse["usage"] | undefined;
  let buffer = ""; // Buffer for incomplete lines
  let finishReason: string | null = null;
  let hasFinished = false;
  let hasSentFinalChunks = false;
  /** A `<tool_calls>` tag was seen: the rest of the response is tool markup. */
  let hasDetectedToolCalls = false;
  /** accumulatedContent[0, forwardedUpTo) has been streamed as visible text. */
  let forwardedUpTo = 0;
  /** Index of the `<tool_calls>` tag once detected. */
  let toolMarkupStart = 0;
  /** Set when the markup cap cut the upstream read short. */
  let runawayCutOff = false;
  /** Content length at the last scan (bounds rescans of a long held block). */
  let lastScanLength = 0;
  /** Echoed "[Tool Result for ...]" blocks dropped from the visible text. */
  let echoedToolResults = 0;

  const enqueueContent = (
    controller: ReadableStreamDefaultController,
    content: string,
  ): void => {
    const chunk: OpenAIResponse = {
      id: baseId,
      object: "chat.completion.chunk",
      created,
      model,
      choices: [{ index: 0, delta: { content } }],
    };
    controller.enqueue(encoder.encode(`data: ${JSON.stringify(chunk)}\n\n`));
  };

  const sendFinalChunks = (
    controller: ReadableStreamDefaultController,
  ): void => {
    if (hasSentFinalChunks) {
      return;
    }
    hasSentFinalChunks = true;

    logger.debug(`[${providerName}] Sending final chunks`, {
      hasContent: !!accumulatedContent,
      contentLength: accumulatedContent.length,
      hasUsage: !!usage,
      usage,
      hasDetectedToolCalls,
    });

    if (!hasDetectedToolCalls) {
      const echo = stripEchoedToolResults(
        accumulatedContent,
        forwardedUpTo,
        true,
      );
      echoedToolResults += echo.stripped;
      accumulatedContent = echo.content;
    }
    if (echoedToolResults > 0) {
      logger.info(`[${providerName}] Dropped echoed tool-result blocks`, {
        model,
        blocks: echoedToolResults,
      });
    }

    // Decide everything still held back (a block that only closed in the
    // finish chunk, or a candidate that turned out to be text).
    const finalScan = scanToolCalls(
      accumulatedContent,
      hasDetectedToolCalls ? toolMarkupStart : forwardedUpTo,
      toolIndex,
      true,
      allowToolCalls ? logger : null,
    );
    const firstBlock = finalScan.blocks[0];
    if (!hasDetectedToolCalls && firstBlock) {
      hasDetectedToolCalls = true;
      toolMarkupStart = firstBlock.start;
    }
    const parsedToolCalls = finalScan.blocks.flatMap((block) => block.calls);
    const toolCalls =
      allowToolCalls && parsedToolCalls.length > 0
        ? parsedToolCalls
        : undefined;

    // Release visible text not streamed yet: a held-back partial tag that
    // never became `<tool_calls>` ("... <" at the very end), or text that
    // arrived in the finish chunk itself.
    const releaseEnd = hasDetectedToolCalls
      ? toolMarkupStart
      : accumulatedContent.length;
    if (releaseEnd > forwardedUpTo) {
      enqueueContent(
        controller,
        accumulatedContent.slice(forwardedUpTo, releaseEnd),
      );
      forwardedUpTo = releaseEnd;
    }
    if (!allowToolCalls && hasDetectedToolCalls) {
      logger.info(
        `[${providerName}] Dropped tool-call markup while toolChoice=none`,
        {
          model,
          visibleOutputChars: toolMarkupStart,
          markupChars: accumulatedContent.length - toolMarkupStart,
          finishReason,
        },
      );
    } else if (hasDetectedToolCalls && !toolCalls) {
      // Markup that never parsed: nothing reaches the user from it, so make
      // the turn diagnosable (the loop reports it as an empty answer).
      const markup = accumulatedContent.slice(toolMarkupStart);
      // Same closing forms the parser accepts, including `</tool_calls]`.
      const hasClosingTag = /<\/tool_calls?\s*[>\]]/.test(markup);
      const closingTagAt = markup.search(/<\/tool_calls?\s*[>\]]/);
      const body = markup
        .slice(
          TOOL_CALLS_TAG.length,
          closingTagAt < 0 ? undefined : closingTagAt,
        )
        .trim();
      const firstBodyChar = /^<tool_calls>\s*(\S)/.exec(markup)?.[1];
      if (hasClosingTag && body === "") {
        // `<tool_calls></tool_calls>`: the model asked for nothing (prod
        // 2026-11-27, Uncensored LM after a full answer). Nothing was lost.
        logger.info(`[${providerName}] Empty tool-call block ignored`, {
          model,
          visibleOutputChars: toolMarkupStart,
          finishReason,
        });
      } else {
        logger.warn(`[${providerName}] Tool-call markup did not parse`, {
          markupBoundary: {
            endsWithArray: body.endsWith("]"),
            endsWithObject: body.endsWith("}"),
            endsWithCodeFence: body.endsWith("```"),
          },
          markupBodyKind:
            firstBodyChar === "["
              ? "array"
              : firstBodyChar === "{"
                ? "object"
                : firstBodyChar === "<"
                  ? "tag"
                  : "text-or-empty",
          hasJsonNameField: /"name"\s*:/.test(markup),
          hasJsonArgumentsField: /"arguments"\s*:/.test(markup),
          model,
          markupChars: markup.length,
          hasClosingTag,
          parseStage: runawayCutOff
            ? "markup-limit"
            : hasClosingTag
              ? "closed-block-rejected"
              : "incomplete-block",
          containsNamedCall: /<tool_call(?:\s|>)|<function(?:\s|>)/i.test(
            markup,
          ),
          visibleOutputChars: toolMarkupStart,
          finishReason,
          runawayCutOff,
          upstreamUsageReceived: usage !== undefined,
          hasCodeFence: body.includes("```"),
        });
      }
    }

    // When we detect tool calls, we've already forwarded the content chunks
    // from the API (which includes role and text content before the <)
    // So we should NOT re-send the text content here - it's already been streamed
    // We only need to send tool calls and finish chunk

    // Send tool calls chunk if present (always send these, they're new)
    if (toolCalls && toolCalls.length > 0) {
      // Send each tool call in a separate chunk with proper index
      toolCalls.forEach((tc, idx) => {
        const toolCallChunk: OpenAIResponse = {
          id: baseId,
          object: "chat.completion.chunk",
          created,
          model,
          choices: [
            {
              index: 0,
              delta: {
                tool_calls: [
                  {
                    index: idx,
                    id: `call_${baseId}_${idx}`,
                    type: "function",
                    function: {
                      name: tc.name,
                      // Unparseable string arguments go through as-is: the
                      // AI SDK reports invalid tool input and the model retries.
                      arguments:
                        tc.rawArguments ?? JSON.stringify(tc.arguments),
                    },
                  },
                ],
              },
              finish_reason: undefined,
            },
          ],
        };
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify(toolCallChunk)}\n\n`),
        );
      });
    }

    // Send finish chunk with usage data
    // Use "tool_calls" if we have tool calls, otherwise use "stop"
    const effectiveFinishReason =
      toolCalls && toolCalls.length > 0
        ? "tool_calls"
        : runawayCutOff
          ? "length"
          : finishReason || "stop";

    const finishChunk: OpenAIResponse = {
      id: baseId,
      object: "chat.completion.chunk",
      created,
      model,
      choices: [
        {
          index: 0,
          delta: {},
          finish_reason: effectiveFinishReason,
        },
      ],
      usage,
    };
    controller.enqueue(
      encoder.encode(`data: ${JSON.stringify(finishChunk)}\n\n`),
    );

    // Send [DONE]
    controller.enqueue(encoder.encode("data: [DONE]\n\n"));
  };

  const stream = new ReadableStream({
    async start(controller): Promise<void> {
      if (!response.body) {
        controller.close();
        return;
      }

      const reader = response.body.getReader();
      const openedAt = performance.now();
      let firstChunkAt: number | null = null;
      let lastChunkAt: number | null = null;
      let receivedChunks = 0;
      let sawDoneMarker = false;
      let dataAfterDone = false;
      let upstreamErrorReceived = false;
      let malformedEvents = 0;
      let missingChoiceIndexEvents = 0;

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (!done) {
            lastChunkAt = performance.now();
            firstChunkAt ??= lastChunkAt;
            receivedChunks += 1;
          }
          // Process an unterminated final event at EOF as well.
          buffer += done
            ? decoder.decode()
            : decoder.decode(value, { stream: true });
          const bufferedTailChars = done ? buffer.length : 0;
          const lines = buffer.split("\n");
          buffer = done ? "" : (lines.pop() ?? "");

          for (const line of lines) {
            if (!line.startsWith("data:")) {
              continue;
            }
            const jsonStr = line.slice(5).trim();
            if (jsonStr === "") {
              continue;
            }
            if (jsonStr === "[DONE]") {
              sawDoneMarker = true;
              if (
                hasFinished &&
                finishReason &&
                !hasSentFinalChunks &&
                !upstreamErrorReceived
              ) {
                sendFinalChunks(controller);
              }
              continue;
            }
            dataAfterDone ||= sawDoneMarker;

            try {
              const original = JSON.parse(jsonStr) as OpenAIResponse;
              const normalized = onUpstreamChunk?.(original);
              const data = normalized ?? original;

              // Store metadata
              if (data.id) {
                baseId = data.id;
              }
              if (data.created) {
                created = data.created;
              }
              if (data.model) {
                model = data.model;
              }
              if (data.usage) {
                usage = data.usage;
              }
              if (upstreamErrorReceived) {
                continue;
              }
              if (
                "error" in data &&
                data.error !== undefined &&
                data.error !== null
              ) {
                // Let the SDK surface an explicit upstream failure. A later
                // finish frame must not turn it into a successful answer.
                upstreamErrorReceived = true;
                controller.enqueue(encoder.encode(`data: ${jsonStr}\n\n`));
                continue;
              }

              // Check if this is a usage-only chunk (comes after finish in some providers)
              if (data.usage && waitForUsage && hasFinished && finishReason) {
                sendFinalChunks(controller);
              }

              // Accumulate content and check for tool calls
              const choice = data.choices?.[0];
              // A singleton choice has an unambiguous index even when the
              // provider omits it. The OpenAI SDK requires that field.
              const missingChoiceIndex =
                choice &&
                (choice.index === undefined || choice.index === null) &&
                data.choices?.length === 1;
              if (missingChoiceIndex) {
                choice.index = 0;
                missingChoiceIndexEvents += 1;
              }
              const delta = choice?.delta;
              const hasContentInThisChunk = !!delta?.content;

              // Visible text of this chunk: forwarded below unless this is the
              // finish chunk (then sendFinalChunks releases it).
              let visibleEnd = forwardedUpTo;
              /** An echoed tool result was cut from the unforwarded text. */
              let echoEdited = false;
              /** Start of an echoed tool result that is still streaming. */
              let echoHoldFrom: number | null = null;
              if (delta?.content) {
                accumulatedContent += delta.content;
                if (!hasDetectedToolCalls) {
                  const echo = stripEchoedToolResults(
                    accumulatedContent,
                    forwardedUpTo,
                    false,
                  );
                  if (echo.stripped > 0) {
                    echoEdited = true;
                    echoedToolResults += echo.stripped;
                    accumulatedContent = echo.content;
                  }
                  echoHoldFrom = echo.holdFrom;
                }
                // A long undecided block (e.g. a fenced call still streaming)
                // only needs a rescan when a chunk could close it; rescanning
                // it on every token is quadratic.
                const heldChars =
                  accumulatedContent.length -
                  delta.content.length -
                  forwardedUpTo;
                const skipRescan =
                  heldChars > 200 &&
                  !/[>`}\]\n]/.test(delta.content) &&
                  accumulatedContent.length - lastScanLength < 2_000;
                if (!hasDetectedToolCalls && !skipRescan) {
                  lastScanLength = accumulatedContent.length;
                  const { end, confirmed } = forwardableEnd(
                    accumulatedContent,
                    forwardedUpTo,
                    toolIndex,
                  );
                  visibleEnd =
                    echoHoldFrom === null || confirmed
                      ? end
                      : Math.min(end, echoHoldFrom);
                  if (confirmed) {
                    hasDetectedToolCalls = true;
                    toolMarkupStart = end;
                    logger.info(
                      `[${providerName}] Tool calls detected, stopping forward`,
                      {
                        accumulatedLength: accumulatedContent.length,
                        visibleLength: end,
                      },
                    );
                  }
                }
              }

              // Check for finish but don't send finish chunk yet (wait for usage if needed)
              const currentFinishReason = choice?.finish_reason;
              if (currentFinishReason && !hasFinished) {
                finishReason = currentFinishReason;
                hasFinished = true;

                // If we already have usage (or don't need to wait), send final chunks immediately
                // Otherwise, we'll wait for the usage chunk
                if (!waitForUsage || usage) {
                  sendFinalChunks(controller);
                }
              } else if (!hasFinished && !data.usage && hasContentInThisChunk) {
                // Forward only visible text; tool markup and a partial tag
                // that may still become one stay held back. A chunk that is
                // all visible goes out raw (keeps any extra delta fields).
                const chunkStart =
                  accumulatedContent.length - (delta?.content?.length ?? 0);
                if (
                  !echoEdited &&
                  forwardedUpTo === chunkStart &&
                  visibleEnd === accumulatedContent.length
                ) {
                  const forwarded =
                    normalized || missingChoiceIndex
                      ? JSON.stringify(data)
                      : jsonStr;
                  controller.enqueue(encoder.encode(`data: ${forwarded}\n\n`));
                } else if (visibleEnd > forwardedUpTo) {
                  enqueueContent(
                    controller,
                    accumulatedContent.slice(forwardedUpTo, visibleEnd),
                  );
                }
                forwardedUpTo = Math.max(forwardedUpTo, visibleEnd);
              }

              // Runaway tool-call block: stop reading (closing the upstream
              // stops the generation and its cost) and finish with what we
              // have. A complete call already in the markup still runs.
              if (
                hasDetectedToolCalls &&
                !hasFinished &&
                accumulatedContent.length - toolMarkupStart >
                  MAX_TOOL_CALL_MARKUP_CHARS
              ) {
                runawayCutOff = true;
                hasFinished = true;
                logger.warn(
                  `[${providerName}] Tool-call markup exceeded cap, cutting the stream`,
                  {
                    markupChars: accumulatedContent.length - toolMarkupStart,
                    cap: MAX_TOOL_CALL_MARKUP_CHARS,
                    head: accumulatedContent.slice(
                      toolMarkupStart,
                      toolMarkupStart + 300,
                    ),
                  },
                );
                sendFinalChunks(controller);
                await reader.cancel();
                break;
              }
            } catch (error) {
              malformedEvents += 1;
              logger.error(
                `[${providerName}] Failed to parse SSE chunk`,
                parseError(error),
                {
                  line,
                },
              );
            }
          }
          if (runawayCutOff) {
            break;
          }
          if (done) {
            if (upstreamErrorReceived && usage) {
              const usageChunk = JSON.stringify({ choices: [], usage });
              controller.enqueue(encoder.encode(`data: ${usageChunk}\n\n`));
            }
            if (
              hasFinished &&
              finishReason &&
              !hasSentFinalChunks &&
              !upstreamErrorReceived
            ) {
              sendFinalChunks(controller);
            }
            if (!hasFinished) {
              // FreedomGPT can end its short refusal text with [DONE] alone.
              // Accept its clean text-only reply when every character already
              // reached the SDK. A bare EOF or held tool markup is incomplete.
              const recoveredTextOnly =
                missingChoiceIndexEvents > 0 &&
                sawDoneMarker &&
                !dataAfterDone &&
                !upstreamErrorReceived &&
                malformedEvents === 0 &&
                accumulatedContent.length > 0 &&
                forwardedUpTo === accumulatedContent.length &&
                !hasDetectedToolCalls;
              const closedAt = performance.now();
              logger.warn(
                `[${providerName}] Upstream stream closed without a finish reason`,
                {
                  model,
                  accumulatedChars: accumulatedContent.length,
                  forwardedChars: forwardedUpTo,
                  toolMarkupDetected: hasDetectedToolCalls,
                  usageReceived: usage !== undefined,
                  bufferedTailChars,
                  sawDoneMarker,
                  streamFailureEvidence: {
                    malformedEvents,
                    missingChoiceIndexEvents,
                    recoveredTextOnly,
                    dataAfterDone,
                    sentFinalChunks: hasSentFinalChunks,
                    finishReason,
                    upstreamErrorReceived,
                    httpStatus: response.status,
                    providerModelReported: model !== "",
                    requestedModel,
                    responseId: readStreamTraceId(baseId),
                    proxyRequestId:
                      readStreamTraceId(
                        response.headers.get("sb-request-id"),
                      ) ??
                      readStreamTraceId(response.headers.get("x-request-id")),
                    edgeRayId: readStreamTraceId(
                      response.headers.get("cf-ray"),
                    ),
                    receivedChunks,
                    streamElapsedMs: Math.round(closedAt - openedAt),
                    firstChunkMs:
                      firstChunkAt === null
                        ? null
                        : Math.round(firstChunkAt - openedAt),
                    lastChunkAgoMs:
                      lastChunkAt === null
                        ? null
                        : Math.round(closedAt - lastChunkAt),
                  },
                },
              );
              if (recoveredTextOnly) {
                sendFinalChunks(controller);
              }
            }
            break;
          }
        }
      } catch (error) {
        // StreamAbortError (superseded, user_cancelled, loop_stop, ...) is
        // the app's own graceful-abort signal - it never matches the raw
        // DOM AbortError check below, so it was falling through to
        // logger.error for perfectly normal control flow.
        if (
          error instanceof Error &&
          (error.name === "AbortError" || isStreamAbort(error))
        ) {
          logger.debug(`[${providerName}] Stream closed by client`, {
            reason: isStreamAbort(error) ? error.reason : undefined,
          });
        } else {
          logger.error(
            `[${providerName}] Error processing stream`,
            parseError(error),
          );
          controller.error(error);
          return;
        }
      } finally {
        reader.releaseLock();
      }
      controller.close();
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
