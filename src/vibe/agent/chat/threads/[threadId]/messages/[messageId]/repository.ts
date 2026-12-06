/**
 * Message by ID Repository
 * Business logic for individual message operations
 */

import "server-only";

import { and, eq } from "drizzle-orm";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import type { ResponseType } from "next-vibe/core/route/response.schema";
import {
  ErrorResponseTypes,
  fail,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { withHttpFailureSource } from "next-vibe/logger/security-event";
import type { EndpointLogger } from "next-vibe/logger/types";

import {
  CHAT_MESSAGE_COLUMNS,
  chatFolders,
  chatMessages,
  chatThreads,
} from "../../../../db";
import {
  canDeleteMessage,
  canReadMessage,
  canWriteMessage,
} from "../../../../permissions/permissions";
import type {
  MessageDeleteResponseOutput,
  MessageDeleteUrlVariablesOutput,
  MessageGetResponseOutput,
  MessageGetUrlVariablesOutput,
  MessagePatchRequestOutput,
  MessagePatchResponseOutput,
  MessagePatchUrlVariablesOutput,
} from "./definition";
import type { MessageByIdT } from "./i18n";

/**
 * Message Repository Implementation
 */
export class MessageRepository {
  /**
   * Get a specific message by ID
   */
  static async getMessage(
    urlPathParams: MessageGetUrlVariablesOutput,
    user: JwtPayloadType,
    t: MessageByIdT,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<MessageGetResponseOutput>> {
    try {
      // Get thread
      const [thread] = await db
        .select()
        .from(chatThreads)
        .where(eq(chatThreads.id, urlPathParams.threadId))
        .limit(1);

      if (!thread) {
        return fail({
          message: t("get.errors.threadNotFound.title"),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }

      // Reject incognito threads
      if (thread.rootFolderId === "incognito") {
        return fail({
          message: t("get.errors.forbidden.title"),
          errorType: ErrorResponseTypes.FORBIDDEN,
        });
      }

      // Get message
      const [message] = await db
        .select(CHAT_MESSAGE_COLUMNS)
        .from(chatMessages)
        .where(
          and(
            eq(chatMessages.id, urlPathParams.messageId),
            eq(chatMessages.threadId, urlPathParams.threadId),
          ),
        )
        .limit(1);

      if (!message) {
        return fail({
          message: t("get.errors.messageNotFound.title"),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }

      // Get parent folder for permission check
      let folder = null;
      if (thread.folderId) {
        [folder] = await db
          .select()
          .from(chatFolders)
          .where(eq(chatFolders.id, thread.folderId))
          .limit(1);
      }

      // Check if user can read this message
      if (!(await canReadMessage(user, thread, folder, logger, locale))) {
        return fail({
          message: t("get.errors.forbidden.title"),
          errorType: ErrorResponseTypes.FORBIDDEN,
        });
      }

      return success({
        role: message.role,
        content: message.content,
        parentId: message.parentId,
        authorId: message.authorId,
        isAI: message.isAI,
        model: message.model,
        createdAt: message.createdAt,
        updatedAt: message.updatedAt,
      });
    } catch (error) {
      logger.error("Error getting message:", parseError(error));
      return fail({
        message: t("get.errors.server.title"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Update a message's content
   */
  static async updateMessage(
    data: MessagePatchRequestOutput,
    urlPathParams: MessagePatchUrlVariablesOutput,
    user: JwtPayloadType,
    t: MessageByIdT,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<MessagePatchResponseOutput>> {
    try {
      // Get thread
      const [thread] = await db
        .select()
        .from(chatThreads)
        .where(eq(chatThreads.id, urlPathParams.threadId))
        .limit(1);

      if (!thread) {
        return fail({
          message: t("patch.errors.threadNotFound.title"),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }

      // Reject incognito threads
      if (thread.rootFolderId === "incognito") {
        return fail({
          message: t("patch.errors.forbidden.title"),
          errorType: ErrorResponseTypes.FORBIDDEN,
        });
      }

      // Verify message exists and belongs to thread
      const [existingMessage] = await db
        .select(CHAT_MESSAGE_COLUMNS)
        .from(chatMessages)
        .where(
          and(
            eq(chatMessages.id, urlPathParams.messageId),
            eq(chatMessages.threadId, urlPathParams.threadId),
          ),
        )
        .limit(1);

      if (!existingMessage) {
        return fail({
          message: t("patch.errors.messageNotFound.title"),
          errorType: ErrorResponseTypes.NOT_FOUND,
        });
      }

      // Get folder if thread has one
      let folder = null;
      if (thread.folderId) {
        const [folderResult] = await db
          .select()
          .from(chatFolders)
          .where(eq(chatFolders.id, thread.folderId))
          .limit(1);
        folder = folderResult || null;
      }

      // Check if user can edit this message
      // User must be the author or have write permission on the thread
      const userId = user.isPublic ? user.leadId : user.id;
      const isAuthor = existingMessage.authorId === userId;
      const hasWritePermission = await canWriteMessage(
        user,
        thread,
        folder,
        logger,
        locale,
      );

      if (!isAuthor && !hasWritePermission) {
        return fail({
          message: t("patch.errors.forbidden.title"),
          errorType: ErrorResponseTypes.FORBIDDEN,
        });
      }

      // Update message
      const updateData = data.role
        ? {
            content: data.content,
            role: data.role,
            updatedAt: new Date(),
          }
        : {
            content: data.content,
            updatedAt: new Date(),
          };

      const [updatedMessage] = await db
        .update(chatMessages)
        .set(updateData)
        .where(eq(chatMessages.id, urlPathParams.messageId))
        .returning();

      return success({
        updatedContent: updatedMessage.content,
        updatedRole: updatedMessage.role,
        updatedAt: updatedMessage.updatedAt,
      });
    } catch (error) {
      logger.error("Error updating message:", parseError(error));
      return fail({
        message: t("patch.errors.server.title"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }

  /**
   * Delete a message
   */
  static async deleteMessage(
    urlPathParams: MessageDeleteUrlVariablesOutput,
    user: JwtPayloadType,
    t: MessageByIdT,
    logger: EndpointLogger,
    locale: CountryLanguage,
  ): Promise<ResponseType<MessageDeleteResponseOutput>> {
    try {
      const actor = user.isPublic ? "guest" : "authenticated";
      // Get thread
      const [thread] = await db
        .select()
        .from(chatThreads)
        .where(eq(chatThreads.id, urlPathParams.threadId))
        .limit(1);

      if (!thread) {
        logger.warn("[Chat] Thread missing for message request", {
          operation: "delete-message",
          actor,
          refusalDetail: {
            threadId: urlPathParams.threadId,
            messageId: urlPathParams.messageId,
          },
        });
        return withHttpFailureSource(
          logger,
          fail({
            message: t("delete.errors.threadNotFound.title"),
            errorType: ErrorResponseTypes.NOT_FOUND,
          }),
          "handler-result",
          "chat-delete-thread-missing",
        );
      }

      // Reject incognito threads
      if (thread.rootFolderId === "incognito") {
        return fail({
          message: t("delete.errors.forbidden.title"),
          errorType: ErrorResponseTypes.FORBIDDEN,
        });
      }

      // Verify message exists
      const [existingMessage] = await db
        .select(CHAT_MESSAGE_COLUMNS)
        .from(chatMessages)
        .where(
          and(
            eq(chatMessages.id, urlPathParams.messageId),
            eq(chatMessages.threadId, urlPathParams.threadId),
          ),
        )
        .limit(1);

      if (!existingMessage) {
        logger.warn("[Chat] Message missing from thread during delete", {
          operation: "delete-message",
          actor,
          rootFolder: thread.rootFolderId,
        });
        return withHttpFailureSource(
          logger,
          fail({
            message: t("delete.errors.messageNotFound.title"),
            errorType: ErrorResponseTypes.NOT_FOUND,
          }),
          "handler-result",
          "chat-delete-message-missing",
        );
      }

      // Get parent folder for permission check
      let folder = null;
      if (thread.folderId) {
        [folder] = await db
          .select()
          .from(chatFolders)
          .where(eq(chatFolders.id, thread.folderId))
          .limit(1);
      }

      // Check if user can delete this message
      if (
        !(await canDeleteMessage(
          user,
          existingMessage,
          thread,
          folder,
          logger,
          locale,
        ))
      ) {
        return fail({
          message: t("delete.errors.forbidden.title"),
          errorType: ErrorResponseTypes.FORBIDDEN,
        });
      }

      // Re-parent children to the deleted message's parent so they
      // remain reachable in the conversation tree (e.g. when a compacting
      // message is deleted, its child AI response stays visible).
      await db
        .update(chatMessages)
        .set({
          parentId: existingMessage.parentId,
          updatedAt: new Date(),
        })
        .where(eq(chatMessages.parentId, urlPathParams.messageId));

      // Delete message
      const [deletedMessage] = await db
        .delete(chatMessages)
        .where(eq(chatMessages.id, urlPathParams.messageId))
        .returning();

      // Drop a deleted queued message from the in-memory queue so a running
      // stream on this node does not wake another step for a vanished row.
      if (deletedMessage?.metadata?.isQueued === true) {
        const { QueueRegistry } =
          await import("../../../../../ai-stream/repository/core/stream");
        QueueRegistry.remove(urlPathParams.threadId, urlPathParams.messageId);
      }

      // Clean up materialized cortex index rows derived from this message so
      // search never surfaces orphaned embeddings. /searches and /gens paths
      // embed the messageId; /uploads paths embed the threadId (attachments may
      // remain on sibling messages, so only prune /searches and /gens here).
      const cleanupUserId = thread.userId;
      void (async (): Promise<void> => {
        if (!cleanupUserId) {
          return; // cortex is user-scoped; lead-owned threads have no nodes
        }
        try {
          const { removeVirtualNodesByEntityId } =
            await import("../../../../../cortex/embeddings/sync-virtual");
          await removeVirtualNodesByEntityId(
            cleanupUserId,
            "/searches",
            urlPathParams.messageId,
          );
          await removeVirtualNodesByEntityId(
            cleanupUserId,
            "/gens",
            urlPathParams.messageId,
          );
        } catch (cleanupError) {
          logger.warn("[message-delete] cortex cleanup failed", {
            messageId: urlPathParams.messageId,
            error:
              cleanupError instanceof Error
                ? cleanupError.message
                : String(cleanupError),
          });
        }
      })();

      return success({
        role: deletedMessage.role,
        content: deletedMessage.content,
        parentId: deletedMessage.parentId,
        authorId: deletedMessage.authorId,
        isAI: deletedMessage.isAI,
        model: deletedMessage.model,
        createdAt: deletedMessage.createdAt,
      });
    } catch (error) {
      logger.error("Error deleting message:", parseError(error));
      return fail({
        message: t("delete.errors.server.title"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }
}
