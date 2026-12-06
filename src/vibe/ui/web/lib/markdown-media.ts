/**
 * Literal `...` path segments (e.g. `![img](/uploads/...)`, prod `OyegpwNUFEzZN_QL`)
 * are prose placeholders written by models, never real asset paths.
 */
function hasPlaceholderEllipsisSegment(pathname: string): boolean {
  return pathname.split("/").some((segment) => segment === "...");
}

/**
 * Only render markdown media elements when `src` is a concrete URL or root path.
 * Bare relative placeholders (e.g. `BASE/foo.webp` or `url` written by a model)
 * resolve against the active chat route (`/en-GLOBAL/threads/incognito/url`),
 * always 404 with HTML, and produce broken-image icons plus resource-load error logs.
 */
export function isRenderableMarkdownMediaSrc(src: string): boolean {
  const trimmed = src.trim();
  if (!trimmed) {
    return false;
  }
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    const [pathname] = trimmed.split(/[?#]/, 1);
    return (
      trimmed.length > 1 &&
      Boolean(pathname) &&
      !hasPlaceholderEllipsisSegment(pathname)
    );
  }
  if (/^(?:blob:|data:(?:image|video)\/)/i.test(trimmed)) {
    return true;
  }
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      return (
        Boolean(parsed.hostname) &&
        !hasPlaceholderEllipsisSegment(parsed.pathname)
      );
    } catch {
      return false;
    }
  }
  return false;
}
