/** Markdown files whose model count is kept in sync by `vibe gen`. */
export const MODEL_COUNT_DOC_FILES: readonly string[] = [
  "README.md",
  "docs/README.md",
  "docs/guides/quickstart.md",
  "docs/INVEST.md",
];

/** Matches one marked count: `<!-- model-count -->120+<!-- /model-count -->`. */
export const MODEL_COUNT_MARKER =
  /<!-- model-count -->[^<]*<!-- \/model-count -->/g;

export function renderModelCountMarker(claim: string): string {
  return `<!-- model-count -->${claim}<!-- /model-count -->`;
}

/** Replace every marked count in a markdown text. */
export function applyModelCountClaim(text: string, claim: string): string {
  return text.replaceAll(MODEL_COUNT_MARKER, renderModelCountMarker(claim));
}
