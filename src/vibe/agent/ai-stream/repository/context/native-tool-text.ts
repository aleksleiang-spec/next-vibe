/**
 * Native agent built-in tool rows (`native:<cli>:<tool>`, e.g. a Claude Code Bash call) in history.
 *
 * The next model never has those tools, so a structured tool pair would invite a call it cannot make. They
 * become one bounded assistant text line instead: what ran, with which input, and how it ended.
 */

import type { ToolCall } from "../../../chat/db";
import {
  isNativeToolName,
  NATIVE_TOOL_PREFIX,
} from "../../providers/native-agent/parts-mapper";
import { truncate } from "../../providers/native-agent/seed-transcript";

const INPUT_CAP = 500;
const RESULT_CAP = 2_000;

export function isNativeToolCall(toolCall: ToolCall | undefined): boolean {
  return toolCall !== undefined && isNativeToolName(toolCall.toolName);
}

export function nativeToolCallText(toolCall: ToolCall): string {
  const tool = toolCall.toolName.slice(NATIVE_TOOL_PREFIX.length);
  const input = truncate(
    JSON.stringify(toolCall.rawArgs ?? toolCall.args ?? {}),
    INPUT_CAP,
  );
  const outcome = toolCall.error
    ? // eslint-disable-next-line i18next/no-literal-string -- model-facing history
      `failed: ${truncate(JSON.stringify(toolCall.error), RESULT_CAP)}`
    : toolCall.result === undefined
      ? // eslint-disable-next-line i18next/no-literal-string -- model-facing history
        "no result recorded"
      : truncate(
          typeof toolCall.result === "string"
            ? toolCall.result
            : JSON.stringify(toolCall.result),
          RESULT_CAP,
        );
  // eslint-disable-next-line i18next/no-literal-string -- model-facing history
  return `[Native agent tool ${tool}] input: ${input}\nresult: ${outcome}`;
}
