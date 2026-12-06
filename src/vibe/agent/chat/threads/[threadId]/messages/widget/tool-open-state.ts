import { CallbackMode } from "next-vibe/execute-tool/constants";

import type { ToolCall } from "../../../../db";

type OpenStateToolCall = Pick<
  ToolCall,
  | "isPartial"
  | "result"
  | "error"
  | "waitingForConfirmation"
  | "status"
  | "callbackMode"
>;

/**
 * Open state a tool card takes once its (outer or execute-tool inner)
 * definition loads, or null to leave it as is.
 *
 * - A call waiting for the user's confirmation stays open: its Confirm/Deny
 *   buttons live inside the card, so folding it hides the approval dialog
 *   (cortex-edit/move/delete declare defaultExpanded: false).
 * - defaultExpanded: true opens once the call is done and not backgrounded.
 * - defaultExpanded: false folds the card.
 */
export function getDefinitionOpenState(
  defaultExpanded: boolean | undefined,
  toolCall: OpenStateToolCall,
): boolean | null {
  if (defaultExpanded === undefined) {
    return null;
  }
  if (toolCall.waitingForConfirmation) {
    return true;
  }
  if (!defaultExpanded) {
    return false;
  }
  const currentlyLoading =
    Boolean(toolCall.isPartial) ||
    (!toolCall.result &&
      !toolCall.error &&
      toolCall.status !== "completed" &&
      toolCall.status !== "failed");
  const isBackground =
    toolCall.callbackMode === CallbackMode.DETACH ||
    toolCall.callbackMode === CallbackMode.WAKE_UP;
  return !currentlyLoading && !isBackground;
}
