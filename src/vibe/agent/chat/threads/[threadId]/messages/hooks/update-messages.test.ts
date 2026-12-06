import { describe, expect, it } from "bun:test";
import { DefaultFolderId } from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { createEndpointLogger } from "next-vibe/logger/server";

import { resolveSendParentId } from "../../../../../ai-stream/stream/hooks/send-parent";
import type { ChatMessage } from "../../../../db";
import { ChatMessageRole } from "../../../../enum";
import {
  discardOptimisticTurn,
  getCachedMessages,
  upsertMessage,
} from "./update-messages";

function makeMessage(params: {
  id: string;
  threadId: string;
  role: ChatMessage["role"];
  parentId: string | null;
  createdAt: Date;
  isOptimistic?: boolean;
}): ChatMessage {
  return {
    id: params.id,
    threadId: params.threadId,
    role: params.role,
    content: params.role === ChatMessageRole.USER ? "user prompt" : "",
    parentId: params.parentId,
    sequenceId: null,
    authorId: null,
    authorName: null,
    isAI: params.role !== ChatMessageRole.USER,
    model: null,
    skill: null,
    errorType: null,
    errorMessage: null,
    errorCode: null,
    metadata: params.isOptimistic
      ? { isStreaming: true, isOptimistic: true }
      : {},
    upvotes: 0,
    downvotes: 0,
    createdAt: params.createdAt,
    updatedAt: params.createdAt,
  };
}

describe("discardOptimisticTurn", () => {
  it("drops the unsent user message even when the optimistic assistant placeholder has a newer timestamp", () => {
    const logger = createEndpointLogger(false, defaultLocale);
    const threadId = crypto.randomUUID();
    const committedToolId = crypto.randomUUID();
    const unsentUserId = crypto.randomUUID();
    const optimisticAssistantId = crypto.randomUUID();

    upsertMessage(
      threadId,
      DefaultFolderId.PRIVATE,
      logger,
      makeMessage({
        id: committedToolId,
        threadId,
        role: ChatMessageRole.TOOL,
        parentId: null,
        createdAt: new Date("2026-12-05T23:31:43.736Z"),
      }),
    );
    upsertMessage(
      threadId,
      DefaultFolderId.PRIVATE,
      logger,
      makeMessage({
        id: unsentUserId,
        threadId,
        role: ChatMessageRole.USER,
        parentId: committedToolId,
        createdAt: new Date("2026-12-05T23:35:06.100Z"),
      }),
    );
    upsertMessage(
      threadId,
      DefaultFolderId.PRIVATE,
      logger,
      makeMessage({
        id: optimisticAssistantId,
        threadId,
        role: ChatMessageRole.ASSISTANT,
        parentId: unsentUserId,
        createdAt: new Date("2026-12-05T23:35:06.105Z"),
        isOptimistic: true,
      }),
    );

    discardOptimisticTurn(threadId, DefaultFolderId.PRIVATE, logger);

    const remaining = getCachedMessages(
      threadId,
      DefaultFolderId.PRIVATE,
      logger,
    );
    expect(remaining.map((m) => m.id)).toEqual([committedToolId]);
    expect(
      resolveSendParentId({
        threadMessages: remaining,
        explicitParentId: null,
        leafMessageId: unsentUserId,
      }),
    ).toBe(committedToolId);
  });

  it("removes the targeted unsent userMessageId without removing an earlier committed user message", () => {
    const logger = createEndpointLogger(false, defaultLocale);
    const threadId = crypto.randomUUID();
    const committedUserId = crypto.randomUUID();
    const unsentUserId = crypto.randomUUID();
    const optimisticAssistantId = crypto.randomUUID();

    upsertMessage(
      threadId,
      DefaultFolderId.PRIVATE,
      logger,
      makeMessage({
        id: committedUserId,
        threadId,
        role: ChatMessageRole.USER,
        parentId: null,
        createdAt: new Date("2026-12-05T23:31:20.000Z"),
      }),
    );
    upsertMessage(
      threadId,
      DefaultFolderId.PRIVATE,
      logger,
      makeMessage({
        id: unsentUserId,
        threadId,
        role: ChatMessageRole.USER,
        parentId: committedUserId,
        createdAt: new Date("2026-12-05T23:35:06.100Z"),
      }),
    );
    upsertMessage(
      threadId,
      DefaultFolderId.PRIVATE,
      logger,
      makeMessage({
        id: optimisticAssistantId,
        threadId,
        role: ChatMessageRole.ASSISTANT,
        parentId: unsentUserId,
        createdAt: new Date("2026-12-05T23:35:06.105Z"),
        isOptimistic: true,
      }),
    );

    discardOptimisticTurn(
      threadId,
      DefaultFolderId.PRIVATE,
      logger,
      unsentUserId,
    );

    expect(
      getCachedMessages(threadId, DefaultFolderId.PRIVATE, logger).map(
        (m) => m.id,
      ),
    ).toEqual([committedUserId]);

    // A second discard targeting an already-absent id leaves committed rows alone.
    discardOptimisticTurn(
      threadId,
      DefaultFolderId.PRIVATE,
      logger,
      unsentUserId,
    );
    expect(
      getCachedMessages(threadId, DefaultFolderId.PRIVATE, logger).map(
        (m) => m.id,
      ),
    ).toEqual([committedUserId]);
  });
});
