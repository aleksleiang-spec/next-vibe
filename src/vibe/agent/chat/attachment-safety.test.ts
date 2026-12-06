import { describe, expect, test } from "bun:test";

import {
  inlineAttachmentMimeType,
  safeAttachmentUrl,
  withoutAttachmentBytes,
} from "./attachment-safety";

describe("inlineAttachmentMimeType", () => {
  test("keeps raster images, audio and video", () => {
    expect(inlineAttachmentMimeType("image/png")).toBe("image/png");
    expect(inlineAttachmentMimeType("IMAGE/JPEG")).toBe("image/jpeg");
    expect(inlineAttachmentMimeType("audio/webm;codecs=opus")).toBe(
      "audio/webm",
    );
    expect(inlineAttachmentMimeType("video/mp4")).toBe("video/mp4");
  });

  test("downgrades types that run script from a same-origin blob", () => {
    for (const type of [
      "image/svg+xml",
      "image/svg+xml; charset=utf-8",
      "text/html",
      "application/xhtml+xml",
      "text/xml",
      "text/xsl",
      "application/pdf",
      "",
      "image/png\ntext/html",
    ]) {
      expect(inlineAttachmentMimeType(type)).toBe("application/octet-stream");
    }
  });
});

describe("withoutAttachmentBytes", () => {
  test("drops inline bytes and unknown keys from posted attachments", () => {
    const stored = withoutAttachmentBytes({
      isQueued: true,
      attachments: [
        {
          id: "a1",
          url: "",
          filename: "x.svg",
          mimeType: "image/svg+xml",
          size: 10,
          data: "PHN2Zz48L3N2Zz4=",
        },
      ],
    });
    expect(stored).toEqual({
      isQueued: true,
      attachments: [
        {
          id: "a1",
          url: "",
          filename: "x.svg",
          mimeType: "image/svg+xml",
          size: 10,
        },
      ],
    });
  });

  test("leaves metadata without attachments untouched", () => {
    expect(withoutAttachmentBytes(undefined)).toEqual({});
    expect(withoutAttachmentBytes({ isQueued: true })).toEqual({
      isQueued: true,
    });
  });

  test("clears unsafe URL schemes while keeping storage paths and https URLs", () => {
    const stored = withoutAttachmentBytes({
      attachments: [
        {
          id: "a1",
          url: "javascript:alert(1)",
          filename: "a.png",
          mimeType: "image/png",
          size: 10,
        },
        {
          id: "a2",
          url: "data:text/html,<script>alert(1)</script>",
          filename: "b.html",
          mimeType: "text/html",
          size: 10,
        },
        {
          id: "a3",
          url: "blob:https://unbottled.ai/1234",
          filename: "c.png",
          mimeType: "image/png",
          size: 10,
        },
        {
          id: "a4",
          url: "/api/en-US/vibe/agent/chat/threads/files/t1/f1.png",
          filename: "d.png",
          mimeType: "image/png",
          size: 10,
        },
        {
          id: "a5",
          url: "https://cdn.example.com/e.png",
          filename: "e.png",
          mimeType: "image/png",
          size: 10,
        },
      ],
    });
    expect(stored.attachments?.map((a) => a.url)).toEqual([
      "",
      "",
      "",
      "/api/en-US/vibe/agent/chat/threads/files/t1/f1.png",
      "https://cdn.example.com/e.png",
    ]);
  });
});

describe("safeAttachmentUrl", () => {
  test("rejects javascript:, data:, file:, and protocol-relative URLs", () => {
    for (const url of [
      "javascript:alert(1)",
      "  JAVASCRIPT:alert(1)",
      "data:image/svg+xml;base64,PHN2Zz48L3N2Zz4=",
      "data:text/html,hi",
      "vbscript:msgbox(1)",
      "file:///etc/passwd",
      "//evil.example/x.png",
      "/\\evil.example/x.png",
      "",
      "   ",
    ]) {
      expect(safeAttachmentUrl(url)).toBeNull();
      expect(safeAttachmentUrl(url, { allowBlob: true })).toBeNull();
    }
  });

  test("allows blob: URLs only when allowBlob is set (client optimistic previews)", () => {
    const blobUrl = "blob:https://unbottled.ai/abc";
    expect(safeAttachmentUrl(blobUrl)).toBeNull();
    expect(safeAttachmentUrl(blobUrl, { allowBlob: true })).toBe(blobUrl);
  });
});
