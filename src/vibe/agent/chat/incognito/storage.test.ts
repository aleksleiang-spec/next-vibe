import { afterEach, beforeAll, beforeEach, expect, it, mock } from "bun:test";

import type { EndpointLogger } from "../../../logger/types";
import type { ChatMessage } from "../db";
import { ChatMessageRole } from "../enum";

const stored = new Map<string, string>();
mock.module("next-vibe/ui/lib/storage", () => ({
  largeStorage: {
    async getItem(key: string): Promise<string | null> {
      return stored.get(key) ?? null;
    },
    async setItem(key: string, value: string): Promise<void> {
      stored.set(key, value);
    },
  },
}));

let storage: typeof import("./storage");
beforeAll(async () => {
  storage = await import("./storage");
});

const logger: EndpointLogger = {
  error: () => undefined,
  warn: () => undefined,
  info: () => undefined,
  debug: () => undefined,
  vibe: () => undefined,
  isDebugEnabled: false,
};
const windowDescriptor = Object.getOwnPropertyDescriptor(globalThis, "window");

beforeEach(() => {
  stored.clear();
  Object.defineProperty(globalThis, "window", {
    value: {},
    configurable: true,
  });
});

afterEach(() => {
  if (windowDescriptor) {
    Object.defineProperty(globalThis, "window", windowDescriptor);
  } else {
    Reflect.deleteProperty(globalThis, "window");
  }
});

function message(id: string, parentId: string | null = null): ChatMessage {
  return {
    id,
    threadId: "thread",
    role: ChatMessageRole.USER,
    parentId,
    sequenceId: null,
    content: id,
    authorId: null,
    authorName: null,
    isAI: false,
    model: null,
    skill: null,
    errorType: null,
    errorMessage: null,
    errorCode: null,
    metadata: {},
    upvotes: 0,
    downvotes: 0,
    createdAt: new Date(0),
    updatedAt: new Date(0),
  };
}

it("serializes deletes with other writes and preserves child branches on reload", async () => {
  const {
    deleteMessage,
    deleteMessageWithLookupEvidence,
    getMessagesForThread,
    saveMessage,
    updateIncognitoMessage,
  } = storage;
  await saveMessage(message("root"), logger);
  await saveMessage(message("parent", "root"), logger);
  await saveMessage(message("child", "parent"), logger);

  const [deleted] = await Promise.all([
    deleteMessage("parent", logger, "thread"),
    saveMessage(message("new"), logger),
    updateIncognitoMessage("root", { content: "updated" }, logger),
  ]);
  expect(deleted?.id).toBe("parent");

  const rows = await getMessagesForThread("thread", logger);
  expect(rows.map((row) => [row.id, row.parentId, row.content])).toEqual([
    ["root", null, "updated"],
    ["child", "root", "child"],
    ["new", null, "new"],
  ]);
  expect(await deleteMessage("child", logger, "other-thread")).toBeNull();
  expect(await deleteMessage("parent", logger, "thread")).toBeNull();
  expect(await getMessagesForThread("thread", logger)).toEqual(rows);

  expect(
    await deleteMessageWithLookupEvidence("child", logger, "other-thread"),
  ).toEqual({
    message: null,
    lookup: "different-thread",
    storedMessageCount: 0,
    hasStoredChildren: false,
  });
  const [missing] = await Promise.all([
    deleteMessageWithLookupEvidence("parent", logger, "thread"),
    saveMessage(message("later"), logger),
  ]);
  expect(missing).toEqual({
    message: null,
    lookup: "not-in-snapshot",
    storedMessageCount: 3,
    hasStoredChildren: false,
  });
  expect(await getMessagesForThread("thread", logger)).toHaveLength(4);
});
