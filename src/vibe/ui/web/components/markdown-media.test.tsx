import { describe, expect, it } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";

import { isRenderableMarkdownMediaSrc } from "../lib/markdown-media";
import { Markdown } from "./markdown";

describe("Markdown media", () => {
  it("renders a video link written as an image as playable video", () => {
    const html = renderToStaticMarkup(
      <Markdown content="![Recorded clip](/api/chat/files/example/clip.mp4?download=0)" />,
    );
    expect(html).toContain("<video");
    expect(html).toContain('controls=""');
    expect(html).toContain('src="/api/chat/files/example/clip.mp4?download=0"');
    expect(html).not.toContain("<img");
  });

  it("keeps image URLs with a video extension in their query as images", () => {
    const html = renderToStaticMarkup(
      <Markdown content="![Thumbnail](/images/thumbnail.png?for=clip.mp4)" />,
    );
    expect(html).toContain("<img");
    expect(html).not.toContain("<video");
  });

  it("renders relative and ellipsis placeholder image paths as text instead of broken img requests", () => {
    expect(isRenderableMarkdownMediaSrc("BASE/abc123.webp")).toBe(false);
    expect(isRenderableMarkdownMediaSrc("url")).toBe(false);
    expect(isRenderableMarkdownMediaSrc("./local.png")).toBe(false);
    expect(isRenderableMarkdownMediaSrc("//example.com/x.png")).toBe(false);
    expect(isRenderableMarkdownMediaSrc("/uploads/...")).toBe(false);
    expect(isRenderableMarkdownMediaSrc("/uploads/.../file.png")).toBe(false);
    expect(
      isRenderableMarkdownMediaSrc("https://example.com/uploads/..."),
    ).toBe(false);
    expect(isRenderableMarkdownMediaSrc("/api/chat/files/a/b.webp")).toBe(true);
    expect(
      isRenderableMarkdownMediaSrc("/api/chat/files/a/photo...v2.png"),
    ).toBe(true);
    expect(isRenderableMarkdownMediaSrc("https://cdn.example.com/a.webp")).toBe(
      true,
    );
    expect(isRenderableMarkdownMediaSrc("data:image/png;base64,AAAA")).toBe(
      true,
    );

    const html = renderToStaticMarkup(
      <Markdown content="![Generated scene](BASE/4b17f6cf-2c87-4231-94c6-0a9fd90e1c9d.webp)" />,
    );
    expect(html).not.toContain("<img");
    expect(html).toContain("Generated scene");
  });

  it("routes thinking-block markdown images through MarkdownImage so placeholders never render raw img tags", () => {
    const html = renderToStaticMarkup(
      <Markdown
        content={
          "<think>\n![Draft](url)\n\n![Hallucinated](/uploads/...)\n</think>\nFinal answer"
        }
        messageId="msg-1"
        collapseState={{
          isCollapsed: () => false,
          toggleCollapse: () => undefined,
        }}
      />,
    );
    expect(html).not.toContain("<img");
    expect(html).toContain("Draft");
    expect(html).toContain("Hallucinated");
    expect(html).toContain("Final answer");
  });
});
