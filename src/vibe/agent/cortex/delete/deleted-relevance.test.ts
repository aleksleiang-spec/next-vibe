/**
 * Deleted Cortex files never resurface in the Cortex system prompt.
 *
 * Prod report 2026-12-05: after deleting memories, the Cortex tree in the
 * system prompt kept listing them with relevance scores and content snippets,
 * while cortex-list/cortex-tree were correct and cortex-delete answered 404.
 * Cause: delete soft-deletes (tombstone) but kept content + embedding, and the
 * prompt's vector relevance search did not skip tombstones.
 *
 * Runs on a disposable user with synthetic embeddings (no embedding API call).
 *
 * Test descriptions are for developers, not end users.
 */

import "server-only";

import { and, eq } from "drizzle-orm";
import {
  DefaultFolderId,
  rootlessToolExecutionContext,
} from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { db } from "next-vibe/database";
import type { JwtPrivatePayloadType } from "next-vibe/identity/auth/types";
import { createEndpointLogger } from "next-vibe/logger/server";
import { sendTestRequest } from "next-vibe/tooling/testing/testing-suite/send-test-request";
import {
  createTestUser,
  deleteTestUser,
} from "next-vibe/tooling/testing/testing-suite/test-users";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { chatMessages, chatThreads } from "../../chat/db";
import { ChatMessageRole } from "../../chat/enum";
import { cortexNodes } from "../db";
import { CortexNodeType } from "../enum";
import { cortexFragment } from "../system-prompt";
import deleteEndpoint from "./definition";

const TEST_TIMEOUT = 60_000;

/** Unit vector: every node and the thread message share it (similarity 1). */
const VECTOR: number[] = Array.from({ length: 1024 }, (_, i) =>
  i === 0 ? 1 : 0,
);

const KEPT = "/memories/ghost-kept-file.md";
const DELETED = "/memories/ghost-deleted-file.md";
const LEGACY_TOMBSTONE = "/memories/ghost-legacy-tombstone.md";

describe("Cortex delete — no ghosts in the system prompt", () => {
  let user: JwtPrivatePayloadType | undefined;
  let threadId: string | undefined;

  beforeAll(async () => {
    const account = await createTestUser(
      `cortex-ghost-${Date.now()}@example.com`,
    );
    expect(account.success, account.message).toBe(true);
    if (!account.success) {
      return;
    }
    user = account.data.user;

    await db.insert(cortexNodes).values([
      {
        userId: user.id,
        path: "/memories",
        nodeType: CortexNodeType.DIR,
        content: null,
        size: 0,
      },
      ...[KEPT, DELETED].map((path) => ({
        userId: user!.id,
        path,
        nodeType: CortexNodeType.FILE,
        content: `snippet of ${path}`,
        size: 32,
        embedding: VECTOR,
      })),
      // A file deleted before the fix: tombstone still holding content and
      // embedding (what prod rows look like). The prompt must skip it too.
      {
        userId: user.id,
        path: LEGACY_TOMBSTONE,
        nodeType: CortexNodeType.FILE,
        content: `snippet of ${LEGACY_TOMBSTONE}`,
        size: 40,
        embedding: VECTOR,
        isDeleted: true,
      },
    ]);

    const [thread] = await db
      .insert(chatThreads)
      .values({
        userId: user.id,
        title: "ghost test",
        rootFolderId: DefaultFolderId.PRIVATE,
      })
      .returning({ id: chatThreads.id });
    threadId = thread?.id;
    if (threadId) {
      await db.insert(chatMessages).values({
        threadId,
        role: ChatMessageRole.USER,
        content: "what do you remember",
        authorId: user.id,
        embedding: VECTOR,
      });
    }
  }, TEST_TIMEOUT);

  afterAll(async () => {
    if (user) {
      await deleteTestUser(user.id);
    }
  }, TEST_TIMEOUT);

  async function buildPrompt(): Promise<string> {
    const prompt = await cortexFragment.build({
      toolExecutionContext: rootlessToolExecutionContext(),
      user: user!,
      logger: createEndpointLogger(false, defaultLocale),
      locale: defaultLocale,
      rootFolderId: DefaultFolderId.PRIVATE,
      subFolderId: null,
      skillId: null,
      isIncognito: false,
      isExposedFolder: false,
      subAgentDepth: 0,
      threadId,
    });
    return prompt ?? "";
  }

  it(
    "drops a deleted memory from the prompt and wipes its index data",
    async () => {
      expect(user && threadId, "setup failed").toBeTruthy();

      const before = await buildPrompt();
      expect(before).toContain("ghost-kept-file.md");
      expect(before).toContain("ghost-deleted-file.md");
      expect(before).not.toContain("ghost-legacy-tombstone.md");

      const res = await sendTestRequest({
        toolExecutionContext: undefined,
        endpoint: deleteEndpoint.DELETE,
        data: { path: DELETED, recursive: false },
        user: user!,
      });
      expect(res.success, res.message).toBe(true);

      const after = await buildPrompt();
      expect(after).toContain("ghost-kept-file.md");
      expect(after).not.toContain("ghost-deleted-file.md");
      expect(after).not.toContain(`snippet of ${DELETED}`);
      expect(after).not.toContain("ghost-legacy-tombstone.md");

      const [tombstone] = await db
        .select({
          isDeleted: cortexNodes.isDeleted,
          content: cortexNodes.content,
          embedding: cortexNodes.embedding,
          contentHash: cortexNodes.contentHash,
        })
        .from(cortexNodes)
        .where(
          and(eq(cortexNodes.userId, user!.id), eq(cortexNodes.path, DELETED)),
        );
      expect(tombstone?.isDeleted).toBe(true);
      expect(tombstone?.content).toBeNull();
      expect(tombstone?.embedding).toBeNull();
      expect(tombstone?.contentHash).toBeNull();
    },
    TEST_TIMEOUT,
  );
});
