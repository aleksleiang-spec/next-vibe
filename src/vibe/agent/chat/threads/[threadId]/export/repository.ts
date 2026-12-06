/**
 * Thread Export Repository (server)
 * Builds the export of a stored thread for a caller who may view it.
 * Also used by the contact form to attach a thread to a support request.
 */

import "server-only";

import { eq } from "drizzle-orm";
import { DefaultFolderId } from "next-vibe/core/execution-context";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";

import {
  CHAT_MESSAGE_COLUMNS,
  chatFolders,
  chatMessages,
  chatThreads,
} from "../../../db";
import { canViewThread } from "../../../permissions/permissions";
import type { ThreadExportResponseOutput } from "./definition";
import { buildThreadExportResponse } from "./export-response";
import { buildThreadExport, type ThreadExportDocument } from "./format";
import { scopedTranslation } from "./i18n";

export class ThreadExportRepository {
  /**
   * Export document of a stored thread. Fails with NOT_FOUND / FORBIDDEN
   * exactly like reading the thread would.
   */
  static async buildExportDocument(params: {
    threadId: string;
    user: JwtPayloadType;
    locale: CountryLanguage;
    logger: EndpointLogger;
    maxFieldChars?: number;
  }): Promise<ResponseType<ThreadExportDocument>> {
    const { threadId, user, locale, logger, maxFieldChars } = params;
    const { t } = scopedTranslation.scopedT(locale);
    try {
      const [thread] = await db
        .select()
        .from(chatThreads)
        .where(eq(chatThreads.id, threadId))
        .limit(1);
      if (!thread || thread.rootFolderId === DefaultFolderId.INCOGNITO) {
        return fail({
          message: t("get.errors.notFound.title"),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }

      let folder = null;
      if (thread.folderId) {
        [folder] = await db
          .select()
          .from(chatFolders)
          .where(eq(chatFolders.id, thread.folderId))
          .limit(1);
      }
      if (
        !(await canViewThread(user, thread, folder ?? null, logger, locale))
      ) {
        return fail({
          message: t("get.errors.forbidden.title"),
          errorType: ErrorResponseTypes.FORBIDDEN,
        });
      }

      const messages = await db
        .select(CHAT_MESSAGE_COLUMNS)
        .from(chatMessages)
        .where(eq(chatMessages.threadId, threadId))
        .orderBy(chatMessages.createdAt);

      logger.debug("Thread export built", {
        threadId,
        messageCount: messages.length,
      });

      return success(
        buildThreadExport(thread, messages, {
          maxFieldChars,
        }),
      );
    } catch (error) {
      logger.error("Thread export failed", parseError(error));
      return fail({
        message: t("get.errors.server.title"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  static async exportThread(params: {
    threadId: string;
    user: JwtPayloadType;
    locale: CountryLanguage;
    logger: EndpointLogger;
  }): Promise<ResponseType<ThreadExportResponseOutput>> {
    const { t } = scopedTranslation.scopedT(params.locale);
    const doc = await ThreadExportRepository.buildExportDocument(params);
    if (!doc.success) {
      return doc;
    }
    return success(buildThreadExportResponse(doc.data, t));
  }
}
