import { afterAll, expect, it, mock } from "bun:test";
import { chmodSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { and, eq, isNull } from "drizzle-orm";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { db } from "next-vibe/database";
import { createEndpointLogger } from "next-vibe/logger/server";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { userRoles } from "next-vibe/identity/user/db";
import {
  createTestUser,
  deleteTestUser,
} from "next-vibe/tooling/testing/testing-suite/test-users";
import { z } from "zod";

import { DefaultFolderId } from "../../../../../core/execution-context";
import { chatMessages, chatThreads } from "../../../../chat/db";
import { ChatMessageRole } from "../../../../chat/enum";
import { NO_SKILL_ID } from "../../../../skills/constants";
import { buildMessageEmbedText } from "../../../../cortex/embeddings/message-embed";
import { ChatModelId } from "../../../models";
import { AiStreamRepository } from "../../../repository";
import { scopedTranslation } from "../../../stream/i18n";
import { pinBalance } from "../../../stream/tests/helpers/balance";
import { seedFixtureThread } from "../../../testing/fixture-seed";
import { fixtures } from "../../../testing/fixtures.db";
import { nativeAgentSessions } from "../db";

// The recordings cover model turns. Search indexing runs independently of them.
mock.module("../../../../cortex/embeddings/message-embed", () => ({
  buildMessageEmbedText,
  embedMessageContent: async (): Promise<null> => null,
  embedAssistantMessageRow: async (): Promise<void> => undefined,
}));

const logger = createEndpointLogger(false, defaultLocale);
const { t } = scopedTranslation.scopedT(defaultLocale);
const cleanups: (() => Promise<void>)[] = [];
afterAll(async () => {
  for (const cleanup of cleanups.toReversed()) {
    await cleanup();
  }
});

const callSchema = z.object({
  args: z.array(z.string()),
  prompt: z.string(),
  previous: z.array(
    z.object({ message: z.object({ role: z.string(), content: z.json() }) }),
  ),
});

async function createThread(prefix?: string) {
  const threadId = crypto.randomUUID();
  const created = await createTestUser(
    `native-session-${threadId}@example.com`,
  );
  if (!created.success) {
    return Promise.reject(new Error(created.message));
  }
  const user = {
    ...created.data.user,
    roles: [...created.data.user.roles, UserPermissionRole.ADMIN],
  };
  cleanups.push(() => deleteTestUser(user.id));
  await db
    .insert(userRoles)
    .values({ userId: user.id, role: UserPermissionRole.ADMIN });
  await pinBalance(user, 100);
  cleanups.push(async () => {
    await db.delete(fixtures).where(eq(fixtures.threadId, threadId));
    await db.delete(chatThreads).where(eq(chatThreads.id, threadId));
  });
  if (prefix) {
    await seedFixtureThread(threadId, prefix, false);
  }
  return {
    threadId,
    send: async (
      content: string,
      parentMessageId: string | null,
      model: ChatModelId,
    ) => {
      const result = await AiStreamRepository.createAiStream({
        awaitResult: true,
        locale: defaultLocale,
        logger,
        user,
        request: undefined,
        t,
        subAgentDepth: 0,
        excludeMemories: true,
        skipUncensoredConsentGate: true,
        fixtureScopeId: threadId,
        data: {
          operation: "send",
          rootFolderId: DefaultFolderId.PRIVATE,
          threadId,
          userMessageId: crypto.randomUUID(),
          parentMessageId,
          content,
          role: ChatMessageRole.USER,
          model,
          skill: NO_SKILL_ID,
          favoriteConfig: null,
          toolConfirmations: null,
          messageHistory: [],
          voiceMode: { enabled: false },
          audioInput: { file: null },
          resumeToken: null,
          timezone: "UTC",
          attachments: null,
          executionContext: { mode: "local" },
        },
      });
      if (!result.success) {
        expect(result).toHaveProperty("success", true);
        return null;
      }
      expect(result.data.lastAiMessageContent).toBeTruthy();
      return result.data.lastAiMessageId ?? null;
    },
  };
}

it.skipIf(process.env["VIBE_FIXTURE_REPLAY_ONLY"] === "1")(
  "resumes Claude with only new input, keeps the session across Claude models, and seeds branch turns structurally",
  async () => {
    const dir = mkdtempSync(join(tmpdir(), "vibe-claude-continuation-"));
    const fake = join(import.meta.dir, "fake-claude-native.fixture.mjs");
    const bin = join(dir, "claude");
    const output = join(dir, "call.json");
    writeFileSync(bin, `#!/bin/sh\nexec node "${fake}" "$@"\n`);
    chmodSync(bin, 0o700);
    const previousEnv = {
      PATH: process.env["PATH"],
      CLAUDE_CONFIG_DIR: process.env["CLAUDE_CONFIG_DIR"],
      FAKE_CLAUDE_ARGS_OUT: process.env["FAKE_CLAUDE_ARGS_OUT"],
      FAKE_CLAUDE_RECORD_SESSION: process.env["FAKE_CLAUDE_RECORD_SESSION"],
    };
    process.env["PATH"] = `${dir}:${previousEnv.PATH ?? ""}`;
    process.env["CLAUDE_CONFIG_DIR"] = dir;
    process.env["FAKE_CLAUDE_ARGS_OUT"] = output;
    process.env["FAKE_CLAUDE_RECORD_SESSION"] = "1";
    const seen = () =>
      callSchema.parse(JSON.parse(readFileSync(output, "utf8")));
    try {
      const thread = await createThread();
      const first = await thread.send(
        "First user input",
        null,
        ChatModelId.NATIVE_CLAUDE_HAIKU,
      );
      const initial = seen();
      const initialSession =
        initial.args[initial.args.indexOf("--session-id") + 1];
      expect(initialSession).toMatch(/^[a-f0-9-]{36}$/);
      expect(initial.prompt).toBe("First user input");
      expect(initial.previous).toEqual([]);

      const [firstCheckpoint] = await db
        .select()
        .from(nativeAgentSessions)
        .where(eq(nativeAgentSessions.threadId, thread.threadId));
      expect(firstCheckpoint).toMatchObject({
        sessionId: initialSession,
        status: "idle",
        headMessageId: first,
      });

      const second = await thread.send(
        "Second user input",
        first,
        ChatModelId.CLAUDE_CODE_SONNET,
      );
      const resumed = seen();
      expect(resumed.args[resumed.args.indexOf("--resume") + 1]).toBe(
        initialSession,
      );
      expect(resumed.prompt).toBe("Second user input");

      await thread.send(
        "Third user input",
        second,
        ChatModelId.NATIVE_CLAUDE_HAIKU,
      );
      expect(seen().args[seen().args.indexOf("--resume") + 1]).toBe(
        initialSession,
      );
      expect(seen().prompt).toBe("Third user input");
      const [checkpoint] = await db
        .select()
        .from(nativeAgentSessions)
        .where(eq(nativeAgentSessions.threadId, thread.threadId));
      expect(checkpoint?.status).toBe("idle");

      const branched = await thread.send(
        "Branch user input",
        first,
        ChatModelId.NATIVE_CLAUDE_HAIKU,
      );
      const branch = seen();
      expect(branch.args[branch.args.indexOf("--resume") + 1]).not.toBe(
        initialSession,
      );
      expect(branch.prompt).toBe("Branch user input");
      expect(branch.previous.map((entry) => entry.message.role)).toContain(
        "assistant",
      );
      expect(branch.previous[0]?.message).toEqual({
        role: "user",
        content: "First user input",
      });
      expect(JSON.stringify(branch.previous)).not.toContain(
        "Second user input",
      );
    } finally {
      for (const [key, value] of Object.entries(previousEnv)) {
        if (value === undefined) {
          delete process.env[key];
        } else {
          process.env[key] = value;
        }
      }
    }
  },
  300_000,
);

it.skipIf(
  process.env["VIBE_FIXTURE_REPLAY_ONLY"] !== "1" &&
    process.env["NATIVE_CLAUDE_RECORD"] !== "1",
)(
  "records or replays Claude remembering a codeword across three turns",
  async () => {
    const thread = await createThread("native-claude-continuation");
    const model = ChatModelId.NATIVE_CLAUDE_HAIKU;
    const first = await thread.send(
      "Remember the codeword SAPPHIRE. Do not use any tools. Reply exactly ACK_ONE.",
      null,
      model,
    );
    expect(first).toBeTruthy();
    const second = await thread.send(
      "Do not use any tools. Reply exactly with the codeword I gave you on the first turn.",
      first,
      model,
    );
    expect(second).toBeTruthy();
    const final = await thread.send(
      "Do not use any tools. Reply exactly with the codeword followed by _THREE.",
      second,
      model,
    );
    const [answer] = final
      ? await db
          .select({ content: chatMessages.content })
          .from(chatMessages)
          .where(eq(chatMessages.id, final))
      : [];
    expect(answer?.content?.trim()).toBe("SAPPHIRE_THREE");
    const [fixture] = await db
      .select({ counter: fixtures.counter })
      .from(fixtures)
      .where(eq(fixtures.threadId, thread.threadId));
    expect(fixture?.counter).toBe(3);
    if (process.env["NATIVE_CLAUDE_RECORD"] === "1") {
      const [checkpoint] = await db
        .select()
        .from(nativeAgentSessions)
        .where(eq(nativeAgentSessions.threadId, thread.threadId));
      expect(checkpoint?.status).toBe("idle");
      expect(checkpoint?.headMessageId).toBe(final);
    }
  },
  300_000,
);

it.skipIf(
  process.env["VIBE_FIXTURE_REPLAY_ONLY"] !== "1" &&
    process.env["NATIVE_MIXED_RECORD"] !== "1",
)(
  "same thread switches from Claude to GLM, back to Claude, then through Codex and GLM",
  async () => {
    const thread = await createThread("native-model-switch");
    const claude = ChatModelId.NATIVE_CLAUDE_HAIKU;
    const glm = ChatModelId.GLM_5_3_FLASH;
    const codex = ChatModelId.NATIVE_CODEX_SOL;
    const issued = [
      {
        model: claude,
        content:
          "Remember the codeword SAPPHIRE. Use Write to create native-switch.txt with the single word SAPPHIRE. Then reply exactly CLAUDE_START.",
      },
      {
        model: glm,
        content: "Do not use any tools. Reply exactly GLM_MIDDLE.",
      },
      {
        model: claude,
        content: "Do not use any tools. Reply exactly CLAUDE_RETURN.",
      },
      {
        model: codex,
        content:
          "Do not use any tools. Which codeword did I share in the first user message? Answer with the codeword only.",
      },
      {
        model: glm,
        content:
          "Do not use any tools. Concatenate the original codeword and the marker I asked Claude to send immediately after the GLM turn. Insert a plus sign between them and omit spaces.",
      },
    ];
    let parent: string | null = null;
    for (const { model, content } of issued) {
      parent = await thread.send(content, parent, model);
      expect(parent).toBeTruthy();
    }
    const [answer] = parent
      ? await db
          .select({ content: chatMessages.content })
          .from(chatMessages)
          .where(eq(chatMessages.id, parent))
      : [];
    expect(answer?.content?.trim()).toContain("SAPPHIRE+CLAUDE_RETURN");
    const [fixture] = await db
      .select({ counter: fixtures.counter })
      .from(fixtures)
      .where(eq(fixtures.threadId, thread.threadId));
    // The first GLM turn requested a title change, then answered in its next step.
    expect(fixture?.counter).toBe(6);
    if (process.env["NATIVE_MIXED_RECORD"] === "1") {
      const checkpoints = await db
        .select()
        .from(nativeAgentSessions)
        .where(eq(nativeAgentSessions.threadId, thread.threadId));
      expect(checkpoints.map((row) => row.cli).toSorted()).toEqual([
        "claude",
        "codex",
      ]);
      expect(checkpoints.every((row) => row.status === "idle")).toBe(true);
    }
  },
  300_000,
);

it.skipIf(
  process.env["VIBE_FIXTURE_REPLAY_ONLY"] !== "1" &&
    process.env["NATIVE_AGY_RECORD"] !== "1",
)(
  "records or replays Antigravity continuing one ACP session",
  async () => {
    const thread = await createThread("native-agy-continuation");
    const model = ChatModelId.NATIVE_AGY_NEON;
    const first = await thread.send(
      "Remember the codeword NEONFROST. Do not use any tools. Reply exactly AGY_READY.",
      null,
      model,
    );
    expect(first).toBeTruthy();
    const second = await thread.send(
      "Do not use any tools. Reply exactly with the codeword I gave you on the first turn.",
      first,
      model,
    );
    const [answer] = second
      ? await db
          .select({ content: chatMessages.content })
          .from(chatMessages)
          .where(eq(chatMessages.id, second))
      : [];
    expect(answer?.content?.trim()).toContain("NEONFROST");
    const [fixture] = await db
      .select({ counter: fixtures.counter })
      .from(fixtures)
      .where(eq(fixtures.threadId, thread.threadId));
    expect(fixture?.counter).toBe(2);
    if (process.env["NATIVE_AGY_RECORD"] === "1") {
      const [checkpoint] = await db
        .select()
        .from(nativeAgentSessions)
        .where(eq(nativeAgentSessions.threadId, thread.threadId));
      expect(checkpoint?.status).toBe("idle");
      expect(checkpoint?.headMessageId).toBe(second);
    }
  },
  300_000,
);

it.skipIf(
  process.env["VIBE_FIXTURE_REPLAY_ONLY"] !== "1" &&
    process.env["NATIVE_CODEX_RECORD"] !== "1",
)(
  "records or replays Codex continuing one app-server thread",
  async () => {
    const thread = await createThread("native-codex-continuation");
    const model = ChatModelId.NATIVE_CODEX_SOL;
    const first = await thread.send(
      "Remember the codeword SOLUMBER. Do not use any tools. Reply exactly CODEX_READY.",
      null,
      model,
    );
    expect(first).toBeTruthy();
    const second = await thread.send(
      "Do not use any tools. Reply exactly with the codeword I gave you on the first turn.",
      first,
      model,
    );
    const [answer] = second
      ? await db
          .select({ content: chatMessages.content })
          .from(chatMessages)
          .where(eq(chatMessages.id, second))
      : [];
    expect(answer?.content?.trim()).toContain("SOLUMBER");
    const [fixture] = await db
      .select({ counter: fixtures.counter })
      .from(fixtures)
      .where(eq(fixtures.threadId, thread.threadId));
    expect(fixture?.counter).toBe(2);
    if (process.env["NATIVE_CODEX_RECORD"] === "1") {
      const [checkpoint] = await db
        .select()
        .from(nativeAgentSessions)
        .where(eq(nativeAgentSessions.threadId, thread.threadId));
      expect(checkpoint?.status).toBe("idle");
      expect(checkpoint?.headMessageId).toBe(second);
    }
  },
  300_000,
);

it("recorded native wire inputs preserve role history and send only the new prompt", () => {
  const directory = join(process.cwd(), "src/generated/ai-fixtures/http-cache");
  const capture = z.array(
    z.object({
      operation: z.string(),
      session: z.string(),
      prompt: z.string(),
      history: z.array(
        z.object({ role: z.enum(["user", "assistant"]), content: z.string() }),
      ),
    }),
  );
  function readCapture(prefix: string): z.infer<typeof capture> {
    return capture.parse(
      JSON.parse(
        readFileSync(join(directory, prefix, "input-capture.json"), "utf8"),
      ),
    );
  }
  const uninterrupted = readCapture("native-claude-continuation");
  expect(uninterrupted.map((turn) => turn.operation)).toEqual([
    "--session-id",
    "--resume",
    "--resume",
  ]);
  expect(new Set(uninterrupted.map((turn) => turn.session)).size).toBe(1);
  expect(
    uninterrupted.slice(1).every((turn) => turn.history.length === 0),
  ).toBe(true);
  expect(uninterrupted[1]?.prompt).toBe(
    "Do not use any tools. Reply exactly with the codeword I gave you on the first turn.",
  );
  expect(uninterrupted[2]?.prompt).toBe(
    "Do not use any tools. Reply exactly with the codeword followed by _THREE.",
  );

  const [first, resumed, codex] = readCapture("native-model-switch");
  expect(resumed?.operation).toBe("--resume");
  expect(resumed?.session).toBe(first?.session);
  expect(resumed?.prompt).toBe(
    "Do not use any tools. Reply exactly CLAUDE_RETURN.",
  );
  expect(resumed?.history).toEqual([
    {
      role: "user",
      content: "Do not use any tools. Reply exactly GLM_MIDDLE.",
    },
    { role: "assistant", content: "[Tool call execute-tool]" },
    { role: "user", content: "[Tool result execute-tool]" },
    { role: "assistant", content: "GLM_MIDDLE" },
  ]);
  expect(codex?.operation).toBe("thread/start");
  expect(codex?.history[0]?.content).toBe(first?.prompt);
  expect(codex?.history).toContainEqual({
    role: "assistant",
    content: "CLAUDE_RETURN",
  });

  const lastGlm = JSON.parse(
    readFileSync(
      join(
        directory,
        "native-model-switch",
        "0006-atlas-z-ai-glm-5-3-flash-req.json",
      ),
      "utf8",
    ),
  );
  const body = z
    .object({
      body: z.object({
        messages: z.array(z.object({ role: z.string(), content: z.json() })),
      }),
    })
    .parse(lastGlm);
  const apiHistory = body.body.messages.filter(
    (message) => message.role !== "system",
  );
  expect(JSON.stringify(apiHistory)).toContain("CLAUDE_START");
  expect(JSON.stringify(apiHistory)).toContain(
    "[Native agent tool claude:Write]",
  );
  expect(JSON.stringify(apiHistory)).toContain("CLAUDE_RETURN");

  for (const [prefix, operations] of [
    ["native-codex-continuation", ["thread/start", "thread/resume"]],
    ["native-agy-continuation", ["session/new", "session/resume"]],
  ] satisfies [string, string[]][]) {
    const turns = readCapture(prefix);
    expect(turns.map((turn) => turn.operation)).toEqual(operations);
    expect(turns[1]?.history).toEqual([]);
    expect(turns[1]?.prompt).toBe(
      "Do not use any tools. Reply exactly with the codeword I gave you on the first turn.",
    );
  }
});
