import type { LanguageModelV4Prompt } from "@ai-sdk/provider";

import type { ChatMessage } from "../../../chat/db";
import { ChatMessageRole } from "../../../chat/enum";
import { fetchStorageFileAsBase64 } from "../../../chat/storage/url-utils";
import { stripThinkTags } from "../../../text-to-speech/content-processing";
import {
  isNativeToolCall,
  nativeToolCallText,
} from "../../repository/context/native-tool-text";
import {
  type SeedAttachment,
  TRANSCRIPT_TOOL_CAP,
  truncate,
} from "./seed-transcript";

export interface NativeHistoryTurn {
  role: "user" | "assistant";
  content: string;
}

export async function buildNativeHistory(
  rows: readonly ChatMessage[],
  saveAttachment: (attachment: SeedAttachment) => string,
): Promise<{ history: NativeHistoryTurn[]; prompt: string }> {
  const turns: NativeHistoryTurn[] = [];
  for (const row of rows) {
    const role = row.role;
    if (role === ChatMessageRole.TOOL && row.metadata?.toolCall) {
      const tool = row.metadata.toolCall;
      if (isNativeToolCall(tool)) {
        turns.push({ role: "assistant", content: nativeToolCallText(tool) });
        continue;
      }
      const result = tool.error ?? tool.result;
      if (tool.waitingForConfirmation || result === undefined) {
        continue;
      }
      // These completed calls belong to another runtime. Preserve their input
      // and outcome as separate turns without granting new tool privileges.
      turns.push(
        {
          role: "assistant",
          content: `[Tool call ${tool.toolName}] ${truncate(JSON.stringify(tool.rawArgs ?? tool.args), TRANSCRIPT_TOOL_CAP)}`,
        },
        {
          role: "user",
          content: `[Tool result ${tool.toolName}] ${truncate(typeof result === "string" ? result : JSON.stringify(result), TRANSCRIPT_TOOL_CAP)}`,
        },
      );
      continue;
    }
    if (role !== ChatMessageRole.USER && role !== ChatMessageRole.ASSISTANT) {
      continue;
    }
    const text =
      role === ChatMessageRole.ASSISTANT
        ? stripThinkTags(row.content ?? "")
        : row.content;
    const parts = text ? [text] : [];
    for (const attachment of row.metadata?.attachments ?? []) {
      const data =
        attachment.data || (await fetchStorageFileAsBase64(attachment.url));
      const path = data
        ? saveAttachment({
            name: attachment.filename,
            mediaType: attachment.mimeType,
            bytes: Buffer.from(data, "base64"),
          })
        : attachment.url;
      parts.push(
        `[Attachment ${attachment.filename} (${attachment.mimeType}): ${path}]`,
      );
    }
    if (parts.length > 0) {
      turns.push({ role, content: parts.join("\n\n") });
    }
  }
  const tail = turns.at(-1);
  const prompt =
    tail?.role === "user" ? tail.content : "Continue from the last turn.";
  return {
    history: tail?.role === "user" ? turns.slice(0, -1) : turns,
    prompt,
  };
}

export function nativeSystemPrompt(prompt: LanguageModelV4Prompt): string {
  return [
    ...prompt.flatMap((message) =>
      message.role === "system" ? [message.content] : [],
    ),
    "You run in a Vibe chat thread. Continue the conversation using the supplied messages.",
  ].join("\n\n");
}
