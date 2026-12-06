import { parseStorageFileRef } from "../agent/chat/storage/storage-url";

/** Match browser and server attachment reports without logging storage paths. */
export async function attachmentTargetTag(
  raw: string,
  documentUrl: string,
): Promise<string | null> {
  const base = URL.parse(documentUrl);
  const url = base ? URL.parse(raw, base) : null;
  if (!base || !url || url.origin !== base.origin) {
    return null;
  }
  const target =
    url.pathname === "/_next/image" ? url.searchParams.get("url") : url.href;
  const source = target ? URL.parse(target, base) : null;
  if (!source || source.origin !== base.origin) {
    return null;
  }
  const file = parseStorageFileRef(source.pathname);
  if (!file || !globalThis.crypto?.subtle) {
    return null;
  }
  try {
    const bytes = new TextEncoder().encode(`${file.threadId}/${file.filename}`);
    const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
    // Same 12 base64url characters as the middleware attachment refusal.
    return btoa(String.fromCharCode(...digest.slice(0, 9)))
      .replaceAll("+", "-")
      .replaceAll("/", "_");
  } catch {
    return null;
  }
}
