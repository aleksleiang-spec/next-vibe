import "server-only";

import type { ErrorResponseType } from "next-vibe/core/route/response.schema";
import { ErrorResponseTypes, fail } from "next-vibe/core/route/response.schema";
import { httpValidationEvidence } from "next-vibe/logger/security-event";
import type { EndpointLogger } from "next-vibe/logger/types";

import { DefaultFolderId } from "../../../core/execution-context";
import type { Platform } from "../../../platforms/platforms";
import type { AiStreamT } from "../stream/i18n";
import { isGuestDirectBackgroundRun } from "./index";

export function checkStreamRootAccess(
  isPublic: boolean,
  rootFolderId: DefaultFolderId,
  operation: string,
  logger: EndpointLogger,
  t: AiStreamT,
): ErrorResponseType | null {
  // Existing lead-owned Background threads still pass the ownership check.
  if (
    !isPublic ||
    rootFolderId === DefaultFolderId.INCOGNITO ||
    rootFolderId === DefaultFolderId.BACKGROUND
  ) {
    return null;
  }
  logger.warn("[AiStream] Guest stream root refused", {
    rootFolderId,
    operation,
    ...httpValidationEvidence(logger),
  });
  return fail({
    message: t("route.errors.threadPostForbidden"),
    errorType: ErrorResponseTypes.FORBIDDEN,
  });
}

export function checkRunRootAccess(
  isPublic: boolean,
  rootFolder: DefaultFolderId | undefined,
  callerToolCallId: string | undefined,
  cronTaskId: string | undefined,
  platform: Platform,
  logger: EndpointLogger,
  t: AiStreamT,
): ErrorResponseType | null {
  const rootFolderId = rootFolder ?? DefaultFolderId.BACKGROUND;
  if (
    !isPublic ||
    rootFolderId === DefaultFolderId.INCOGNITO ||
    (rootFolderId === DefaultFolderId.BACKGROUND &&
      !isGuestDirectBackgroundRun({
        isPublic,
        rootFolderId,
        callerToolCallId,
        cronTaskId,
      }))
  ) {
    return null;
  }
  logger.warn("[AiStreamRun] Guest run root refused", {
    rootFolderId,
    platform,
    hasParentToolCall: Boolean(callerToolCallId),
    isCron: Boolean(cronTaskId),
    refusalDetail: {
      rootSource: rootFolder === undefined ? "default" : "explicit",
      decision:
        rootFolderId === DefaultFolderId.BACKGROUND
          ? "direct-guest-background"
          : "guest-persistent-root",
    },
    ...httpValidationEvidence(logger),
  });
  return fail({
    message: t("route.errors.authenticationRequired"),
    errorType: ErrorResponseTypes.FORBIDDEN,
  });
}
