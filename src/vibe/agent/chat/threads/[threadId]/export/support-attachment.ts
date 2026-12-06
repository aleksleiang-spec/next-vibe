/**
 * Contact-form fields that attach a thread to a support request.
 *
 * Stored threads are exported on the server from their id (the server checks
 * the sender may view them). Incognito threads never reach the server on
 * their own, so the browser builds the export and uploads it with the form.
 */

"use client";

import { DefaultFolderId } from "next-vibe/core/execution-context";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import type { EndpointLogger } from "next-vibe/logger/types";

import {
  fitThreadExport,
  SUPPORT_EXPORT_MAX_CHARS,
  SUPPORT_EXPORT_MAX_FIELD_CHARS,
} from "./format";

export interface SupportThreadFields {
  threadId: string;
  threadRootFolderId: DefaultFolderId;
  shareThread: boolean;
  threadExport?: string;
}

export async function buildSupportThreadFields(params: {
  threadId: string;
  rootFolderId: DefaultFolderId;
  logger: EndpointLogger;
  locale: CountryLanguage;
}): Promise<SupportThreadFields> {
  const { threadId, rootFolderId, logger, locale } = params;
  const fields: SupportThreadFields = {
    threadId,
    threadRootFolderId: rootFolderId,
    shareThread: true,
  };
  if (rootFolderId !== DefaultFolderId.INCOGNITO) {
    return fields;
  }
  const { ThreadExportRepositoryClient } = await import("./repository-client");
  const doc = await ThreadExportRepositoryClient.buildExportDocument({
    threadId,
    logger,
    locale,
    maxFieldChars: SUPPORT_EXPORT_MAX_FIELD_CHARS,
  });
  if (!doc.success) {
    logger.warn("Incognito thread export for support failed", {
      threadId,
      error: doc.message,
    });
    return fields;
  }
  const threadExport = fitThreadExport(doc.data, SUPPORT_EXPORT_MAX_CHARS);
  if (threadExport === null) {
    logger.warn("Incognito thread export too large for support", {
      threadId,
      messageCount: doc.data.messageCount,
    });
    return fields;
  }
  return { ...fields, threadExport };
}
