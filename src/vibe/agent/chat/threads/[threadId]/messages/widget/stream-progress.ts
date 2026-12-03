import type { ChatMessage } from "../../../../db";
import { ChatMessageRole, ThreadStreamingState } from "../../../../enum";

type ProgressMessage = Pick<ChatMessage, "role" | "content" | "metadata">;

export function shouldShowStreamProgress(
  messages: readonly ProgressMessage[],
  streamingState: ThreadStreamingState | undefined,
): boolean {
  // An empty assistant row can start a new step after visible tool output.
  // Queued prompts do not start a step until the stream accepts them.
  const latest = messages.findLast(({ role, metadata }) => {
    switch (role) {
      case ChatMessageRole.USER:
        return !metadata?.isQueued;
      case ChatMessageRole.ASSISTANT:
      case ChatMessageRole.ERROR:
        return true;
      case ChatMessageRole.TOOL:
        return Boolean(metadata?.toolCall);
      default:
        return false;
    }
  });

  if (
    streamingState !== ThreadStreamingState.STREAMING &&
    !(
      latest?.role === ChatMessageRole.ASSISTANT && latest.metadata?.isStreaming
    )
  ) {
    return false;
  }

  if (!latest || latest.role === ChatMessageRole.USER) {
    return true;
  }

  // An opening think tag by itself renders no reasoning block.
  return (
    latest.role === ChatMessageRole.ASSISTANT &&
    !latest.metadata?.isCompacting &&
    !latest.metadata?.generatedMedia?.url &&
    /^\s*(?:<think>\s*)?$/i.test(latest.content ?? "")
  );
}
