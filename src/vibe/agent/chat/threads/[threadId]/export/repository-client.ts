/**
 * Thread Export Client Repository
 * Incognito threads exist only in this browser: build their export from the
 * local incognito store. Mirrors ThreadExportRepository.
 */

"use client";

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import type { EndpointLogger } from "next-vibe/logger/types";

import {
  getIncognitoThread,
  getMessagesForThread,
} from "../../../incognito/storage";
import type { ThreadExportResponseOutput } from "./definition";
import { buildThreadExportResponse } from "./export-response";
import { buildThreadExport, type ThreadExportDocument } from "./format";
import { scopedTranslation } from "./i18n";

export class ThreadExportRepositoryClient {
  static async buildExportDocument(params: {
    threadId: string;
    logger: EndpointLogger;
    locale: CountryLanguage;
    maxFieldChars?: number;
  }): Promise<ResponseType<ThreadExportDocument>> {
    const { threadId, logger, locale, maxFieldChars } = params;
    const { t } = scopedTranslation.scopedT(locale);
    try {
      const thread = await getIncognitoThread(threadId, logger);
      if (!thread) {
        return fail({
          message: t("get.errors.notFound.title"),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }
      const messages = await getMessagesForThread(threadId, logger);
      // Stored incognito rows are loosely typed JSON: read each field defensively.
      const source = {
        id: thread.id,
        title: typeof thread.title === "string" ? thread.title : null,
        rootFolderId: thread.rootFolderId,
        folderId: typeof thread.folderId === "string" ? thread.folderId : null,
        createdAt: thread.createdAt,
        updatedAt: thread.updatedAt,
        defaultModel:
          typeof thread.defaultModel === "string" ? thread.defaultModel : null,
        defaultSkill:
          typeof thread.defaultSkill === "string" ? thread.defaultSkill : null,
      };
      return success(buildThreadExport(source, messages, { maxFieldChars }));
    } catch (error) {
      logger.error("Incognito thread export failed", parseError(error));
      return fail({
        message: t("get.errors.server.title"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  static async exportThread(
    threadId: string,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<ThreadExportResponseOutput>> {
    const { t } = scopedTranslation.scopedT(locale);
    const doc = await ThreadExportRepositoryClient.buildExportDocument({
      threadId,
      logger,
      locale,
    });
    if (!doc.success) {
      return doc;
    }
    return success(buildThreadExportResponse(doc.data, t));
  }
}
