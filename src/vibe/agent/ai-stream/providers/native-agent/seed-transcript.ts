/**
 * Seed prompt for a fresh native agent session: the vibe thread as the CLI's first user turn.
 *
 * The native agent keeps its own system prompt (tool mechanics); ours rides along appended
 * (`--append-system-prompt-file`). Every non-system message becomes a headed block of one transcript, so
 * turns of other models, our tool calls and their results reach the agent as plain context it can read,
 * never as tool calls it would try to repeat.
 */

import type {
  LanguageModelV4FilePart,
  LanguageModelV4Prompt,
  LanguageModelV4ToolResultOutput,
} from "@ai-sdk/provider";

/** Per tool argument / result cap in the transcript. The native session keeps nothing of ours, so short. */
export const TRANSCRIPT_TOOL_CAP = 2_000;

/** Tells the agent where it runs. Appended after our own system prompt. */
// eslint-disable-next-line i18next/no-literal-string -- model-facing instruction
export const NATIVE_AGENT_NOTE = `You run as a native coding agent inside a vibe chat thread. Your working directory is this thread's own scratch folder. The vibe platform tools described above are not connected in this session: use your own tools. Earlier turns of the thread, including answers of other models, arrive as a transcript in the first message.`;

export interface SeedAttachment {
  name: string;
  mediaType: string;
  bytes: Uint8Array;
}

export interface NativeSeed {
  /** Our system prompt plus the native agent note. */
  system: string;
  /** The first user turn of the native session. */
  prompt: string;
}

export function truncate(text: string, cap: number): string {
  return text.length <= cap
    ? text
    : `${text.slice(0, cap)}... [${text.length - cap} more characters]`;
}

function toolOutputText(output: LanguageModelV4ToolResultOutput): string {
  switch (output.type) {
    case "text":
    case "error-text":
      return output.value;
    case "json":
    case "error-json":
      return JSON.stringify(output.value);
    case "execution-denied":
      // eslint-disable-next-line i18next/no-literal-string -- model-facing transcript
      return `Denied by the user${output.reason ? `: ${output.reason}` : ""}`;
    case "content":
      return output.value
        .map((part) => (part.type === "text" ? part.text : `[${part.type}]`))
        .join("\n");
  }
}

function filePartText(
  part: LanguageModelV4FilePart,
  saveAttachment: (attachment: SeedAttachment) => string,
): string {
  const name = part.filename ?? "attachment";
  switch (part.data.type) {
    case "url":
      // eslint-disable-next-line i18next/no-literal-string -- model-facing transcript
      return `[Attachment ${name} (${part.mediaType}): ${part.data.url.toString()}]`;
    case "text":
      // eslint-disable-next-line i18next/no-literal-string -- model-facing transcript
      return `[Attachment ${name}]\n${part.data.text}`;
    case "data": {
      const bytes =
        typeof part.data.data === "string"
          ? Uint8Array.from(Buffer.from(part.data.data, "base64"))
          : part.data.data;
      const path = saveAttachment({
        name,
        mediaType: part.mediaType,
        bytes,
      });
      // eslint-disable-next-line i18next/no-literal-string -- model-facing transcript
      return `[Attachment ${name} (${part.mediaType}) saved at ${path}]`;
    }
    case "reference":
      // eslint-disable-next-line i18next/no-literal-string -- model-facing transcript
      return `[Attachment ${name} (${part.mediaType}) not available here]`;
  }
}

/**
 * Builds the seed. A thread that is just one user message is sent as that message; anything longer becomes
 * `<vibe-history>` plus the latest user message (or a continue line when the thread ends on the assistant).
 */
export function nativePromptTurns(
  prompt: LanguageModelV4Prompt,
  saveAttachment: (attachment: SeedAttachment) => string,
): { system: string; blocks: { role: "user" | "assistant"; text: string }[] } {
  const system: string[] = [];
  const blocks: { role: "user" | "assistant"; text: string }[] = [];

  for (const message of prompt) {
    if (message.role === "system") {
      system.push(message.content);
      continue;
    }
    const lines: string[] = [];
    for (const part of message.content) {
      switch (part.type) {
        case "text":
          if (part.text.trim()) {
            lines.push(part.text);
          }
          break;
        case "file":
          lines.push(filePartText(part, saveAttachment));
          break;
        case "tool-call":
          lines.push(
            // eslint-disable-next-line i18next/no-literal-string -- model-facing transcript
            `[Tool call ${part.toolName}] ${truncate(JSON.stringify(part.input ?? {}), TRANSCRIPT_TOOL_CAP)}`,
          );
          break;
        case "tool-result":
          lines.push(
            // eslint-disable-next-line i18next/no-literal-string -- model-facing transcript
            `[Tool result ${part.toolName}] ${truncate(toolOutputText(part.output), TRANSCRIPT_TOOL_CAP)}`,
          );
          break;
        default:
          // Reasoning and approval responses are not context for the next model.
          break;
      }
    }
    if (lines.length === 0) {
      continue;
    }
    const role = message.role === "user" ? "user" : "assistant";
    const previous = blocks.at(-1);
    if (previous?.role === role) {
      previous.text += `\n\n${lines.join("\n")}`;
    } else {
      blocks.push({ role, text: lines.join("\n") });
    }
  }

  return { system: [...system, NATIVE_AGENT_NOTE].join("\n\n"), blocks };
}

export function buildNativeSeed(
  prompt: LanguageModelV4Prompt,
  saveAttachment: (attachment: SeedAttachment) => string,
): NativeSeed {
  const { system: systemText, blocks } = nativePromptTurns(
    prompt,
    saveAttachment,
  );
  const last = blocks.at(-1);
  if (blocks.length === 1 && last?.role === "user") {
    return { system: systemText, prompt: last.text };
  }
  const latest = last?.role === "user" ? blocks.pop() : undefined;
  const history = blocks
    .map(
      (block) =>
        `## ${block.role === "user" ? "User" : "Assistant"}\n\n${block.text}`,
    )
    .join("\n\n");
  const tail =
    latest?.text ??
    // eslint-disable-next-line i18next/no-literal-string -- model-facing instruction
    "Continue the conversation from the last assistant turn.";
  return {
    system: systemText,
    prompt: history
      ? `<vibe-history>\n${history}\n</vibe-history>\n\n${tail}`
      : tail,
  };
}
