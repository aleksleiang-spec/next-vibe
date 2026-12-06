import { describe, expect, it } from "bun:test";

import { canRetryAttachmentImageUrl } from "./file-attachments";

describe("canRetryAttachmentImageUrl", () => {
  it("allows retrying root-relative and HTTP(S) attachment image URLs", () => {
    expect(
      canRetryAttachmentImageUrl(
        "/api/en-GLOBAL/vibe/agent/chat/threads/files/thread-1/image.png",
      ),
    ).toBe(true);
    expect(
      canRetryAttachmentImageUrl("https://unbottled.ai/files/image.png"),
    ).toBe(true);
    expect(
      canRetryAttachmentImageUrl("http://localhost:3000/files/image.png"),
    ).toBe(true);
  });

  it("skips retries for local blob/data URLs and empty values", () => {
    expect(
      canRetryAttachmentImageUrl("blob:https://unbottled.ai/1234-5678"),
    ).toBe(false);
    expect(canRetryAttachmentImageUrl("data:image/png;base64,abc")).toBe(false);
    expect(canRetryAttachmentImageUrl("")).toBe(false);
    expect(canRetryAttachmentImageUrl(null)).toBe(false);
  });
});
