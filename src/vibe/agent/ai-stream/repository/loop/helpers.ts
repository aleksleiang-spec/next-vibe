/**
 * Module-level pure helpers for the StreamLoop modules.
 */

import "server-only";

import type { JSONValue } from "ai";
import type { WidgetData } from "next-vibe/core/utils/json";
import { EXECUTE_TOOL_ALIAS } from "next-vibe/execute-tool/constants";

import type { ToolCall } from "../../../chat/db";
import { THREAD_RENAME_ALIAS } from "../../../chat/threads/rename/constants";
import { IMAGE_GEN_ALIAS } from "../../../image-generation/constants";
import { AUDIO_GEN_TOOL_NAME } from "../../../music-generation/constants";
import { VIDEO_GEN_TOOL_NAME } from "../../../video-generation/constants";
import { splitInlineThink } from "../core/inline-think-splitter";

export const DEFAULT_TEMPERATURE = 0.7;

/**
 * Injected as a system message on the FINAL permitted step (maxToolCalls cap,
 * paired with toolChoice:"none"). Without it a model that still wants a tool
 * emits its tool-call syntax as raw text instead of answering; with it every
 * stream ends on a real assistant answer — the contract ai-run and headless
 * callers rely on.
 */
export const FINAL_STEP_INSTRUCTIONS =
  "Tool-call limit reached: this is your final turn and tools are disabled. " +
  "Provide your final answer now in plain text, based on the results gathered " +
  "so far. If the task could not be completed, state what you found and what " +
  "remains to be done.";

/**
 * Injected on the forced answer step that follows an unanswered endLoop or
 * repeated rejected renames (paired with toolChoice:"none").
 */
export const ANSWER_STEP_INSTRUCTIONS =
  "The tool steps have ended, but you have not written a " +
  "reply yet (thinking is not visible to the user). Tools are disabled now. " +
  "Write your reply to the user's last message in plain text, using the tool " +
  "results above. If a tool failed, say so plainly. Do not mention renaming " +
  "the thread.";

/**
 * Whether this stream must end on visible answer text: interactive turns do.
 * Background task turns (cronTaskId) may legitimately end on a tool call with
 * no prose, so they keep the plain endLoop stop and the normal charge.
 */
export function endLoopNeedsAnswerStep(toolExecutionContext: {
  cronTaskId?: string;
}): boolean {
  return !toolExecutionContext.cronTaskId;
}

/**
 * True when one finished provider request delivered something: visible text
 * (reasoning and inline <think> blocks excluded), a tool call, or a file.
 * A request without any of these (empty stream, reasoning-only, provider
 * error, cut before the first token) is never billed: the user got nothing.
 * Prompt-engineered tool calls arrive as native tool calls (the provider
 * adapter strips the markup), so they count the same way.
 */
export function stepProducedOutput(step: {
  text: string;
  toolCallCount: number;
  fileCount: number;
}): boolean {
  return (
    step.toolCallCount > 0 ||
    step.fileCount > 0 ||
    splitInlineThink(step.text).text.trim().length > 0
  );
}

/**
 * The silent per-turn rename (direct, via execute-tool, or relayed as
 * `<caller>__rename-thread`). It is housekeeping that rides the answer with
 * endLoop; when a model fires it BEFORE writing the answer, that endLoop must
 * not end the turn (prod 11-14..16: blank, billed turns on haiku, gpt, venice,
 * glm, minimax). Any other endLoop tool keeps its contract: the loop stops.
 */
export function isThreadRenameCall(
  toolName: string,
  wrappedToolName: string | undefined,
): boolean {
  const name = toolName === EXECUTE_TOOL_ALIAS ? wrappedToolName : toolName;
  return (
    name !== undefined &&
    (name === THREAD_RENAME_ALIAS || name.endsWith(`__${THREAD_RENAME_ALIAS}`))
  );
}

// AI SDK arrays are readonly - Array.isArray alone does not narrow them out.
function isJSONArray(value: JSONValue): value is readonly JSONValue[] {
  return Array.isArray(value);
}

/**
 * Recursively sort object keys for stable serialization (cache-friendly).
 * TWO string semantics exist and they are NOT interchangeable:
 *   - sortObjectKeys: strings are left exactly as they are. Tool results go
 *     through it before they are stored and shown: a tool field that holds
 *     JSON text (user-export / thread-export `json`) must stay text, or the
 *     download widget writes "[object Object]" (prod 2026-12-05).
 *   - sortObjectKeysPreservingStrings: a string containing JSON is parsed,
 *     key-sorted, and RE-STRINGIFIED — the value's TYPE never changes. This is
 *     the wire-normalization semantics: provider payloads require e.g. tool
 *     message content to STAY a string (an object gets a 400 "Invalid input").
 */
function sortWalk(obj: JSONValue, restringify: boolean): JSONValue {
  if (obj === null) {
    return obj;
  }

  // Handle strings that might contain JSON
  if (typeof obj === "string") {
    if (
      restringify &&
      ((obj.startsWith("{") && obj.endsWith("}")) ||
        (obj.startsWith("[") && obj.endsWith("]")))
    ) {
      try {
        const parsed = JSON.parse(obj) as JSONValue;
        return JSON.stringify(sortWalk(parsed, restringify));
      } catch {
        return obj;
      }
    }
    return obj;
  }

  if (typeof obj !== "object") {
    return obj;
  }

  if (isJSONArray(obj)) {
    return obj.map((item) => sortWalk(item, restringify));
  }

  const sorted: Record<string, JSONValue> = {};
  for (const key of Object.keys(obj).toSorted()) {
    const value = obj[key];
    if (value !== undefined) {
      sorted[key] = sortWalk(value, restringify);
    }
  }
  return sorted;
}

export function sortObjectKeys(obj: JSONValue): JSONValue {
  return sortWalk(obj, false);
}

export function sortObjectKeysPreservingStrings(obj: JSONValue): JSONValue {
  return sortWalk(obj, true);
}

/**
 * Type guard for tool result values
 */
export function isValidToolResult(
  value: JSONValue,
): value is JSONValue & WidgetData {
  if (value === null) {
    return true;
  }
  if (value === undefined) {
    return false;
  }
  if (typeof value === "string") {
    return true;
  }
  if (typeof value === "number") {
    return true;
  }
  if (typeof value === "boolean") {
    return true;
  }
  if (Array.isArray(value)) {
    return value.every((item) => isValidToolResult(item));
  }
  if (typeof value === "object") {
    return Object.values(value).every((v) =>
      v !== undefined ? isValidToolResult(v) : false,
    );
  }
  return false;
}

/**
 * Build a typed ToolCall for a natively-generated media file.
 * The tool call name follows the pattern `image_gen`, `audio_gen`, `video_gen`
 * so the LLM recognises the origin on subsequent turns.
 */
export function buildSyntheticToolCall(
  generatedType: "image" | "audio" | "video",
  mediaType: string,
  mediaUrl: string,
  creditCost: number,
  model: string,
): ToolCall {
  const toolCallId = crypto.randomUUID();
  // args.prompt is intentionally empty for natively-generated media (Gemini file parts).
  // An empty prompt signals to gap-fill that the content is unknown - so on the next turn
  // with a model that cannot see the media natively, the vision bridge kicks in to produce
  // a text description before the AI run starts.
  // args.model IS the resolved chat model — for native gen the chat model AND the
  // image model are the same (e.g. gemini-3.1-flash-image-preview). The real
  // generate_image tool records `model` as an input; the synthetic call must match
  // so the media-gen widget + assertions see the model that actually produced it.
  const args: ToolCall["args"] = { prompt: "", model };
  // The synthetic tool call is rendered by the REAL media-gen widget (toolName =
  // generate_image / generate_video / generate_music). Each of those widgets reads
  // the URL from its OWN typed field — imageUrl / videoUrl / audioUrl — NOT `file`.
  // Emitting only `file` left the widget with nothing to render → "no image in
  // chat". So expose the URL under the tool's canonical field too. `file` stays
  // for gap-fill's empty-text/native-gen signal (gap-fill reads file ∪ *Url).
  const urlField: "imageUrl" | "videoUrl" | "audioUrl" =
    generatedType === "image"
      ? "imageUrl"
      : generatedType === "video"
        ? "videoUrl"
        : "audioUrl";
  const result: ToolCall["result"] = {
    file: mediaUrl,
    [urlField]: mediaUrl,
    // text is intentionally empty for natively-generated media (Gemini file parts).
    // Gap-fill Pass 2 (bridgeMediaUrl) uses vision bridge to populate it on the first
    // non-image-capable turn. An empty text here signals that the bridge is needed.
    text: "",
    mediaType,
    creditCost,
  };
  const toolName =
    generatedType === "image"
      ? IMAGE_GEN_ALIAS
      : generatedType === "video"
        ? VIDEO_GEN_TOOL_NAME
        : AUDIO_GEN_TOOL_NAME;
  return {
    toolCallId,
    toolName,
    args,
    result,
    callbackMode: "wait",
  };
}
