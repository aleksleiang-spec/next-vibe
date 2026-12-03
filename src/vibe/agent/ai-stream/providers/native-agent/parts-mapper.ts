/**
 * NativeEvents of one native agent turn to AI SDK stream parts.
 *
 * One native turn is one loop step: text and reasoning stream as usual, the agent's built-in tools become
 * provider-executed dynamic tool calls named `native:<cli>:<tool>` (the loop stores them as tool rows,
 * `convert.ts` renders them as bounded text for the next model), usage is summed per request and replaced
 * by the turn total, and the turn end becomes exactly one finish part.
 */

import type {
  LanguageModelV4FinishReason,
  LanguageModelV4StreamPart,
  LanguageModelV4Usage,
  SharedV4ProviderMetadata,
} from "@ai-sdk/provider";

import {
  emptyUsage,
  type NativeEvent,
  type NativeTurnStatus,
  type NativeUsage,
} from "../../../coding-agent/runtime/native-events";
import { truncate } from "./seed-transcript";

/** Provider metadata key; equals ApiProvider.NATIVE_AGENT so upstream cost billing finds it. */
export const NATIVE_AGENT_METADATA_KEY = "native-agent";

/** MCP server name of the vibe tool gateway (slice 4); its echoes are not native tools. */
export const VIBE_GATEWAY_SERVER = "vibe";

/** Stored tool result cap; the full output lives in the native session. */
export const NATIVE_TOOL_RESULT_CAP = 8_000;

/** Tool name prefix of native built-in tool rows. */
export const NATIVE_TOOL_PREFIX = "native:";

export type NativeCli = "claude";

export function nativeToolName(cli: NativeCli, tool: string): string {
  return `${NATIVE_TOOL_PREFIX}${cli}:${tool}`;
}

export function isNativeToolName(toolName: string): boolean {
  return toolName.startsWith(NATIVE_TOOL_PREFIX);
}

function finishReason(status: NativeTurnStatus): LanguageModelV4FinishReason {
  switch (status) {
    case "completed":
      return { unified: "stop", raw: status };
    case "failed":
      return { unified: "error", raw: status };
    case "interrupted":
      return { unified: "other", raw: status };
  }
}

export function toV4Usage(usage: NativeUsage): LanguageModelV4Usage {
  return {
    inputTokens: {
      total: usage.inputTokens + usage.cacheReadTokens + usage.cacheWriteTokens,
      noCache: usage.inputTokens,
      cacheRead: usage.cacheReadTokens,
      cacheWrite: usage.cacheWriteTokens,
    },
    outputTokens: {
      total: usage.outputTokens,
      text: undefined,
      reasoning: undefined,
    },
    // Anthropic wire names: the loop's cache accounting reads these.
    raw: {
      input_tokens: usage.inputTokens,
      output_tokens: usage.outputTokens,
      cache_read_input_tokens: usage.cacheReadTokens,
      cache_creation_input_tokens: usage.cacheWriteTokens,
      ...(usage.cacheWrite1hTokens === undefined
        ? {}
        : {
            cache_creation: {
              ephemeral_1h_input_tokens: usage.cacheWrite1hTokens,
            },
          }),
    },
  };
}

function addUsage(sum: NativeUsage, part: NativeUsage): NativeUsage {
  const hour =
    sum.cacheWrite1hTokens === undefined &&
    part.cacheWrite1hTokens === undefined
      ? undefined
      : (sum.cacheWrite1hTokens ?? 0) + (part.cacheWrite1hTokens ?? 0);
  return {
    inputTokens: sum.inputTokens + part.inputTokens,
    outputTokens: sum.outputTokens + part.outputTokens,
    cacheReadTokens: sum.cacheReadTokens + part.cacheReadTokens,
    cacheWriteTokens: sum.cacheWriteTokens + part.cacheWriteTokens,
    ...(hour === undefined ? {} : { cacheWrite1hTokens: hour }),
  };
}

export class NativePartsMapper {
  private readonly openText = new Set<string>();
  private readonly openReasoning = new Set<string>();
  /** Native call id to stored tool name, for calls without a result yet. */
  private readonly openTools = new Map<string, string>();
  private usage: NativeUsage = emptyUsage();
  private sessionId: string | undefined;
  private finished = false;

  constructor(private readonly cli: NativeCli) {}

  /** True once the finish part was produced. */
  get done(): boolean {
    return this.finished;
  }

  push(event: NativeEvent): LanguageModelV4StreamPart[] {
    if (this.finished) {
      return [];
    }
    switch (event.type) {
      case "session":
        this.sessionId = event.sessionId;
        return [];
      case "text-delta": {
        const parts: LanguageModelV4StreamPart[] = [];
        if (!this.openText.has(event.blockId)) {
          this.openText.add(event.blockId);
          parts.push({ type: "text-start", id: event.blockId });
        }
        parts.push({
          type: "text-delta",
          id: event.blockId,
          delta: event.text,
        });
        return parts;
      }
      case "text-end":
        return this.openText.delete(event.blockId)
          ? [{ type: "text-end", id: event.blockId }]
          : [];
      case "reasoning-delta": {
        const parts: LanguageModelV4StreamPart[] = [];
        if (!this.openReasoning.has(event.blockId)) {
          this.openReasoning.add(event.blockId);
          parts.push({ type: "reasoning-start", id: event.blockId });
        }
        parts.push({
          type: "reasoning-delta",
          id: event.blockId,
          delta: event.text,
        });
        return parts;
      }
      case "reasoning-end":
        return this.openReasoning.delete(event.blockId)
          ? [{ type: "reasoning-end", id: event.blockId }]
          : [];
      case "tool-start": {
        if (event.mcpServer === VIBE_GATEWAY_SERVER) {
          // The gateway writes our own tool rows itself (slice 4).
          return [];
        }
        const toolName = nativeToolName(
          this.cli,
          event.mcpServer ? `mcp:${event.mcpServer}:${event.tool}` : event.tool,
        );
        this.openTools.set(event.callId, toolName);
        return [
          {
            type: "tool-call",
            toolCallId: event.callId,
            toolName,
            input: JSON.stringify(event.input),
            providerExecuted: true,
            dynamic: true,
          },
        ];
      }
      case "tool-end": {
        const toolName = this.openTools.get(event.callId);
        if (toolName === undefined) {
          return [];
        }
        this.openTools.delete(event.callId);
        return [
          {
            type: "tool-result",
            toolCallId: event.callId,
            toolName,
            result: truncate(event.output, NATIVE_TOOL_RESULT_CAP),
            isError: event.isError,
            dynamic: true,
          },
        ];
      }
      case "usage":
        this.usage =
          event.scope === "turn"
            ? event.usage
            : addUsage(this.usage, event.usage);
        return [];
      case "turn-end":
        return this.finish(event);
    }
  }

  private finish(
    event: Extract<NativeEvent, { type: "turn-end" }>,
  ): LanguageModelV4StreamPart[] {
    this.finished = true;
    const parts: LanguageModelV4StreamPart[] = [];
    for (const id of this.openText) {
      parts.push({ type: "text-end", id });
    }
    for (const id of this.openReasoning) {
      parts.push({ type: "reasoning-end", id });
    }
    this.openText.clear();
    this.openReasoning.clear();
    // A call cut off by an interrupt or crash still gets a terminal result row.
    for (const [toolCallId, toolName] of this.openTools) {
      parts.push({
        type: "tool-result",
        toolCallId,
        toolName,
        // eslint-disable-next-line i18next/no-literal-string -- stored tool result
        result: `The turn ended (${event.status}) before this tool finished.`,
        isError: true,
        dynamic: true,
      });
    }
    this.openTools.clear();
    if (event.status === "failed") {
      parts.push({
        type: "error",
        error: new Error(
          // eslint-disable-next-line i18next/no-literal-string -- fallback error text
          event.error ?? "The native agent turn failed.",
        ),
      });
    }
    const metadata: SharedV4ProviderMetadata = {
      [NATIVE_AGENT_METADATA_KEY]: {
        cli: this.cli,
        ...(this.sessionId === undefined ? {} : { sessionId: this.sessionId }),
        ...(event.cursor === undefined ? {} : { cursor: event.cursor }),
        ...(event.costUsd !== undefined && event.costUsd > 0
          ? { usage: { cost: event.costUsd } }
          : {}),
      },
    };
    parts.push({
      type: "finish",
      usage: toV4Usage(this.usage),
      finishReason: finishReason(event.status),
      providerMetadata: metadata,
    });
    return parts;
  }
}
