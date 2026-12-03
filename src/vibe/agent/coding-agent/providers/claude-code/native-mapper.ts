/**
 * Claude Code `--output-format stream-json` (optionally with `--include-partial-messages`) to NativeEvents.
 *
 * Frames of sub-agents (`parent_tool_use_id` set) only matter through the parent's tool result, so they are
 * skipped. With partial messages on, text and thinking stream from `stream_event` frames and the complete
 * `assistant` frames only contribute tool calls, usage and message uuids. Claude Code emits one `assistant`
 * frame per content block with the same message id and the same usage, so usage is counted once per id.
 */

import { z } from "zod";

import {
  type NativeEvent,
  type NativeTurnStatus,
  type NativeUsage,
  splitMcpToolName,
} from "../../runtime/native-events";
import { jsonObjectSchema } from "../codex/protocol";

const usageSchema = z.object({
  input_tokens: z.number().optional(),
  output_tokens: z.number().optional(),
  cache_read_input_tokens: z.number().nullish(),
  cache_creation_input_tokens: z.number().nullish(),
  cache_creation: z
    .object({ ephemeral_1h_input_tokens: z.number().nullish() })
    .nullish(),
});

const contentBlockSchema = z.object({
  type: z.string(),
  id: z.string().optional(),
  name: z.string().optional(),
  text: z.string().optional(),
  thinking: z.string().optional(),
  input: jsonObjectSchema.optional(),
  tool_use_id: z.string().optional(),
  is_error: z.boolean().optional(),
  content: z
    .union([
      z.string(),
      z.array(z.object({ type: z.string(), text: z.string().optional() })),
    ])
    .optional(),
});

const streamEventSchema = z.object({
  type: z.string(),
  index: z.number().optional(),
  content_block: z.object({ type: z.string() }).optional(),
  delta: z
    .object({
      type: z.string(),
      text: z.string().optional(),
      thinking: z.string().optional(),
    })
    .optional(),
});

const frameSchema = z.object({
  type: z.string(),
  subtype: z.string().optional(),
  session_id: z.string().optional(),
  uuid: z.string().optional(),
  model: z.string().optional(),
  parent_tool_use_id: z.string().nullish(),
  is_error: z.boolean().optional(),
  result: z.string().optional(),
  total_cost_usd: z.number().optional(),
  usage: usageSchema.optional(),
  event: streamEventSchema.optional(),
  message: z
    .object({
      id: z.string().optional(),
      content: z.union([z.string(), z.array(contentBlockSchema)]),
      usage: usageSchema.optional(),
    })
    .optional(),
});
type Frame = z.infer<typeof frameSchema>;

function toUsage(usage: z.infer<typeof usageSchema>): NativeUsage {
  return {
    inputTokens: usage.input_tokens ?? 0,
    outputTokens: usage.output_tokens ?? 0,
    cacheReadTokens: usage.cache_read_input_tokens ?? 0,
    cacheWriteTokens: usage.cache_creation_input_tokens ?? 0,
    ...(usage.cache_creation?.ephemeral_1h_input_tokens
      ? { cacheWrite1hTokens: usage.cache_creation.ephemeral_1h_input_tokens }
      : {}),
  };
}

function toolResultText(
  content: z.infer<typeof contentBlockSchema>["content"],
): string {
  if (typeof content === "string") {
    return content;
  }
  return (content ?? [])
    .map((part) => part.text ?? "")
    .filter(Boolean)
    .join("\n");
}

export class ClaudeNativeMapper {
  private sessionId = "";
  private streaming = false;
  private requestIndex = 0;
  private openText?: string | undefined;
  private openReasoning?: string | undefined;
  private readonly countedMessages = new Set<string>();
  private readonly texts: string[] = [];
  private cursor?: string | undefined;
  private ended = false;

  /** Maps one stdout line. Lines that are not stream-json frames map to nothing. */
  push(line: string): NativeEvent[] {
    let raw: z.ZodSafeParseResult<Frame>;
    try {
      raw = frameSchema.safeParse(JSON.parse(line));
    } catch {
      return [];
    }
    if (!raw.success || this.ended) {
      return [];
    }
    const frame = raw.data;
    const events: NativeEvent[] = [];
    if (frame.session_id && frame.session_id !== this.sessionId) {
      this.sessionId = frame.session_id;
      events.push({
        type: "session",
        sessionId: frame.session_id,
        model: frame.model,
      });
    }
    if (frame.parent_tool_use_id) {
      return events;
    }
    switch (frame.type) {
      case "stream_event":
        this.streaming = true;
        events.push(...this.streamEvent(frame));
        break;
      case "assistant":
        events.push(...this.assistant(frame));
        break;
      case "user":
        events.push(...this.user(frame));
        break;
      case "result":
        events.push(...this.result(frame));
        break;
      default:
        break;
    }
    return events;
  }

  /** The process ended without a `result` frame. */
  close(status: NativeTurnStatus, error?: string): NativeEvent[] {
    if (this.ended) {
      return [];
    }
    this.ended = true;
    return [
      ...this.closeBlocks(),
      {
        type: "turn-end",
        status,
        finalText: this.texts.at(-1) ?? "",
        ...(this.cursor ? { cursor: this.cursor } : {}),
        ...(error ? { error } : {}),
      },
    ];
  }

  private streamEvent(frame: Frame): NativeEvent[] {
    const event = frame.event;
    if (!event) {
      return [];
    }
    if (event.type === "message_start") {
      this.requestIndex += 1;
      return [];
    }
    const blockId = `${this.requestIndex}:${event.index ?? 0}`;
    if (event.type === "content_block_start") {
      const kind = event.content_block?.type;
      const closed = this.closeBlocks();
      if (kind === "text") {
        this.openText = blockId;
      } else if (kind === "thinking") {
        this.openReasoning = blockId;
      }
      return closed;
    }
    if (event.type === "content_block_delta" && event.delta) {
      if (event.delta.type === "text_delta" && event.delta.text) {
        this.openText ??= blockId;
        return [
          {
            type: "text-delta",
            blockId: this.openText,
            text: event.delta.text,
          },
        ];
      }
      if (event.delta.type === "thinking_delta" && event.delta.thinking) {
        this.openReasoning ??= blockId;
        return [
          {
            type: "reasoning-delta",
            blockId: this.openReasoning,
            text: event.delta.thinking,
          },
        ];
      }
      return [];
    }
    if (event.type === "content_block_stop") {
      return this.closeBlocks();
    }
    return [];
  }

  private assistant(frame: Frame): NativeEvent[] {
    const message = frame.message;
    if (!message) {
      return [];
    }
    const events: NativeEvent[] = [];
    const blocks =
      typeof message.content === "string"
        ? [{ type: "text", text: message.content }]
        : message.content;
    for (const block of blocks) {
      if (block.type === "text" && block.text) {
        this.texts.push(block.text);
        if (!this.streaming) {
          const blockId = `${frame.uuid ?? this.texts.length}:text`;
          events.push(
            { type: "text-delta", blockId, text: block.text },
            { type: "text-end", blockId },
          );
        }
      } else if (
        block.type === "thinking" &&
        block.thinking &&
        !this.streaming
      ) {
        const blockId = `${frame.uuid ?? this.texts.length}:thinking`;
        events.push(
          { type: "reasoning-delta", blockId, text: block.thinking },
          { type: "reasoning-end", blockId },
        );
      } else if (block.type === "tool_use" && block.id && block.name) {
        events.push(...this.closeBlocks());
        const mcp = splitMcpToolName(block.name);
        events.push({
          type: "tool-start",
          callId: block.id,
          tool: mcp?.tool ?? block.name,
          input: block.input ?? {},
          ...(mcp ? { mcpServer: mcp.server } : {}),
        });
      }
    }
    if (message.usage) {
      const key = message.id ?? frame.uuid;
      if (!key || !this.countedMessages.has(key)) {
        if (key) {
          this.countedMessages.add(key);
        }
        events.push({
          type: "usage",
          scope: "request",
          usage: toUsage(message.usage),
        });
      }
    }
    this.cursor = frame.uuid ?? this.cursor;
    return events;
  }

  private user(frame: Frame): NativeEvent[] {
    const content = frame.message?.content;
    const events: NativeEvent[] = [];
    if (Array.isArray(content)) {
      for (const block of content) {
        if (block.type === "tool_result" && block.tool_use_id) {
          events.push({
            type: "tool-end",
            callId: block.tool_use_id,
            output: toolResultText(block.content),
            isError: block.is_error ?? false,
          });
        }
      }
    }
    this.cursor = frame.uuid ?? this.cursor;
    return events;
  }

  private result(frame: Frame): NativeEvent[] {
    this.ended = true;
    const failed =
      frame.is_error === true ||
      (frame.subtype !== undefined && frame.subtype !== "success");
    return [
      ...this.closeBlocks(),
      ...(frame.usage
        ? [
            {
              type: "usage" as const,
              scope: "turn" as const,
              usage: toUsage(frame.usage),
            },
          ]
        : []),
      {
        type: "turn-end",
        status: failed ? "failed" : "completed",
        finalText: frame.result ?? this.texts.at(-1) ?? "",
        ...(this.cursor ? { cursor: this.cursor } : {}),
        ...(frame.total_cost_usd !== undefined
          ? { costUsd: frame.total_cost_usd }
          : {}),
        ...(failed
          ? {
              error:
                frame.result ||
                `Claude Code ended with ${frame.subtype ?? "an error"}.`,
            }
          : {}),
      },
    ];
  }

  private closeBlocks(): NativeEvent[] {
    const events: NativeEvent[] = [];
    if (this.openText) {
      events.push({ type: "text-end", blockId: this.openText });
      this.openText = undefined;
    }
    if (this.openReasoning) {
      events.push({ type: "reasoning-end", blockId: this.openReasoning });
      this.openReasoning = undefined;
    }
    return events;
  }
}
