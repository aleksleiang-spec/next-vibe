import { describe, expect, it } from "bun:test";
import http from "node:http";

import {
  buildEmbeddingQuery,
  MAX_EMBEDDING_QUERY_ENCODED_BYTES,
} from "./build-embedding-query";

describe("buildEmbeddingQuery", () => {
  it("preserves short ASCII conversations and draft in chronological order", () => {
    const query = buildEmbeddingQuery(
      [
        { role: "system", content: "ignored" },
        { role: "user", content: "Hello" },
        { role: "assistant", content: "Hi there" },
      ],
      "  Next question  ",
    );
    expect(query).toBe("User: Hello\nAssistant: Hi there\nUser: Next question");
  });

  it("caps URL-encoded byte length for 8 long Unicode turns plus draft while keeping newest turns", () => {
    const messages = Array.from({ length: 10 }, (_, index) => ({
      role: index % 2 === 0 ? "user" : "assistant",
      content: `msg-${index} ` + "éàü日本語🚀".repeat(120),
    }));
    const draft = "draft-latest " + "नमस्ते😀".repeat(120);
    const query = buildEmbeddingQuery(messages, draft);

    expect(encodeURIComponent(query).length).toBeLessThanOrEqual(
      MAX_EMBEDDING_QUERY_ENCODED_BYTES,
    );
    expect(query).toContain("draft-latest");
    // Must not split UTF-16 surrogate pairs
    expect(() => encodeURIComponent(query)).not.toThrow();
  });

  it("fits within Node's 16 KiB HTTP header limit alongside realistic headers", async () => {
    const messages = Array.from({ length: 8 }, (_, index) => ({
      role: index % 2 === 0 ? "user" : "assistant",
      content: "Ümläut & 日本語 text with spaces / punctuation: ".repeat(20),
    }));
    const query = buildEmbeddingQuery(messages, "🚀 ".repeat(300));
    const params = new URLSearchParams({
      rootFolderId: "private",
      userMessage: query,
      threadId: "123e4567-e89b-12d3-a456-426614174000",
    });

    const server = http.createServer({ maxHeaderSize: 16_384 }, (_req, res) => {
      res.writeHead(200, { "content-type": "application/json" });
      res.end('{"ok":true}');
    });

    try {
      await new Promise<void>((resolve) => {
        server.listen(0, "127.0.0.1", () => resolve());
      });
      const address = server.address();
      expect(address).not.toBeNull();
      expect(typeof address).toBe("object");
      if (!address || typeof address === "string") {
        return;
      }
      const status = await new Promise<number>((resolve, reject) => {
        const req = http.request(
          {
            host: "127.0.0.1",
            port: address.port,
            path: `/api/en-GLOBAL/vibe/agent/ai-stream/system-prompt/debug?${params.toString()}`,
            method: "GET",
            headers: {
              cookie: `session=${"a".repeat(2_500)}; lead=${"b".repeat(500)}`,
              "user-agent":
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
            },
          },
          (res) => {
            res.resume();
            resolve(res.statusCode ?? 0);
          },
        );
        req.on("error", reject);
        req.end();
      });
      expect(status).toBe(200);
    } finally {
      await new Promise<void>((resolve) => {
        server.close(() => resolve());
      });
    }
  });
});
