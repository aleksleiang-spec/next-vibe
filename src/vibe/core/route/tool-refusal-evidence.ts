import { Platform } from "../../platforms/platforms";
import { getFullPath } from "../core-utils/path";
import type { ErrorResponseType, ResponseType } from "./response.schema";

interface ToolRefusalEvidence {
  targetTool: string;
  dispatch: "local-wait" | "non-local-dispatch" | "resolve-dispatch";
  caller: "guest" | "signed-in";
}

const toolRefusalEvidence = new WeakMap<
  ErrorResponseType,
  ToolRefusalEvidence
>();

/** Keep the catalog target in the refusal log without putting it on the wire. */
export function recordToolRefusal<T>(
  result: ResponseType<T>,
  context: {
    toolName: string;
    dispatch: ToolRefusalEvidence["dispatch"];
    isPublic: boolean;
    platform: Platform;
  },
): void {
  if (
    context.platform !== Platform.NEXT_API ||
    result.success ||
    result.errorType.errorCode < 400 ||
    result.errorType.errorCode >= 600 ||
    toolRefusalEvidence.has(result)
  ) {
    return;
  }

  const target = getFullPath(context.toolName.trim());
  toolRefusalEvidence.set(result, {
    targetTool: typeof target === "string" ? target : "[unrecognized]",
    dispatch: context.dispatch,
    caller: context.isPublic ? "guest" : "signed-in",
  });
}

export function getToolRefusalEvidence(
  result: ErrorResponseType,
): ToolRefusalEvidence | undefined {
  return toolRefusalEvidence.get(result);
}

/** Preserve the catalog target when HTTP handling copies a result. */
export function copyToolRefusalEvidence(
  source: ErrorResponseType,
  result: ErrorResponseType,
): void {
  const evidence = toolRefusalEvidence.get(source);
  if (evidence) {
    toolRefusalEvidence.set(result, evidence);
  }
}
