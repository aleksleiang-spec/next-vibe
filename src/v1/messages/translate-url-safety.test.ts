import { describe, expect, it } from "bun:test";

import { convertAnthropicMessages } from "./translate";

describe("convertAnthropicMessages URL scheme validation", () => {
  it("drops non-http document and tool image URLs while keeping https URLs", () => {
    const converted = convertAnthropicMessages({
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: "read" },
            {
              type: "document",
              source: { type: "url", url: "file:///etc/hosts" },
            },
            {
              type: "document",
              source: { type: "url", url: "https://example.com/a.pdf" },
            },
          ],
        },
        {
          role: "assistant",
          content: [{ type: "tool_use", id: "t1", name: "Look", input: {} }],
        },
        {
          role: "user",
          content: [
            {
              type: "tool_result",
              tool_use_id: "t1",
              content: [
                {
                  type: "image",
                  source: { type: "url", url: "file:///etc/hosts" },
                },
                {
                  type: "image",
                  source: { type: "url", url: "https://example.com/img.png" },
                },
              ],
            },
          ],
        },
      ],
    });
    expect(converted.ok).toBe(true);
    if (converted.ok) {
      const serialized = JSON.stringify(converted.messages);
      expect(serialized).not.toContain("file://");
      expect(serialized).toContain("https://example.com/a.pdf");
      expect(serialized).toContain("https://example.com/img.png");
    }
  });
});
