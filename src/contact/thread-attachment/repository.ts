/**
 * Contact Thread Attachment Repository
 * Stores the thread a user attached to a support request, serves it to
 * support (admin only) and deletes it after the support case.
 */

import "server-only";

import { desc, eq, inArray, lt, or } from "drizzle-orm";
import { buildThreadExportResponse } from "next-vibe/agent/chat/threads/[threadId]/export/export-response";
import {
  fitThreadExport,
  resanitizeThreadExport,
  SUPPORT_EXPORT_MAX_CHARS,
  SUPPORT_EXPORT_MAX_FIELD_CHARS,
  type ThreadExportDocument,
  threadExportDocumentSchema,
} from "next-vibe/agent/chat/threads/[threadId]/export/format";
import { scopedTranslation as threadExportScopedTranslation } from "next-vibe/agent/chat/threads/[threadId]/export/i18n";
import { ThreadExportRepository } from "next-vibe/agent/chat/threads/[threadId]/export/repository";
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

import { contacts } from "../db";
import { ContactStatus } from "../enum";
import type { ContactT } from "../i18n";
import type {
  SupportThreadCleanupRequestOutput,
  SupportThreadCleanupResponseOutput,
} from "./cleanup/definition";
import { CONTACT_THREAD_ATTACHMENT_RETENTION_DAYS } from "./constants";
import { contactThreadAttachments } from "./db";
import type {
  SupportThreadGetRequestOutput,
  SupportThreadGetResponseOutput,
} from "./definition";

const DAY_MS = 24 * 60 * 60 * 1000;

/** What the support mail shows about an attached thread. */
export interface ContactThreadAttachmentSummary {
  attachmentId: string;
  threadId: string;
  rootFolderId: DefaultFolderId;
  title: string;
  messageCount: number;
  expiresAt: Date;
}

export class ContactThreadAttachmentRepository {
  /**
   * Snapshot a thread for a contact request. Stored threads are exported on
   * the server with the sender's own view permission; incognito threads come
   * from the sender's browser and are validated and re-sanitized here.
   */
  static async attach(params: {
    contactId: string;
    threadId: string;
    rootFolderId: DefaultFolderId | undefined;
    threadExport: string | undefined;
    user: JwtPayloadType;
    locale: CountryLanguage;
    logger: EndpointLogger;
    t: ContactT;
  }): Promise<ResponseType<ContactThreadAttachmentSummary>> {
    const { contactId, threadId, rootFolderId, user, locale, logger, t } =
      params;
    try {
      let doc: ThreadExportDocument;
      if (rootFolderId === DefaultFolderId.INCOGNITO) {
        const parsed = ContactThreadAttachmentRepository.parseClientExport(
          params.threadExport,
          threadId,
        );
        if (!parsed) {
          logger.warn("Support thread upload rejected", {
            contactId,
            hasUpload: params.threadExport !== undefined,
            uploadChars: params.threadExport?.length ?? 0,
          });
          return fail({
            message: t("threadAttachment.errors.invalidUpload"),
            errorType: ErrorResponseTypes.VALIDATION_ERROR,
          });
        }
        doc = parsed;
      } else {
        const exported = await ThreadExportRepository.buildExportDocument({
          threadId,
          user,
          locale,
          logger,
          maxFieldChars: SUPPORT_EXPORT_MAX_FIELD_CHARS,
        });
        if (!exported.success) {
          return exported;
        }
        doc = exported.data;
      }

      const exportJson = fitThreadExport(doc, SUPPORT_EXPORT_MAX_CHARS);
      if (exportJson === null) {
        return fail({
          message: t("threadAttachment.errors.tooLarge"),
          errorType: ErrorResponseTypes.VALIDATION_ERROR,
        });
      }

      const expiresAt = new Date(
        Date.now() + CONTACT_THREAD_ATTACHMENT_RETENTION_DAYS * DAY_MS,
      );
      const [row] = await db
        .insert(contactThreadAttachments)
        .values({
          contactId,
          threadId: doc.thread.id,
          rootFolderId: doc.thread.rootFolderId,
          title: doc.thread.title,
          messageCount: doc.messageCount,
          exportJson,
          expiresAt,
        })
        .returning({ id: contactThreadAttachments.id });
      if (!row) {
        return fail({
          message: t("threadAttachment.errors.saveFailed"),
          errorType: ErrorResponseTypes.DATABASE_ERROR,
        });
      }
      return success({
        attachmentId: row.id,
        threadId: doc.thread.id,
        rootFolderId: doc.thread.rootFolderId,
        title: doc.thread.title,
        messageCount: doc.messageCount,
        expiresAt,
      });
    } catch (error) {
      logger.error("Support thread attachment failed", parseError(error));
      return fail({
        message: t("threadAttachment.errors.saveFailed"),
        errorType: ErrorResponseTypes.DATABASE_ERROR,
      });
    }
  }

  private static parseClientExport(
    raw: string | undefined,
    threadId: string,
  ): ThreadExportDocument | null {
    if (!raw || raw.length > SUPPORT_EXPORT_MAX_CHARS) {
      return null;
    }
    let parsed: ReturnType<typeof threadExportDocumentSchema.safeParse>;
    try {
      parsed = threadExportDocumentSchema.safeParse(JSON.parse(raw));
    } catch {
      return null;
    }
    if (
      !parsed.success ||
      parsed.data.thread.id !== threadId ||
      parsed.data.thread.rootFolderId !== DefaultFolderId.INCOGNITO
    ) {
      return null;
    }
    return resanitizeThreadExport(parsed.data, {
      maxFieldChars: SUPPORT_EXPORT_MAX_FIELD_CHARS,
    });
  }

  /** The newest thread attached to a contact request, for support. */
  static async getForContact(
    data: SupportThreadGetRequestOutput,
    locale: CountryLanguage,
    logger: EndpointLogger,
    t: ContactT,
  ): Promise<ResponseType<SupportThreadGetResponseOutput>> {
    try {
      const [row] = await db
        .select()
        .from(contactThreadAttachments)
        .where(eq(contactThreadAttachments.contactId, data.contactId))
        .orderBy(desc(contactThreadAttachments.createdAt))
        .limit(1);
      if (!row) {
        return fail({
          message: t("threadAttachment.errors.notFound"),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }
      const parsed = threadExportDocumentSchema.safeParse(
        JSON.parse(row.exportJson),
      );
      if (!parsed.success) {
        logger.error("Stored support thread does not parse", {
          attachmentId: row.id,
          issues: parsed.error.issues.length,
        });
        return fail({
          message: t("threadAttachment.errors.corrupt"),
          errorType: ErrorResponseTypes.INTERNAL_ERROR,
        });
      }
      const { t: exportT } = threadExportScopedTranslation.scopedT(locale);
      const rendered = buildThreadExportResponse(parsed.data, exportT);
      return success({
        attachmentId: row.id,
        threadId: row.threadId,
        rootFolderId: row.rootFolderId,
        title: rendered.title,
        messageCount: row.messageCount,
        createdAt: row.createdAt,
        expiresAt: row.expiresAt,
        json: rendered.json,
        jsonFilename: rendered.jsonFilename,
        markdown: rendered.markdown,
        markdownFilename: rendered.markdownFilename,
      });
    } catch (error) {
      logger.error("Support thread read failed", parseError(error));
      return fail({
        message: t("threadAttachment.errors.readFailed"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Retention: delete attachments past their expiry and those of contact
   * requests that are resolved or closed.
   */
  static async purge(
    data: SupportThreadCleanupRequestOutput,
    logger: EndpointLogger,
    t: ContactT,
  ): Promise<ResponseType<SupportThreadCleanupResponseOutput>> {
    try {
      const closedContactIds = db
        .select({ id: contacts.id })
        .from(contacts)
        .where(
          inArray(contacts.status, [
            ContactStatus.RESOLVED,
            ContactStatus.CLOSED,
          ]),
        );
      const due = or(
        lt(contactThreadAttachments.expiresAt, new Date()),
        inArray(contactThreadAttachments.contactId, closedContactIds),
      );

      if (data.dryRun) {
        const rows = await db
          .select({ id: contactThreadAttachments.id })
          .from(contactThreadAttachments)
          .where(due);
        return success({ deleted: 0, due: rows.length });
      }

      const deleted = await db
        .delete(contactThreadAttachments)
        .where(due)
        .returning({ id: contactThreadAttachments.id });
      if (deleted.length > 0) {
        logger.info("Support thread attachments deleted", {
          deleted: deleted.length,
        });
      }
      return success({ deleted: deleted.length, due: deleted.length });
    } catch (error) {
      logger.error("Support thread cleanup failed", parseError(error));
      return fail({
        message: t("threadAttachment.errors.cleanupFailed"),
        errorType: ErrorResponseTypes.DATABASE_ERROR,
      });
    }
  }
}
