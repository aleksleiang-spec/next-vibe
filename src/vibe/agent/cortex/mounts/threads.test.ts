import { expect, it, mock } from "bun:test";

const select = mock(() => undefined);
void mock.module("next-vibe/database", () => ({ db: { select } }));

const userId = "c8d910af-b361-4b3d-9374-e894d0a17929";
const threadId = "eb3a8c4c-de39-4d30-baad-fa32f10d555e";

it("lists no children for thread files or malformed folder IDs", async () => {
  const { listThreadPath } = await import("./threads");
  for (const path of [
    `/threads/private/sample-thread-${threadId}.md`,
    `/threads/private/${threadId}.md`,
    "/threads/private/malformed-folder-id",
  ]) {
    expect(await listThreadPath(userId, path)).toEqual([]);
  }
  expect(select).not.toHaveBeenCalled();
});

it("renders the newest messages, states the cut and skips empty placeholders", async () => {
  const { renderThreadMessages } = await import("./threads");
  const { ChatMessageRole } = await import("../../chat/enum");
  const { ChatModelId } = await import("../../ai-stream/models");
  const at = (minute: number): Date =>
    new Date(`2026-12-06T20:${String(minute).padStart(2, "0")}:00.000Z`);
  const lines = renderThreadMessages(
    [
      {
        role: ChatMessageRole.USER,
        content: "Write the handover",
        model: null,
        metadata: {},
        createdAt: at(25),
      },
      // Placeholder between sequential tool calls: no content.
      {
        role: ChatMessageRole.ASSISTANT,
        content: null,
        model: ChatModelId.GLM_5_3_FLASH_UNCENSORED,
        metadata: {},
        createdAt: at(26),
      },
      {
        role: ChatMessageRole.ASSISTANT,
        content: "Handover written.",
        model: ChatModelId.GLM_5_3_FLASH_UNCENSORED,
        metadata: {},
        createdAt: at(27),
      },
      {
        role: ChatMessageRole.ERROR,
        content: "Generation was stopped. Partial response has been saved.",
        model: null,
        metadata: {},
        createdAt: at(28),
      },
    ],
    219,
  );
  expect(lines[0]).toContain("215 earlier messages not shown");
  expect(lines.filter((line) => line.includes("**Assistant**"))).toHaveLength(
    1,
  );
  expect(lines.join("\n")).toContain("20:27");
  expect(lines.at(-1)).toContain("*[Error]* (2026-12-06 20:28)");
  expect(renderThreadMessages([], 0)).toEqual([]);
});
