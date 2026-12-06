/**
 * Detect a model that repeats the same tool call and keeps getting the same
 * result: no progress, only cost. Based on repetition, never on time.
 *
 * A call counts as a repeat when tool name, arguments AND outcome (result or
 * error) match an earlier call of the same turn. Polling a status that changes
 * is therefore never a repeat. The second and third identical call get a note
 * in the next step's prompt; the fourth pauses the turn like the step limit
 * does (a model that polls an unchanged status a few times is not stopped).
 */

import type { StepResult, ToolSet } from "ai";

/** Identical call + identical outcome this often: the next step is told. */
export const REPEATED_TOOL_CALL_WARN_AT = 2;
/** Identical call + identical outcome this often: the turn pauses. */
export const REPEATED_TOOL_CALL_STOP_AT = 4;

export interface RepeatedToolCall {
  /** The tool the model meant (execute-tool's target when wrapped). */
  toolName: string;
  count: number;
}

type Jsonish = Parameters<typeof JSON.stringify>[0];

/** Same value with object keys sorted at every level. */
function canonical(value: Jsonish): Jsonish {
  if (Array.isArray(value)) {
    return value.map(canonical);
  }
  if (value !== null && typeof value === "object" && !(value instanceof Date)) {
    return Object.fromEntries(
      Object.entries(value)
        .toSorted(([a], [b]) => a.localeCompare(b))
        .map(([key, nested]) => [key, canonical(nested)]),
    );
  }
  return value;
}

/** JSON with object keys sorted, so key order never hides a repeat. */
function stableStringify(value: Jsonish): string {
  return JSON.stringify(canonical(value)) ?? "undefined";
}

function targetToolName(toolName: string, input: Jsonish): string {
  if (input !== null && typeof input === "object" && !Array.isArray(input)) {
    const target = Object.entries(input).find(([key]) => key === "toolName");
    if (target && typeof target[1] === "string") {
      return target[1];
    }
  }
  return toolName;
}

/**
 * Count the tool calls of one finished step into `counts` (signature -> times
 * seen this turn). Returns the most repeated call of this step, or null when
 * none of its calls was seen before.
 */
export function recordStepToolCalls(
  counts: Map<string, number>,
  step: Pick<StepResult<ToolSet>, "toolCalls" | "content">,
): RepeatedToolCall | null {
  let worst: RepeatedToolCall | null = null;
  for (const call of step.toolCalls) {
    const outcome = step.content.find(
      (part) =>
        (part.type === "tool-result" || part.type === "tool-error") &&
        part.toolCallId === call.toolCallId,
    );
    const outcomeValue =
      outcome?.type === "tool-result"
        ? stableStringify(outcome.output)
        : outcome?.type === "tool-error"
          ? `error:${outcome.error instanceof Error ? outcome.error.message : stableStringify(outcome.error)}`
          : "pending";
    const signature = `${call.toolName}\u0000${stableStringify(call.input)}\u0000${outcomeValue}`;
    const count = (counts.get(signature) ?? 0) + 1;
    counts.set(signature, count);
    if (count > 1 && (worst === null || count > worst.count)) {
      worst = {
        toolName: targetToolName(call.toolName, call.input),
        count,
      };
    }
  }
  return worst;
}

/** Model-facing note for the step after a repeated call. */
export function repeatedToolCallNote(repeat: RepeatedToolCall): string {
  return `You have now called "${repeat.toolName}" ${repeat.count} times this turn with identical arguments and got the identical result each time. Calling it again will not change anything. Use the result you already have, change the arguments, or answer the user now. Repeating it again pauses the turn.`;
}
