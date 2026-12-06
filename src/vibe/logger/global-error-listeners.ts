/**
 * Global browser error capture: anything that escapes every try/catch and
 * error boundary (event handlers, timers, promise chains, failed resource
 * loads, CSP blocks) is reported to the error log. Installed once per page
 * by LoggerProvider. Client-only; a no-op outside a browser.
 */

import {
  addDocumentListener,
  addWindowListener,
  getReadyState,
  getVisibilityState,
  querySelector,
} from "next-vibe/ui/lib/dom";
import { getDomEnvironmentHints } from "next-vibe/ui/lib/dom-mutation-guard";
import {
  getCurrentOrigin,
  getCurrentPathname,
  getCurrentUrl,
} from "next-vibe/ui/lib/location";
import {
  getMaxTouchPoints,
  getUserActivation,
  getUserAgent,
} from "next-vibe/ui/lib/media";

import { takeClientEnvPlaceholderLeaks } from "../env/define-env-client";
import {
  EDGE_REQUEST_TIMING_METRIC,
  readEdgeRequestId,
} from "../realtime/core/proxy-timing";
import { attachmentTargetTag } from "./attachment-target";
import {
  exceptionStackShape,
  isExtensionOnlyExceptionStack,
  isHostInjectedAnonymousExceptionStack,
} from "./browser-exception-stack";
import {
  isResizeObserverLoopMessage,
  isSettledResizeObserverDelivery,
  observeResizeObserverDelivery,
} from "./browser-resize-observer";
import {
  observeApplicationScriptFailure,
  recordApplicationScriptElementLoad,
  recordApplicationScriptPolicyBlock,
} from "./browser-script-load";
import {
  browserTransportComparison,
  nearbyBrowserTransportFailure,
  recordApplicationScriptFailure,
  routeRenderTransportEvidence,
} from "./browser-transport-evidence";
import {
  currentBuildId,
  handleChunkLoadFailure,
  isChunkLoadError,
  observeChunkReloadOutcome,
  wasChunkUrlHandledByReload,
} from "./chunk-reload";
import {
  claimErrorReport,
  hasVisibleMarkdownImageFallback,
  identifyBrowserAutomation,
} from "./client-context";
import type { ErrorSourceResult } from "./error-source";
import {
  browserExtensionFailureKind,
  classifyErrorSource,
  errorSourceTag,
  isForeignErrorSource,
  scriptProxyFromFrame,
  serverRenderErrorEvidence,
} from "./error-source";
import { OperationalOutcome } from "./operational-outcomes";
import { renderLoopMetadata } from "./render-loop-monitor";
import {
  describeUrl,
  executingScriptEvidence,
  isApplicationBundlePath,
  navigationTimingEvidence,
  resourceSourceKind,
  resourceTiming,
  scriptLocationEvidence,
  transferredResourceAfter,
  urlExtension,
} from "./resource-diagnostics";
import type { EndpointLogger } from "./types";

declare global {
  var __vibeGlobalErrorListeners: EndpointLogger | undefined;
}

export type NonErrorRejectionReason =
  | string
  | number
  | boolean
  | null
  | undefined
  | Record<string, string | number | boolean | null | undefined>;

export interface NonErrorRejectionDetails {
  summary: string;
  reasonType: string;
  reasonClass: string | null;
  reasonName: string | null;
  reasonEventType: string | null;
  reasonCode: string | number | null;
  reasonKeys: string | null;
  reasonStack: string | null;
}

function readOwnStringProp(
  target: Record<string, string | number | boolean | null | undefined>,
  key: string,
): string | null {
  try {
    const value = Reflect.get(target, key);
    return typeof value === "string" && value.trim().length > 0
      ? value.trim()
      : null;
  } catch {
    return null;
  }
}

function readOwnCodeProp(
  target: Record<string, string | number | boolean | null | undefined>,
): string | number | null {
  try {
    const value = Reflect.get(target, "code");
    if (typeof value === "number" && Number.isFinite(value)) {
      return value;
    }
    if (typeof value === "string" && value.trim().length > 0) {
      return value.trim().slice(0, 64);
    }
    return null;
  } catch {
    return null;
  }
}

function readReasonClass(
  target: Record<string, string | number | boolean | null | undefined>,
): string | null {
  try {
    const tag = Object.prototype.toString.call(target);
    const match = /^\[object ([^\]]+)\]$/.exec(tag);
    if (match?.[1] && match[1] !== "Object") {
      return match[1].slice(0, 64);
    }
    const ctor = (target as { constructor?: { name?: string } }).constructor;
    if (typeof ctor?.name === "string" && ctor.name.length > 0) {
      return ctor.name.slice(0, 64);
    }
    return match?.[1]?.slice(0, 64) ?? null;
  } catch {
    return null;
  }
}

/**
 * Extract privacy-safe diagnostic details from a non-Error promise rejection.
 * WebKit/Safari DOMExceptions and DOM Events stringify to "{}" via JSON.stringify
 * because their descriptive properties live on prototypes or are non-enumerable.
 */
export function describeNonErrorRejection(
  reason: NonErrorRejectionReason,
): NonErrorRejectionDetails {
  const reasonType = reason === null ? "null" : typeof reason;
  if (typeof reason === "string") {
    return {
      summary: reason,
      reasonType,
      reasonClass: null,
      reasonName: null,
      reasonEventType: null,
      reasonCode: null,
      reasonKeys: null,
      reasonStack: null,
    };
  }
  if (reason === null || typeof reason !== "object") {
    return {
      summary: String(reason),
      reasonType,
      reasonClass: null,
      reasonName: null,
      reasonEventType: null,
      reasonCode: null,
      reasonKeys: null,
      reasonStack: null,
    };
  }

  const reasonClass = readReasonClass(reason);
  const reasonName = readOwnStringProp(reason, "name");
  const reasonMessage = readOwnStringProp(reason, "message");
  const reasonEventType = readOwnStringProp(reason, "type");
  const reasonCode = readOwnCodeProp(reason);
  const reasonStack = readOwnStringProp(reason, "stack");

  let reasonKeys: string | null = null;
  try {
    const names = Object.getOwnPropertyNames(reason).slice(0, 10);
    if (names.length > 0) {
      reasonKeys = names.join(",");
    }
  } catch {
    // Ignore exotic host objects
  }

  let jsonSummary: string | null = null;
  try {
    const serialized = JSON.stringify(reason);
    if (serialized && serialized !== "{}" && serialized !== "[]") {
      jsonSummary = serialized;
    }
  } catch {
    // Circular or non-serializable object
  }

  let summary: string;
  if (reasonMessage) {
    const prefix = reasonName ?? reasonClass;
    summary = prefix ? `${prefix}: ${reasonMessage}` : reasonMessage;
  } else if (jsonSummary) {
    summary = jsonSummary;
  } else if (reasonEventType) {
    summary = `${reasonClass ?? "Event"}(type=${reasonEventType})`;
  } else if (reasonName) {
    summary =
      reasonCode !== null ? `${reasonName} (code=${reasonCode})` : reasonName;
  } else if (reasonClass && reasonClass !== "Object") {
    summary =
      reasonCode !== null
        ? `[${reasonClass} code=${reasonCode}]`
        : `[${reasonClass}]`;
  } else if (reasonKeys) {
    summary = `{keys:${reasonKeys}}`;
  } else {
    summary = "{}";
  }

  return {
    summary: summary.slice(0, 300),
    reasonType,
    reasonClass,
    reasonName,
    reasonEventType,
    reasonCode,
    reasonKeys,
    reasonStack,
  };
}

/**
 * The browser extension that threw, when the top stack frame is extension
 * code (chrome-extension://<id>/...): not our bundle, the fix (if any) is a
 * guard on our side against what the extension injects. null = our code or
 * unknown.
 */
function extensionOrigin(stack: string | undefined): string | null {
  const match =
    /((?:chrome|moz|safari|safari-web|ms-browser)-extension:\/\/[^/\s)]+)/.exec(
      stack ?? "",
    );
  return match?.[1] ?? null;
}

/**
 * Where an uncaught error came from (our bundle, an extension, a script an
 * in-app browser injected, ...). Never used to drop a report: it tags the
 * message and metadata, and the server groups foreign classes across routes.
 */
function attributeErrorSource(input: {
  message: string;
  filename?: string;
  lineno?: number;
  stack?: string;
}): ErrorSourceResult {
  return classifyErrorSource({
    ...input,
    pageOrigin: getCurrentOrigin(),
    pageUrl: getCurrentUrl(),
  });
}

function readExceptionStackShape(
  stack: string | null | undefined,
): ReturnType<typeof exceptionStackShape> {
  return exceptionStackShape(stack, getCurrentOrigin(), [
    getCurrentUrl(),
    performance.getEntriesByType("navigation")[0]?.name,
  ]);
}

/**
 * How often each foreign error class (injected global, extension, opaque
 * script) fired on this document. Brave/Firefox for iOS re-run their page
 * scripts on every URL change, so one tab can repeat the same injected
 * error dozens of times: the per-page count and page age tell one looping
 * tab apart from many users. Not part of the fingerprint.
 */
const foreignErrorHistory = new Map<
  string,
  { occurrence: number; path: string | null; ageMs: number | null }
>();
const recentForeignSources = new Map<
  string,
  { seenAt: number; path: string | null }
>();
const FOREIGN_SOURCE_WINDOW_MS = 10_000;
const FOREIGN_SOURCE_SAMPLE_LIMIT = 6;

export function foreignPageEvidence(
  source: ErrorSourceResult,
  opaqueErrorHint: string | null,
  path: string | null,
): {
  pageOccurrence: number;
  pageAgeMs: number | null;
  foreignRepeatDetail: {
    pathChanged: boolean | null;
    previousOccurrenceAgeMs: number | null;
  };
  nearbyForeignSources: string | null;
  nearbyForeignSourceDetail: {
    source: string;
    ageMs: number;
    samePath: boolean | null;
  }[];
  foreignDocumentState: {
    readyState: DocumentReadyState | null;
    firstContentfulPaintMs: number | null;
    hasBeenActive: boolean | null;
    activationInProgress: boolean | null;
  };
} | null {
  if (!isForeignErrorSource(source.errorSource)) {
    return null;
  }
  const key = [
    source.errorSource,
    source.injectedGlobal ?? source.extensionName ?? source.extensionScheme,
    opaqueErrorHint,
  ].join("|");
  const previous = foreignErrorHistory.get(key);
  const previousAgeMs = previous?.ageMs ?? null;
  const pageOccurrence = (previous?.occurrence ?? 0) + 1;
  const pageAgeMs =
    typeof performance === "undefined" ? null : Math.round(performance.now());
  const label = source.injectedGlobal ?? source.errorSource;
  const nearbyForeignSourceDetail: {
    source: string;
    ageMs: number;
    samePath: boolean | null;
  }[] = [];
  if (pageAgeMs !== null) {
    for (const [name, sample] of recentForeignSources) {
      const ageMs = pageAgeMs - sample.seenAt;
      if (ageMs > FOREIGN_SOURCE_WINDOW_MS) {
        recentForeignSources.delete(name);
      } else if (name !== label) {
        nearbyForeignSourceDetail.push({
          source: name,
          ageMs,
          samePath:
            path !== null && sample.path !== null ? path === sample.path : null,
        });
      }
    }
    recentForeignSources.delete(label);
    recentForeignSources.set(label, { seenAt: pageAgeMs, path });
    if (recentForeignSources.size > FOREIGN_SOURCE_SAMPLE_LIMIT) {
      const oldest = recentForeignSources.keys().next().value;
      if (oldest !== undefined) {
        recentForeignSources.delete(oldest);
      }
    }
  }
  foreignErrorHistory.set(key, {
    occurrence: pageOccurrence,
    path,
    ageMs: pageAgeMs,
  });
  const activation = getUserActivation();
  const firstPaint = globalThis.performance
    ?.getEntriesByName("first-contentful-paint", "paint")
    .at(0);
  return {
    pageOccurrence,
    pageAgeMs,
    foreignRepeatDetail: {
      pathChanged: previous?.path && path ? previous.path !== path : null,
      previousOccurrenceAgeMs:
        pageAgeMs !== null && previousAgeMs !== null
          ? pageAgeMs - previousAgeMs
          : null,
    },
    nearbyForeignSources:
      nearbyForeignSourceDetail.map(({ source: name }) => name).join(",") ||
      null,
    nearbyForeignSourceDetail,
    foreignDocumentState: {
      readyState: typeof document === "undefined" ? null : getReadyState(),
      firstContentfulPaintMs: firstPaint
        ? Math.round(firstPaint.startTime)
        : null,
      hasBeenActive: activation.hasBeenActive,
      activationInProgress: activation.isActive,
    },
  };
}

/** Count frame origins and repetition after the browser has redacted a stack. */
export function browserStackEvidence(stack: string | undefined): {
  applicationFrames: number;
  extensionFrames: number;
  nativeFrames: number;
  otherFrames: number;
  longestRepeatedFrame: number;
} {
  const evidence = {
    applicationFrames: 0,
    extensionFrames: 0,
    nativeFrames: 0,
    otherFrames: 0,
    longestRepeatedFrame: 0,
  };
  const frames = new Map<string, number>();
  for (const line of stack?.split("\n").slice(0, 64) ?? []) {
    const frame = line.trim();
    if (
      !frame.startsWith("at ") &&
      !/@(?:\S+:\d+|\[native code\])/.test(frame)
    ) {
      continue;
    }
    if (extensionOrigin(frame)) {
      evidence.extensionFrames++;
    } else if (frame.includes("/_next/static/")) {
      evidence.applicationFrames++;
    } else if (/\[native code\]|\(native\)|<anonymous>/.test(frame)) {
      evidence.nativeFrames++;
    } else {
      evidence.otherFrames++;
    }
    const count = (frames.get(frame) ?? 0) + 1;
    frames.set(frame, count);
    evidence.longestRepeatedFrame = Math.max(
      evidence.longestRepeatedFrame,
      count,
    );
  }
  return evidence;
}

function recordExtensionException(
  logger: EndpointLogger,
  source: "window.onerror" | "unhandledrejection",
  attributed: ErrorSourceResult,
  message: string,
  stack: string | null | undefined,
  filename?: string,
): boolean {
  if (
    attributed.errorSource !== "browser-extension" ||
    !attributed.extensionOrigin ||
    (filename && !filename.startsWith(`${attributed.extensionOrigin}/`)) ||
    !isExtensionOnlyExceptionStack(stack)
  ) {
    return false;
  }

  logger.info(OperationalOutcome.EXTENSION_EXCEPTION, {
    source,
    extensionName: attributed.extensionName,
    extensionScheme: attributed.extensionScheme,
    extensionFailureKind: browserExtensionFailureKind(message),
  });
  return true;
}

const BRAVE_WALLET_INJECTION_MESSAGES: ReadonlySet<string> = new Set([
  "undefined is not an object (evaluating 'window.ethereum.selectedAddress = undefined')",
  "undefined is not an object (evaluating 'window.ethereum.emit')",
]);

export function isBraveWalletInjectionException(params: {
  isTrusted: boolean;
  fromDocument: boolean;
  lineno: number;
  colno: number;
  filename: string;
  errorName: string;
  errorMessage: string;
  errorStack: string | undefined;
  userAgent: string;
  maxTouchPoints: number;
}): boolean {
  // Brave's iOS native wallet helper evaluates standalone `window.ethereum.*`
  // snippets at column 16 even when provider injection was skipped
  // (brave/brave-browser#58670; prod N2JigZK0TxOy_mES: `.selectedAddress = undefined`
  // and `.emit`).
  return (
    params.isTrusted &&
    params.fromDocument &&
    params.lineno === 1 &&
    params.colno === 16 &&
    params.errorName === "TypeError" &&
    BRAVE_WALLET_INJECTION_MESSAGES.has(params.errorMessage) &&
    params.errorStack?.trim() === `global code@${params.filename}:1:16` &&
    isIosBraveWebKit(params.userAgent, params.maxTouchPoints)
  );
}

export function isHostWebViewBridgeException(params: {
  isTrusted: boolean;
  fromDocument: boolean;
  errorName: string;
  attributed: ErrorSourceResult;
  stack: string | null | undefined;
  documentUrls: readonly (string | undefined)[];
}): boolean {
  // Mobile in-app WebViews (HiBrowser/UWS, WKWebView hosts) evaluate injected
  // scripts referencing WebViewJavascriptBridge before the native bridge is
  // attached. Keep any error that touches an app/script/extension frame.
  return (
    params.isTrusted &&
    params.fromDocument &&
    params.errorName === "ReferenceError" &&
    params.attributed.errorSource === "injected-global" &&
    params.attributed.injectedGlobal === "WebViewJavascriptBridge" &&
    isHostInjectedAnonymousExceptionStack(params.stack, params.documentUrls)
  );
}

export function isIosBraveOpaqueScriptError(params: {
  isTrusted: boolean;
  message: string;
  filename: string;
  lineno: number;
  colno: number;
  hasErrorObject: boolean;
  errorSource: ErrorSourceResult["errorSource"];
  opaqueDiag: Pick<
    OpaqueCrossOriginDiagnostics,
    | "opaqueErrorHint"
    | "crossOriginScripts"
    | "crossOriginScriptsWithoutCors"
    | "crossOriginIframes"
    | "isEmbeddedDocument"
  > | null;
  opaqueScriptTiming: Pick<
    OpaqueScriptTiming,
    "crossOriginScript" | "nonHttpScript"
  > | null;
  scriptElementLoads: readonly { kind: ScriptElementLoad["kind"] }[];
  executingScript: ReturnType<typeof executingScriptEvidence>;
}): boolean {
  // Brave for iOS injects native WKUserScript helpers (Shields, Wallet,
  // Playlist, Farbling) whose uncaught exceptions WebKit mutes to "Script
  // error." (filename "", line 0, col 0, error null). Same-origin app scripts
  // never mute under HTML Standard error sanitization; when zero cross-origin
  // scripts/iframes and no executing DOM <script> are present, the muted event
  // is provably from Brave's host injection.
  return (
    params.isTrusted &&
    !params.hasErrorObject &&
    params.message === "Script error." &&
    !params.filename &&
    params.lineno === 0 &&
    params.colno === 0 &&
    params.errorSource === "opaque-cross-origin" &&
    params.opaqueDiag !== null &&
    params.opaqueDiag.opaqueErrorHint === "ios-brave-webkit" &&
    params.opaqueDiag.crossOriginScripts === "" &&
    params.opaqueDiag.crossOriginScriptsWithoutCors === "" &&
    params.opaqueDiag.crossOriginIframes === "" &&
    !params.opaqueDiag.isEmbeddedDocument &&
    params.opaqueScriptTiming?.crossOriginScript === null &&
    params.opaqueScriptTiming?.nonHttpScript === null &&
    params.executingScript === null &&
    params.scriptElementLoads.every(
      (load) =>
        load.kind === "application-bundle" || load.kind === "same-origin",
    )
  );
}

/** Metadata fields + tagged message prefix for an attributed error. */
function sourceReport(
  prefix: string,
  message: string,
  source: ErrorSourceResult,
): { text: string; meta: Record<string, string | null> } {
  const tag = errorSourceTag(source);
  const scriptProxy = scriptProxyFromFrame(source.topFrameUrl);
  return {
    text: `${prefix}${tag ? ` ${tag}` : ""}: ${message}`,
    meta: {
      errorSource: source.errorSource,
      injectedGlobal: source.injectedGlobal,
      injectedBy: source.injectedBy,
      extensionScheme: source.extensionScheme,
      extensionName: source.extensionName,
      ...(scriptProxy ? { scriptProxy } : {}),
      ...(source.errorSource === "browser-extension"
        ? { extensionFailureKind: browserExtensionFailureKind(message) }
        : {}),
      topFrameUrl: describeUrl(source.topFrameUrl) ?? source.extensionOrigin,
    },
  };
}

/** URL scheme of an element source ("https:", "chrome-extension:", "data:", ...). */
function resourceScheme(raw: string | null): string | null {
  if (!raw) {
    return null;
  }
  try {
    return new URL(raw, getCurrentUrl()).protocol.slice(0, 32);
  } catch {
    return "unparseable";
  }
}

/** Short CSS-ish description of an element: tag#id.class1.class2 */
function describeElement(element: HTMLElement): string {
  const id = element.id ? `#${element.id}` : "";
  const classes =
    typeof element.className === "string" && element.className.trim()
      ? `.${element.className.trim().split(/\s+/).slice(0, 3).join(".")}`
      : "";
  const parent = element.parentElement;
  const parentTag = parent ? `${parent.tagName.toLowerCase()} > ` : "";
  return `${parentTag}${element.tagName.toLowerCase()}${id}${classes}`.slice(
    0,
    160,
  );
}

/**
 * React stamps DOM nodes it renders with a `__reactFiber$<id>` key. Next
 * can load its own build assets outside that tree, so check those separately.
 */
function isReactRendered(element: Element | null): boolean {
  if (!element) {
    return false;
  }
  return Object.keys(element).some((key) => key.startsWith("__reactFiber$"));
}

/** Up to three ancestors (tag#id.class), to place a foreign element. */
function ancestorChain(element: HTMLElement): string {
  const chain: string[] = [];
  let node = element.parentElement;
  while (node && chain.length < 3) {
    chain.push(describeElement(node).split(" > ").at(-1) ?? "");
    node = node.parentElement;
  }
  return chain.join(" < ");
}

/** Delay before re-checking a failed load the browser may have cancelled. */
const RESOURCE_RECHECK_MS = 2000;

/**
 * Whether a failed load succeeded later: an image that decoded, or a later
 * successful Resource Timing entry for the same URL.
 */
function resourceRecovered(
  target: HTMLElement,
  src: string | null,
  failedAt: number | null,
): boolean {
  if (
    target instanceof HTMLImageElement &&
    src !== null &&
    (target.currentSrc || target.src) === src &&
    target.complete &&
    target.naturalWidth > 0
  ) {
    return true;
  }
  if (!src || failedAt === null) {
    return false;
  }
  try {
    const absolute = new URL(src, getCurrentUrl()).href;
    return performance
      .getEntriesByName(absolute, "resource")
      .some(
        (entry) =>
          typeof PerformanceResourceTiming !== "undefined" &&
          entry instanceof PerformanceResourceTiming &&
          transferredResourceAfter(entry, failedAt),
      );
  } catch {
    return false;
  }
}

/** The original file behind a next/image URL (`/_next/image?url=...`). */
function nextImageSource(raw: string | null | undefined): string | null {
  if (!raw || !raw.includes("/_next/image")) {
    return null;
  }
  try {
    const inner = new URL(raw, getCurrentUrl()).searchParams.get("url");
    return inner ? describeUrl(inner) : null;
  } catch {
    return null;
  }
}

/**
 * A resource error interrupted by `pagehide` with no HTTP response (status 0,
 * never-sent, or no-request-start/unavailable timing) means the browser aborted
 * in-flight subresources because the user navigated away or closed the tab.
 */
export function isPagehideCancelledResource(details: {
  responseSource: string | null;
  responseStatus: number | null;
  resourceTimingPhase: string;
}): boolean {
  return (
    details.responseSource === "never-sent" ||
    details.responseStatus === 0 ||
    (details.responseStatus === null &&
      (details.resourceTimingPhase === "no-request-start" ||
        details.resourceTimingPhase === "unavailable"))
  );
}

/**
 * Headless crawlers and text-to-speech readers (Google-Read-Aloud, HubSpot
 * Crawler) execute page scripts cleanly while suppressing `<img>` downloads
 * before request start. Count those skipped image fetches only when the page
 * loaded other assets cleanly from our edge with zero HTTP errors.
 */
export function isCrawlerSkippedImageResource(details: {
  tag: string;
  browserAutomation: string | null;
  responseSource: string | null;
  responseStatus: number | null;
  resourceTimingPhase: string;
  nearbyAssetResponses?: number | null;
  nearbyAssetHttpErrors?: number | null;
}): boolean {
  return (
    details.tag === "img" &&
    details.browserAutomation !== null &&
    details.responseSource === "never-sent" &&
    details.responseStatus === 0 &&
    details.resourceTimingPhase === "no-request-start" &&
    (details.nearbyAssetResponses ?? 0) > 0 &&
    (details.nearbyAssetHttpErrors ?? 0) === 0
  );
}

/**
 * Browser extensions and ad blockers (e.g. Adblock 360 injecting
 * `filtering.adblock360.com/config/...` into `<head>`) insert foreign
 * cross-origin `<script>` elements that our app never creates. Count their
 * failed loads separately while keeping every same-origin, React-rendered, or
 * application-bundle script failure at warning level.
 */
export function isForeignCrossOriginScriptResource(details: {
  tag: string;
  applicationBundle: boolean;
  foreignElement: boolean;
  resourceOrigin: string | null;
  resourceExtensionOrigin: string | null;
}): boolean {
  return (
    details.tag === "script" &&
    !details.applicationBundle &&
    details.foreignElement &&
    (details.resourceOrigin === "cross-origin" ||
      details.resourceExtensionOrigin !== null)
  );
}

/**
 * Mobile browsers (e.g. Android Chrome) can abort a slow same-origin image
 * body mid-transfer when the tab goes hidden, firing `<img>` error after HTTP
 * 200 from our edge even though the asset and page are healthy (prod
 * `q-kQTvQms1zSwVHO`). Defer rechecking until the tab returns visible so
 * components like `ImageLogo` can retry cleanly; keep visible failures,
 * non-200 HTTP errors, and unrecovered visible retries at warning level.
 */
export function isHiddenAbortedEdgeImage(details: {
  tag: string;
  visibilityAtFailure: DocumentVisibilityState | null;
  resourceOrigin: string | null;
  responseSource: string | null;
  responseStatus: number | null;
  responseMediaType: string | null;
  nearbyAssetEdgeTransfers?: number | null;
  nearbyAssetHttpErrors?: number | null;
}): boolean {
  return (
    details.tag === "img" &&
    details.visibilityAtFailure === "hidden" &&
    details.resourceOrigin === "same-origin" &&
    details.responseSource === "edge" &&
    details.responseStatus === 200 &&
    details.responseMediaType === "image" &&
    (details.nearbyAssetEdgeTransfers ?? 0) > 0 &&
    details.nearbyAssetHttpErrors === 0
  );
}

/**
 * A same-origin image that received HTTP 200 from our edge, truncated mid-body
 * on a transient HTTP/2 drop (prod `q-kQTvQms1zSwVHO`), and then demonstrably
 * recovered via a retry (`recoveredLater === true`) is an expected transient
 * transport recovery rather than a persistent broken asset. Unrecovered images,
 * non-200 HTTP errors, and cross-origin failures stay at warning level.
 */
export function isRecoveredSameOriginEdgeImage(details: {
  tag: string;
  resourceOrigin: string | null;
  responseSource: string | null;
  responseStatus: number | null;
  responseMediaType: string | null;
  resourceFailureKind: string | null;
}): boolean {
  return (
    details.tag === "img" &&
    details.resourceOrigin === "same-origin" &&
    details.responseSource === "edge" &&
    details.responseStatus === 200 &&
    details.responseMediaType === "image" &&
    details.resourceFailureKind === "body-received"
  );
}

function handleWindowError(logger: EndpointLogger, event: Event): void {
  // Resource load failure (script/img/link/media): fires on the element,
  // reaches window only in the capture phase, and is not an ErrorEvent.
  if (!(event instanceof ErrorEvent)) {
    const target = event.target;
    if (target instanceof HTMLElement) {
      const failedAt =
        typeof performance === "undefined" ? null : performance.now();
      const tag = target.tagName.toLowerCase();
      const track =
        typeof HTMLTrackElement !== "undefined" &&
        target instanceof HTMLTrackElement
          ? target
          : null;
      const src =
        target instanceof HTMLImageElement || target instanceof HTMLMediaElement
          ? target.currentSrc || target.src
          : target instanceof HTMLScriptElement ||
              target instanceof HTMLIFrameElement ||
              target instanceof HTMLSourceElement
            ? target.src
            : target instanceof HTMLLinkElement
              ? target.href
              : (track?.src ?? null);
      const resource = describeUrl(src);
      const applicationBundle = isApplicationBundlePath(resource);
      const image = target instanceof HTMLImageElement ? target : null;
      let failedAttachmentTag: string | null = null;
      if (image && src) {
        void attachmentTargetTag(src, getCurrentUrl()).then((value) => {
          failedAttachmentTag = value;
          return value;
        });
      }
      const script = target instanceof HTMLScriptElement ? target : null;
      const scriptOrLink = script !== null || target instanceof HTMLLinkElement;
      const resourceFailedAt = Date.now();
      const visibilityAtFailure = getVisibilityState();
      const resourceContext = scriptOrLink
        ? {
            ...(script
              ? {
                  scriptAsync: script.async,
                  scriptDefer: script.defer,
                  scriptIsModule: script.type === "module",
                }
              : {}),
            documentReadyStateAtFailure: getReadyState(),
            visibilityAtFailure,
            nearbyHttpFailureAtFailure:
              nearbyBrowserTransportFailure("http", resourceFailedAt) ?? null,
            nearbyWebSocketFailureAtFailure:
              nearbyBrowserTransportFailure("websocket", resourceFailedAt) ??
              null,
          }
        : image
          ? { visibilityAtFailure }
          : undefined;
      const media =
        track || target instanceof HTMLSourceElement
          ? target.parentElement
          : target;
      const mediaDiagnostics =
        media instanceof HTMLMediaElement
          ? {
              mediaErrorCode: media.error?.code ?? null,
              mediaNetworkState: media.networkState,
              mediaReadyState: media.readyState,
              mediaSelectedSource: Boolean(media.currentSrc),
            }
          : undefined;
      const details = {
        source: "window.error.resource",
        tag,
        resource,
        // describeUrl keeps only http(s): a null resource with a
        // cross-origin, absolute src was a non-web scheme. Prod 2026-11-25:
        // "body > script" failures on /story with no resource timing at all,
        // most likely an extension-injected chrome-extension:// script.
        resourceScheme: resourceScheme(src),
        resourceExtensionOrigin: extensionOrigin(src ?? undefined),
        resourceSourceKind: resourceSourceKind(
          target.getAttribute(
            target instanceof HTMLLinkElement ? "href" : "src",
          ),
        ),
        imageUsesSrcset: image
          ? Boolean(
              image.getAttribute("srcset") ||
              image.parentElement?.tagName === "PICTURE",
            )
          : null,
        ...(image
          ? { imageHadLayoutBox: image.getClientRects().length > 0 }
          : {}),
        // ids are redacted from `resource`; a missing extension on a file URL
        // means the src was cut short (e.g. a markdown image mid-stream)
        resourceExt: urlExtension(src),
        isConnected: target.isConnected,
        // Which element: ours carry our classes; an extension's or a
        // translator's injected element does not
        element: describeElement(target),
        // src="" resolves to the page URL itself: an element rendered without
        // a source (or one an extension injected), not a missing file
        srcIsPageUrl:
          resource !== null && resource === describeUrl(getCurrentUrl()),
        // next/image hides the real file in ?url=: name it (path only)
        imageUrl: nextImageSource(src),
        // Static requests from a tab that still runs an older build can
        // fail after a rollout even though the current assets are intact.
        pageBuildId: resource?.startsWith("/_next/") ? currentBuildId() : null,
        applicationBundle,
        // Native media errors can identify decode, network, and unsupported
        // sources even when the failed load has no Resource Timing entry.
        ...(track
          ? {
              mediaTrackReadyState: track.readyState,
              mediaTrackMode: track.track.mode,
            }
          : {}),
        ...mediaDiagnostics,
        ...navigationTimingEvidence(),
        ...resourceTiming(src),
        // Next's loader also creates app asset elements outside React.
        foreignElement: !applicationBundle && !isReactRendered(target),
        ancestors: ancestorChain(target),
      };
      if (
        event.isTrusted &&
        isForeignCrossOriginScriptResource({
          tag,
          applicationBundle,
          foreignElement: details.foreignElement,
          resourceOrigin: details.resourceOrigin,
          resourceExtensionOrigin: details.resourceExtensionOrigin,
        })
      ) {
        logger.info(OperationalOutcome.FOREIGN_SCRIPT_LOAD_FAILED);
        return;
      }
      if (script && applicationBundle) {
        recordApplicationScriptFailure(
          {
            resource,
            edgeRequestId: details.edgeRequestId,
            responseStatus: details.responseStatus,
            timingPhase: details.resourceTimingPhase,
          },
          resourceFailedAt,
        );
      }
      const readScriptLifecycle =
        script && applicationBundle && event.isTrusted && failedAt !== null
          ? observeApplicationScriptFailure(
              script,
              getCurrentOrigin(),
              failedAt,
              true,
            )
          : null;
      // A transport receipt describes the bytes. The browser's load and CSP
      // events can arrive after the element error, even with HTTP 200.
      const recheck =
        readScriptLifecycle !== null ||
        details.responseSource === "never-sent" ||
        (applicationBundle && (details.responseStatus ?? 0) === 0) ||
        image !== null;
      const scriptLifecycleMetadata = (): {
        browserTransportDetail?: {
          scriptLoadLifecycle: ReturnType<
            NonNullable<typeof readScriptLifecycle>
          >;
        };
      } =>
        readScriptLifecycle
          ? {
              browserTransportDetail: {
                scriptLoadLifecycle: readScriptLifecycle(),
              },
            }
          : {};
      if (!recheck) {
        if (
          script &&
          applicationBundle &&
          wasChunkUrlHandledByReload(resource, resourceFailedAt)
        ) {
          logger.debug(
            "Resource failed to load: <script> already handled by chunk-reload",
            { resource },
          );
          return;
        }
        logger.warn(`Resource failed to load: <${tag}>`, {
          ...details,
          ...scriptLifecycleMetadata(),
          resourceLoadContext: resourceContext,
        });
        return;
      }
      const hiddenAbortedEdgeImage = isHiddenAbortedEdgeImage({
        tag,
        visibilityAtFailure,
        resourceOrigin: details.resourceOrigin,
        responseSource: details.responseSource,
        responseStatus: details.responseStatus,
        responseMediaType: details.responseMediaType,
        nearbyAssetEdgeTransfers: details.nearbyAssetEdgeTransfers,
        nearbyAssetHttpErrors: details.nearbyAssetHttpErrors,
      });
      let reported = false;
      let timer: ReturnType<typeof setTimeout> | null = null;
      let removeVisibilityRecheck: (() => void) | null = null;
      const reportRecheck = (completed: boolean): void => {
        if (reported) {
          return;
        }
        reported = true;
        if (timer !== null) {
          clearTimeout(timer);
          timer = null;
        }
        removeVisibilityRecheck?.();
        removeVisibilityRecheck = null;
        removePageHide();
        if (
          script &&
          applicationBundle &&
          wasChunkUrlHandledByReload(resource, resourceFailedAt)
        ) {
          logger.debug(
            "Resource failed to load: <script> already handled by chunk-reload",
            { resource, completed },
          );
          return;
        }
        if (
          completed &&
          event.isTrusted &&
          image &&
          resource !== null &&
          !resource.startsWith("/") &&
          hasVisibleMarkdownImageFallback(event)
        ) {
          logger.info(OperationalOutcome.MARKDOWN_IMAGE_FALLBACK);
          return;
        }
        if (
          completed &&
          image &&
          isCrawlerSkippedImageResource({
            tag,
            browserAutomation: identifyBrowserAutomation(getUserAgent()),
            responseSource: details.responseSource,
            responseStatus: details.responseStatus,
            resourceTimingPhase: details.resourceTimingPhase,
            nearbyAssetResponses: details.nearbyAssetResponses,
            nearbyAssetHttpErrors: details.nearbyAssetHttpErrors,
          })
        ) {
          logger.info(OperationalOutcome.CRAWLER_IMAGE_SKIPPED);
          return;
        }
        // Timing can be published after the element event. Exclude an old
        // load of this URL and any retry started after the failure.
        const failedTransferAtRecheck =
          completed && scriptOrLink && failedAt !== null
            ? resourceTiming(src, undefined, failedAt)
            : null;
        const scriptEvidence = scriptLifecycleMetadata();
        const recoveredLater = completed
          ? applicationBundle && script
            ? scriptEvidence.browserTransportDetail?.scriptLoadLifecycle
                .elementLoad?.element === "failed-element"
            : resourceRecovered(target, src, failedAt)
          : false;
        const log =
          (!completed && isPagehideCancelledResource(details)) ||
          (hiddenAbortedEdgeImage && (!completed || recoveredLater)) ||
          (completed &&
            recoveredLater &&
            isRecoveredSameOriginEdgeImage({
              tag,
              resourceOrigin: details.resourceOrigin,
              responseSource: details.responseSource,
              responseStatus: details.responseStatus,
              responseMediaType: details.responseMediaType,
              resourceFailureKind: details.resourceFailureKind,
            }))
            ? logger.info.bind(logger)
            : logger.warn.bind(logger);
        log(`Resource failed to load: <${tag}>`, {
          ...details,
          ...scriptEvidence,
          ...(failedAttachmentTag
            ? { attachmentTargetTag: failedAttachmentTag }
            : {}),
          ...(image && completed
            ? {
                imageStaysConnected: image.isConnected,
                imageHasLayoutBoxAtRecheck: image.getClientRects().length > 0,
                imageSourceChanged: (image.currentSrc || image.src) !== src,
                imageDecodedAtRecheck: image.complete && image.naturalWidth > 0,
              }
            : {}),
          resourceLoadContext: {
            ...resourceContext,
            ...(scriptOrLink
              ? { assetStaysConnected: target.isConnected }
              : {}),
            ...(script ? { scriptSourceChanged: script.src !== src } : {}),
            documentReadyStateAtRecheck: getReadyState(),
            visibilityAtRecheck: getVisibilityState(),
            failedTransferAtRecheck: failedTransferAtRecheck
              ? { ...failedTransferAtRecheck }
              : null,
            nearbyHttpFailure:
              nearbyBrowserTransportFailure("http", resourceFailedAt) ?? null,
            nearbyWebSocketFailure:
              nearbyBrowserTransportFailure("websocket", resourceFailedAt) ??
              null,
          },
          ...(completed
            ? {
                recoveredLater,
                recheckAfterMs: RESOURCE_RECHECK_MS,
              }
            : { recheckInterruptedBy: "pagehide" }),
        });
      };
      if (hiddenAbortedEdgeImage) {
        removeVisibilityRecheck = addDocumentListener(
          "visibilitychange",
          () => {
            if (getVisibilityState() === "visible" && timer === null) {
              removeVisibilityRecheck?.();
              removeVisibilityRecheck = null;
              timer = setTimeout(
                () => reportRecheck(true),
                RESOURCE_RECHECK_MS,
              );
            }
          },
        );
      } else {
        timer = setTimeout(() => reportRecheck(true), RESOURCE_RECHECK_MS);
      }
      const removePageHide = addWindowListener("pagehide", () =>
        reportRecheck(false),
      );
    }
    return;
  }
  const error = event.error instanceof Error ? event.error : null;
  if (error && !claimErrorReport(error)) {
    return;
  }
  const file = describeUrl(event.filename);
  const navigation = navigationTimingEvidence();
  const fromPageDocument =
    file !== null && file === describeUrl(getCurrentUrl());
  const fromNavigationDocument =
    file !== null && file === navigation.documentNavigationPath;
  const context = {
    source: "window.onerror",
    file,
    line: event.lineno,
    column: event.colno,
    pageBuildId: currentBuildId(),
    ...navigation,
    browserTransportDetail: routeRenderTransportEvidence(Date.now()),
    // After a client navigation an inline script can still name the initial HTML URL.
    fromPageDocument,
    fromNavigationDocument,
  };
  if (error) {
    if (
      isBraveWalletInjectionException({
        isTrusted: event.isTrusted,
        fromDocument: fromPageDocument || fromNavigationDocument,
        lineno: event.lineno,
        colno: event.colno,
        filename: event.filename,
        errorName: error.name,
        errorMessage: error.message,
        errorStack: error.stack,
        userAgent: getUserAgent(),
        maxTouchPoints: getMaxTouchPoints(),
      })
    ) {
      logger.info(OperationalOutcome.BRAVE_WALLET_EXCEPTION);
      return;
    }
    const attributed = attributeErrorSource({
      message: error.message,
      filename: event.filename,
      lineno: event.lineno,
      stack: error.stack,
    });
    if (
      recordExtensionException(
        logger,
        "window.onerror",
        attributed,
        error.message,
        error.stack,
        event.filename,
      )
    ) {
      return;
    }
    const navigationDocumentUrl = navigation.documentNavigationPath
      ? `${getCurrentOrigin()}${navigation.documentNavigationPath}`
      : undefined;
    if (
      isHostWebViewBridgeException({
        isTrusted: event.isTrusted,
        fromDocument: fromPageDocument || fromNavigationDocument,
        errorName: error.name,
        attributed,
        stack: error.stack,
        documentUrls: [getCurrentUrl(), navigationDocumentUrl],
      })
    ) {
      logger.info(OperationalOutcome.WEBVIEW_BRIDGE_EXCEPTION, {
        source: "window.onerror",
        injectedGlobal: attributed.injectedGlobal,
        injectedBy: attributed.injectedBy,
      });
      return;
    }
    if (isChunkLoadError(error)) {
      handleChunkLoadFailure(logger, {
        source: "window.onerror",
        error,
        context,
      });
      return;
    }
    const dom =
      fromPageDocument || fromNavigationDocument || error.name === "RangeError"
        ? getDomEnvironmentHints()
        : null;
    const report = sourceReport("Uncaught error", error.message, attributed);
    const foreignPage = foreignPageEvidence(
      attributed,
      null,
      getCurrentPathname(),
    );
    const inlineElse =
      error.name === "SyntaxError" &&
      /Unexpected token ['"]?else\b/.test(error.message) &&
      event.lineno === 1 &&
      event.colno > 0 &&
      (fromPageDocument || fromNavigationDocument)
        ? inlineElseScriptEvidence(event.colno)
        : null;
    logger.error(report.text, error, {
      ...context,
      ...report.meta,
      browserTransportDetail: {
        ...context.browserTransportDetail,
        exceptionStackShape: readExceptionStackShape(error.stack),
      },
      ...renderLoopMetadata(error.message),
      ...serverRenderErrorEvidence(error),
      ...(inlineElse ?? {}),
      ...(foreignPage ?? {}),
      extensionOrigin: extensionOrigin(error.stack),
      browserStackEvidence: browserStackEvidence(error.stack),
      ...(dom
        ? {
            translatedClass: dom.translatedClass,
            fontWrapperCount: dom.fontWrapperCount,
            extensionMarkers: dom.extensionMarkers,
            googleSearchApp: /\bGSA\//.test(getUserAgent()),
          }
        : {}),
    });
    return;
  }
  // Browsers can hide an uncaught script exception's source and stack.
  const opaqueCrossOrigin = !event.filename && event.lineno === 0;
  const message = event.message || "unknown";
  const attributed = attributeErrorSource({
    message,
    filename: event.filename,
    lineno: event.lineno,
  });
  const report = sourceReport("Uncaught error", message, attributed);
  const opaqueScriptTiming =
    attributed.errorSource === "opaque-cross-origin"
      ? readOpaqueScriptTiming()
      : null;
  const opaqueDom = opaqueCrossOrigin ? getDomEnvironmentHints() : null;
  const opaqueDiag = opaqueDom
    ? collectOpaqueCrossOriginDiagnostics(
        getUserAgent(),
        opaqueDom,
        getMaxTouchPoints(),
      )
    : null;
  const foreignPage = foreignPageEvidence(
    attributed,
    opaqueDiag?.opaqueErrorHint ?? null,
    getCurrentPathname(),
  );
  const scriptElementLoads =
    attributed.errorSource === "opaque-cross-origin"
      ? opaqueScriptElementLoads()
      : null;
  const opaqueExecutingScript =
    attributed.errorSource === "opaque-cross-origin" && event.isTrusted
      ? executingScriptEvidence()
      : null;
  if (
    isIosBraveOpaqueScriptError({
      isTrusted: event.isTrusted,
      message,
      filename: event.filename,
      lineno: event.lineno,
      colno: event.colno,
      hasErrorObject: Boolean(event.error),
      errorSource: attributed.errorSource,
      opaqueDiag,
      opaqueScriptTiming,
      scriptElementLoads: scriptElementLoads?.latest ?? [],
      executingScript: opaqueExecutingScript,
    })
  ) {
    logger.info(OperationalOutcome.IOS_BRAVE_OPAQUE_SCRIPT_ERROR, {
      source: "window.onerror",
      opaqueErrorHint: opaqueDiag?.opaqueErrorHint ?? null,
      pageOccurrence: foreignPage?.pageOccurrence ?? null,
    });
    return;
  }
  const metadata = {
    ...context,
    ...report.meta,
    ...(foreignPage ?? {}),
    opaqueCrossOrigin,
    ...(attributed.errorSource === "opaque-cross-origin"
      ? {
          browserTransportDetail: {
            ...context.browserTransportDetail,
            opaqueErrorEventTrusted: event.isTrusted,
            opaqueScriptTiming,
            opaqueScriptElementLoads: scriptElementLoads,
            opaqueExecutingScript,
            opaqueInteraction: event.isTrusted ? readOpaqueInteraction() : null,
            opaqueNearbyHttp: event.isTrusted
              ? (browserTransportComparison("http", Date.now()) ?? null)
              : null,
          },
        }
      : {}),
    // DOM and timing observations can suggest a source. The error itself
    // does not identify a script.
    ...(opaqueDom && opaqueDiag
      ? {
          pageOrigin: opaqueDiag.pageOrigin,
          crossOriginScripts: opaqueDiag.crossOriginScripts,
          crossOriginScriptsWithoutCors:
            opaqueDiag.crossOriginScriptsWithoutCors,
          sameOriginScriptsWithoutCors: opaqueDiag.sameOriginScriptsWithoutCors,
          crossOriginIframes: opaqueDiag.crossOriginIframes,
          isEmbeddedDocument: opaqueDiag.isEmbeddedDocument,
          opaqueErrorHint: opaqueDiag.opaqueErrorHint,
          translatedClass: opaqueDom.translatedClass,
          fontWrapperCount: opaqueDom.fontWrapperCount,
          extensionMarkers: opaqueDom.extensionMarkers,
        }
      : {}),
    // The browser message provides no observer or observed element. These
    // surfaces narrow the available scenarios for a local reproduction.
    ...(message.includes("ResizeObserver loop")
      ? {
          radixPopperOpen:
            querySelector("[data-radix-popper-content-wrapper]") !== null,
          popperRole:
            querySelector(
              '[data-radix-popper-content-wrapper] :is([role="menu"],[role="listbox"],[role="dialog"],[role="tooltip"])',
            )?.getAttribute("role") ?? null,
          popperInsideScrollArea:
            querySelector(
              "[data-radix-scroll-area-viewport] [data-radix-popper-content-wrapper]",
            ) !== null,
          radixScrollArea:
            querySelector("[data-radix-scroll-area-viewport]") !== null,
          activeElement: describeActiveElement(),
        }
      : {}),
  };
  if (isResizeObserverLoopMessage(message)) {
    observeResizeObserverDelivery(event.isTrusted, (resizeObserverDelivery) => {
      if (
        event.isTrusted &&
        !opaqueCrossOrigin &&
        isSettledResizeObserverDelivery(resizeObserverDelivery)
      ) {
        logger.info(OperationalOutcome.RESIZE_OBSERVER_SETTLED, {
          source: "window.onerror",
          elapsedMs: resizeObserverDelivery.elapsedMs ?? null,
        });
        return;
      }
      logger.error(report.text, {
        ...metadata,
        browserTransportDetail: {
          ...context.browserTransportDetail,
          resizeObserverDelivery,
        },
      });
    });
    return;
  }
  logger.error(report.text, metadata);
}

/** A document URL cannot name the script. Record positional evidence without
 * reporting script text, which can contain private HTML payloads. */
function inlineElseScriptEvidence(column: number): {
  inlineScriptCount: number;
  inlineScriptsWithElseAtColumn: number;
} {
  let inlineScriptCount = 0;
  let inlineScriptsWithElseAtColumn = 0;
  const scripts =
    querySelector("html")?.querySelectorAll<HTMLScriptElement>("script");
  for (const script of scripts ?? []) {
    if (
      script.src ||
      (script.type &&
        !/^(module|text\/javascript|application\/javascript)$/i.test(
          script.type,
        ))
    ) {
      continue;
    }
    inlineScriptCount++;
    if (
      /\belse\b/.test(script.text.slice(Math.max(0, column - 2), column + 5))
    ) {
      inlineScriptsWithElseAtColumn++;
    }
  }
  return { inlineScriptCount, inlineScriptsWithElseAtColumn };
}

export type OpaqueCrossOriginHint =
  | "cross-origin-script-without-cors"
  | "cross-origin-script"
  | "google-translate-frame"
  | "ios-brave-webkit"
  | "ereader-qtwebengine"
  | "embedded-document"
  | "extension-or-content-script";

export interface OpaqueCrossOriginHintInput {
  crossOriginScripts: string;
  crossOriginScriptsWithoutCors: string;
  extensionMarkers: string;
  translatedClass: boolean;
  isEmbeddedDocument: boolean;
  userAgent: string;
  /** navigator.maxTouchPoints; iPadOS/iOS "desktop mode" reports a Mac UA. */
  maxTouchPoints?: number;
}

/**
 * Brave for iOS: the UA carries the Brave token on WebKit (no Chrome engine).
 * In "desktop mode" it reports a Macintosh UA (prod 2026-11-30, tab
 * 004b2502: same device, iPhone UA, then a Mac UA after switching); a touch
 * screen tells it apart from a real Mac.
 */
function isIosBraveWebKit(userAgent: string, maxTouchPoints: number): boolean {
  if (!/\bBrave\b/i.test(userAgent) || /\b(?:Chrome|CriOS)\//.test(userAgent)) {
    return false;
  }
  if (/\b(?:iPhone|iPad|iPod)\b/i.test(userAgent)) {
    return true;
  }
  return (
    /\bMacintosh\b/.test(userAgent) &&
    /\bAppleWebKit\//.test(userAgent) &&
    maxTouchPoints > 1
  );
}

const INTERACTION_CAPTURE_WINDOW_MS = 10_000;
let lastTrustedInteraction: {
  type: "click" | "submit";
  control: string | null;
  path: string;
  at: number;
} | null = null;

function recordTrustedInteraction(
  event: Event,
  type: "click" | "submit",
): void {
  if (!event.isTrusted) {
    return;
  }
  const control =
    event.target instanceof Element
      ? event.target.closest("a,button,input,select,textarea,form")
      : null;
  lastTrustedInteraction = {
    type,
    control: control?.localName ?? null,
    path: getCurrentPathname(),
    at: performance.now(),
  };
}

function readOpaqueInteraction(): {
  type: "click" | "submit";
  control: string | null;
  samePath: boolean;
  ageMs: number;
} | null {
  if (lastTrustedInteraction === null) {
    return null;
  }
  const ageMs = Math.round(performance.now() - lastTrustedInteraction.at);
  if (ageMs > INTERACTION_CAPTURE_WINDOW_MS) {
    return null;
  }
  return {
    type: lastTrustedInteraction.type,
    control: lastTrustedInteraction.control,
    samePath: lastTrustedInteraction.path === getCurrentPathname(),
    ageMs,
  };
}

/**
 * Pure classification of the most likely source behind an opaque cross-origin
 * "Script error." so triage can distinguish missing CORS attributes on real
 * scripts from browser/WebView content-script injections (iOS Brave, eReaders,
 * translation overlays).
 */
export function inferOpaqueCrossOriginHint(
  input: OpaqueCrossOriginHintInput,
): OpaqueCrossOriginHint {
  if (input.crossOriginScriptsWithoutCors.length > 0) {
    return "cross-origin-script-without-cors";
  }
  if (input.crossOriginScripts.length > 0) {
    return "cross-origin-script";
  }
  if (isIosBraveWebKit(input.userAgent, input.maxTouchPoints ?? 0)) {
    return "ios-brave-webkit";
  }
  if (
    /\beReader\b/i.test(input.userAgent) &&
    /\bQtWebEngine\b/i.test(input.userAgent)
  ) {
    return "ereader-qtwebengine";
  }
  if (
    input.translatedClass ||
    input.extensionMarkers.includes("googleTranslateFrame")
  ) {
    return "google-translate-frame";
  }
  if (input.isEmbeddedDocument) {
    return "embedded-document";
  }
  return "extension-or-content-script";
}

interface OpaqueCrossOriginDiagnostics {
  pageOrigin: string;
  crossOriginScripts: string;
  crossOriginScriptsWithoutCors: string;
  sameOriginScriptsWithoutCors: number;
  crossOriginIframes: string;
  isEmbeddedDocument: boolean;
  opaqueErrorHint: OpaqueCrossOriginHint;
}

type OpaqueScriptResource = Pick<
  PerformanceResourceTiming,
  "name" | "initiatorType" | "responseEnd"
> & {
  responseStatus?: number;
  serverTiming?: readonly Pick<
    PerformanceServerTiming,
    "name" | "description"
  >[];
};

type ScriptPolicy = "module" | "classic-cors" | "classic-no-cors" | "mixed";

type OpaqueScriptKind =
  | "applicationBundle"
  | "sameOriginScript"
  | "crossOriginScript"
  | "nonHttpScript";

type OpaqueScriptTiming = Record<
  OpaqueScriptKind,
  {
    responseEndAgeMs: number;
    responseStatus: number | null;
    initiator: string;
    domPolicy: ScriptPolicy | null;
    applicationAsset: string | null;
    edgeRequestId: string | null;
    scriptProxy: ReturnType<typeof scriptProxyFromFrame>;
  } | null
>;

/** Record the nearest observed transfers for each script kind. Resource timing
 * shows fetch completion, and may omit scripts injected by the browser. */
export function opaqueScriptTimingEvidence(
  entries: readonly OpaqueScriptResource[],
  pageOrigin: string,
  reportedAt: number,
  scripts?: Iterable<Pick<HTMLScriptElement, "src" | "type" | "crossOrigin">>,
): OpaqueScriptTiming {
  const domPolicies = new Map<string, ScriptPolicy>();
  for (const script of scripts ?? []) {
    if (!script.src) {
      continue;
    }
    const policy =
      script.type === "module"
        ? "module"
        : script.crossOrigin !== null
          ? "classic-cors"
          : "classic-no-cors";
    const previous = domPolicies.get(script.src);
    domPolicies.set(
      script.src,
      previous && previous !== policy ? "mixed" : policy,
    );
  }
  const latest: OpaqueScriptTiming = {
    applicationBundle: null,
    sameOriginScript: null,
    crossOriginScript: null,
    nonHttpScript: null,
  };
  for (const entry of entries) {
    if (
      (entry.initiatorType !== "script" && entry.initiatorType !== "link") ||
      !(entry.responseEnd > 0 && entry.responseEnd <= reportedAt)
    ) {
      continue;
    }
    let url: URL;
    try {
      url = new URL(entry.name);
    } catch {
      continue;
    }
    const applicationBundle =
      url.origin === pageOrigin &&
      isApplicationBundlePath(url.pathname) &&
      url.pathname.endsWith(".js");
    if (entry.initiatorType === "link" && !applicationBundle) {
      continue;
    }
    const kind = applicationBundle
      ? "applicationBundle"
      : url.protocol !== "https:" && url.protocol !== "http:"
        ? "nonHttpScript"
        : url.origin === pageOrigin
          ? "sameOriginScript"
          : "crossOriginScript";
    const age = reportedAt - entry.responseEnd;
    const previous = latest[kind];
    if (!previous || age < previous.responseEndAgeMs) {
      latest[kind] = {
        responseEndAgeMs: age,
        responseStatus: entry.responseStatus ?? null,
        initiator: entry.initiatorType,
        domPolicy: domPolicies.get(entry.name) ?? null,
        applicationAsset: applicationBundle ? url.pathname : null,
        edgeRequestId:
          url.origin === pageOrigin
            ? readEdgeRequestId(
                entry.serverTiming?.find(
                  ({ name }) => name === EDGE_REQUEST_TIMING_METRIC,
                )?.description,
              )
            : null,
        scriptProxy: scriptProxyFromFrame(entry.name),
      };
    }
  }
  for (const sample of Object.values(latest)) {
    if (sample) {
      sample.responseEndAgeMs = Math.round(sample.responseEndAgeMs);
    }
  }
  return latest;
}

type ScriptElementLoad = NonNullable<
  ReturnType<typeof scriptLocationEvidence>
> & {
  script: WeakRef<HTMLScriptElement> | null;
  loadedAt: number;
  policy: Exclude<ScriptPolicy, "mixed">;
};

const latestScriptLoads = new Map<
  ScriptElementLoad["kind"],
  ScriptElementLoad
>();
let scriptLoadCaptureStartedAtMs: number | null = null;

function recordScriptElementLoad(event: Event): void {
  if (!event.isTrusted || !(event.target instanceof HTMLScriptElement)) {
    return;
  }
  const script = event.target;
  const origin = getCurrentOrigin();
  const loadedAt = performance.now();
  recordApplicationScriptElementLoad(script, origin, loadedAt);
  const location = scriptLocationEvidence(script.src, origin);
  if (!location || location.kind === "inline") {
    return;
  }
  latestScriptLoads.set(location.kind, {
    ...location,
    script: typeof WeakRef === "undefined" ? null : new WeakRef(script),
    loadedAt,
    policy:
      script.type === "module"
        ? "module"
        : script.crossOrigin !== null
          ? "classic-cors"
          : "classic-no-cors",
  });
}

/** Element load observations complement transfer timing. They can survive
 * removal of a script from the DOM, and do not identify the throwing script. */
function opaqueScriptElementLoads(): {
  captureStartedAtMs: number | null;
  latest: {
    kind: ScriptElementLoad["kind"];
    origin: string | null;
    applicationAsset: string | null;
    loadAgeMs: number;
    connectedAtReport: boolean | null;
    policy: ScriptElementLoad["policy"];
  }[];
} {
  const reportedAt = performance.now();
  return {
    captureStartedAtMs: scriptLoadCaptureStartedAtMs,
    latest: Array.from(latestScriptLoads.values(), (load) => ({
      kind: load.kind,
      origin: load.origin,
      applicationAsset: load.applicationAsset,
      loadAgeMs: Math.round(reportedAt - load.loadedAt),
      connectedAtReport: load.script?.deref()?.isConnected ?? null,
      policy: load.policy,
    })),
  };
}

function readOpaqueScriptTiming(): OpaqueScriptTiming | null {
  try {
    if (typeof PerformanceResourceTiming === "undefined") {
      return null;
    }
    const reportedAt = performance.now();
    const entries = performance
      .getEntriesByType("resource")
      .filter((entry) => entry instanceof PerformanceResourceTiming);
    const scripts =
      querySelector("html")?.querySelectorAll<HTMLScriptElement>("script[src]");
    return opaqueScriptTimingEvidence(
      entries,
      getCurrentOrigin(),
      reportedAt,
      scripts,
    );
  } catch {
    return null;
  }
}

/** Inspect DOM scripts, iframes, and CORS attributes when an opaque Script error fires. */
function collectOpaqueCrossOriginDiagnostics(
  userAgent: string,
  domHints: ReturnType<typeof getDomEnvironmentHints>,
  maxTouchPoints: number,
): OpaqueCrossOriginDiagnostics {
  const pageOrigin = getCurrentOrigin();
  const crossOriginScripts = crossOriginScriptOrigins();
  const missingCorsOrigins = new Set<string>();
  let sameOriginScriptsWithoutCors = 0;
  const iframeOrigins = new Set<string>();
  try {
    const scripts =
      querySelector("html")?.querySelectorAll<HTMLScriptElement>("script[src]");
    for (const script of scripts ?? []) {
      if (!script.src) {
        continue;
      }
      let origin: string;
      try {
        origin = new URL(script.src, pageOrigin).origin;
      } catch {
        continue;
      }
      if (origin === "null") {
        continue;
      }
      const hasCors = Boolean(
        script.getAttribute("crossorigin") !== null || script.crossOrigin,
      );
      if (origin === pageOrigin) {
        if (!hasCors) {
          sameOriginScriptsWithoutCors++;
        }
      } else if (!hasCors && missingCorsOrigins.size < 8) {
        missingCorsOrigins.add(origin);
      }
    }
    const iframes =
      querySelector("html")?.querySelectorAll<HTMLIFrameElement>("iframe[src]");
    for (const iframe of iframes ?? []) {
      if (iframeOrigins.size >= 4) {
        break;
      }
      if (!iframe.src) {
        continue;
      }
      try {
        const origin = new URL(iframe.src, pageOrigin).origin;
        if (origin !== "null" && origin !== pageOrigin) {
          iframeOrigins.add(origin);
        }
      } catch {
        // Ignore unparseable iframe src
      }
    }
  } catch {
    // Diagnostics must never throw
  }
  let isEmbeddedDocument = false;
  try {
    isEmbeddedDocument =
      globalThis.top !== undefined && globalThis.top !== globalThis.self;
  } catch {
    isEmbeddedDocument = true;
  }
  const crossOriginScriptsWithoutCors = [...missingCorsOrigins].join(", ");
  return {
    pageOrigin,
    crossOriginScripts,
    crossOriginScriptsWithoutCors,
    sameOriginScriptsWithoutCors,
    crossOriginIframes: [...iframeOrigins].join(", "),
    isEmbeddedDocument,
    opaqueErrorHint: inferOpaqueCrossOriginHint({
      crossOriginScripts,
      crossOriginScriptsWithoutCors,
      extensionMarkers: domHints.extensionMarkers,
      translatedClass: domHints.translatedClass,
      isEmbeddedDocument,
      userAgent,
      maxTouchPoints,
    }),
  };
}

/** Origins of cross-origin scripts on the page (max 8).
 * Timing history can be unavailable or evict older scripts. */
function crossOriginScriptOrigins(): string {
  try {
    const origins = new Set<string>();
    for (const entry of performance.getEntriesByType("resource")) {
      if (
        !(entry instanceof PerformanceResourceTiming) ||
        entry.initiatorType !== "script"
      ) {
        continue;
      }
      const origin = new URL(entry.name).origin;
      if (origin !== getCurrentOrigin()) {
        origins.add(origin);
      }
      if (origins.size >= 8) {
        break;
      }
    }
    const scripts =
      querySelector("html")?.querySelectorAll<HTMLScriptElement>("script[src]");
    for (const script of scripts ?? []) {
      if (origins.size >= 8) {
        break;
      }
      if (script.src) {
        const origin = new URL(script.src).origin;
        if (origin !== "null" && origin !== getCurrentOrigin()) {
          origins.add(origin);
        }
      }
    }
    return [...origins].join(", ");
  } catch {
    return "";
  }
}

/** tag#id of the focused element (what the user was interacting with). */
function describeActiveElement(): string | null {
  const active = querySelector(":focus");
  if (!(active instanceof HTMLElement)) {
    return null;
  }
  return `${active.tagName.toLowerCase()}${active.id ? `#${active.id}` : ""}`;
}

function handleUnhandledRejection(
  logger: EndpointLogger,
  event: PromiseRejectionEvent,
): void {
  // PromiseRejectionEvent.reason is typed `any`; narrow before use.
  const reason:
    | Error
    | string
    | number
    | boolean
    | null
    | undefined
    | Record<string, string> = event.reason;
  if (reason instanceof Error) {
    if (!claimErrorReport(reason)) {
      return;
    }
    const attributed = attributeErrorSource({
      message: reason.message,
      stack: reason.stack,
    });
    if (
      recordExtensionException(
        logger,
        "unhandledrejection",
        attributed,
        reason.message,
        reason.stack,
      )
    ) {
      return;
    }
    // A user/navigation cancel, not a failure
    if (reason.name === "AbortError") {
      logger.warn(`Unhandled promise rejection (abort): ${reason.message}`, {
        source: "unhandledrejection",
        errorName: reason.name,
      });
      return;
    }
    if (isChunkLoadError(reason)) {
      handleChunkLoadFailure(logger, {
        source: "unhandledrejection",
        error: reason,
      });
      return;
    }
    const report = sourceReport(
      "Unhandled promise rejection",
      reason.message,
      attributed,
    );
    logger.error(report.text, reason, {
      source: "unhandledrejection",
      ...report.meta,
      ...(foreignPageEvidence(attributed, null, getCurrentPathname()) ?? {}),
      browserTransportDetail: {
        ...navigationTimingEvidence(),
        ...routeRenderTransportEvidence(Date.now()),
        exceptionStackShape: readExceptionStackShape(reason.stack),
      },
      ...renderLoopMetadata(reason.message),
      ...serverRenderErrorEvidence(reason),
      extensionOrigin: extensionOrigin(reason.stack),
      browserStackEvidence: browserStackEvidence(reason.stack),
    });
    return;
  }
  const details = describeNonErrorRejection(reason);
  if (details.reasonStack) {
    const attributed = attributeErrorSource({
      message: details.summary,
      stack: details.reasonStack,
    });
    if (
      recordExtensionException(
        logger,
        "unhandledrejection",
        attributed,
        details.summary,
        details.reasonStack,
      )
    ) {
      return;
    }
    const report = sourceReport(
      "Unhandled promise rejection",
      details.summary,
      attributed,
    );
    logger.error(report.text, {
      source: "unhandledrejection",
      reasonType: details.reasonType,
      reasonClass: details.reasonClass,
      errorName: details.reasonName ?? details.reasonClass,
      errorStack: details.reasonStack,
      reasonEventType: details.reasonEventType,
      reasonCode: details.reasonCode,
      reasonKeys: details.reasonKeys,
      ...report.meta,
      ...(foreignPageEvidence(attributed, null, getCurrentPathname()) ?? {}),
      browserTransportDetail: {
        ...navigationTimingEvidence(),
        ...routeRenderTransportEvidence(Date.now()),
        exceptionStackShape: readExceptionStackShape(details.reasonStack),
      },
      extensionOrigin: extensionOrigin(details.reasonStack),
      browserStackEvidence: browserStackEvidence(details.reasonStack),
    });
    return;
  }
  logger.error(`Unhandled promise rejection: ${details.summary}`, {
    source: "unhandledrejection",
    reasonType: details.reasonType,
    reasonClass: details.reasonClass,
    reasonName: details.reasonName,
    reasonEventType: details.reasonEventType,
    reasonCode: details.reasonCode,
    reasonKeys: details.reasonKeys,
  });
}

/** CSP reports keywords as well as URLs. Resolve URLs without logging data payloads. */
export function describeCspViolation(
  event: Pick<
    SecurityPolicyViolationEvent,
    | "blockedURI"
    | "sourceFile"
    | "lineNumber"
    | "columnNumber"
    | "disposition"
    | "effectiveDirective"
    | "originalPolicy"
    | "statusCode"
  >,
): {
  blocked: string | null;
  file: string | null;
  line: number;
  column: number;
  policyDisposition: SecurityPolicyViolationEvent["disposition"];
  blockedApplicationBundle: boolean;
  sourceApplicationBundle: boolean;
  policySourceDirective: string | null;
  policyListsSelf: boolean;
  policyBlocksAllSources: boolean;
  policyHasNonceOrHash: boolean;
  policyUsesStrictDynamic: boolean;
  documentStatus: number | null;
} {
  const keyword = [
    "inline",
    "eval",
    "wasm-eval",
    "trusted-types-policy",
    "trusted-types-sink",
  ].find((value) => value === event.blockedURI);
  const scheme = keyword
    ? null
    : (/^[a-z][a-z0-9+.-]*:/i.exec(event.blockedURI)?.[0].toLowerCase() ??
      resourceScheme(event.blockedURI));
  const blocked =
    keyword ??
    (scheme === "http:" || scheme === "https:"
      ? describeUrl(event.blockedURI)
      : scheme);
  const file = describeUrl(event.sourceFile);
  const directives = event.originalPolicy
    .split(";")
    .map((directive) => directive.trim().toLowerCase().split(/\s+/));
  const sourceDirectives =
    event.effectiveDirective === "script-src-elem" ||
    event.effectiveDirective === "script-src-attr"
      ? [event.effectiveDirective, "script-src", "default-src"]
      : event.effectiveDirective === "script-src"
        ? ["script-src", "default-src"]
        : [];
  const matched = sourceDirectives
    .map((name) => directives.find(([directive]) => directive === name))
    .find((directive) => directive !== undefined);
  const [policySourceDirective = null, ...sources] = matched ?? [];
  return {
    blocked,
    file,
    line: event.lineNumber,
    column: event.columnNumber,
    policyDisposition: event.disposition,
    blockedApplicationBundle: isApplicationBundlePath(blocked),
    sourceApplicationBundle: isApplicationBundlePath(file),
    policySourceDirective,
    policyListsSelf: sources.includes("'self'"),
    policyBlocksAllSources:
      matched !== undefined &&
      (sources.length === 0 ||
        (sources.length === 1 && sources[0] === "'none'")),
    policyHasNonceOrHash: sources.some((source) =>
      /^'(?:nonce|sha256|sha384|sha512)-/.test(source),
    ),
    policyUsesStrictDynamic: sources.includes("'strict-dynamic'"),
    documentStatus: event.statusCode > 0 ? event.statusCode : null,
  };
}

function handleCspViolation(
  logger: EndpointLogger,
  event: SecurityPolicyViolationEvent,
): void {
  recordApplicationScriptPolicyBlock(
    event,
    getCurrentOrigin(),
    performance.now(),
  );
  logger.warn(`CSP blocked ${event.effectiveDirective}`, {
    source: "securitypolicyviolation",
    directive: event.effectiveDirective,
    ...describeCspViolation(event),
    browserTransportDetail: navigationTimingEvidence(),
  });
}

/**
 * Install the listeners once per page. Later calls (locale change, HMR,
 * a second provider) just swap the logger the listeners report through.
 */
export function installGlobalErrorListeners(logger: EndpointLogger): void {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }
  const alreadyInstalled = globalThis.__vibeGlobalErrorListeners !== undefined;
  globalThis.__vibeGlobalErrorListeners = logger;
  if (alreadyInstalled) {
    return;
  }
  const current = (): EndpointLogger =>
    globalThis.__vibeGlobalErrorListeners ?? logger;
  addWindowListener(
    "click",
    (event) => recordTrustedInteraction(event, "click"),
    {
      capture: true,
      passive: true,
    },
  );
  addWindowListener(
    "submit",
    (event) => recordTrustedInteraction(event, "submit"),
    {
      capture: true,
      passive: true,
    },
  );
  addWindowListener(
    "error",
    (event) => {
      try {
        handleWindowError(current(), event);
      } catch {
        // reporting must never throw into the page
      }
    },
    // capture: resource load errors don't bubble
    true,
  );
  addWindowListener("unhandledrejection", (event) => {
    try {
      handleUnhandledRejection(current(), event);
    } catch {
      // reporting must never throw into the page
    }
  });
  addDocumentListener("securitypolicyviolation", (event) => {
    try {
      handleCspViolation(current(), event);
    } catch {
      // reporting must never throw into the page
    }
  });
  scriptLoadCaptureStartedAtMs = Math.round(performance.now());
  querySelector("html")?.addEventListener(
    "load",
    recordScriptElementLoad,
    true,
  );
  observeChunkReloadOutcome(logger);
  reportEnvPlaceholderLeaks(logger);
}

/**
 * Client env keys that still held their build sentinel at load time
 * (define-env-client.ts fell back to the default). Always a deploy bug: the
 * served bundle skipped the start-time runtime env patch.
 */
function reportEnvPlaceholderLeaks(logger: EndpointLogger): void {
  const leaks = takeClientEnvPlaceholderLeaks();
  if (!leaks?.length) {
    return;
  }
  logger.error("[env] Unpatched runtime env placeholder reached the browser", {
    keys: leaks.join(", ").slice(0, 500),
    buildId: currentBuildId(),
    errorSource: "runtime-env-patch",
  });
}
