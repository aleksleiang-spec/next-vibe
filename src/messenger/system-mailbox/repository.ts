/**
 * System Mailbox Repository
 * Send / read / report through the platform-owned mailbox (messenger_accounts
 * row with isSystem = true; credentials from env at runtime).
 *
 * Single transactional sends only. No bulk path exists here: one recipient per
 * call, hard hourly cap, every send recorded in `emails`.
 */

import "server-only";

import { and, eq, gte, sql } from "drizzle-orm";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import type { ResponseType } from "next-vibe/core/route/response.schema";
import {
  ErrorResponseTypes,
  fail,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import { withHttpFailureSource } from "next-vibe/logger/security-event";
import type { EndpointLogger } from "next-vibe/logger/types";
import { z } from "zod";

import { outreachContacts } from "@/leads/outreach/db";
import { OutreachContactStatus } from "@/leads/outreach/enum";

import type { MessengerAccount } from "../accounts/db";
import { messengerAccounts } from "../accounts/db";
import {
  MessageChannel,
  MessengerAccountStatus,
  MessengerProvider,
} from "../accounts/enum";
import { emails } from "../messages/db";
import { MessageStatus, MessageType } from "../messages/enum";
import {
  EmailImapAuthMethod,
  EmailSecurityType,
} from "../providers/email/enum";
import {
  isMailSinkActive,
  MAIL_SINK_DIR,
  writeSinkedMail,
} from "../providers/email/mail-sink";
import { SmtpRepository } from "../providers/email/smtp-client/repository";
import type { ComposedMessage, ComposeInput } from "./compose";
import { composeMessage, isValidRecipient } from "./compose";
import type { SystemMailboxConfig, SystemMailboxEnvValues } from "./config";
import {
  resolveSystemMailboxConfig,
  SYSTEM_MAILBOX_DEFAULT_NAME,
  SYSTEM_MAILBOX_IMAP_PORT,
  SYSTEM_MAILBOX_SMTP_PORT,
} from "./config";
import { systemMailboxEnv } from "./env";
import type { SystemMailboxT } from "./i18n";
import type { InboxListing, InboxMessageFull } from "./imap-ops";
import {
  appendToSent,
  describeInboxFailure,
  listInbox,
  markInboxSeen,
  readInboxMessage,
} from "./imap-ops";
import type { MailContentInput } from "./mail-content";
import { buildReplyHeaders, renderMailContent } from "./mail-content";
import {
  isProductionMailer,
  PLATFORM_SENDER,
  sendViaPlatformMailer,
} from "./platform-send";
import { lookupSystemMailboxSuppression } from "./suppression/lookup";

const HOUR_MS = 3600000;
export const MAX_INBOX_LIMIT = 50;

/** Side-effect boundary. Tests replace it; production uses `defaultDeps`. */
export interface SystemMailboxDeps {
  env: () => SystemMailboxEnvValues;
  loadRow: (logger: EndpointLogger) => Promise<MessengerAccount | null>;
  sendRaw: (
    config: SystemMailboxConfig,
    message: ComposedMessage,
    logger: EndpointLogger,
  ) => Promise<void>;
  appendSent: (
    config: SystemMailboxConfig,
    message: ComposedMessage,
  ) => Promise<string>;
  countSentSince: (address: string, since: Date) => Promise<number>;
  recordSent: (
    config: SystemMailboxConfig,
    message: ComposedMessage,
    userId: string | undefined,
  ) => Promise<void>;
  listInbox: (
    config: SystemMailboxConfig,
    options: { limit: number; unreadOnly: boolean },
  ) => Promise<InboxListing>;
  readMessage: (
    config: SystemMailboxConfig,
    uid: number,
  ) => Promise<InboxMessageFull | null>;
  markSeen: (
    config: SystemMailboxConfig,
    uidValidity: number,
    uids: number[],
  ) => Promise<number[] | null>;
  isSharedSuppressed: (email: string) => Promise<boolean | null>;
  hasOutreachOptOut: (email: string) => Promise<boolean>;
  now: () => Date;
  /** Production platform-generated mail uses the platform mailer (hi@). */
  isProduction: () => boolean;
  sendPlatform: (
    input: { to: string; subject: string; text: string },
    logger: EndpointLogger,
  ) => Promise<{ ok: boolean; detail: string; messageId?: string | undefined }>;
}

/**
 * Find the admin-designated system account; if none exists and the env is
 * complete, create it (without any password - that stays in env).
 */
async function loadOrCreateRow(
  logger: EndpointLogger,
): Promise<MessengerAccount | null> {
  const [existing] = await db
    .select()
    .from(messengerAccounts)
    .where(eq(messengerAccounts.isSystem, true))
    .limit(1);
  if (existing) {
    return existing;
  }
  const env = systemMailboxEnv;
  if (!env.THEA_MAIL_ADDRESS || !env.THEA_MAIL_HOST) {
    return null;
  }
  const [created] = await db
    .insert(messengerAccounts)
    .values({
      name: SYSTEM_MAILBOX_DEFAULT_NAME,
      description: "Platform-owned ops mailbox (credentials from env)",
      channel: MessageChannel.EMAIL,
      provider: MessengerProvider.SMTP,
      smtpHost: env.THEA_MAIL_HOST,
      smtpPort: SYSTEM_MAILBOX_SMTP_PORT,
      smtpSecurityType: EmailSecurityType.SSL,
      smtpUsername: env.THEA_MAIL_ADDRESS,
      smtpFromEmail: env.THEA_MAIL_ADDRESS,
      smtpFromName: SYSTEM_MAILBOX_DEFAULT_NAME,
      smtpRateLimitPerHour: env.THEA_MAIL_RATE_LIMIT_PER_HOUR,
      imapHost: env.THEA_MAIL_HOST,
      imapPort: SYSTEM_MAILBOX_IMAP_PORT,
      imapSecure: true,
      imapUsername: env.THEA_MAIL_ADDRESS,
      imapAuthMethod: EmailImapAuthMethod.PLAIN,
      imapSyncEnabled: false,
      status: MessengerAccountStatus.ACTIVE,
      isSystem: true,
      campaignTypes: [],
    })
    .onConflictDoNothing()
    .returning();
  if (created) {
    logger.info("Created platform mailbox account row", { id: created.id });
    return created;
  }
  const [again] = await db
    .select()
    .from(messengerAccounts)
    .where(eq(messengerAccounts.isSystem, true))
    .limit(1);
  return again ?? null;
}

export const defaultSystemMailboxDeps: SystemMailboxDeps = {
  env: () => ({
    THEA_MAIL_ADDRESS: systemMailboxEnv.THEA_MAIL_ADDRESS,
    THEA_MAIL_HOST: systemMailboxEnv.THEA_MAIL_HOST,
    THEA_MAIL_PASSWORD: systemMailboxEnv.THEA_MAIL_PASSWORD,
    THEA_MAIL_REPORT_TO: systemMailboxEnv.THEA_MAIL_REPORT_TO,
    THEA_MAIL_RATE_LIMIT_PER_HOUR:
      systemMailboxEnv.THEA_MAIL_RATE_LIMIT_PER_HOUR,
  }),
  loadRow: loadOrCreateRow,
  sendRaw: async (config, message, logger) => {
    // Non-production never talks to the real mailbox (see mail-sink.ts).
    if (isMailSinkActive()) {
      await writeSinkedMail(message.raw, message, logger);
      return;
    }
    const transport = SmtpRepository.createTransportFromParams(config.smtp);
    try {
      await transport.sendMail({
        envelope: { from: message.from, to: [message.to] },
        raw: message.raw,
      });
    } finally {
      transport.close();
    }
  },
  appendSent: (config, message) =>
    isMailSinkActive()
      ? Promise.resolve(MAIL_SINK_DIR)
      : appendToSent(config.imap, message.raw),
  countSentSince: async (address, since) => {
    const [row] = await db
      .select({ count: sql<number>`count(*)` })
      .from(emails)
      .where(and(eq(emails.senderEmail, address), gte(emails.sentAt, since)));
    return Number(row?.count ?? 0);
  },
  recordSent: async (config, message, userId) => {
    await db.insert(emails).values({
      subject: message.subject,
      recipientEmail: message.to,
      senderEmail: message.from,
      senderName: config.fromName,
      accountId: config.accountId,
      messageId: message.messageId,
      type: MessageType.SYSTEM,
      status: MessageStatus.SENT,
      sentAt: new Date(),
      userId,
      channel: MessageChannel.EMAIL,
    });
  },
  listInbox: (config, options) => listInbox(config.imap, options),
  readMessage: (config, uid) => readInboxMessage(config.imap, uid),
  markSeen: (config, uidValidity, uids) =>
    markInboxSeen(config.imap, uidValidity, uids),
  isSharedSuppressed: lookupSystemMailboxSuppression,
  hasOutreachOptOut: async (email) => {
    const [blocked] = await db
      .select({ id: outreachContacts.id })
      .from(outreachContacts)
      .where(
        and(
          eq(outreachContacts.email, email.toLowerCase()),
          eq(outreachContacts.status, OutreachContactStatus.OPT_OUT),
        ),
      )
      .limit(1);
    return blocked !== undefined;
  },
  now: () => new Date(),
  isProduction: isProductionMailer,
  sendPlatform: (input, logger) =>
    sendViaPlatformMailer(input, logger, defaultLocale),
};

export interface SystemMailboxSendInput {
  to: string;
  subject: string;
  text: string;
  html?: string | undefined;
}

export interface SystemMailboxSendResult {
  messageId: string;
  from: string;
  toAddress: string;
  storedInSent: boolean;
  sentFolder: string | null;
  sentLastHour: number;
  rateLimitPerHour: number;
}

export class SystemMailboxRepository {
  /** Replaceable in tests. */
  static deps: SystemMailboxDeps = defaultSystemMailboxDeps;

  static async getConfig(
    logger: EndpointLogger,
    t: SystemMailboxT,
  ): Promise<ResponseType<SystemMailboxConfig>> {
    try {
      const row = await SystemMailboxRepository.deps.loadRow(logger);
      const config = resolveSystemMailboxConfig(
        row,
        SystemMailboxRepository.deps.env(),
      );
      if (!config) {
        return fail({
          message: t("errors.notConfigured"),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }
      return success(config);
    } catch (error) {
      logger.error("System mailbox config failed", parseError(error));
      return fail({
        message: t("errors.server.description"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /** Default report recipient (admin env). */
  static getDefaultReportRecipient(): string | null {
    const value = SystemMailboxRepository.deps.env().THEA_MAIL_REPORT_TO;
    return value && value.trim() !== "" ? value.trim() : null;
  }

  static async send(
    input: SystemMailboxSendInput,
    userId: string | undefined,
    logger: EndpointLogger,
    t: SystemMailboxT,
  ): Promise<ResponseType<SystemMailboxSendResult>> {
    const deps = SystemMailboxRepository.deps;
    try {
      if (!isValidRecipient(input.to)) {
        return fail({
          message: t("errors.invalidRecipient"),
          errorType: ErrorResponseTypes.VALIDATION_ERROR,
        });
      }

      // The legacy platform tool and reports keep the platform sender in production.
      if (deps.isProduction()) {
        const sent = await deps.sendPlatform(
          { to: input.to, subject: input.subject, text: input.text },
          logger,
        );
        if (!sent.ok) {
          logger.error("Platform mailer send failed", { detail: sent.detail });
          return fail({
            message: t("errors.smtpFailed", { error: sent.detail }),
            errorType: ErrorResponseTypes.EMAIL_ERROR,
          });
        }
        return success({
          messageId: sent.messageId ?? "",
          from: PLATFORM_SENDER,
          toAddress: input.to,
          storedInSent: false,
          sentFolder: null,
          sentLastHour: 0,
          rateLimitPerHour: 0,
        });
      }

      const configResult = await SystemMailboxRepository.getConfig(logger, t);
      if (!configResult.success) {
        return configResult;
      }
      return await SystemMailboxRepository.deliver(
        configResult.data,
        input,
        userId,
        logger,
        t,
      );
    } catch (error) {
      logger.error("System mailbox send failed", parseError(error));
      return fail({
        message: t("errors.server.description"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  private static async deliver(
    config: SystemMailboxConfig,
    input: ComposeInput,
    userId: string | undefined,
    logger: EndpointLogger,
    t: SystemMailboxT,
  ): Promise<ResponseType<SystemMailboxSendResult>> {
    const deps = SystemMailboxRepository.deps;
    try {
      // Rate guard: hard cap per rolling hour, counted from persisted sends.
      const now = deps.now();
      const sentLastHour = await deps.countSentSince(
        config.address,
        new Date(now.getTime() - HOUR_MS),
      );
      if (sentLastHour >= config.rateLimitPerHour) {
        logger.warn("System mailbox rate limit reached", {
          sentLastHour,
          limit: config.rateLimitPerHour,
        });
        return fail({
          message: t("errors.rateLimited", {
            sent: String(sentLastHour),
            limit: String(config.rateLimitPerHour),
          }),
          errorType: ErrorResponseTypes.FORBIDDEN,
        });
      }

      const message = await composeMessage(config, input, now);

      try {
        await deps.sendRaw(config, message, logger);
      } catch {
        logger.error("System mailbox SMTP send failed");
        return fail({
          message: t("errors.mailDeliveryFailed"),
          errorType: ErrorResponseTypes.EMAIL_ERROR,
        });
      }

      // Delivered. From here on nothing may turn the send into a failure.
      try {
        await deps.recordSent(config, message, userId);
      } catch {
        logger.error("System mailbox send not recorded");
      }

      let sentFolder: string | null = null;
      try {
        sentFolder = await deps.appendSent(config, message);
      } catch {
        logger.warn("System mailbox Sent append failed");
      }

      return success({
        messageId: message.messageId,
        from: message.from,
        toAddress: message.to,
        storedInSent: sentFolder !== null,
        sentFolder,
        sentLastHour: sentLastHour + 1,
        rateLimitPerHour: config.rateLimitPerHour,
      });
    } catch {
      logger.error("System mailbox delivery failed");
      return fail({
        message: t("errors.server.description"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  static async sendMarkdown(
    input: MailContentInput & { to?: string | undefined; subject: string },
    userId: string | undefined,
    logger: EndpointLogger,
    t: SystemMailboxT,
  ): Promise<ResponseType<SystemMailboxSendResult>> {
    const configResult = await SystemMailboxRepository.getConfig(logger, t);
    if (!configResult.success) {
      return configResult;
    }
    const to = input.to?.trim() || configResult.data.reportTo;
    if (!to) {
      return fail({
        message: t("errors.noRecipient"),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }
    return await SystemMailboxRepository.sendCorrespondence(
      configResult.data,
      input,
      { to, subject: input.subject },
      userId,
      logger,
      t,
    );
  }

  static async reply(
    input: MailContentInput & { messageUid: number; uidValidity: number },
    userId: string | undefined,
    logger: EndpointLogger,
    t: SystemMailboxT,
  ): Promise<ResponseType<SystemMailboxSendResult>> {
    const configResult = await SystemMailboxRepository.getConfig(logger, t);
    if (!configResult.success) {
      return configResult;
    }
    const parent = await SystemMailboxRepository.readFromInbox(
      configResult.data,
      input.messageUid,
      input.uidValidity,
      logger,
      t,
    );
    if (!parent.success) {
      return parent;
    }

    const { messageId, references, replyAddress, subject } = parent.data;
    const reply = buildReplyHeaders(messageId, references);
    const repliesToSelf =
      replyAddress?.toLowerCase() === configResult.data.address.toLowerCase();
    if (!reply || !replyAddress || repliesToSelf) {
      return withHttpFailureSource(
        logger,
        fail({
          message: t("errors.cannotReply"),
          errorType: ErrorResponseTypes.VALIDATION_ERROR,
        }),
        "handler-result",
        !reply
          ? "mail-reply-invalid-message-id"
          : !replyAddress
            ? "mail-reply-no-address"
            : "mail-reply-self-address",
      );
    }

    return await SystemMailboxRepository.sendCorrespondence(
      configResult.data,
      input,
      {
        to: replyAddress,
        subject: /^re\s*:/i.test(subject) ? subject : `Re: ${subject}`,
        reply,
      },
      userId,
      logger,
      t,
    );
  }

  private static async sendCorrespondence(
    config: SystemMailboxConfig,
    input: MailContentInput,
    envelope: Pick<ComposeInput, "to" | "subject" | "reply">,
    userId: string | undefined,
    logger: EndpointLogger,
    t: SystemMailboxT,
  ): Promise<ResponseType<SystemMailboxSendResult>> {
    const parsedTo = z.email().max(320).safeParse(envelope.to.trim());
    if (!parsedTo.success) {
      return fail({
        message: t("errors.invalidRecipient"),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }
    try {
      const deps = SystemMailboxRepository.deps;
      const [shared, outreach] = await Promise.allSettled([
        deps.isSharedSuppressed(parsedTo.data),
        deps.hasOutreachOptOut(parsedTo.data),
      ]);
      if (
        (shared.status === "fulfilled" && shared.value === true) ||
        (outreach.status === "fulfilled" && outreach.value)
      ) {
        return fail({
          message: t("errors.suppressedRecipient"),
          errorType: ErrorResponseTypes.FORBIDDEN,
        });
      }
      if (shared.status === "rejected" || shared.value === null || outreach.status === "rejected") {
        return fail({
          message: t("errors.suppressionUnavailable"),
          errorType: ErrorResponseTypes.INTERNAL_ERROR,
        });
      }
      return await SystemMailboxRepository.deliver(
        {
          ...config,
          fromName:
            config.fromName === SYSTEM_MAILBOX_DEFAULT_NAME
              ? "Thea (unbottled.ai)"
              : config.fromName,
        },
        {
          ...envelope,
          correspondence: true,
          to: parsedTo.data,
          ...(await renderMailContent(
            input,
            parsedTo.data,
            envelope.reply ? "reply" : "outreach",
            deps.now(),
          )),
        },
        userId,
        logger,
        t,
      );
    } catch {
      logger.error("System mailbox correspondence failed");
      return fail({
        message: t("errors.server.description"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  static async listInbox(
    options: { limit: number; unreadOnly: boolean },
    logger: EndpointLogger,
    t: SystemMailboxT,
  ): Promise<ResponseType<InboxListing & { address: string }>> {
    const configResult = await SystemMailboxRepository.getConfig(logger, t);
    if (!configResult.success) {
      return configResult;
    }
    try {
      const limit = Math.min(Math.max(options.limit, 1), MAX_INBOX_LIMIT);
      const inbox = await SystemMailboxRepository.deps.listInbox(
        configResult.data,
        {
          limit,
          unreadOnly: options.unreadOnly,
        },
      );
      return success({ address: configResult.data.address, ...inbox });
    } catch (error) {
      const inboxError = error instanceof Error ? error : parseError(error);
      logger.error("System mailbox inbox failed", {
        ...describeInboxFailure(configResult.data.imap, inboxError),
        unreadOnly: options.unreadOnly,
      });
      return fail({
        message: t("errors.mailConnectionFailed"),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }
  }

  static async readMessage(
    input: { messageUid: number; uidValidity?: number | undefined },
    logger: EndpointLogger,
    t: SystemMailboxT,
  ): Promise<
    ResponseType<
      Omit<InboxMessageFull, "uidValidity" | "replyAddress" | "references"> & {
        inboxUidValidity: number;
      }
    >
  > {
    const configResult = await SystemMailboxRepository.getConfig(logger, t);
    if (!configResult.success) {
      return configResult;
    }
    const result = await SystemMailboxRepository.readFromInbox(
      configResult.data,
      input.messageUid,
      input.uidValidity,
      logger,
      t,
    );
    if (!result.success) {
      return result;
    }
    const {
      uid,
      from,
      subject,
      date,
      snippet,
      unread,
      uidValidity,
      to,
      messageId,
      bodyText,
    } = result.data;
    return success({
      uid,
      from,
      subject,
      date,
      snippet,
      unread,
      inboxUidValidity: uidValidity,
      to,
      messageId,
      bodyText,
    });
  }

  private static async readFromInbox(
    config: SystemMailboxConfig,
    uid: number,
    uidValidity: number | undefined,
    logger: EndpointLogger,
    t: SystemMailboxT,
  ): Promise<ResponseType<InboxMessageFull>> {
    try {
      const message = await SystemMailboxRepository.deps.readMessage(
        config,
        uid,
      );
      if (!message) {
        return fail({
          message: t("errors.messageNotFound"),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }
      if (uidValidity !== undefined && message.uidValidity !== uidValidity) {
        return fail({
          message: t("errors.staleInbox"),
          errorType: ErrorResponseTypes.CONFLICT,
        });
      }
      return success(message);
    } catch (error) {
      const inboxError = error instanceof Error ? error : parseError(error);
      logger.error("System mailbox read failed", {
        ...describeInboxFailure(config.imap, inboxError),
      });
      return fail({
        message: t("errors.mailConnectionFailed"),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }
  }

  static async markSeen(
    input: { uidValidity: number; messageUids: string[] },
    logger: EndpointLogger,
    t: SystemMailboxT,
  ): Promise<ResponseType<{ markedUids: number[]; missingUids: number[] }>> {
    const configResult = await SystemMailboxRepository.getConfig(logger, t);
    if (!configResult.success) {
      return configResult;
    }
    try {
      const uids = [...new Set(input.messageUids.map(Number))];
      const markedUids = await SystemMailboxRepository.deps.markSeen(
        configResult.data,
        input.uidValidity,
        uids,
      );
      if (markedUids === null) {
        return fail({
          message: t("errors.staleInbox"),
          errorType: ErrorResponseTypes.CONFLICT,
        });
      }
      return success({
        markedUids,
        missingUids: uids.filter((uid) => !markedUids.includes(uid)),
      });
    } catch {
      logger.error("System mailbox flag update failed");
      return fail({
        message: t("errors.mailConnectionFailed"),
        errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
      });
    }
  }
}
