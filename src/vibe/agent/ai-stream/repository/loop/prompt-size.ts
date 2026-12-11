/**
 * Prompt size breakdown for context-length overflows.
 *
 * A provider "context_length_exceeded" says only the total. When stored
 * messages are tiny, the culprit is whatever the converter inlined (media as
 * base64, a huge tool result, the system prompt), so log where the characters
 * are: per role, per part type, and the largest parts.
 */

import type { ModelMessage } from "ai";

import { sniffImageMediaType } from "../context/image-media-type";

const CONTEXT_OVERFLOW_PATTERN =
  /context[_ ]length|maximum context|context window|prompt is too long|too many (input )?tokens|reduce the length of/i;

/** Does a provider error text describe a context-length overflow? */
export function isContextOverflowText(errorText: string): boolean {
  return CONTEXT_OVERFLOW_PATTERN.test(errorText);
}

/** Record image positions and encoding without retaining the URL or bytes. */
export function summarizePromptImages(messages: readonly ModelMessage[]): {
  count: number;
  urlCount: number;
  samples: Array<{
    messageIndex: number;
    partIndex: number;
    encoding: "url" | "data-url" | "base64" | "binary" | "reference" | "text";
    declaredMediaType?: string;
    detectedMediaType?: string | null;
    encodedChars?: number;
    encodedLengthRemainder?: number;
    byteLength?: number;
  }>;
} {
  const summary: ReturnType<typeof summarizePromptImages> = {
    count: 0,
    urlCount: 0,
    samples: [],
  };
  messages.forEach((message, messageIndex) => {
    if (message.role !== "user" || typeof message.content === "string") {
      return;
    }
    message.content.forEach((part, partIndex) => {
      if (
        part.type !== "image" &&
        (part.type !== "file" ||
          (part.mediaType !== "image" && !part.mediaType.startsWith("image/")))
      ) {
        return;
      }
      summary.count++;
      const input = part.type === "image" ? part.image : part.data;
      const image =
        typeof input === "object" && "type" in input && input.type === "data"
          ? input.data
          : input;
      const declaredMediaType = part.mediaType
        ?.match(/^image\/[a-z0-9.+-]{1,32}$/i)?.[0]
        ?.toLowerCase();
      const position = {
        messageIndex,
        partIndex,
        ...(declaredMediaType && { declaredMediaType }),
      };
      const keepSample = summary.samples.length < 5;
      if (
        image instanceof URL ||
        (typeof image === "object" &&
          "type" in image &&
          image.type === "url") ||
        (typeof image === "string" && /^https?:\/\//i.test(image))
      ) {
        summary.urlCount++;
        if (keepSample) {
          summary.samples.push({ ...position, encoding: "url" });
        }
        return;
      }
      if (!keepSample) {
        return;
      }
      if (typeof image === "string") {
        const dataHeader = /^data:(image\/[a-z0-9.+-]{1,32});base64,/i.exec(
          image,
        );
        const start = dataHeader?.[0].length ?? 0;
        const encodedChars = image.length - start;
        summary.samples.push({
          ...position,
          encoding: dataHeader ? "data-url" : "base64",
          declaredMediaType:
            dataHeader?.[1]?.toLowerCase() ?? declaredMediaType,
          detectedMediaType: sniffImageMediaType(
            image.slice(start, start + 16),
          ),
          encodedChars,
          encodedLengthRemainder: encodedChars % 4,
        });
      } else if (image instanceof Uint8Array || image instanceof ArrayBuffer) {
        summary.samples.push({
          ...position,
          encoding: "binary",
          byteLength: image.byteLength,
        });
      } else {
        summary.samples.push({
          ...position,
          encoding:
            "type" in image && image.type === "text" ? "text" : "reference",
        });
      }
    });
  });
  return summary;
}

/** Count missing, unmatched and reused call IDs in the exact prompt sent for a failed step. */
export function summarizePromptToolHistory(messages: readonly ModelMessage[]): {
  calls: number;
  results: number;
  unanswered: number;
  unmatchedResults: number;
  reusedCallIds: number;
} {
  const seen = new Set<string>();
  const outstanding = new Map<string, number>();
  const counts = {
    calls: 0,
    results: 0,
    unanswered: 0,
    unmatchedResults: 0,
    reusedCallIds: 0,
  };
  for (const message of messages) {
    if (typeof message.content === "string") {
      continue;
    }
    for (const part of message.content) {
      if (part.type === "tool-call") {
        counts.calls++;
        counts.unanswered++;
        if (seen.has(part.toolCallId)) {
          counts.reusedCallIds++;
        }
        seen.add(part.toolCallId);
        outstanding.set(
          part.toolCallId,
          (outstanding.get(part.toolCallId) ?? 0) + 1,
        );
      } else if (part.type === "tool-result") {
        counts.results++;
        const pending = outstanding.get(part.toolCallId) ?? 0;
        if (pending > 0) {
          counts.unanswered--;
          outstanding.set(part.toolCallId, pending - 1);
        } else {
          counts.unmatchedResults++;
        }
      }
    }
  }
  return counts;
}

/** Characters a part costs once serialized for the provider. */
function partChars<T>(part: T): number {
  return JSON.stringify(part)?.length ?? 0;
}

export interface PromptSizeBreakdown {
  systemPromptChars: number;
  messageCount: number;
  totalChars: number;
  charsByRole: Record<string, number>;
  charsByPartType: Record<string, number>;
  streamFailureEvidence: {
    toolResultContentCharsByType: Record<string, number>;
  };
  largestParts: Array<{
    index: number;
    role: string;
    partType: string;
    chars: number;
    /** Tool name for tool-call / tool-result parts. */
    toolName?: string;
    /** Tool-result output kind (json / content / text ...). */
    outputType?: string;
  }>;
}

export function summarizePromptSize(
  systemPrompt: string | undefined,
  messages: readonly ModelMessage[],
): PromptSizeBreakdown {
  const charsByRole: Record<string, number> = {};
  const charsByPartType: Record<string, number> = {};
  const toolResultContentCharsByType: Record<string, number> = {};
  const parts: PromptSizeBreakdown["largestParts"] = [];
  let totalChars = systemPrompt?.length ?? 0;

  messages.forEach((message, index) => {
    const add = (
      partType: string,
      chars: number,
      extra: { toolName?: string; outputType?: string } = {},
    ): void => {
      totalChars += chars;
      charsByRole[message.role] = (charsByRole[message.role] ?? 0) + chars;
      charsByPartType[partType] = (charsByPartType[partType] ?? 0) + chars;
      parts.push({ index, role: message.role, partType, chars, ...extra });
    };

    if (typeof message.content === "string") {
      add("text", message.content.length);
      return;
    }
    for (const part of message.content) {
      if (part.type === "tool-result") {
        add(`tool-result:${part.output.type}`, partChars(part.output), {
          toolName: part.toolName,
          outputType: part.output.type,
        });
        if (part.output.type === "content") {
          for (const item of part.output.value) {
            toolResultContentCharsByType[item.type] =
              (toolResultContentCharsByType[item.type] ?? 0) + partChars(item);
          }
        }
      } else if (part.type === "tool-call") {
        add("tool-call", partChars(part), { toolName: part.toolName });
      } else {
        add(part.type, partChars(part));
      }
    }
  });

  return {
    systemPromptChars: systemPrompt?.length ?? 0,
    messageCount: messages.length,
    totalChars,
    charsByRole,
    charsByPartType,
    streamFailureEvidence: { toolResultContentCharsByType },
    largestParts: parts.toSorted((a, b) => b.chars - a.chars).slice(0, 5),
  };
}
