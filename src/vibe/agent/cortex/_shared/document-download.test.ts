import { describe, expect, it } from "bun:test";

import {
  cortexAttachmentDisposition,
  cortexDocumentFilename,
  cortexDocumentMimeType,
  cortexDownloadUrl,
} from "./document-download";

describe("Cortex document download", () => {
  it("serves an HTML document as HTML with its own name", () => {
    const path = "/documents/serie-nur-zuschauen.html";
    expect(cortexDocumentMimeType(path)).toBe("text/html; charset=utf-8");
    expect(cortexDocumentFilename(path)).toBe("serie-nur-zuschauen.html");
  });

  it("falls back to plain text and a .md name", () => {
    expect(cortexDocumentMimeType("/documents/notes/README")).toBe(
      "text/plain; charset=utf-8",
    );
    expect(cortexDocumentFilename("/memories/3")).toBe("3.md");
    expect(cortexDocumentMimeType("/documents/a.MD")).toBe(
      "text/markdown; charset=utf-8",
    );
  });

  it("builds one stable, encoded link", () => {
    expect(
      cortexDownloadUrl(
        "https://unbottled.ai/",
        "de-DE",
        "/documents/Übersicht 1.html",
      ),
    ).toBe(
      "https://unbottled.ai/api/de-DE/vibe/agent/cortex/read?path=%2Fdocuments%2F%C3%9Cbersicht+1.html&download=true",
    );
  });

  it("keeps headers ASCII and the real name in filename*", () => {
    const header = cortexAttachmentDisposition("Übersicht.html");
    expect(header).toBe(
      "attachment; filename=\"_bersicht.html\"; filename*=UTF-8''%C3%9Cbersicht.html",
    );
    expect(() => new Headers({ "Content-Disposition": header })).not.toThrow();
    expect(cortexDocumentFilename('/documents/a"b.html')).toBe("a_b.html");
  });
});
