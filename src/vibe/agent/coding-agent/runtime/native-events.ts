/**
 * Native agent events: one typed stream for what a native agent CLI (Claude Code, Codex, Antigravity) does
 * during a turn. The per-provider mappers turn wire frames into these events; consumers (the coding-agent
 * journal, the ai-stream native-agent provider) only read this union.
 */

import type { JsonObject } from "../providers/codex/protocol";

/** Token usage of one model request inside a native turn (not cumulative). */
export interface NativeUsage {
  inputTokens: number;
  outputTokens: number;
  cacheReadTokens: number;
  cacheWriteTokens: number;
  /** Part of `cacheWriteTokens` written with a 1-hour TTL (priced higher), when the provider reports it. */
  cacheWrite1hTokens?: number | undefined;
}

/** How a native turn ended. */
export type NativeTurnStatus = "completed" | "failed" | "interrupted";

export type NativeEvent =
  /** The provider conversation the turn runs in (new or resumed). */
  | { type: "session"; sessionId: string; model?: string | undefined }
  | { type: "text-delta"; blockId: string; text: string }
  | { type: "text-end"; blockId: string }
  | { type: "reasoning-delta"; blockId: string; text: string }
  | { type: "reasoning-end"; blockId: string }
  /**
   * The agent calls a tool. `mcpServer` is set for MCP tools (`mcp__<server>__<tool>` in Claude Code), so a
   * consumer can tell its own gateway tools apart from the agent's built-in ones.
   */
  | {
      type: "tool-start";
      callId: string;
      tool: string;
      input: JsonObject;
      mcpServer?: string | undefined;
    }
  | { type: "tool-end"; callId: string; output: string; isError: boolean }
  /**
   * Token usage. `request`: an additive part (one model request; for Antigravity one prompt), consumers sum
   * these. `turn`: the provider's authoritative total for the whole turn (Claude Code `result`), which replaces
   * every part summed so far.
   */
  | { type: "usage"; scope: "request" | "turn"; usage: NativeUsage }
  | {
      type: "turn-end";
      status: NativeTurnStatus;
      finalText: string;
      /**
       * The last safe checkpoint of the conversation after this turn: Claude Code's last message uuid, the Codex
       * turn id. Only set when the turn reached a recorded state. A later run can resume or fork there.
       */
      cursor?: string | undefined;
      /** Total cost the provider reported for the turn, in USD. */
      costUsd?: number | undefined;
      error?: string | undefined;
    };

export type NativeEventSink = (event: NativeEvent) => void;

export const emptyUsage = (): NativeUsage => ({
  inputTokens: 0,
  outputTokens: 0,
  cacheReadTokens: 0,
  cacheWriteTokens: 0,
});

/** Splits `mcp__<server>__<tool>` into its parts; returns undefined for built-in tool names. */
export function splitMcpToolName(
  name: string,
): { server: string; tool: string } | undefined {
  const match = /^mcp__(.+?)__(.+)$/.exec(name);
  return match?.[1] && match[2]
    ? { server: match[1], tool: match[2] }
    : undefined;
}
