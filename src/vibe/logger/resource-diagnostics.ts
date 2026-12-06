/**
 * Network diagnostics for failed resources and chunks: which URL (ids
 * redacted, no query), what Resource Timing saw. Client-safe, no imports
 * beyond browser helpers, so both the global listeners and the chunk reload
 * guard can use it without an import cycle.
 */

import { getCurrentScript } from "next-vibe/ui/lib/dom";
import { getCurrentOrigin, getCurrentUrl } from "next-vibe/ui/lib/location";

import { sanitizeTelemetryUrl } from "../core/utils/telemetry-url";
import {
  EDGE_REQUEST_TIMING_METRIC,
  EDGE_TIMING_METRIC,
  PROXY_TIMING_METRIC,
  type ProxyTimingStage,
  readEdgeRequestId,
  readEdgeTimingNode,
  readProxyTimingStage,
} from "../realtime/core/proxy-timing";
import { sanitizeRoutePath } from "./client-context";
import {
  DOCUMENT_LEAD_TIMING_METRIC,
  readDocumentLeadState,
} from "./document-lead-timing";

// Match the public JS/CSS paths recorded in both Caddy edge logs.
// Content-hashed build files carry no user data. App Router segment chunks
// keep their route folders ("app/%5Blocale%5D/threads/page-<hash>.js"): the
// id sanitizer used to turn the hashed file name into ":id", so a stale-build
// miss could not be matched to a build (prod 2026-11-26 10:06 Firefox row).
const NEXT_BUNDLE_PATH =
  /^\/_next\/static\/(?:chunks|css|media)\/[A-Za-z0-9_./~%()[\]@-]+\.(?:js|css|woff2?|ttf|otf)$/;
// Keep the same shipped badge names that the edge can record on a 5xx.
const PUBLIC_BADGE_PATH =
  /^\/images\/badges\/(?:(?:dang|postmake|toolpilot)-(?:dark|light)\.png|(?:aitoolscapital|bestekitools)-(?:dark|light)\.svg|opensourcealternatives\.svg|whatsthebigdata\.jpg)$/;
// Resource error events have no request ID. A tab can retain an entry for
// the same script long after its first successful load.
const RECENT_RESOURCE_END_MS = 60_000;

/** Identify same-origin build files by their privacy-filtered public paths. */
export function isApplicationBundlePath(path: string | null): boolean {
  return path !== null && NEXT_BUNDLE_PATH.test(path);
}

type ScriptLocationEvidence = {
  kind:
    | "inline"
    | "application-bundle"
    | "same-origin"
    | "cross-origin"
    | "non-http";
  origin: string | null;
  applicationAsset: string | null;
};

/** Keep public bundle paths and cross-origin hosts. Omit other paths and URL credentials. */
export function scriptLocationEvidence(
  src: string | null,
  pageOrigin: string,
): ScriptLocationEvidence | null {
  if (src === null) {
    return null;
  }
  if (src === "") {
    return { kind: "inline", origin: null, applicationAsset: null };
  }
  let url: URL;
  try {
    url = new URL(src, pageOrigin);
  } catch {
    return null;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    return { kind: "non-http", origin: null, applicationAsset: null };
  }
  if (url.origin !== pageOrigin) {
    return { kind: "cross-origin", origin: url.origin, applicationAsset: null };
  }
  const applicationBundle = isApplicationBundlePath(url.pathname);
  return {
    kind: applicationBundle ? "application-bundle" : "same-origin",
    origin: null,
    applicationAsset: applicationBundle ? url.pathname : null,
  };
}

/** Classic scripts can remain current while their synchronous error is dispatched. */
export function executingScriptEvidence():
  | (ScriptLocationEvidence & {
      cors: "unset" | "anonymous" | "use-credentials";
    })
  | null {
  const script = getCurrentScript();
  if (!script) {
    return null;
  }
  const location = scriptLocationEvidence(script.src, getCurrentOrigin());
  if (!location) {
    return null;
  }
  return {
    ...location,
    cors:
      script.crossOrigin === null
        ? "unset"
        : script.crossOrigin === "use-credentials"
          ? "use-credentials"
          : "anonymous",
  };
}

/** Describe the markup's URL form before the browser resolves it. */
export function resourceSourceKind(source: string | null): string {
  if (source === null) {
    return "missing";
  }
  const value = source.trim();
  if (!value) {
    return "empty";
  }
  if (value.startsWith("//")) {
    return "protocol-relative";
  }
  if (value.startsWith("/")) {
    return "root-relative";
  }
  return /^[a-z][a-z0-9+.-]*:/i.test(value) ? "absolute" : "relative";
}

/** Path of a resource URL without query/hash (may carry signed tokens). */
export function describeUrl(raw: string | null | undefined): string | null {
  if (!raw) {
    return null;
  }
  try {
    const url = new URL(raw, getCurrentUrl());
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return null;
    }
    const sameOrigin = url.origin === getCurrentOrigin();
    if (
      sameOrigin &&
      (isApplicationBundlePath(url.pathname) ||
        PUBLIC_BADGE_PATH.test(url.pathname) ||
        url.pathname === "/images/unbottled-icon-white.png")
    ) {
      return url.pathname;
    }
    return `${sameOrigin ? "" : url.origin}${sanitizeRoutePath(url.pathname)}`;
  } catch {
    return null;
  }
}

/** A prior success or a transfer without confirmed HTTP status is not a recovery. */
export function transferredResourceAfter(
  entry: Pick<
    PerformanceResourceTiming,
    "entryType" | "startTime" | "responseEnd" | "responseStatus"
  >,
  failedAt: number,
): boolean {
  return (
    entry.entryType === "resource" &&
    entry.startTime >= failedAt &&
    entry.responseEnd > 0 &&
    entry.responseStatus >= 200 &&
    entry.responseStatus < 400
  );
}

/** File extension of a URL's last path segment (null = none, e.g. a truncated URL). */
export function urlExtension(raw: string | null | undefined): string | null {
  if (!raw) {
    return null;
  }
  try {
    const path = sanitizeTelemetryUrl(new URL(raw, getCurrentUrl()).href);
    const last = path?.split("/").pop() ?? "";
    const dot = last.lastIndexOf(".");
    return dot > 0 ? last.slice(dot + 1).slice(0, 10) : null;
  } catch {
    return null;
  }
}

type ResourceTimingEvidence = {
  responseStatus: number | null;
  transferSize: number | null;
  responseMediaType: "javascript" | "html" | "css" | "image" | "other" | null;
  resourceOrigin: "same-origin" | "cross-origin" | null;
  nextHopProtocol: string | null;
  deliveryType: string | null;
  workerStartObserved: boolean | null;
  durationMs: number | null;
  encodedBodySize: number | null;
  decodedBodySize: number | null;
  dnsMs: number | null;
  connectMs: number | null;
  tlsMs: number | null;
  responseWaitMs: number | null;
  responseReadMs: number | null;
  resourceStartedAtMs: number | null;
  resourceReportedAtMs: number;
  resourceTimingCandidateCount: number | null;
  otherResourceTimingsPresent?: boolean;
  resourceTimingAgeMs: number | null;
  nearbyAssetResponses?: number;
  nearbyAssetHttpErrors?: number;
  nearbyAssetZeroStatus?: number;
  nearbyAssetEdgeTransfers?: number;
  resourceTimingInitiator: string | null;
  resourceFailureKind: string;
  resourceTimingPhase:
    | "unavailable"
    | "cross-origin-timing-hidden"
    | "no-request-start"
    | "request"
    | "response";
  proxyTimingStage: ProxyTimingStage | null;
  edgeTimingNode: ReturnType<typeof readEdgeTimingNode>;
  edgeRequestId: string | null;
  responseSource: ResponseSource | null;
};

/**
 * Who answered a failed same-origin asset request:
 *  - "edge": our Caddy edge (every edge response carries vibe-edge Server-Timing);
 *  - "outside-edge": a status without our timing while the page's other assets
 *    also never came from the edge, i.e. a fetch layer in the client answers
 *    for every subresource (prod 2026-11-26: Meta's crawler, synthetic 504/500
 *    for chunks the edge served 200 at the same time);
 *  - "never-sent": an asset reports status 0 with no request-start timing.
 *    For fetch, this timing can be masked even after the app sees the request.
 *  - null: not enough evidence.
 */
export type ResponseSource = "edge" | "outside-edge" | "never-sent";

export function classifyResponseSource(
  evidence: Pick<
    ResourceTimingEvidence,
    | "edgeTimingNode"
    | "resourceOrigin"
    | "responseStatus"
    | "resourceTimingPhase"
    | "resourceTimingInitiator"
    | "nearbyAssetResponses"
    | "nearbyAssetEdgeTransfers"
  >,
): ResponseSource | null {
  if (evidence.edgeTimingNode !== null) {
    return "edge";
  }
  if (evidence.resourceOrigin !== "same-origin") {
    return null;
  }
  const status = evidence.responseStatus;
  if (
    status !== null &&
    status > 0 &&
    (evidence.nearbyAssetResponses ?? 0) > 0 &&
    evidence.nearbyAssetEdgeTransfers === 0
  ) {
    return "outside-edge";
  }
  if (
    status === 0 &&
    evidence.resourceTimingPhase === "no-request-start" &&
    evidence.resourceTimingInitiator !== "fetch"
  ) {
    return "never-sent";
  }
  return null;
}

/** Compare a failed asset to other assets that finished around the same time.
 * Only counts leave the browser. A cached response can retain Server-Timing,
 * so a successful edge transfer also needs a positive transfer size.
 */
function nearbyAssetEvidence(
  failed: PerformanceResourceTiming,
  origin: string,
): Pick<
  ResourceTimingEvidence,
  | "nearbyAssetResponses"
  | "nearbyAssetHttpErrors"
  | "nearbyAssetZeroStatus"
  | "nearbyAssetEdgeTransfers"
> {
  const counts = {
    nearbyAssetResponses: 0,
    nearbyAssetHttpErrors: 0,
    nearbyAssetZeroStatus: 0,
    nearbyAssetEdgeTransfers: 0,
  };
  for (const entry of performance.getEntriesByType("resource")) {
    if (
      !(entry instanceof PerformanceResourceTiming) ||
      entry.name === failed.name ||
      !entry.name.startsWith(`${origin}/`) ||
      Math.abs(entry.responseEnd - failed.responseEnd) > 10_000 ||
      !["img", "link", "css", "script"].includes(entry.initiatorType) ||
      typeof entry.responseStatus !== "number"
    ) {
      continue;
    }
    if (entry.responseStatus >= 200 && entry.responseStatus < 400) {
      counts.nearbyAssetResponses++;
      if (
        entry.transferSize > 0 &&
        entry.serverTiming?.some(
          ({ name, description }) =>
            name === EDGE_TIMING_METRIC && readEdgeTimingNode(description),
        )
      ) {
        counts.nearbyAssetEdgeTransfers++;
      }
    } else if (entry.responseStatus >= 400) {
      counts.nearbyAssetHttpErrors++;
    } else if (entry.responseStatus === 0) {
      counts.nearbyAssetZeroStatus++;
    }
  }
  return counts;
}

function navigationTimingEntry(): PerformanceNavigationTiming | null {
  const entry =
    typeof performance === "undefined" ||
    typeof performance.getEntriesByType !== "function"
      ? undefined
      : performance.getEntriesByType("navigation")[0];
  return typeof PerformanceNavigationTiming !== "undefined" &&
    entry instanceof PerformanceNavigationTiming
    ? entry
    : null;
}

export function documentLeadTimingEvidence(): ReturnType<
  typeof readDocumentLeadState
> {
  return readDocumentLeadState(
    navigationTimingEntry()?.serverTiming?.find(
      ({ name }) => name === DOCUMENT_LEAD_TIMING_METRIC,
    )?.description,
  );
}

/** Attribution of the page document when a child resource has no timing. */
export function navigationTimingEvidence(): {
  documentEdgeTimingNode: ReturnType<typeof readEdgeTimingNode>;
  documentEdgeRequestId: string | null;
  documentProxyTimingStage: ProxyTimingStage | null;
  documentNavigationType: string | null;
  documentNavigationPath: string | null;
} {
  const entry = navigationTimingEntry();
  if (!entry) {
    return {
      documentEdgeTimingNode: null,
      documentEdgeRequestId: null,
      documentProxyTimingStage: null,
      documentNavigationType: null,
      documentNavigationPath: null,
    };
  }
  return {
    documentEdgeTimingNode: readEdgeTimingNode(
      entry.serverTiming?.find(({ name }) => name === EDGE_TIMING_METRIC)
        ?.description,
    ),
    documentEdgeRequestId: readEdgeRequestId(
      entry.serverTiming?.find(
        ({ name }) => name === EDGE_REQUEST_TIMING_METRIC,
      )?.description,
    ),
    documentProxyTimingStage: readProxyTimingStage(
      entry.serverTiming?.find(({ name }) => name === PROXY_TIMING_METRIC)
        ?.description,
    ),
    documentNavigationType: entry.type,
    documentNavigationPath: describeUrl(entry.name),
  };
}

/** Classify evidence from failed loads without guessing why an opaque one failed. */
export function classifyResourceFailure(
  status: number | null,
  decodedBodySize: number,
): string {
  if (status === 429) {
    return "http-rate-limited";
  }
  if (status !== null && status >= 500) {
    return "http-server-error";
  }
  if (status !== null && status >= 400) {
    return "http-client-error";
  }
  if (decodedBodySize > 0) {
    return "body-received";
  }
  if (status !== null && status > 0) {
    return "http-response-observed";
  }
  return status === 0 ? "opaque-or-no-response" : "status-unavailable";
}

export function describeResourceResponse(
  entry: Pick<
    PerformanceResourceTiming,
    "requestStart" | "responseStart" | "responseEnd" | "decodedBodySize"
  >,
): Pick<
  ResourceTimingEvidence,
  "decodedBodySize" | "responseWaitMs" | "responseReadMs"
> {
  const { requestStart, responseStart, responseEnd, decodedBodySize } = entry;
  // Browsers can mask timing phases to zero, for example for cross-origin loads.
  const hasResponseStart = responseStart > 0;
  return {
    decodedBodySize,
    responseWaitMs:
      hasResponseStart && requestStart > 0 && responseStart >= requestStart
        ? Math.round(responseStart - requestStart)
        : null,
    responseReadMs:
      hasResponseStart && responseEnd >= responseStart
        ? Math.round(responseEnd - responseStart)
        : null,
  };
}

function elapsedNetworkPhase(start: number, end: number): number | null {
  return start > 0 && end >= start ? Math.round(end - start) : null;
}

/** Masked timings are zero. Equal nonzero endpoints indicate a reused or fast connection. */
export function describeConnectionTiming(
  entry: Pick<
    PerformanceResourceTiming,
    | "domainLookupStart"
    | "domainLookupEnd"
    | "connectStart"
    | "connectEnd"
    | "secureConnectionStart"
  >,
): Pick<ResourceTimingEvidence, "dnsMs" | "connectMs" | "tlsMs"> {
  return {
    dnsMs: elapsedNetworkPhase(entry.domainLookupStart, entry.domainLookupEnd),
    connectMs: elapsedNetworkPhase(entry.connectStart, entry.connectEnd),
    tlsMs: elapsedNetworkPhase(entry.secureConnectionStart, entry.connectEnd),
  };
}

/** A bounded MIME family can identify an HTML error page served for a script. */
export function responseMediaType(
  value: string | undefined,
): ResourceTimingEvidence["responseMediaType"] {
  const mime = value?.split(";")[0]?.trim().toLowerCase();
  if (!mime) {
    return null;
  }
  if (/^(?:application|text)\/(?:x-)?(?:java|ecma)script$/.test(mime)) {
    return "javascript";
  }
  if (mime === "text/html" || mime === "application/xhtml+xml") {
    return "html";
  }
  if (mime === "text/css") {
    return "css";
  }
  return mime.startsWith("image/") ? "image" : "other";
}

/** Resource Timing records evidence that the generic browser error event lacks. */
export function resourceTiming(
  raw: string | null | undefined,
  fetchStartedAtMonotonic?: number,
  // Used on a delayed element report, after timing may have been published.
  resourceFailedAtMonotonic?: number,
  onUniqueEntry?: (entry: PerformanceResourceTiming) => void,
): ResourceTimingEvidence {
  const empty: ResourceTimingEvidence = {
    responseStatus: null,
    transferSize: null,
    responseMediaType: null,
    resourceOrigin: null,
    nextHopProtocol: null,
    deliveryType: null,
    workerStartObserved: null,
    durationMs: null,
    encodedBodySize: null,
    decodedBodySize: null,
    dnsMs: null,
    connectMs: null,
    tlsMs: null,
    responseWaitMs: null,
    responseReadMs: null,
    resourceStartedAtMs: null,
    resourceReportedAtMs: Date.now(),
    resourceTimingCandidateCount: null,
    resourceTimingAgeMs: null,
    resourceTimingInitiator: null,
    resourceFailureKind: "no-resource-timing",
    resourceTimingPhase: "unavailable",
    proxyTimingStage: null,
    edgeTimingNode: null,
    edgeRequestId: null,
    responseSource: null,
  };
  if (!raw || typeof performance === "undefined") {
    return empty;
  }
  try {
    const resource = new URL(raw, getCurrentUrl());
    const sameOrigin = resource.origin === getCurrentOrigin();
    empty.resourceOrigin = sameOrigin ? "same-origin" : "cross-origin";
    const entries = performance.getEntriesByName(resource.href);
    // The page's own navigation entry is a PerformanceResourceTiming too: an
    // element whose src resolved to the page URL (src="") must not borrow the
    // document's status/size (prod: <img>/<audio> "200, 9199 bytes").
    const candidates = entries.filter(
      (candidate) =>
        candidate.entryType === "resource" &&
        (fetchStartedAtMonotonic === undefined ||
          (candidate instanceof PerformanceResourceTiming &&
            candidate.initiatorType === "fetch" &&
            candidate.startTime >= fetchStartedAtMonotonic)) &&
        (resourceFailedAtMonotonic === undefined ||
          (candidate instanceof PerformanceResourceTiming &&
            candidate.startTime <= resourceFailedAtMonotonic &&
            candidate.responseEnd >= resourceFailedAtMonotonic - 1_000 &&
            candidate.responseEnd <= resourceFailedAtMonotonic + 2_000)),
    );
    // An earlier request for the same endpoint or concurrent fetches cannot
    // identify this attempt. Leave its timing unavailable in that case.
    const entry =
      (fetchStartedAtMonotonic === undefined &&
        resourceFailedAtMonotonic === undefined) ||
      candidates.length === 1
        ? candidates.at(-1)
        : undefined;
    empty.resourceTimingCandidateCount = candidates.length;
    if (
      !entry &&
      candidates.length === 0 &&
      fetchStartedAtMonotonic === undefined
    ) {
      empty.otherResourceTimingsPresent =
        performance.getEntriesByType("resource").length > 0;
    }
    if (
      typeof PerformanceResourceTiming === "undefined" ||
      !(entry instanceof PerformanceResourceTiming)
    ) {
      return empty;
    }
    empty.resourceTimingInitiator = entry.initiatorType || null;
    const reportTimeMonotonic = performance.now();
    empty.resourceTimingAgeMs = Math.max(
      0,
      Math.round(reportTimeMonotonic - (entry.startTime + entry.duration)),
    );
    if (
      fetchStartedAtMonotonic === undefined &&
      empty.resourceTimingAgeMs > RECENT_RESOURCE_END_MS
    ) {
      return { ...empty, resourceFailureKind: "only-earlier-resource-timing" };
    }
    const responseStatus =
      "responseStatus" in entry && typeof entry.responseStatus === "number"
        ? entry.responseStatus
        : null;
    const evidence: ResourceTimingEvidence = {
      responseStatus,
      responseMediaType: responseMediaType(
        "contentType" in entry && typeof entry.contentType === "string"
          ? entry.contentType
          : undefined,
      ),
      ...(sameOrigin && fetchStartedAtMonotonic === undefined
        ? nearbyAssetEvidence(entry, resource.origin)
        : {}),
      resourceTimingCandidateCount: empty.resourceTimingCandidateCount,
      resourceTimingAgeMs: empty.resourceTimingAgeMs,
      resourceTimingInitiator: empty.resourceTimingInitiator,
      resourceOrigin: empty.resourceOrigin,
      nextHopProtocol: entry.nextHopProtocol || null,
      deliveryType:
        "deliveryType" in entry && typeof entry.deliveryType === "string"
          ? entry.deliveryType || null
          : null,
      workerStartObserved:
        typeof entry.workerStart === "number" ? entry.workerStart > 0 : null,
      transferSize: entry.transferSize,
      durationMs: Math.round(entry.duration),
      encodedBodySize:
        typeof entry.encodedBodySize === "number"
          ? entry.encodedBodySize
          : null,
      ...describeResourceResponse(entry),
      ...describeConnectionTiming(entry),
      // The navigation clock can diverge from wall time while a tab is
      // suspended. Anchor the recorded start to the current wall-clock sample.
      resourceStartedAtMs:
        empty.resourceReportedAtMs -
        Math.max(0, Math.round(reportTimeMonotonic - entry.startTime)),
      resourceReportedAtMs: empty.resourceReportedAtMs,
      resourceFailureKind: classifyResourceFailure(
        responseStatus,
        entry.decodedBodySize,
      ),
      resourceTimingPhase:
        entry.responseStart > 0
          ? "response"
          : entry.requestStart > 0
            ? "request"
            : sameOrigin
              ? "no-request-start"
              : "cross-origin-timing-hidden",
      proxyTimingStage: sameOrigin
        ? readProxyTimingStage(
            entry.serverTiming?.find(({ name }) => name === PROXY_TIMING_METRIC)
              ?.description,
          )
        : null,
      edgeTimingNode: sameOrigin
        ? readEdgeTimingNode(
            entry.serverTiming?.find(({ name }) => name === EDGE_TIMING_METRIC)
              ?.description,
          )
        : null,
      edgeRequestId: sameOrigin
        ? readEdgeRequestId(
            entry.serverTiming?.find(
              ({ name }) => name === EDGE_REQUEST_TIMING_METRIC,
            )?.description,
          )
        : null,
      responseSource: null,
    };
    evidence.responseSource = classifyResponseSource(evidence);
    if (candidates.length === 1) {
      onUniqueEntry?.(entry);
    }
    return evidence;
  } catch {
    return empty;
  }
}

/** Recover the timing join after storing a chunk path without its query.
 * A unique same-origin public asset transfer can still carry a `dpl` query.
 */
export function retriedChunkResourceTiming(path: string | null): {
  evidence: ResourceTimingEvidence;
  assetMatch: "exact" | "public-asset-path" | "ambiguous" | "unavailable";
} {
  const exact = resourceTiming(path);
  if (!isApplicationBundlePath(path) || typeof performance === "undefined") {
    return { evidence: exact, assetMatch: "unavailable" };
  }
  if ((exact.resourceTimingCandidateCount ?? 0) > 0) {
    return { evidence: exact, assetMatch: "exact" };
  }
  let match: string | undefined;
  const origin = getCurrentOrigin();
  try {
    for (const entry of performance.getEntriesByType("resource")) {
      if (
        typeof PerformanceResourceTiming === "undefined" ||
        !(entry instanceof PerformanceResourceTiming) ||
        (entry.initiatorType !== "script" && entry.initiatorType !== "link")
      ) {
        continue;
      }
      const url = new URL(entry.name);
      if (url.origin !== origin || url.pathname !== path) {
        continue;
      }
      if (match !== undefined) {
        return { evidence: exact, assetMatch: "ambiguous" };
      }
      match = url.href;
    }
  } catch {
    return { evidence: exact, assetMatch: "unavailable" };
  }
  return match === undefined
    ? { evidence: exact, assetMatch: "unavailable" }
    : { evidence: resourceTiming(match), assetMatch: "public-asset-path" };
}

/**
 * Webpack "Loading chunk N failed. (error|timeout|missing: URL)" => which
 * chunk, how it failed and what the network saw. Tells a stale client after a
 * deploy (404) from a slow/blocked network (timeout, status 0) and a scanner
 * that blocks subresources (Google-Safety). Empty when not a chunk error.
 */
export function chunkLoadDiagnostics(
  message: string | undefined,
  onUniqueEntry?: (entry: PerformanceResourceTiming) => void,
): Partial<ResourceTimingEvidence> & {
  chunkId?: string | null;
  chunkUrl?: string | null;
  chunkFailKind?: string;
} {
  const match =
    /Loading (?:CSS )?chunk (\S+) failed(?:\.?\s*\((\w+): (\S+)\))?/i.exec(
      message ?? "",
    );
  const moduleUrl =
    /(?:dynamically imported module|module script failed):\s+(\S+)/i.exec(
      message ?? "",
    )?.[1];
  if (!match && !moduleUrl) {
    return {};
  }
  const rawUrl = match?.[3] ?? moduleUrl;
  const chunkUrl = describeUrl(rawUrl);
  return {
    chunkId: match?.[1] ?? chunkUrl?.split("/").at(-1) ?? null,
    chunkFailKind: match?.[2],
    chunkUrl,
    ...resourceTiming(rawUrl, undefined, undefined, onUniqueEntry),
  };
}
