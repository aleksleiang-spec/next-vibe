/**
 * Contact Repository
 * Handles data access and business logic for contact form submissions
 */

import "server-only";

import { eq } from "drizzle-orm";
import { coreEnv } from "next-vibe/core/env";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { matchesAppOrigin } from "next-vibe/core/route/csrf";
import type { ResponseType } from "next-vibe/core/route/response.schema";
import {
  ErrorResponseTypes,
  fail,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { sanitizeTelemetryUrl } from "next-vibe/core/utils/telemetry-url";
import { db } from "next-vibe/database";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { users } from "next-vibe/identity/user/db";
import type { EndpointLogger } from "next-vibe/logger/types";
import type { NextRequest } from "next-vibe/ui/lib/request";

import { contacts, type NewContact } from "./db";
import type { ContactRequest, ContactResponse } from "./definition";
import { ContactStatus } from "./enum";
import type { ContactT } from "./i18n";
import { isContactMessageEmpty } from "./message";
import { sendContactNotifications } from "./notifications";
import { sendAdminNotificationSms } from "./sms";
import {
  ContactThreadAttachmentRepository,
  type ContactThreadAttachmentSummary,
} from "./thread-attachment/repository";

/**
 * Contact Repository Implementation
 * Handles contact form submissions
 */
export class ContactRepository {
  /**
   * Submit contact form
   */
  static async submitContactForm(
    data: ContactRequest,
    user: JwtPayloadType,
    locale: CountryLanguage,
    logger: EndpointLogger,
    t: ContactT,
    request?: Pick<NextRequest, "headers" | "nextUrl">,
  ): Promise<ResponseType<ContactResponse>> {
    const attachThread = Boolean(data.shareThread && data.threadId);
    // An attached thread speaks for itself: the message is optional then.
    if (isContactMessageEmpty(data.message) && !attachThread) {
      logger.warn("Rejected contact form submission with an empty message", {
        leadId: user.leadId,
        subject: data.subject,
      });
      return fail({
        message: t("errors.validation.messageEmpty"),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }
    try {
      const { id: userId, leadId } = user;
      let email = data.email || undefined;
      if (!user.isPublic) {
        // The JWT identifies the account. Look up its active address once.
        const [account] = await db
          .select({ email: users.email })
          .from(users)
          .where(eq(users.id, user.id));
        email = account?.email;
      }

      const referer = request?.headers.get("referer") ?? null;
      const isAppPage =
        matchesAppOrigin(referer, coreEnv.NEXT_PUBLIC_APP_URL) ||
        (request && matchesAppOrigin(referer, request.nextUrl.origin));
      const page = isAppPage
        ? (sanitizeTelemetryUrl(referer)?.slice(0, 2048) ?? undefined)
        : undefined;

      logger.debug(t("repository.create.start"), {
        subject: data.subject,
        userId,
        leadId,
      });

      // Create contact record
      const contactResult = await db
        .insert(contacts)
        .values({
          name: data.name,
          email: email ?? null,
          subject: data.subject,
          message: data.message,
          status: ContactStatus.NEW,
          priority: data.priority,
          userId,
          leadId,
          locale,
          page,
          createdAt: new Date(),
          updatedAt: new Date(),
        })
        .returning();

      const contact = contactResult[0];

      if (!contact) {
        return fail({
          message: t("errors.repositoryCreateFailedForEmail", {
            email: email ?? "unknown",
          }),
          errorType: ErrorResponseTypes.DATABASE_ERROR,
        });
      }

      logger.debug(t("repository.create.success"), {
        contactId: contact.id,
        email,
        leadId,
      });

      const response = {
        success: t("response.success"),
        messageId: contact.id,
        status: [ContactStatus.NEW],
      };

      // Attach the shared thread before notifying: the mail references it.
      let threadAttachment: ContactThreadAttachmentSummary | undefined;
      let threadAttachmentError: string | undefined;
      if (attachThread && data.threadId) {
        const attached = await ContactThreadAttachmentRepository.attach({
          contactId: contact.id,
          threadId: data.threadId,
          rootFolderId: data.threadRootFolderId,
          threadExport: data.threadExport,
          user,
          locale,
          logger,
          t,
        });
        if (attached.success) {
          threadAttachment = attached.data;
        } else {
          // The request itself is saved; support sees why the thread is missing.
          threadAttachmentError = attached.message;
          logger.warn("Contact saved without its thread attachment", {
            contactId: contact.id,
            rootFolderId: data.threadRootFolderId ?? null,
            error: attached.message,
          });
        }
      }

      // Save first. All customer responses go through inbox review.
      // The incognito upload is stored above; it never rides along further.
      const smsData = { ...data, email, threadExport: undefined };
      await sendContactNotifications(
        {
          ...smsData,
          page,
          contactId: contact.id,
          threadAttachment,
          threadAttachmentError,
        },
        response,
        contact.id,
        user,
        locale,
        logger,
        t,
      );

      // Send optional SMS notifications (non-blocking)
      sendAdminNotificationSms(smsData, user, locale, logger, t).catch(
        (smsError) => {
          logger.warn(t("route.sms.admin.failed"), {
            error:
              smsError instanceof Error ? smsError.message : String(smsError),
            contactEmail: email,
          });
        },
      );

      return success(response);
    } catch (error) {
      const parsedError = parseError(error);
      logger.error(t("repository.create.error"), parsedError);
      return fail({
        message: t("errors.repositoryCreateFailedWithDetails", {
          error: parsedError.message,
          details: t("errors.repositoryCreateDetails"),
        }),
        errorType: ErrorResponseTypes.DATABASE_ERROR,
      });
    }
  }

  /**
   * Create contact directly (for seeds)
   */
  static async create(
    data: NewContact,
    logger: EndpointLogger,
    t: ContactT,
  ): Promise<ResponseType<ContactResponse>> {
    try {
      logger.debug(t("repository.seed.create.start"), {
        email: data.email,
      });

      const contactResult = await db
        .insert(contacts)
        .values({
          name: data.name,
          email: data.email,
          company: data.company,
          subject: data.subject,
          message: data.message,
          status: data.status || ContactStatus.NEW,
          userId: data.userId || null,
          leadId: data.leadId,
          locale: data.locale,
          page: data.page,
          priority: data.priority,
          createdAt: new Date(),
          updatedAt: new Date(),
        })
        .returning();

      const contact = contactResult[0];

      if (!contact) {
        return fail({
          message: t("errors.repositoryCreateFailed", {
            error: t("errors.noContactReturned"),
          }),
          errorType: ErrorResponseTypes.DATABASE_ERROR,
        });
      }

      return success({
        success: t("response.success"),
        messageId: contact.id,
        status: [data.status || ContactStatus.NEW],
      });
    } catch (error) {
      const parsedError = parseError(error);
      logger.error(t("repository.seed.create.error"), parsedError);
      return fail({
        message: t("errors.repositoryCreateFailed", {
          error: parsedError.message,
        }),
        errorType: ErrorResponseTypes.DATABASE_ERROR,
      });
    }
  }
}
