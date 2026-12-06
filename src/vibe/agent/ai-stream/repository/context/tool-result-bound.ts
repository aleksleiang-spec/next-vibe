/**
 * Bound one tool result before it enters the model prompt.
 *
 * A single large result (a search dump, a long file read, a page) used to
 * enter the context verbatim and stay there for every later step of the turn.
 * Results over the limit are cut and end with a note that tells the model
 * what happened and how to get the rest. The stored result (DB, UI) is never
 * changed: only the copy the model reads.
 */

import type { ToolResultOutput } from "@ai-sdk/provider-utils";

/** Largest tool result a model reads in one piece (~12k tokens). */
export const TOOL_RESULT_MAX_CHARS = 48_000;
/** Smallest limit, for small-context models. */
const TOOL_RESULT_MIN_CHARS = 8_000;
/** Share of the model's context window one tool result may take. */
const TOOL_RESULT_CONTEXT_SHARE = 0.1;
/** Characters per token used for the window share (matches the estimator). */
const CHARS_PER_TOKEN = 4;

/** Character limit for one tool result sent to a model with this context window. */
export function toolResultCharLimit(contextWindow: number | undefined): number {
  if (!contextWindow || contextWindow <= 0) {
    return TOOL_RESULT_MAX_CHARS;
  }
  const byWindow = Math.floor(
    contextWindow * TOOL_RESULT_CONTEXT_SHARE * CHARS_PER_TOKEN,
  );
  return Math.max(
    TOOL_RESULT_MIN_CHARS,
    Math.min(TOOL_RESULT_MAX_CHARS, byWindow),
  );
}

export function truncationNote(shown: number, total: number): string {
  return `\n\n[Tool result truncated: showing the first ${shown.toLocaleString("en-US")} of ${total.toLocaleString("en-US")} characters, the full result is too large for the context. If you need the rest, call the tool again with a narrower query, a smaller range or the next page. Do not repeat the same call.]`;
}

function cut(text: string, limit: number): string {
  return text.length > limit
    ? `${text.slice(0, limit).toWellFormed()}${truncationNote(limit, text.length)}`
    : text;
}

/**
 * Return `output` unchanged when it fits `limit`, otherwise a cut copy.
 * JSON over the limit becomes text (its first `limit` characters + the note);
 * media parts of a content result are kept, only its text is cut.
 */
export function boundToolResultForModel(
  output: ToolResultOutput,
  limit: number,
): ToolResultOutput {
  switch (output.type) {
    case "text":
    case "error-text":
      return output.value.length > limit
        ? { ...output, value: cut(output.value, limit) }
        : output;
    case "json":
    case "error-json": {
      const serialized = JSON.stringify(output.value) ?? "null";
      if (serialized.length <= limit) {
        return output;
      }
      return {
        type: output.type === "json" ? "text" : "error-text",
        value: cut(serialized, limit),
      };
    }
    case "content": {
      let budget = limit;
      let changed = false;
      const value = output.value.map((part) => {
        if (part.type !== "text") {
          return part;
        }
        if (part.text.length <= budget) {
          budget -= part.text.length;
          return part;
        }
        changed = true;
        const kept = Math.max(0, budget);
        budget = 0;
        return {
          ...part,
          text: `${part.text.slice(0, kept).toWellFormed()}${truncationNote(kept, part.text.length)}`,
        };
      });
      return changed ? { ...output, value } : output;
    }
    default:
      return output;
  }
}
