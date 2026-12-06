/** A read starts at a one-based line number and optionally limits the count. */
export interface ReadLineRange {
  startLine?: number;
  maxLines?: number;
}

export function readLineRange(
  content: string,
  { startLine = 1, maxLines }: ReadLineRange,
): { content: string; truncated: boolean } {
  if (startLine === 1 && maxLines === undefined) {
    return { content, truncated: false };
  }
  const lines = content.split("\n");
  const first = startLine - 1;
  const end = maxLines === undefined ? lines.length : first + maxLines;
  return {
    content: lines.slice(first, end).join("\n"),
    truncated: first > 0 || end < lines.length,
  };
}
