import "server-only";

import { createHash } from "node:crypto";

import { errorResponseSchema } from "next-vibe/core/route/error-response.schema";
import { ErrorResponseTypes } from "next-vibe/core/route/response.schema";
import { z } from "zod";

const wirePrompt = z.object({
  model: z.string().regex(/(?:^|\/)glm-/i),
  messages: z.array(z.looseObject({})),
});
const sdkValidationPrefix =
  /^(?:AI_InvalidToolInputError: )?Invalid input for tool /;

export function isSdkToolValidationMessage(
  message: string,
  toolName?: string,
): boolean {
  const prefix = sdkValidationPrefix.exec(message)?.[0];
  return (
    prefix !== undefined &&
    (toolName === undefined || message.startsWith(`${toolName}:`, prefix.length))
  );
}

export function toolValidationReceipt(
  toolCallId: string,
  kind: "sdk" | "result",
  message: string,
): string {
  return createHash("sha256")
    .update(JSON.stringify([toolCallId, kind, message]))
    .digest("base64url");
}

/** Record only hashes of exact validation responses present in the wire prompt. */
export function wireToolValidationReceipts(
  request: Parameters<typeof wirePrompt.safeParse>[0],
): string[] {
  const prompt = wirePrompt.safeParse(request);
  if (!prompt.success) {
    return [];
  }
  const receipts: string[] = [];
  for (const message of prompt.data.messages) {
    const { role, tool_call_id: id, content } = message;
    if (
      role !== "tool" ||
      typeof id !== "string" ||
      typeof content !== "string"
    ) {
      continue;
    }
    if (isSdkToolValidationMessage(content)) {
      receipts.push(toolValidationReceipt(id, "sdk", content));
      continue;
    }
    if (!content.startsWith("{")) {
      continue;
    }
    try {
      const error = errorResponseSchema.safeParse(JSON.parse(content)).data;
      if (
        error?.errorType.errorKey === ErrorResponseTypes.VALIDATION_ERROR.errorKey
      ) {
        receipts.push(toolValidationReceipt(id, "result", error.message));
      }
    } catch {
      // Other tools can return arbitrary text, including incomplete JSON.
    }
  }
  return receipts;
}
