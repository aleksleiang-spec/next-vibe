/**
 * Cortex document downloads (pure, client-safe).
 *
 * `GET /api/<locale>/vibe/agent/cortex/read?path=<path>&download=true` answers
 * with the file itself (owner-only, like every Cortex read) instead of JSON:
 * the right Content-Type and `Content-Disposition: attachment` with the
 * file's own name. The read result carries this link as `downloadUrl`, so the
 * Cortex UI and a chat answer link the same URL.
 */

/** Query flag that turns a Cortex read into a file download. */
export const CORTEX_DOWNLOAD_PARAM = "download";

const MIME_BY_EXTENSION: Readonly<Record<string, string>> = {
  html: "text/html",
  htm: "text/html",
  md: "text/markdown",
  markdown: "text/markdown",
  txt: "text/plain",
  csv: "text/csv",
  tsv: "text/tab-separated-values",
  json: "application/json",
  xml: "application/xml",
  svg: "image/svg+xml",
  css: "text/css",
  js: "text/javascript",
  mjs: "text/javascript",
  ts: "text/plain",
  tsx: "text/plain",
  py: "text/x-python",
  sh: "text/x-shellscript",
  yaml: "application/yaml",
  yml: "application/yaml",
  ics: "text/calendar",
};

/** Content type of a Cortex text file, from its extension (UTF-8). */
export function cortexDocumentMimeType(path: string): string {
  const match = /\.([A-Za-z0-9]{1,10})$/.exec(path);
  const extension = match?.[1]?.toLowerCase();
  const mime =
    (extension ? MIME_BY_EXTENSION[extension] : undefined) ?? "text/plain";
  return `${mime}; charset=utf-8`;
}

/** File name of the download: the path's last segment, `.md` when it has none. */
export function cortexDocumentFilename(path: string): string {
  const name = path.split("/").findLast((segment) => segment.length > 0);
  const safe = (name ?? "document").replace(/["\\\r\n]/g, "_");
  return /\.[A-Za-z0-9]{1,10}$/.test(safe) ? safe : `${safe}.md`;
}

/** Stable download link for a Cortex file (relative to `origin`). */
export function cortexDownloadUrl(
  origin: string,
  locale: string,
  path: string,
): string {
  const params = new URLSearchParams({
    path,
    [CORTEX_DOWNLOAD_PARAM]: "true",
  });
  return `${origin.replace(/\/$/, "")}/api/${locale}/vibe/agent/cortex/read?${params.toString()}`;
}

/**
 * `attachment` disposition: an ASCII fallback name plus the exact UTF-8 name
 * (`/documents/Übersicht.html` downloads as `Übersicht.html`). Headers must
 * stay ASCII, or the response cannot be built.
 */
export function cortexAttachmentDisposition(filename: string): string {
  // oxlint-disable-next-line no-control-regex -- strip everything outside printable ASCII
  const ascii = filename.replace(/[^\x20-\x7E]/g, "_");
  return `attachment; filename="${ascii}"; filename*=UTF-8''${encodeURIComponent(filename)}`;
}
