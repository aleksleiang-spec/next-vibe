import { describe, expect, it } from "bun:test";
import {
  isContentLengthTooLarge,
  MAX_REQUEST_BODY_BYTES,
  MAX_UPLOAD_BYTES,
} from "next-vibe/core/route/body-limit";

import type { ChatMessage } from "../../../chat/db";
import { ChatMessageRole } from "../../../chat/enum";
import { ChatModelId } from "../../models";
import {
  fitIncognitoMessageHistoryToBodyLimit,
  getStreamBodyLimitFailure,
  selectIncognitoBranchHistory,
} from "./upload-limit";

const MB = 1024 * 1024;

describe("stream upload size guard", () => {
  it("lets normal attachments through", () => {
    expect(
      getStreamBodyLimitFailure(
        { attachments: [{ size: 5 * MB }, { size: 10 * MB }] },
        "en-GLOBAL",
      ),
    ).toBeNull();
    expect(
      getStreamBodyLimitFailure({ attachments: null }, "en-GLOBAL"),
    ).toBeNull();
    expect(
      getStreamBodyLimitFailure(
        { attachments: [{ size: MAX_UPLOAD_BYTES }] },
        "en-GLOBAL",
      ),
    ).toBeNull();
  });

  // Prod 2026-11-18: a 47 MB multipart body was truncated by the proxy and
  // surfaced as "rootFolderId: Invalid option ..." validation noise.
  it("blocks a 47 MB upload with a clear message", () => {
    const failure = getStreamBodyLimitFailure(
      { attachments: [{ size: 47_489_432 }] },
      "en-GLOBAL",
    );
    expect(failure?.message).toContain("45.3 MB");
    expect(failure?.message).toContain("29.5 MB");
    expect(failure?.message).not.toContain("rootFolderId");
  });

  it("uses the actual total file limit in the draft refusal copy", () => {
    const failure = getStreamBodyLimitFailure(
      { attachments: [{ size: 20 * MB }, { size: 10 * MB }] },
      "de-DE",
    );
    expect(failure?.uploadBytes).toBe(30 * MB);
    expect(failure?.message).toContain("29,5 MB");
  });

  it("shows a refused total just past the cap as larger than the cap", () => {
    const failure = getStreamBodyLimitFailure(
      { attachments: [{ size: MAX_UPLOAD_BYTES + 1 }] },
      "en-GLOBAL",
    );
    expect(failure?.message).toContain("29.6 MB");
    expect(failure?.message).toContain("29.5 MB");
  });

  it("sums attachments and the audio input", () => {
    expect(
      getStreamBodyLimitFailure(
        {
          attachments: [{ size: 20 * MB }],
          audioInput: { file: { size: 15 * MB } },
        },
        "en-GLOBAL",
      ),
    ).not.toBeNull();
    expect(
      getStreamBodyLimitFailure({ audioInput: { file: null } }, "en-GLOBAL"),
    ).toBeNull();
  });

  const historyMessage: ChatMessage = {
    id: "history-fixture",
    threadId: "incognito-fixture",
    role: ChatMessageRole.USER,
    content: "",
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
    createdAt: new Date(0),
    updatedAt: new Date(0),
  };

  it("blocks a JSON-only incognito send with a large saved transcript", () => {
    const failure = getStreamBodyLimitFailure(
      { messageHistory: [{ ...historyMessage, content: "a".repeat(38 * MB) }] },
      "en-GLOBAL",
    );
    expect(failure?.historyBytes).toBeGreaterThan(38 * MB);
    expect(failure?.uploadBytes).toBe(0);
    expect(failure?.message).toContain("start a new chat");
    expect(failure?.historySizeDetail).toEqual({
      largestMessageBytes: expect.any(Number),
      largestMessageRole: ChatMessageRole.USER,
      inlineAttachmentBytes: 0,
      inlineAttachmentCount: 0,
    });
  });

  it("counts UTF-8 history alongside a new multipart attachment", () => {
    const failure = getStreamBodyLimitFailure(
      {
        attachments: [{ size: MAX_UPLOAD_BYTES - 2_000 }],
        messageHistory: [
          {
            ...historyMessage,
            content: "é".repeat(1_000),
            metadata: {
              attachments: [
                {
                  id: "inline-image",
                  filename: "image.png",
                  url: "",
                  mimeType: "image/png",
                  size: 3,
                  data: "aW1n",
                },
              ],
            },
          },
        ],
      },
      "en-GLOBAL",
    );
    expect(failure?.historyBytes).toBeGreaterThan(2_000);
    expect(failure?.message).toContain("remove an attachment");
    expect(failure?.historySizeDetail).toMatchObject({
      inlineAttachmentBytes: 4,
      inlineAttachmentCount: 1,
    });
  });

  it("detects oversized Content-Length on the server side", () => {
    expect(isContentLengthTooLarge(null)).toBe(false);
    expect(isContentLengthTooLarge("garbage")).toBe(false);
    expect(isContentLengthTooLarge(String(MAX_REQUEST_BODY_BYTES))).toBe(false);
    expect(isContentLengthTooLarge("47489432")).toBe(true);
    expect(isContentLengthTooLarge("138159436")).toBe(true);
  });

  it("selects only the active incognito branch from the last successful compaction and drops local error bubbles", () => {
    const m1: ChatMessage = { ...historyMessage, id: "m1", parentId: null };
    const compactOk: ChatMessage = {
      ...historyMessage,
      id: "compact-ok",
      parentId: "m1",
      role: ChatMessageRole.ASSISTANT,
      metadata: { isCompacting: true },
    };
    const sideBranch: ChatMessage = {
      ...historyMessage,
      id: "side",
      parentId: "compact-ok",
      content: "abandoned branch with huge attachment",
    };
    const m2: ChatMessage = {
      ...historyMessage,
      id: "m2",
      parentId: "compact-ok",
      content: "active turn",
    };
    const errBubble: ChatMessage = {
      ...historyMessage,
      id: "err",
      parentId: "m2",
      role: ChatMessageRole.ERROR,
      metadata: { isLocalOnly: true },
    };
    const compactFailed: ChatMessage = {
      ...historyMessage,
      id: "compact-failed",
      parentId: "err",
      role: ChatMessageRole.ASSISTANT,
      metadata: { isCompacting: true, compactingFailed: true },
    };
    const m3: ChatMessage = {
      ...historyMessage,
      id: "m3",
      parentId: "compact-failed",
      role: ChatMessageRole.ASSISTANT,
    };

    const selected = selectIncognitoBranchHistory(
      [m1, compactOk, sideBranch, m2, errBubble, compactFailed, m3],
      "m3",
    );
    expect(selected.map((msg) => msg.id)).toEqual([
      "compact-ok",
      "m2",
      "compact-failed",
      "m3",
    ]);
  });

  it("strips older inline incognito attachment data to fit the body limit without mutating stored messages", () => {
    const cachedDescMsg: ChatMessage = {
      ...historyMessage,
      id: "msg-cached-desc",
      metadata: {
        variants: [
          {
            modality: "text",
            content: "Cached description of the attached file.",
            modelId: ChatModelId.GEMINI_4_CARBON,
            createdAt: "2026-12-06T18:50:00Z",
          },
        ],
        attachments: [
          {
            id: "att-1",
            filename: "large.pdf",
            url: "",
            mimeType: "application/pdf",
            size: 4 * MB,
            data: "A".repeat(6 * MB),
          },
        ],
      },
    };
    const rawOnlyMsg: ChatMessage = {
      ...historyMessage,
      id: "msg-raw-only",
      metadata: {
        attachments: [
          {
            id: "att-2",
            filename: "huge.png",
            url: "",
            mimeType: "image/png",
            size: 24 * MB,
            data: "B".repeat(31 * MB),
          },
        ],
      },
    };
    const recentMsg: ChatMessage = {
      ...historyMessage,
      id: "msg-recent",
      metadata: {
        attachments: [
          {
            id: "att-3",
            filename: "thumb.png",
            url: "",
            mimeType: "image/png",
            size: 500,
            data: "C".repeat(1_000),
          },
        ],
      },
    };

    const fitted = fitIncognitoMessageHistoryToBodyLimit({
      content: "continue",
      messageHistory: [rawOnlyMsg, cachedDescMsg, recentMsg],
    });

    expect(fitted.trimmedInlineAttachments).toBe(2);
    expect(fitted.trimmedBytes).toBeGreaterThan(36 * MB);
    expect(
      getStreamBodyLimitFailure(
        { content: "continue", messageHistory: fitted.messageHistory },
        "en-GLOBAL",
      ),
    ).toBeNull();
    // Recent small attachment stays intact; original stored messages are never mutated.
    expect(
      fitted.messageHistory[2]?.metadata?.attachments?.[0]?.data,
    ).toBe("C".repeat(1_000));
    expect(
      fitted.messageHistory[0]?.metadata?.attachments?.[0]?.data,
    ).toBeUndefined();
    expect(
      fitted.messageHistory[0]?.metadata?.attachments?.[0]?.filename,
    ).toBe("huge.png");
    expect(rawOnlyMsg.metadata?.attachments?.[0]?.data).toBe("B".repeat(31 * MB));
    expect(cachedDescMsg.metadata?.attachments?.[0]?.data).toBe("A".repeat(6 * MB));
  });

  it("prefers stripping attachments that already have a cached text variant before stripping newer raw attachments", () => {
    const rawMsg: ChatMessage = {
      ...historyMessage,
      id: "raw-msg",
      metadata: {
        attachments: [
          {
            id: "att-raw",
            filename: "photo.png",
            url: "",
            mimeType: "image/png",
            size: 10 * MB,
            data: "R".repeat(20 * MB),
          },
        ],
      },
    };
    const describedMsg: ChatMessage = {
      ...historyMessage,
      id: "described-msg",
      metadata: {
        variants: [
          {
            modality: "text",
            content: "Already bridged",
            modelId: ChatModelId.GEMINI_4_CARBON,
            createdAt: "2026-12-06T18:50:00Z",
          },
        ],
        attachments: [
          {
            id: "att-described",
            filename: "doc.pdf",
            url: "",
            mimeType: "application/pdf",
            size: 10 * MB,
            data: "D".repeat(15 * MB),
          },
        ],
      },
    };

    const fitted = fitIncognitoMessageHistoryToBodyLimit({
      content: "next question",
      messageHistory: [rawMsg, describedMsg],
    });

    expect(fitted.trimmedInlineAttachments).toBe(1);
    expect(
      fitted.messageHistory[0]?.metadata?.attachments?.[0]?.data,
    ).toBe("R".repeat(20 * MB));
    expect(
      fitted.messageHistory[1]?.metadata?.attachments?.[0]?.data,
    ).toBeUndefined();
  });

  it("does not trim history when the current new attachment already exceeds the upload limit", () => {
    const oldMsg: ChatMessage = {
      ...historyMessage,
      id: "old-msg",
      metadata: {
        attachments: [
          {
            id: "att-old",
            filename: "old.png",
            url: "",
            mimeType: "image/png",
            size: 1 * MB,
            data: "O".repeat(2 * MB),
          },
        ],
      },
    };

    const fitted = fitIncognitoMessageHistoryToBodyLimit({
      attachments: [{ size: MAX_UPLOAD_BYTES + 1 }],
      messageHistory: [oldMsg],
    });
    expect(fitted.trimmedInlineAttachments).toBe(0);
    expect(
      fitted.messageHistory[0]?.metadata?.attachments?.[0]?.data,
    ).toBe("O".repeat(2 * MB));
  });
});
