import { isApplicationBundlePath } from "./resource-diagnostics";

const MAX_STACK_CHARS = 32_768;
const MAX_STACK_LINES = 64;
const MAX_BUNDLE_POSITIONS = 6;
const MAX_REPEAT_PERIOD = 4;
const FRAME_LOCATION =
  /(?:^|[\s(@])((?:https?|[a-z-]+-extension):\/\/\S+?):(\d{1,8}):(\d{1,8})\)?$/i;
const EXTENSION_SCRIPT_LOCATION =
  /(?:chrome|moz|safari|safari-web|ms-browser)-extension:\/\/[^/\s():]+\/[^\s()]+:\d{1,8}:\d{1,8}/i;
const EXTENSION_STACK_FRAME = new RegExp(
  `^(?:at (?:async )?${EXTENSION_SCRIPT_LOCATION.source}|at (?:async )?[^()]+ \\(${EXTENSION_SCRIPT_LOCATION.source}\\)|[^@()]*@${EXTENSION_SCRIPT_LOCATION.source})$`,
  "i",
);
const ERROR_STACK_HEADER = /^(?:[\w.]*Error|DOMException)(?::.*)?$/;
const ANONYMOUS_V8_FRAME =
  /^at (?:async )?(?:<anonymous>:\d{1,8}:\d{1,8}|[A-Za-z0-9_$.]+\s+\(<anonymous>:\d{1,8}:\d{1,8}\))$/;
const WEBKIT_GLOBAL_CODE_FRAME =
  /^(?:global code|eval code)@([^@\s]*):1:\d{1,8}$/;
const NATIVE_CODE_FRAME = /^(?:[A-Za-z0-9_$.]*@)?\[native code\]$/;

const HASHED_CHUNK = /(?:^|[-./])[0-9a-f]{8,}(?:\.[\w-]+)?\.js$/i;

type FrameKind =
  | "application-bundle"
  | "document"
  | "same-origin"
  | "cross-origin"
  | "extension"
  | "browser-masked"
  | "generated"
  | "native"
  | "unlocated";

type BundlePosition = {
  asset: string;
  line: number;
  column: number;
  frameIndex: number;
};

function parseFrame(
  text: string,
  origin: string,
  documentUrls: ReadonlySet<string>,
  frameIndex: number,
): { kind: FrameKind; bundle: BundlePosition | null } {
  const location = FRAME_LOCATION.exec(text);
  if (!location?.[1]) {
    if (/[@ (]webkit-masked-url:/i.test(text)) {
      return { kind: "browser-masked", bundle: null };
    }
    if (/[@ (](?:data|blob):/i.test(text)) {
      return { kind: "generated", bundle: null };
    }
    return {
      kind: /(?:\[native code\]|\(native\))$/.test(text)
        ? "native"
        : "unlocated",
      bundle: null,
    };
  }
  if (/^[a-z-]+-extension:\/\//i.test(location[1])) {
    return { kind: "extension", bundle: null };
  }
  let url: URL;
  try {
    url = new URL(location[1]);
  } catch {
    return { kind: "unlocated", bundle: null };
  }
  if (url.origin !== origin) {
    return { kind: "cross-origin", bundle: null };
  }
  url.hash = "";
  if (documentUrls.has(url.href)) {
    return { kind: "document", bundle: null };
  }
  return isApplicationBundlePath(url.pathname) &&
    url.pathname.length <= 160 &&
    HASHED_CHUNK.test(url.pathname) &&
    !url.username &&
    !url.password
    ? {
        kind: "application-bundle",
        bundle: {
          asset: url.pathname,
          line: Number(location[2]),
          column: Number(location[3]),
          frameIndex,
        },
      }
    : { kind: "same-origin", bundle: null };
}

type FrameRepeat = { firstFrame: number; period: number; frames: number };

function repeatedFrames(frames: readonly string[]): FrameRepeat | null {
  let longest: FrameRepeat | null = null;
  for (let period = 1; period <= MAX_REPEAT_PERIOD; period++) {
    let consecutiveMatches = 0;
    for (let index = period; index < frames.length; index++) {
      if (frames[index] !== frames[index - period]) {
        consecutiveMatches = 0;
        continue;
      }
      consecutiveMatches++;
      const span = consecutiveMatches + period;
      if (consecutiveMatches >= period && span > (longest?.frames ?? 0)) {
        longest = { firstFrame: index + 1 - span, period, frames: span };
      }
    }
  }
  return longest;
}

/**
 * Require a located extension frame on every stack line so a single extension
 * URL cannot hide an app, inline, native, or otherwise ambiguous caller.
 */
export function isExtensionOnlyExceptionStack(
  stack: string | null | undefined,
): boolean {
  if (!stack || stack.length > MAX_STACK_CHARS) {
    return false;
  }
  const lines = stack.trimEnd().split("\n", MAX_STACK_LINES + 1);
  if (lines[0] && ERROR_STACK_HEADER.test(lines[0])) {
    lines.shift();
  }
  return (
    lines.length > 0 &&
    lines.length < MAX_STACK_LINES &&
    lines.every((line) => EXTENSION_STACK_FRAME.test(line.trim()))
  );
}

/**
 * Confirm that every frame of a host-injected bridge exception is an anonymous
 * eval/inline frame or a line-1 document global-code frame, with zero bundle,
 * script, cross-origin, or extension URLs.
 */
export function isHostInjectedAnonymousExceptionStack(
  stack: string | null | undefined,
  documentUrls: readonly (string | undefined)[] = [],
): boolean {
  if (!stack || stack.length > MAX_STACK_CHARS) {
    return false;
  }
  const lines = stack.trimEnd().split("\n", MAX_STACK_LINES + 1);
  if (lines[0] && ERROR_STACK_HEADER.test(lines[0])) {
    lines.shift();
  }
  if (lines.length === 0 || lines.length >= MAX_STACK_LINES) {
    return false;
  }
  const normalizedDocUrls = new Set(
    documentUrls.flatMap((url) => (url ? [url.split("#", 1)[0] ?? url] : [])),
  );
  return lines.every((rawLine) => {
    const line = rawLine.trim();
    if (ANONYMOUS_V8_FRAME.test(line) || NATIVE_CODE_FRAME.test(line)) {
      return true;
    }
    const webkitMatch = WEBKIT_GLOBAL_CODE_FRAME.exec(line);
    if (!webkitMatch) {
      return false;
    }
    const frameUrl = webkitMatch[1] ?? "";
    if (frameUrl === "") {
      return true;
    }
    const withoutHash = frameUrl.split("#", 1)[0] ?? frameUrl;
    return normalizedDocUrls.has(withoutHash);
  });
}

/** Preserve locatable app frames and characterize recursion without copying stack text. */
export function exceptionStackShape(
  stack: string | null | undefined,
  origin: string,
  documentUrls: readonly (string | undefined)[] = [],
): {
  frameCount: number;
  leadingFrameKinds: FrameKind[];
  frameKinds: Partial<Record<FrameKind, number>>;
  bundlePositions: BundlePosition[];
  repeatedFrames: FrameRepeat | null;
  sampleCapped: boolean;
} {
  const lines =
    stack?.slice(0, MAX_STACK_CHARS).split("\n", MAX_STACK_LINES + 1) ?? [];
  const documentUrlsWithoutHashes = new Set(
    documentUrls.flatMap((url) => (url ? [url.split("#", 1)[0] ?? url] : [])),
  );
  const frameKinds: Partial<Record<FrameKind, number>> = {};
  const frames: string[] = [];
  const bundlePositions: BundlePosition[] = [];
  const leadingFrameKinds: FrameKind[] = [];
  for (const line of lines.slice(0, MAX_STACK_LINES)) {
    const text = line.trim();
    if (
      !text.startsWith("at ") &&
      !/@(?:[a-z-]+:|\[native code\]|$)/i.test(text)
    ) {
      continue;
    }
    const { kind, bundle } = parseFrame(
      text,
      origin,
      documentUrlsWithoutHashes,
      frames.length,
    );
    frames.push(text);
    if (leadingFrameKinds.length < MAX_BUNDLE_POSITIONS) {
      leadingFrameKinds.push(kind);
    }
    frameKinds[kind] = (frameKinds[kind] ?? 0) + 1;
    if (
      bundle &&
      bundlePositions.length < MAX_BUNDLE_POSITIONS &&
      !bundlePositions.some(
        ({ asset, line: positionLine, column }) =>
          asset === bundle.asset &&
          positionLine === bundle.line &&
          column === bundle.column,
      )
    ) {
      bundlePositions.push(bundle);
    }
  }
  return {
    frameCount: frames.length,
    leadingFrameKinds,
    frameKinds,
    bundlePositions,
    repeatedFrames: repeatedFrames(frames),
    sampleCapped:
      lines.length > MAX_STACK_LINES || (stack?.length ?? 0) > MAX_STACK_CHARS,
  };
}
