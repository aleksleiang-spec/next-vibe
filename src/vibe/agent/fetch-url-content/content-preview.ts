interface TruncateResult {
  content: string;
  truncated: boolean;
  truncatedNote?: string;
}

/** Maximum chars to return. Middle section is shown when truncated. */
const MAX_CHARS = 12_000;

/** A UTF-16 cut can split an emoji. PostgreSQL rejects the lone surrogate. */
function previewSlice(text: string, start: number, length: number): string {
  return text.slice(start, start + length).toWellFormed();
}

/**
 * Filter content paragraphs by regex query, returning top matches up to MAX_CHARS.
 */
function filterByQuery(content: string, query: string): TruncateResult {
  const paragraphs = content.split(/\n\n+/).filter(Boolean);

  let regex: RegExp;
  try {
    regex = new RegExp(query, "i");
  } catch {
    // Invalid regex - fall back to literal substring
    regex = new RegExp(query.replaceAll(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
  }

  // Score paragraphs by number of regex matches
  const scored = paragraphs
    .map((p) => {
      const matches = p.match(
        new RegExp(regex.source, `g${regex.flags.replace("g", "")}`),
      );
      return { p, score: matches?.length ?? 0 };
    })
    .filter(({ score }) => score > 0)
    .toSorted((a, b) => b.score - a.score);

  if (scored.length === 0) {
    const preview = truncateFetchUrlContent(content);
    return {
      ...preview,
      truncatedNote: preview.truncatedNote
        ? `No sections matched query "${query}". ${preview.truncatedNote}`
        : `No sections matched query "${query}". Returning full content.`,
    };
  }

  // Collect top paragraphs up to MAX_CHARS
  let result = "";
  let sections = 0;
  for (const { p } of scored) {
    const separator = result ? "\n\n" : "";
    const remaining = MAX_CHARS - result.length - separator.length;
    if (remaining <= 0) {
      break;
    }
    if (p.length > remaining) {
      if (!result) {
        const match = p.search(regex);
        const start = Math.min(
          Math.max(0, match - Math.floor(remaining / 2)),
          p.length - remaining,
        );
        result = previewSlice(p, start, remaining);
        sections++;
      }
      break;
    }
    result += separator + p;
    sections++;
  }

  const truncated = result.length < content.length;
  return {
    content: result,
    truncated,
    truncatedNote: truncated
      ? `Showing ${sections} matching sections (${result.length} of ${content.length} chars). Use a more specific query to narrow further.`
      : undefined,
  };
}

/**
 * Middle-anchor truncation: skip equal amounts from start and end.
 */
export function truncateFetchUrlContent(content: string): TruncateResult {
  if (content.length <= MAX_CHARS) {
    return { content, truncated: false };
  }

  const skip = Math.floor((content.length - MAX_CHARS) / 2);
  const middle = previewSlice(content, skip, MAX_CHARS);

  return {
    content: middle,
    truncated: true,
    truncatedNote: `Content truncated (${MAX_CHARS.toLocaleString()} of ${content.length.toLocaleString()} chars shown, middle section). Re-fetch with query= to filter to relevant sections. Syntax: regex, e.g. query=authentication or query=(login|signup)`,
  };
}

export function selectFetchUrlContent(
  content: string,
  query?: string,
): TruncateResult {
  return query
    ? filterByQuery(content, query)
    : truncateFetchUrlContent(content);
}
