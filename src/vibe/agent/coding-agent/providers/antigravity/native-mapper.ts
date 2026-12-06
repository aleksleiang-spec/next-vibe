/**
 * Antigravity ACP (`agy acp`) to NativeEvents.
 *
 * `session/update` notifications carry message and thought chunks and tool calls. ACP has no item ids for
 * chunks, so a text block runs until a tool call or a thought interrupts it. The turn ends with the response
 * of `session/prompt` (`stopReason`, `usage`), passed to `finish()`.
 */

import { z } from "zod";

import type {
  NativeEvent,
  NativeTurnStatus,
  NativeUsage,
} from "../../runtime/native-events";
import {
  type Json,
  type JsonObject,
  jsonObjectSchema,
  jsonSchema,
} from "../codex/protocol";

const updateSchema = z.object({
  sessionId: z.string().optional(),
  update: z.object({
    sessionUpdate: z.string(),
    content: jsonSchema.optional(),
    title: z.string().optional(),
    kind: z.string().optional(),
    status: z.string().optional(),
    toolCallId: z.string().optional(),
    rawInput: jsonSchema.optional(),
    rawOutput: jsonSchema.optional(),
  }),
});

const usageSchema = z.object({
  inputTokens: z.number().optional(),
  outputTokens: z.number().optional(),
  thoughtTokens: z.number().optional(),
  cachedReadTokens: z.number().optional(),
  input_tokens: z.number().optional(),
  output_tokens: z.number().optional(),
  thinking_tokens: z.number().optional(),
  cache_read_tokens: z.number().optional(),
});
const promptResultSchema = z.object({
  stopReason: z.string().optional(),
  usage: usageSchema.optional(),
});

const textPartSchema = z.object({ text: z.string() });

/** Text of an ACP content block, or of a list of tool-call content entries. */
function contentText(content: Json | undefined): string {
  if (content === undefined || content === null) {
    return "";
  }
  if (typeof content === "string") {
    return content;
  }
  if (Array.isArray(content)) {
    return content.map(contentText).filter(Boolean).join("\n");
  }
  if (typeof content !== "object") {
    return String(content);
  }
  const direct = textPartSchema.safeParse(content);
  if (direct.success) {
    return direct.data.text;
  }
  return contentText(content["content"]);
}

function toUsage(usage: z.infer<typeof usageSchema>): NativeUsage {
  const cacheRead = usage.cachedReadTokens ?? usage.cache_read_tokens ?? 0;
  const input = usage.inputTokens ?? usage.input_tokens ?? 0;
  return {
    inputTokens: Math.max(0, input - cacheRead),
    outputTokens:
      (usage.outputTokens ?? usage.output_tokens ?? 0) +
      (usage.thoughtTokens ?? usage.thinking_tokens ?? 0),
    cacheReadTokens: cacheRead,
    cacheWriteTokens: 0,
  };
}

export class AntigravityNativeMapper {
  private block = 0;
  private openText?: string | undefined;
  private openReasoning?: string | undefined;
  private readonly started = new Set<string>();
  private text = "";
  private lastText = "";
  private ended = false;

  /** The session the run opened or resumed (ACP reports it in the open response, not as an update). */
  session(sessionId: string): NativeEvent[] {
    return [{ type: "session", sessionId }];
  }

  /** Maps one ACP notification. Everything except `session/update` maps to nothing. */
  push(method: string, params: JsonObject): NativeEvent[] {
    if (this.ended || method !== "session/update") {
      return [];
    }
    const parsed = updateSchema.safeParse(params);
    if (!parsed.success) {
      return [];
    }
    const update = parsed.data.update;
    switch (update.sessionUpdate) {
      case "agent_message_chunk": {
        const text = contentText(update.content);
        if (!text) {
          return [];
        }
        const events = this.closeReasoning();
        this.openText ??= `text-${++this.block}`;
        this.text += text;
        events.push({ type: "text-delta", blockId: this.openText, text });
        return events;
      }
      case "agent_thought_chunk": {
        const text = contentText(update.content);
        if (!text) {
          return [];
        }
        const events = this.closeText();
        this.openReasoning ??= `reasoning-${++this.block}`;
        events.push({
          type: "reasoning-delta",
          blockId: this.openReasoning,
          text,
        });
        return events;
      }
      case "tool_call":
      case "tool_call_update": {
        const callId = update.toolCallId;
        if (!callId) {
          return [];
        }
        const events: NativeEvent[] = [];
        if (!this.started.has(callId)) {
          this.started.add(callId);
          events.push(...this.closeText(), ...this.closeReasoning());
          const input = jsonObjectSchema.safeParse(update.rawInput);
          events.push({
            type: "tool-start",
            callId,
            tool: update.kind ?? update.title ?? "tool",
            input: {
              ...(update.title ? { title: update.title } : {}),
              ...(input.success ? input.data : {}),
            },
          });
        }
        if (update.status === "completed" || update.status === "failed") {
          events.push({
            type: "tool-end",
            callId,
            output:
              contentText(update.content) ||
              (update.rawOutput === undefined
                ? ""
                : typeof update.rawOutput === "string"
                  ? update.rawOutput
                  : JSON.stringify(update.rawOutput)),
            isError: update.status === "failed",
          });
        }
        return events;
      }
      default:
        return [];
    }
  }

  /** Usage of a prompt that a newer mid-turn prompt superseded; the turn goes on. */
  usage(result: Json): NativeEvent[] {
    const parsed = promptResultSchema.safeParse(result);
    const usage = parsed.success ? parsed.data.usage : undefined;
    return usage && !this.ended
      ? [{ type: "usage", scope: "request", usage: toUsage(usage) }]
      : [];
  }

  /** The `session/prompt` response ended the turn. */
  finish(result: Json, interrupted: boolean): NativeEvent[] {
    if (this.ended) {
      return [];
    }
    this.ended = true;
    const parsed = promptResultSchema.safeParse(result);
    const stopReason = parsed.success ? parsed.data.stopReason : undefined;
    const usage = parsed.success ? parsed.data.usage : undefined;
    const status =
      interrupted || stopReason === "cancelled"
        ? "interrupted"
        : stopReason === "refusal"
          ? "failed"
          : "completed";
    return [
      ...this.closeText(),
      ...this.closeReasoning(),
      ...(usage
        ? [
            {
              type: "usage" as const,
              scope: "request" as const,
              usage: toUsage(usage),
            },
          ]
        : []),
      {
        type: "turn-end",
        status,
        finalText: this.text || this.lastText,
        ...(status === "failed"
          ? { error: `Antigravity stopped: ${stopReason ?? "unknown"}.` }
          : {}),
      },
    ];
  }

  /** The ACP process went away before the prompt response. */
  close(error: string, status: NativeTurnStatus = "failed"): NativeEvent[] {
    if (this.ended) {
      return [];
    }
    this.ended = true;
    return [
      ...this.closeText(),
      ...this.closeReasoning(),
      {
        type: "turn-end",
        status,
        finalText: this.text || this.lastText,
        ...(status === "failed" ? { error } : {}),
      },
    ];
  }

  private closeText(): NativeEvent[] {
    if (!this.openText) {
      return [];
    }
    const blockId = this.openText;
    this.openText = undefined;
    if (this.text) {
      this.lastText = this.text;
    }
    this.text = "";
    return [{ type: "text-end", blockId }];
  }

  private closeReasoning(): NativeEvent[] {
    if (!this.openReasoning) {
      return [];
    }
    const blockId = this.openReasoning;
    this.openReasoning = undefined;
    return [{ type: "reasoning-end", blockId }];
  }
}
