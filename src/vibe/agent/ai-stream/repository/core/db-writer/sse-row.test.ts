import { describe, expect, it } from "bun:test";
import { applyPartialToCache } from "next-vibe/unified-ui/hooks/cache-merger";

import { ChatMessageRole } from "../../../../chat/enum";
import { buildSseMessageRow } from "./sse-row";

describe("buildSseMessageRow attachment projection", () => {
  const threadId = "11111111-1111-4111-8111-111111111111";
  const messageId = "22222222-2222-4222-8222-222222222222";
  const compactingId = "33333333-3333-4333-8333-333333333333";

  it("strips inline base64 data from attachments before WS serialization", () => {
    const inlinePdf = "A".repeat(256_000);
    const row = buildSseMessageRow({
      id: messageId,
      threadId,
      role: ChatMessageRole.USER,
      content: "Summarize this PDF",
      parentId: compactingId,
      metadata: {
        isUploadingAttachments: true,
        attachments: [
          {
            id: "att-1",
            url: "/api/en-US/vibe/agent/chat/threads/files/t/doc.pdf",
            filename: "doc.pdf",
            mimeType: "application/pdf",
            size: 16_800_000,
            data: inlinePdf,
          },
        ],
      },
    });

    expect(row.metadata.isUploadingAttachments).toBe(true);
    expect(row.metadata.attachments).toEqual([
      {
        id: "att-1",
        url: "/api/en-US/vibe/agent/chat/threads/files/t/doc.pdf",
        filename: "doc.pdf",
        mimeType: "application/pdf",
        size: 16_800_000,
      },
    ]);
    expect(JSON.stringify(row).length).toBeLessThan(2_000);
  });

  it("keeps metadata unchanged by reference when attachments carry no inline data", () => {
    const metadata = {
      attachments: [
        {
          id: "att-1",
          url: "/api/en-US/vibe/agent/chat/threads/files/t/doc.pdf",
          filename: "doc.pdf",
          mimeType: "application/pdf",
          size: 1_024,
        },
      ],
    };
    const row = buildSseMessageRow({
      id: messageId,
      threadId,
      role: ChatMessageRole.USER,
      metadata,
    });

    expect(row.metadata).toBe(metadata);
  });

  it("preserves attachment URLs and local incognito bytes across both WS delivery orders", () => {
    const storedUrl = "/api/en-US/vibe/agent/chat/threads/files/t/doc.pdf";
    const reparentRow = buildSseMessageRow({
      id: messageId,
      threadId,
      role: ChatMessageRole.USER,
      content: "Summarize",
      parentId: compactingId,
      metadata: {
        attachments: [
          {
            id: "att-1",
            url: storedUrl,
            filename: "doc.pdf",
            mimeType: "application/pdf",
            size: 4096,
            data: "BASE64_SHOULD_NOT_CROSS_WS",
          },
        ],
      },
    });

    // Order A: local incognito/optimistic message already has inline bytes;
    // reparent upsert updates parentId and storedUrl without wiping local data.
    const existingCache = {
      messages: [
        {
          id: messageId,
          parentId: null,
          metadata: {
            attachments: [
              {
                id: "att-1",
                url: "",
                filename: "doc.pdf",
                mimeType: "application/pdf",
                size: 4096,
                data: "LOCAL_CLIENT_DATA",
              },
            ],
          },
        },
      ],
    };
    const mergedOrderA = applyPartialToCache(
      existingCache,
      {
        messages: [
          {
            id: reparentRow.id,
            parentId: reparentRow.parentId,
            metadata: {
              attachments: reparentRow.metadata.attachments,
            },
          },
        ],
      },
      true,
    );
    expect(mergedOrderA).toEqual({
      messages: [
        {
          id: messageId,
          parentId: compactingId,
          metadata: {
            attachments: [
              {
                id: "att-1",
                url: storedUrl,
                filename: "doc.pdf",
                mimeType: "application/pdf",
                size: 4096,
                data: "LOCAL_CLIENT_DATA",
              },
            ],
          },
        },
      ],
    });

    // Order B: files-uploaded already landed with permanent URL; reparent
    // upsert updates parentId and keeps the byte-free attachment intact.
    const postUploadCache = {
      messages: [
        {
          id: messageId,
          parentId: null,
          metadata: {
            isUploadingAttachments: false,
            attachments: [
              {
                id: "att-1",
                url: storedUrl,
                filename: "doc.pdf",
                mimeType: "application/pdf",
                size: 4096,
              },
            ],
          },
        },
      ],
    };
    const mergedOrderB = applyPartialToCache(
      postUploadCache,
      {
        messages: [
          {
            id: reparentRow.id,
            parentId: reparentRow.parentId,
            metadata: {
              attachments: reparentRow.metadata.attachments,
            },
          },
        ],
      },
      true,
    );
    expect(mergedOrderB).toEqual({
      messages: [
        {
          id: messageId,
          parentId: compactingId,
          metadata: {
            isUploadingAttachments: false,
            attachments: [
              {
                id: "att-1",
                url: storedUrl,
                filename: "doc.pdf",
                mimeType: "application/pdf",
                size: 4096,
              },
            ],
          },
        },
      ],
    });
  });
});
