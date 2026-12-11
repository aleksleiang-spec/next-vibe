"use client";

/**
 * Message cache helpers - minimal imperative writes for cases the framework
 * event system cannot handle: optimistic inserts, delete, vote, history pagination,
 * and HTTP-error messages.
 *
 * All streaming state (content-delta, message-created, stream-finished, …) is
 * handled declaratively by the event declarations in definition.ts - no manual
 * writes needed for those.
 */

import { DefaultFolderId } from "next-vibe/core/execution-context";
import { success } from "next-vibe/core/route/response.schema";
import type { EndpointLogger } from "next-vibe/logger/types";
import { apiClient } from "next-vibe/unified-ui/hooks/store";

import type { ChatMessage } from "../../../../db";
import { ChatMessageRole, ThreadStreamingState } from "../../../../enum";
import messagesDefinition from "../definition";

// ─── Core write ───────────────────────────────────────────────────────────────

function writeMessages(
  threadId: string,
  rootFolderId: DefaultFolderId,
  logger: EndpointLogger,
  updater: (messages: ChatMessage[]) => ChatMessage[],
): void {
  apiClient.updateEndpointData(
    messagesDefinition.GET,
    logger,
    (old) => {
      const existing = old?.success ? old.data.messages : [];
      const updated = updater(existing);
      return success({
        streamingState: old?.success
          ? old.data.streamingState
          : ThreadStreamingState.IDLE,
        backgroundTasks: old?.success ? old.data.backgroundTasks : [],
        messages: updated,
      });
    },
    { urlPathParams: { threadId }, requestData: { rootFolderId } },
  );
}

// ─── Public helpers ───────────────────────────────────────────────────────────

export function upsertMessage(
  threadId: string,
  rootFolderId: DefaultFolderId,
  logger: EndpointLogger,
  message: ChatMessage,
): void {
  writeMessages(threadId, rootFolderId, logger, (msgs) => {
    const idx = msgs.findIndex((m) => m.id === message.id);
    if (idx === -1) {
      return [...msgs, message];
    }
    const next = [...msgs];
    next[idx] = message;
    return next;
  });
}

/**
 * Patch specific keys inside a message's metadata object without replacing
 * the entire metadata. Used by the files-uploaded event to replace attachments
 * without triggering the id-based array merger that would duplicate images.
 */
export function writeMessagesMetadataPatch(
  threadId: string,
  rootFolderId: DefaultFolderId,
  logger: EndpointLogger,
  messageId: string,
  metadataPatch: Partial<NonNullable<ChatMessage["metadata"]>>,
): void {
  writeMessages(threadId, rootFolderId, logger, (msgs) =>
    msgs.map((m) =>
      m.id === messageId
        ? {
            ...m,
            metadata: { ...(m.metadata ?? {}), ...metadataPatch },
            updatedAt: new Date(),
          }
        : m,
    ),
  );
}

export function patchMessage(
  threadId: string,
  rootFolderId: DefaultFolderId,
  logger: EndpointLogger,
  messageId: string,
  patch: Partial<ChatMessage>,
): void {
  writeMessages(threadId, rootFolderId, logger, (msgs) =>
    msgs.map((m) =>
      m.id === messageId ? { ...m, ...patch, updatedAt: new Date() } : m,
    ),
  );
}

export function removeMessage(
  threadId: string,
  rootFolderId: DefaultFolderId,
  logger: EndpointLogger,
  messageId: string,
): void {
  writeMessages(threadId, rootFolderId, logger, (msgs) => {
    const target = msgs.find((m) => m.id === messageId);
    const targetParentId = target?.parentId ?? null;
    return msgs
      .filter((m) => m.id !== messageId)
      .map((m) =>
        m.parentId === messageId ? { ...m, parentId: targetParentId } : m,
      );
  });
}

/** Remove optimistic placeholders with matching parentId across all folder caches. */
export function removeOptimisticByParentId(
  threadId: string,
  parentId: string,
  logger: EndpointLogger,
): void {
  for (const folderId of Object.values(DefaultFolderId)) {
    writeMessages(threadId, folderId, logger, (msgs) =>
      msgs.filter(
        (m) => !(m.metadata?.isOptimistic && m.parentId === parentId),
      ),
    );
  }
}

/** Remove ALL optimistic placeholders from the thread across all folder caches.
 * Used when an error arrives mid-stream - any dangling optimistic assistants must go. */
export function removeAllOptimistic(
  threadId: string,
  logger: EndpointLogger,
): void {
  for (const folderId of Object.values(DefaultFolderId)) {
    writeMessages(threadId, folderId, logger, (msgs) =>
      msgs.filter((m) => !m.metadata?.isOptimistic),
    );
  }
}

/**
 * Wipe content of streaming AI messages so the UI stops showing new tokens
 * immediately after the user clicks cancel. The server abort will follow
 * within ~1 RTT; this just makes the visual stop instant.
 * Only clears non-error AI/tool messages that have partial content.
 */
export function clearStreamingMessages(
  threadId: string,
  rootFolderId: DefaultFolderId,
  logger: EndpointLogger,
): void {
  writeMessages(threadId, rootFolderId, logger, (msgs) =>
    msgs.map((m) =>
      (m.role === ChatMessageRole.ASSISTANT ||
        m.role === ChatMessageRole.TOOL) &&
      !m.errorType &&
      m.content
        ? { ...m, content: "" }
        : m,
    ),
  );
  logger.debug("Cleared streaming message content after cancel", { threadId });
}

/** Read-only cache access - for incognito persistence and error handling. */
export function getCachedMessages(
  threadId: string,
  rootFolderId: DefaultFolderId,
  logger: EndpointLogger,
): ChatMessage[] {
  const data = apiClient.getEndpointData(messagesDefinition.GET, logger, {
    urlPathParams: { threadId },
    requestData: { rootFolderId },
  });
  return data?.success ? data.data.messages : [];
}

/**
 * Undo an optimistic send that the server refused before it started (e.g. a
 * 402 credit refusal or 403 consent refusal shown outside the thread): drops
 * optimistic placeholders and the unsent user message, inserting nothing.
 */
export function discardOptimisticTurn(
  threadId: string,
  rootFolderId: DefaultFolderId,
  logger: EndpointLogger,
  userMessageId?: string | null,
): void {
  const msgs = getCachedMessages(threadId, rootFolderId, logger);
  for (const m of msgs) {
    if (m.metadata?.isOptimistic) {
      removeMessage(threadId, rootFolderId, logger, m.id);
    }
  }
  if (userMessageId) {
    const unsentUserMsg = msgs.find(
      (m) =>
        m.id === userMessageId &&
        m.role === ChatMessageRole.USER &&
        !m.metadata?.isOptimistic,
    );
    if (unsentUserMsg) {
      removeMessage(threadId, rootFolderId, logger, unsentUserMsg.id);
    }
    return;
  }
  // Exclude optimistic placeholders before finding the leaf: the optimistic
  // assistant placeholder is inserted after the optimistic user message and
  // can carry a newer createdAt timestamp.
  const leafMsg = msgs
    .filter((m) => !m.metadata?.isOptimistic)
    .toSorted(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )[0];
  if (leafMsg?.role === ChatMessageRole.USER) {
    removeMessage(threadId, rootFolderId, logger, leafMsg.id);
  }
}

/**
 * Insert an error message at the current branch leaf.
 * De-dupes: if the leaf is already an ERROR message, patches it in place.
 * Reverts optimistic user message and removes optimistic assistant placeholders.
 */
export function addErrorMessageToChat(
  threadId: string,
  rootFolderId: DefaultFolderId,
  content: string,
  errorType: string,
  errorCode: string | null = null,
  sequenceId: string | null = null,
  logger: EndpointLogger,
  clientStreamFailure?: NonNullable<
    ChatMessage["metadata"]
  >["clientStreamFailure"],
): string {
  const msgs = getCachedMessages(threadId, rootFolderId, logger);
  // The leaf is the newest REAL message: the optimistic assistant placeholder
  // is removed below, so anchoring on it would leave the error bubble (and the
  // unsent user message) hanging off a vanished id.
  const sorted = msgs
    .filter((m) => !m.metadata?.isOptimistic)
    .toSorted(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  const leafMsg = sorted[0];

  if (leafMsg?.role === ChatMessageRole.ERROR) {
    patchMessage(threadId, rootFolderId, logger, leafMsg.id, {
      content,
      errorType,
      errorMessage: content,
      errorCode,
      metadata: {
        ...leafMsg.metadata,
        clientStreamFailure,
      },
    });
    return leafMsg.id;
  }

  for (const m of msgs) {
    if (m.metadata?.isOptimistic) {
      removeMessage(threadId, rootFolderId, logger, m.id);
    }
  }

  let errorParentId: string | null = leafMsg?.id ?? null;
  if (leafMsg?.role === ChatMessageRole.USER) {
    errorParentId = leafMsg.parentId;
    removeMessage(threadId, rootFolderId, logger, leafMsg.id);
  }

  const errorMessageId = crypto.randomUUID();
  upsertMessage(threadId, rootFolderId, logger, {
    id: errorMessageId,
    threadId,
    role: ChatMessageRole.ERROR,
    content,
    parentId: errorParentId,
    sequenceId,
    authorId: "system",
    authorName: null,
    isAI: false,
    model: null,
    skill: null,
    errorType,
    errorMessage: content,
    errorCode,
    // Never committed server-side: the next send must not chain off this id
    // (send-message skips local-only messages when resolving the parent).
    metadata: { isLocalOnly: true, clientStreamFailure },
    upvotes: 0,
    downvotes: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  return errorMessageId;
}
