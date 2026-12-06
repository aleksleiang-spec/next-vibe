import type { EndpointLogger } from "../../../logger/types";

type CodeCopySource = "CodeBlock" | "CodeSnippet";

interface ClipboardCopyContext {
  component?: string;
  operation?: string;
}

/**
 * Synchronous fallback via a temporary textarea + `document.execCommand("copy")`.
 * Used only when the async Clipboard API fails (e.g. `NotAllowedError` after
 * Radix menu focus handoff or strict clipboard-write permission policies).
 */
function fallbackExecCommandCopy(text: string): boolean {
  const doc = globalThis.document;
  if (
    !doc ||
    typeof doc.createElement !== "function" ||
    typeof doc.execCommand !== "function" ||
    !doc.body
  ) {
    return false;
  }
  const textarea = doc.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "0";
  textarea.style.left = "-9999px";
  textarea.style.opacity = "0";
  doc.body.appendChild(textarea);
  const previousActive =
    typeof HTMLElement !== "undefined" &&
    doc.activeElement instanceof HTMLElement
      ? doc.activeElement
      : null;
  try {
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    return doc.execCommand("copy");
  } catch {
    return false;
  } finally {
    textarea.remove();
    previousActive?.focus();
  }
}

/**
 * Copy text to the clipboard. Resolves false when the browser denies access
 * (insecure context, permission denied, document not focused). Pass a logger
 * so the denial reaches the error log instead of vanishing.
 */
export async function copyToClipboard(
  text: string,
  logger: EndpointLogger,
  source?: CodeCopySource | ClipboardCopyContext,
): Promise<boolean> {
  // Focus and transient activation can change while the write is pending.
  const browserContext = {
    isSecureContext: globalThis.isSecureContext,
    documentFocused: globalThis.document?.hasFocus() ?? null,
    documentVisible: globalThis.document
      ? document.visibilityState === "visible"
      : null,
    isEmbeddedDocument: globalThis.window ? window.top !== window : null,
    userActivationActive:
      globalThis.navigator?.userActivation?.isActive ?? null,
  };
  let clipboardWriteTextAvailable: boolean | null = null;
  let errorName: string | undefined;
  try {
    const clipboard = globalThis.navigator?.clipboard;
    if (typeof clipboard?.writeText === "function") {
      clipboardWriteTextAvailable = true;
      await clipboard.writeText(text);
      return true;
    }
    clipboardWriteTextAvailable = false;
    errorName = "NotSupportedError";
  } catch (error) {
    errorName = error instanceof Error ? error.name : undefined;
    if (fallbackExecCommandCopy(text)) {
      return true;
    }
  }
  const isCodeSource = typeof source === "string";
  const component = isCodeSource ? source : source?.component;
  const operation = isCodeSource
    ? "copyCode"
    : (source?.operation ?? "copyToClipboard");
  logger.warn(
    isCodeSource ? "Code block copy failed" : "Clipboard write failed",
    {
      operation,
      component,
      ...browserContext,
      clipboardWriteTextAvailable,
      errorName,
      refusalDetail: {
        focusedAtFailure: globalThis.document?.hasFocus() ?? null,
        visibilityAtFailure: globalThis.document?.visibilityState ?? null,
        userActivationAtFailure:
          globalThis.navigator?.userActivation?.isActive ?? null,
        legacyCopyAvailable:
          typeof globalThis.document?.execCommand === "function",
      },
    },
  );
  return false;
}

export async function copyImageToClipboard(
  url: string,
  logger: EndpointLogger,
): Promise<boolean> {
  try {
    // oxlint-disable-next-line restricted/no-raw-fetch
    const res = await fetch(url);
    const blob = await res.blob();
    const mimeType = blob.type || "image/png";
    await navigator.clipboard.write([new ClipboardItem({ [mimeType]: blob })]);
    return true;
  } catch (error) {
    // Recovered: falls back to copying the URL as text
    logger.warn("Clipboard image write failed, falling back to URL text", {
      operation: "copyImageToClipboard",
      error: error instanceof Error ? error.message : String(error),
      errorName: error instanceof Error ? error.name : undefined,
    });
    return copyToClipboard(url, logger);
  }
}

export function hasClipboardAccess(): boolean {
  return "clipboard" in navigator;
}
