import { describe, expect, it } from "bun:test";
import type { JSONValue } from "ai";

import { isValidToolResult, sortObjectKeys } from "./helpers";

/**
 * Prod report 2026-12-05: the global data export (user-export) downloaded
 * from a chat contained "[object Object]" instead of the data. The export's
 * `json` field is JSON text; the tool-result normalizer parsed every
 * JSON-looking string into an object before the result was stored, so the
 * download widget handed an object to `new Blob([content])`. Tool results now
 * keep their strings exactly as the tool returned them.
 */

/** A user export in the repository's shape, with nested jsonb everywhere. */
function buildExport(messageCount: number): string {
  const messages = Array.from({ length: messageCount }, (_, index) => ({
    id: `m-${index}`,
    content: `Message ${index} with "quotes" and {braces}`,
    metadata: {
      toolCall: {
        toolName: "generate_image",
        args: { input: { prompt: "p", aspectRatio: "9:16" } },
        result: { imageUrl: `https://example.com/${index}.webp` },
      },
      attachments: [{ id: `a-${index}`, size: 12 }],
    },
  }));
  return JSON.stringify(
    {
      exportedAt: "2026-12-05T00:00:00.000Z",
      userId: "u1",
      filesListComplete: true,
      account: [{ id: "u1", email: "u1@example.com" }],
      chatMessages: messages,
      memories: [
        {
          path: "/memories/a.md",
          frontmatter: { tags: ["x"], priority: 1 },
        },
      ],
      skills: [{ id: "s1", variants: [{ modelSelection: { id: "m" } }] }],
      creditTransactions: [{ id: "t1", metadata: { reason: { key: "k" } } }],
      files: [{ id: "f1", source: "studio", meta: { width: 1, height: 2 } }],
    },
    null,
    2,
  );
}

function isRecord(
  value: JSONValue,
): value is { readonly [key: string]: JSONValue | undefined } {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/** Every string anywhere in the value. */
function* strings(value: JSONValue): Generator<string> {
  if (typeof value === "string") {
    yield value;
  } else if (Array.isArray(value)) {
    for (const item of value) {
      yield* strings(item);
    }
  } else if (value !== null && typeof value === "object") {
    for (const item of Object.values(value)) {
      if (item !== undefined) {
        yield* strings(item);
      }
    }
  }
}

describe("tool result normalization keeps JSON text as text", () => {
  it("stores the export json field as the exact string the tool returned", () => {
    // ~7 MB, like the reporting user's export.
    const json = buildExport(14_000);
    expect(json.length).toBeGreaterThan(5_000_000);
    const output: JSONValue = {
      markdownFilename: "my-data.md",
      json,
      jsonFilename: "my-data.json",
      markdown: "# My data",
    };

    // The same steps processToolResult runs before storing the result.
    const cleaned = sortObjectKeys(JSON.parse(JSON.stringify(output)));
    expect(isValidToolResult(cleaned)).toBe(true);

    const record = isRecord(cleaned) ? cleaned : null;
    expect(record).not.toBeNull();
    const storedJson = record?.["json"];
    expect(typeof storedJson).toBe("string");
    expect(storedJson).toBe(json);
    expect(Object.keys(record ?? {})).toEqual([
      "json",
      "jsonFilename",
      "markdown",
      "markdownFilename",
    ]);

    // What the download widget writes: new Blob([value.json]).
    const downloaded = String(storedJson);
    expect(downloaded).not.toContain("[object Object]");
    const reparsed: JSONValue = JSON.parse(downloaded);
    for (const text of strings(reparsed)) {
      expect(text).not.toContain("[object Object]");
    }
  });
});
