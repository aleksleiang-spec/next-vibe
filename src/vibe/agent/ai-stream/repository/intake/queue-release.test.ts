/**
 * A queued message must never start a turn after its own turn was stopped.
 *
 * Prod 2026-12-06 (thread 1ef47656): the user queued a message during a run,
 * stopped the run and wrote on below the queued message. Minutes later an
 * unrelated turn ended naturally and processNextQueuedMessage started an AI
 * turn for the stale message: an answer to a message nobody had just sent,
 * on an old branch, and the thread view jumped there.
 */

import { eq, inArray } from "drizzle-orm";
import { DefaultFolderId } from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { db } from "next-vibe/database";
import type { JwtPrivatePayloadType } from "next-vibe/identity/auth/types";
import { createEndpointLogger } from "next-vibe/logger/server";
import { resolveTestAdminUser } from "next-vibe/tooling/testing/testing-suite/resolve-test-user";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import {
  chatMessages,
  chatThreads,
  type MessageMetadata,
} from "../../../chat/db";
import { ChatMessageRole } from "../../../chat/enum";
import { ChatModelId } from "../../models";
import { scopedTranslation } from "../../stream/i18n";
import { processNextQueuedMessage, releaseQueuedMessages } from "./queue";

const logger = createEndpointLogger(false, defaultLocale);
const { t } = scopedTranslation.scopedT(defaultLocale);

describe("releaseQueuedMessages", () => {
  let admin: JwtPrivatePayloadType;
  const threadId = crypto.randomUUID();
  const ids = {
    root: crypto.randomUUID(),
    stoppedAnswer: crypto.randomUUID(),
    queuedRepliedUnder: crypto.randomUUID(),
    replyUnderQueued: crypto.randomUUID(),
    queuedStillWaiting: crypto.randomUUID(),
  };

  const queueState = async (): Promise<
    Map<string, { isQueued: boolean; hasSettings: boolean }>
  > => {
    const rows = await db
      .select({ id: chatMessages.id, metadata: chatMessages.metadata })
      .from(chatMessages)
      .where(eq(chatMessages.threadId, threadId));
    return new Map(
      rows.map((row) => [
        row.id,
        {
          isQueued: row.metadata?.isQueued === true,
          hasSettings: row.metadata?.queuedSettings !== undefined,
        },
      ]),
    );
  };

  beforeAll(async () => {
    admin = await resolveTestAdminUser();
    const at = (s: number): Date => new Date(Date.now() - 60_000 + s * 1000);
    const queuedSettings: NonNullable<MessageMetadata["queuedSettings"]> = {
      model: ChatModelId.GLM_5_3_FLASH_UNCENSORED,
      skill: "default",
      rootFolderId: DefaultFolderId.PRIVATE,
      subFolderId: null,
      voiceMode: { enabled: false },
      favoriteConfig: null,
      timezone: "UTC",
    };
    await db.insert(chatThreads).values({
      id: threadId,
      userId: admin.id,
      leadId: admin.leadId,
      title: "queued release test",
      rootFolderId: DefaultFolderId.PRIVATE,
    });
    await db.insert(chatMessages).values([
      {
        id: ids.root,
        threadId,
        role: ChatMessageRole.USER,
        content: "first",
        createdAt: at(1),
        updatedAt: at(1),
      },
      {
        // The run the user stopped.
        id: ids.stoppedAnswer,
        threadId,
        role: ChatMessageRole.ASSISTANT,
        content: "partial answer",
        isAI: true,
        parentId: ids.root,
        createdAt: at(2),
        updatedAt: at(2),
      },
      {
        // Queued during that run; the user then wrote on below it.
        id: ids.queuedRepliedUnder,
        threadId,
        role: ChatMessageRole.USER,
        content: "queued, then replied under",
        parentId: ids.stoppedAnswer,
        metadata: { isQueued: true, queuedSettings },
        createdAt: at(3),
        updatedAt: at(3),
      },
      {
        id: ids.replyUnderQueued,
        threadId,
        role: ChatMessageRole.USER,
        content: "the user's next message",
        parentId: ids.queuedRepliedUnder,
        createdAt: at(4),
        updatedAt: at(4),
      },
      {
        id: ids.queuedStillWaiting,
        threadId,
        role: ChatMessageRole.USER,
        content: "queued, nothing below it",
        parentId: ids.stoppedAnswer,
        metadata: { isQueued: true, queuedSettings },
        createdAt: at(5),
        updatedAt: at(5),
      },
    ]);
  }, 60_000);

  afterAll(async () => {
    await db
      .delete(chatMessages)
      .where(inArray(chatMessages.id, Object.values(ids)));
    await db.delete(chatThreads).where(eq(chatThreads.id, threadId));
  });

  it("releases a queued message the user replied under, never runs it", async () => {
    const released = await releaseQueuedMessages({
      threadId,
      logger,
      user: admin,
      rootFolderId: DefaultFolderId.PRIVATE,
      reason: "replied-under",
    });
    expect(released).toBe(1);
    const state = await queueState();
    expect(state.get(ids.queuedRepliedUnder)).toEqual({
      isQueued: false,
      hasSettings: false,
    });
    expect(state.get(ids.queuedStillWaiting)?.isQueued).toBe(true);

    // Parent and position stay where the user left them.
    const [row] = await db
      .select({ parentId: chatMessages.parentId })
      .from(chatMessages)
      .where(eq(chatMessages.id, ids.queuedRepliedUnder));
    expect(row?.parentId).toBe(ids.stoppedAnswer);
  });

  it("a stopped turn releases every queued message, so nothing runs later", async () => {
    const released = await releaseQueuedMessages({
      threadId,
      logger,
      user: admin,
      rootFolderId: DefaultFolderId.PRIVATE,
      reason: "turn-ended",
    });
    expect(released).toBe(1);
    const state = await queueState();
    expect([...state.values()].some((entry) => entry.isQueued)).toBe(false);

    // The next turn that ends naturally finds nothing to start.
    const started = await processNextQueuedMessage(
      threadId,
      logger,
      admin,
      defaultLocale,
      t,
      DefaultFolderId.PRIVATE,
      0,
    );
    expect(started).toBe(false);
  });
});
