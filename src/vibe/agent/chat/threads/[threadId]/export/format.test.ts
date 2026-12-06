import { describe, expect, test } from "bun:test";
import { DefaultFolderId } from "next-vibe/core/execution-context";

import { ChatModelId } from "../../../../ai-stream/models";
import type { ChatMessage } from "../../../db";
import { ChatMessageRole } from "../../../enum";
import {
  buildThreadExport,
  fitThreadExport,
  isSecretKey,
  renderThreadExportMarkdown,
  resanitizeThreadExport,
  threadExportDocumentSchema,
  threadExportFileBaseName,
  type ThreadExportMarkdownLabels,
} from "./format";

const thread = {
  id: "550e8400-e29b-41d4-a716-446655440000",
  title: "Trip planning: Rome!",
  rootFolderId: DefaultFolderId.PRIVATE,
  folderId: null,
  createdAt: new Date("2026-12-01T10:00:00Z"),
  updatedAt: new Date("2026-12-01T10:05:00Z"),
  defaultModel: null,
  defaultSkill: null,
};

function message(
  overrides: Partial<ChatMessage> & Pick<ChatMessage, "id" | "role">,
): ChatMessage {
  return {
    threadId: thread.id,
    content: null,
    parentId: null,
    sequenceId: null,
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
    createdAt: new Date("2026-12-01T10:00:00Z"),
    updatedAt: new Date("2026-12-01T10:00:00Z"),
    ...overrides,
  };
}

const messages: ChatMessage[] = [
  message({
    id: "m2",
    role: ChatMessageRole.TOOL,
    isAI: true,
    createdAt: new Date("2026-12-01T10:01:00Z"),
    metadata: {
      toolCall: {
        toolCallId: "call_1",
        toolName: "web-search",
        args: { query: "rome hotels", apiKey: "sk-live-123" },
        result: { headers: { Authorization: "Bearer abc" }, hits: 3 },
        argsText: '{"query":"rome hotels"}',
      },
      promptTokens: 12,
    },
  }),
  message({
    id: "m1",
    role: ChatMessageRole.USER,
    content: "Find a hotel in Rome",
    metadata: {
      reasoningSignature: "opaque-provider-blob",
      voterIds: ["someone"],
      attachments: [
        {
          id: "a1",
          url: "data:image/png;base64,AAAA",
          filename: "map.png",
          mimeType: "image/png",
          size: 4,
          data: "AAAA",
        },
      ],
    },
  }),
  message({
    id: "m3",
    role: ChatMessageRole.ASSISTANT,
    isAI: true,
    model: ChatModelId.KIMI_K2,
    content: "x".repeat(50),
    createdAt: new Date("2026-12-01T10:02:00Z"),
  }),
];

const labels: ThreadExportMarkdownLabels = {
  untitled: "Untitled",
  threadId: "Thread ID",
  folder: "Folder",
  created: "Created",
  updated: "Updated",
  exported: "Exported",
  messages: "Messages",
  model: "Model",
  toolCall: "Tool call",
  arguments: "Input",
  result: "Result",
  error: "Error",
  roles: {
    [ChatMessageRole.USER]: "You",
    [ChatMessageRole.ASSISTANT]: "Assistant",
    [ChatMessageRole.SYSTEM]: "System",
    [ChatMessageRole.TOOL]: "Tool",
    [ChatMessageRole.ERROR]: "Error",
  },
  folderNames: {
    [DefaultFolderId.PRIVATE]: "Private",
    [DefaultFolderId.SHARED]: "Shared",
    [DefaultFolderId.PUBLIC]: "Public",
    [DefaultFolderId.INCOGNITO]: "Incognito",
    [DefaultFolderId.BACKGROUND]: "Background",
    [DefaultFolderId.REMOTE]: "Remote",
  },
};

describe("thread export", () => {
  const doc = buildThreadExport(thread, messages, {
    exportedAt: new Date("2026-12-04T00:00:00Z"),
  });
  const json = JSON.stringify(doc);

  test("orders messages by time and validates against its own schema", () => {
    expect(doc.messages.map((m) => m.id)).toEqual(["m1", "m2", "m3"]);
    expect(doc.messageCount).toBe(3);
    expect(threadExportDocumentSchema.safeParse(JSON.parse(json)).success).toBe(
      true,
    );
  });

  test("strips secrets, provider blobs, votes and inline data", () => {
    expect(json).not.toContain("sk-live-123");
    expect(json).not.toContain("Bearer abc");
    expect(json).not.toContain("opaque-provider-blob");
    expect(json).not.toContain("someone");
    expect(json).not.toContain("AAAA");
    expect(json).not.toContain("argsText");
    expect(json).toContain("[redacted]");
    // token counters are not secrets
    expect(doc.messages[1]?.metadata["promptTokens"]).toBe(12);
  });

  test("detects secret keys without catching token counters", () => {
    expect(isSecretKey("apiKey")).toBe(true);
    expect(isSecretKey("api_key")).toBe(true);
    expect(isSecretKey("Authorization")).toBe(true);
    expect(isSecretKey("smtpPassword")).toBe(true);
    expect(isSecretKey("promptTokens")).toBe(false);
    expect(isSecretKey("totalTokens")).toBe(false);
  });

  test("renders a readable Markdown transcript", () => {
    const md = renderThreadExportMarkdown(doc, labels);
    expect(md).toStartWith("# Trip planning: Rome!\n");
    expect(md).toContain("### You · 2026-12-01 10:00:00 UTC");
    expect(md).toContain("**Tool call:** `web-search`");
    expect(md).toContain(`### Assistant · Model: ${ChatModelId.KIMI_K2}`);
    expect(md).not.toContain("sk-live-123");
  });

  test("caps fields for support attachments and re-sanitizes client uploads", () => {
    const capped = buildThreadExport(thread, messages, { maxFieldChars: 10 });
    expect(capped.messages[2]?.content).toContain("[truncated 40 chars]");

    const tampered = {
      ...doc,
      messages: doc.messages.map((m) => ({
        ...m,
        metadata: { ...m.metadata, password: "hunter2" },
      })),
    };
    const clean = JSON.stringify(resanitizeThreadExport(tampered, {}));
    expect(clean).not.toContain("hunter2");
  });

  test("fits oversized exports by keeping the newest messages", () => {
    const many = buildThreadExport(
      thread,
      Array.from({ length: 30 }, (_, i) =>
        message({
          id: `n${String(i).padStart(2, "0")}`,
          role: ChatMessageRole.USER,
          content: `message ${i}`,
          createdAt: new Date(Date.UTC(2026, 11, 1, 10, i)),
        }),
      ),
    );
    const full = JSON.stringify(many);
    const fitted = fitThreadExport(many, full.length - 1);
    expect(fitted).not.toBeNull();
    const kept = threadExportDocumentSchema.parse(JSON.parse(fitted ?? "{}"));
    expect(kept.messageCount).toBe(10);
    expect(kept.messages.at(-1)?.id).toBe("n29");
    expect(fitThreadExport(many, 10)).toBeNull();
  });

  test("builds a safe file name", () => {
    expect(threadExportFileBaseName(doc)).toBe("thread-trip-planning-rome-550e8400");
  });
});
