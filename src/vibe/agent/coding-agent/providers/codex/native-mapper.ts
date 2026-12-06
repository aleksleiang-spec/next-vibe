/**
 * `codex app-server` notifications to NativeEvents.
 *
 * Text and reasoning stream from `item/agentMessage/delta` and `item/reasoning/*Delta`; an item that completes
 * without deltas is emitted whole. Commands, file changes and MCP calls become tool-start on `item/started`
 * and tool-end on `item/completed`. Usage comes from `thread/tokenUsage/updated` (`last` is one request).
 */

import { z } from "zod";

import type {
  NativeEvent,
  NativeTurnStatus,
  NativeUsage,
} from "../../runtime/native-events";
import { type JsonObject, jsonObjectSchema, jsonSchema } from "./protocol";

const itemSchema = z.object({
  type: z.string(),
  id: z.string(),
  text: z.string().optional(),
  phase: z.string().nullish(),
  summary: z.array(z.string()).optional(),
  content: z.array(z.string()).optional(),
  command: z.string().optional(),
  cwd: z.string().optional(),
  aggregatedOutput: z.string().nullish(),
  exitCode: z.number().nullish(),
  status: z.string().optional(),
  changes: z
    .array(z.object({ path: z.string(), kind: jsonSchema.optional() }))
    .optional(),
  server: z.string().optional(),
  tool: z.string().optional(),
  arguments: jsonSchema.optional(),
  result: z.object({ content: z.array(jsonSchema) }).nullish(),
  error: z.object({ message: z.string() }).nullish(),
  query: z.string().optional(),
});
type Item = z.infer<typeof itemSchema>;

const itemNotificationSchema = z.object({ item: itemSchema });
const deltaSchema = z.object({ itemId: z.string(), delta: z.string() });
const breakdownSchema = z.object({
  inputTokens: z.number(),
  cachedInputTokens: z.number(),
  cacheWriteInputTokens: z.number().optional(),
  outputTokens: z.number(),
});
const tokenUsageSchema = z.object({
  turnId: z.string().optional(),
  tokenUsage: z.object({ last: breakdownSchema, total: breakdownSchema }),
});
const turnStartedSchema = z.object({
  threadId: z.string().optional(),
  turn: z.object({ id: z.string() }),
});
const turnCompletedSchema = z.object({
  turn: z.object({
    id: z.string(),
    status: z.string(),
    error: z.object({ message: z.string() }).nullish(),
  }),
});

/** Codex reports cached input inside `inputTokens`; NativeUsage keeps them apart. */
function toUsage(breakdown: z.infer<typeof breakdownSchema>): NativeUsage {
  const cacheWrite = breakdown.cacheWriteInputTokens ?? 0;
  return {
    inputTokens: Math.max(
      0,
      breakdown.inputTokens - breakdown.cachedInputTokens - cacheWrite,
    ),
    outputTokens: breakdown.outputTokens,
    cacheReadTokens: breakdown.cachedInputTokens,
    cacheWriteTokens: cacheWrite,
  };
}

function asObject(value: z.infer<typeof jsonSchema> | undefined): JsonObject {
  const parsed = jsonObjectSchema.safeParse(value);
  return parsed.success ? parsed.data : {};
}

function mcpResultText(item: Item): string {
  if (item.error) {
    return item.error.message;
  }
  return (item.result?.content ?? [])
    .map((part) => {
      const text = z.object({ text: z.string() }).safeParse(part);
      return text.success ? text.data.text : JSON.stringify(part);
    })
    .join("\n");
}

export class CodexNativeMapper {
  private readonly streamed = new Set<string>();
  private readonly started = new Set<string>();
  private lastText = "";
  private turnId?: string | undefined;
  private finalText = "";
  private ended = false;

  /** Maps one app-server notification. Unknown methods map to nothing. */
  push(method: string, params: JsonObject): NativeEvent[] {
    if (this.ended) {
      return [];
    }
    switch (method) {
      case "thread/started": {
        const parsed = z
          .object({ thread: z.object({ id: z.string() }) })
          .safeParse(params);
        return parsed.success
          ? [{ type: "session", sessionId: parsed.data.thread.id }]
          : [];
      }
      case "turn/started": {
        const parsed = turnStartedSchema.safeParse(params);
        if (parsed.success) {
          this.turnId = parsed.data.turn.id;
        }
        return [];
      }
      case "item/agentMessage/delta":
        return this.delta("text-delta", params);
      case "item/reasoning/textDelta":
      case "item/reasoning/summaryTextDelta":
        return this.delta("reasoning-delta", params);
      case "item/started": {
        const parsed = itemNotificationSchema.safeParse(params);
        return parsed.success ? this.itemStarted(parsed.data.item) : [];
      }
      case "item/completed": {
        const parsed = itemNotificationSchema.safeParse(params);
        return parsed.success ? this.itemCompleted(parsed.data.item) : [];
      }
      case "thread/tokenUsage/updated": {
        // Usage restored with a resumed thread belongs to earlier turns: only count this turn's requests.
        const parsed = tokenUsageSchema.safeParse(params);
        return parsed.success &&
          this.turnId !== undefined &&
          parsed.data.turnId === this.turnId
          ? [
              {
                type: "usage",
                scope: "request",
                usage: toUsage(parsed.data.tokenUsage.last),
              },
            ]
          : [];
      }
      case "turn/completed": {
        const parsed = turnCompletedSchema.safeParse(params);
        if (!parsed.success) {
          return [];
        }
        this.ended = true;
        const { id, status, error } = parsed.data.turn;
        const mapped =
          status === "completed"
            ? "completed"
            : status === "interrupted"
              ? "interrupted"
              : "failed";
        return [
          {
            type: "turn-end",
            status: mapped,
            finalText: this.finalText || this.lastText,
            cursor: id,
            ...(error ? { error: error.message } : {}),
          },
        ];
      }
      default:
        return [];
    }
  }

  /** The app-server went away before `turn/completed`. */
  close(error: string, status: NativeTurnStatus = "failed"): NativeEvent[] {
    if (this.ended) {
      return [];
    }
    this.ended = true;
    return [
      {
        type: "turn-end",
        status,
        finalText: this.finalText || this.lastText,
        ...(status === "failed" ? { error } : {}),
      },
    ];
  }

  private delta(
    type: "text-delta" | "reasoning-delta",
    params: JsonObject,
  ): NativeEvent[] {
    const parsed = deltaSchema.safeParse(params);
    if (!parsed.success || !parsed.data.delta) {
      return [];
    }
    this.streamed.add(parsed.data.itemId);
    return [{ type, blockId: parsed.data.itemId, text: parsed.data.delta }];
  }

  private itemStarted(item: Item): NativeEvent[] {
    const tool = this.toolStart(item);
    if (!tool) {
      return [];
    }
    this.started.add(item.id);
    return [tool];
  }

  private itemCompleted(item: Item): NativeEvent[] {
    const events: NativeEvent[] = [];
    if (item.type === "agentMessage") {
      const text = item.text ?? "";
      if (text) {
        this.lastText = text;
        if (item.phase === "final_answer") {
          this.finalText = text;
        }
      }
      if (text && !this.streamed.has(item.id)) {
        events.push({ type: "text-delta", blockId: item.id, text });
      }
      if (text || this.streamed.has(item.id)) {
        events.push({ type: "text-end", blockId: item.id });
      }
      return events;
    }
    if (item.type === "reasoning") {
      const text = [...(item.summary ?? []), ...(item.content ?? [])].join(
        "\n",
      );
      if (text && !this.streamed.has(item.id)) {
        events.push({ type: "reasoning-delta", blockId: item.id, text });
      }
      if (text || this.streamed.has(item.id)) {
        events.push({ type: "reasoning-end", blockId: item.id });
      }
      return events;
    }
    const start = this.toolStart(item);
    if (!start) {
      return [];
    }
    if (!this.started.has(item.id)) {
      events.push(start);
    }
    events.push(this.toolEnd(item));
    return events;
  }

  private toolStart(item: Item): NativeEvent | undefined {
    switch (item.type) {
      case "commandExecution":
        return {
          type: "tool-start",
          callId: item.id,
          tool: "shell",
          input: {
            command: item.command ?? "",
            ...(item.cwd ? { cwd: item.cwd } : {}),
          },
        };
      case "fileChange":
        return {
          type: "tool-start",
          callId: item.id,
          tool: "apply_patch",
          input: { paths: (item.changes ?? []).map((change) => change.path) },
        };
      case "mcpToolCall":
        return {
          type: "tool-start",
          callId: item.id,
          tool: item.tool ?? "mcp",
          input: asObject(item.arguments),
          mcpServer: item.server,
        };
      case "webSearch":
        return {
          type: "tool-start",
          callId: item.id,
          tool: "web_search",
          input: item.query ? { query: item.query } : {},
        };
      case "dynamicToolCall":
        return {
          type: "tool-start",
          callId: item.id,
          tool: item.tool ?? "tool",
          input: asObject(item.arguments),
        };
      default:
        return undefined;
    }
  }

  private toolEnd(item: Item): NativeEvent {
    switch (item.type) {
      case "commandExecution":
        return {
          type: "tool-end",
          callId: item.id,
          output: item.aggregatedOutput ?? "",
          isError:
            (item.exitCode !== null &&
              item.exitCode !== undefined &&
              item.exitCode !== 0) ||
            item.status === "failed" ||
            item.status === "declined",
        };
      case "mcpToolCall":
        return {
          type: "tool-end",
          callId: item.id,
          output: mcpResultText(item),
          isError: Boolean(item.error) || item.status === "failed",
        };
      default:
        return {
          type: "tool-end",
          callId: item.id,
          output: item.status ?? "",
          isError: item.status === "failed" || item.status === "declined",
        };
    }
  }
}
