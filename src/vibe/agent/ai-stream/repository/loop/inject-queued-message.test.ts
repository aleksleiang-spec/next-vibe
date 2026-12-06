import { afterEach, describe, expect, it, mock } from "bun:test";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { createEndpointLogger } from "next-vibe/logger/server";

import { QueueRegistry } from "../core/stream";
import type { QueuedInjectState } from "./steps";

const returning =
  mock<() => Promise<Array<{ id: string; content: string | null }>>>();
const where = (): { returning: typeof returning } => ({ returning });
const set = (): { where: typeof where } => ({ where });
const update = (): { set: typeof set } => ({ set });

void mock.module("next-vibe/database", () => ({
  db: { update },
}));

function makeState(params: {
  threadId: string;
  currentParentId: string;
  sequenceId: string;
  wsEmit: QueuedInjectState["p"]["ctx"]["dbWriter"]["wsEmit"];
}): QueuedInjectState {
  const logger = createEndpointLogger(false, defaultLocale);
  return {
    p: {
      threadId: params.threadId,
      logger,
      ctx: {
        currentParentId: params.currentParentId,
        lastParentId: params.currentParentId,
        pendingQueueParentId: null,
        sequenceId: params.sequenceId,
        queueInjectedInStream: false,
        dbWriter: {
          wsEmit: params.wsEmit,
        },
      },
    },
  };
}

describe("QueueRegistry.remove and injectQueuedMessage", () => {
  const threadIds: string[] = [];

  afterEach(() => {
    for (const id of threadIds.splice(0)) {
      QueueRegistry.clear(id);
    }
    returning.mockReset();
  });

  it("removes a deleted queued message without disturbing remaining entries", () => {
    const threadId = crypto.randomUUID();
    threadIds.push(threadId);
    const firstId = crypto.randomUUID();
    const secondId = crypto.randomUUID();

    QueueRegistry.push(threadId, {
      id: firstId,
      content: "first",
      metadata: { isQueued: true },
      createdAt: new Date(),
    });
    QueueRegistry.push(threadId, {
      id: secondId,
      content: "second",
      metadata: { isQueued: true },
      createdAt: new Date(),
    });

    expect(QueueRegistry.remove(threadId, firstId)).toBe(true);
    expect(QueueRegistry.remove(threadId, firstId)).toBe(false);
    expect(QueueRegistry.hasQueued(threadId)).toBe(true);
    expect(QueueRegistry.shift(threadId)?.id).toBe(secondId);
    expect(QueueRegistry.hasQueued(threadId)).toBe(false);
  });

  it("skips a queued message whose DB row was deleted before prepareStep", async () => {
    const { injectQueuedMessage } = await import("./steps");
    const threadId = crypto.randomUUID();
    threadIds.push(threadId);
    const deletedId = crypto.randomUUID();
    const committedTip = crypto.randomUUID();
    const originalSequence = crypto.randomUUID();
    const wsEmit = mock<QueuedInjectState["p"]["ctx"]["dbWriter"]["wsEmit"]>(
      () => undefined,
    );

    QueueRegistry.push(threadId, {
      id: deletedId,
      content: "cancelled before inject",
      metadata: { isQueued: true },
      createdAt: new Date(),
    });
    returning.mockResolvedValueOnce([]);

    const state = makeState({
      threadId,
      currentParentId: committedTip,
      sequenceId: originalSequence,
      wsEmit,
    });

    const result = await injectQueuedMessage(state, [], 1);

    expect(result).toBeNull();
    expect(wsEmit).not.toHaveBeenCalled();
    expect(state.p.ctx.currentParentId).toBe(committedTip);
    expect(state.p.ctx.lastParentId).toBe(committedTip);
    expect(state.p.ctx.pendingQueueParentId).toBeNull();
    expect(state.p.ctx.sequenceId).toBe(originalSequence);
    expect(state.p.ctx.queueInjectedInStream).toBe(false);
  });

  it("skips a deleted queued row and injects the next live queued message with its DB content", async () => {
    const { injectQueuedMessage } = await import("./steps");
    const threadId = crypto.randomUUID();
    threadIds.push(threadId);
    const deletedId = crypto.randomUUID();
    const liveId = crypto.randomUUID();
    const committedTip = crypto.randomUUID();
    const originalSequence = crypto.randomUUID();
    const wsEmit = mock<QueuedInjectState["p"]["ctx"]["dbWriter"]["wsEmit"]>(
      () => undefined,
    );

    QueueRegistry.push(threadId, {
      id: deletedId,
      content: "deleted entry",
      metadata: { isQueued: true },
      createdAt: new Date(),
    });
    QueueRegistry.push(threadId, {
      id: liveId,
      content: "original text",
      metadata: { isQueued: true },
      createdAt: new Date(),
    });
    returning
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([{ id: liveId, content: "edited live text" }]);

    const state = makeState({
      threadId,
      currentParentId: committedTip,
      sequenceId: originalSequence,
      wsEmit,
    });

    const result = await injectQueuedMessage(state, [], 1);

    expect(result).toEqual({
      messages: [{ role: "user", content: "edited live text" }],
    });
    expect(wsEmit).toHaveBeenCalledTimes(1);
    expect(state.p.ctx.currentParentId).toBe(liveId);
    expect(state.p.ctx.lastParentId).toBe(liveId);
    expect(state.p.ctx.pendingQueueParentId).toBe(liveId);
    expect(state.p.ctx.sequenceId).not.toBe(originalSequence);
    expect(state.p.ctx.queueInjectedInStream).toBe(true);
  });
});
