/**
 * Stale-build recovery for failed code chunks.
 *
 * After a deploy, a tab still running the old build asks for chunk hashes the
 * new server no longer has (404), and slow or flaky networks time out on a
 * chunk (webpack "timeout"). Either way the page is broken until it loads the
 * current build. Every place that can see a chunk failure (route error page,
 * error boundaries, global listeners, the definition loader, the icon loader)
 * calls `handleChunkLoadFailure`:
 *  - first failure in the window: reload the page once (guarded in
 *    sessionStorage so it can never loop). The failure report is kept in
 *    that record and sent ONCE, together with its outcome: one row per
 *    incident instead of a failure row plus a separate "started" row;
 *  - the reloaded page starts without a chunk error: the failure is reported
 *    with the observed recovery (build ids, retried asset timing);
 *  - a failure again within CHUNK_RELOAD_WINDOW_MS of that reload: the reload
 *    did not help, reported with both failures' diagnostics;
 *  - the page is left before the reload, or the next document cannot observe
 *    the outcome (other path, window expired): the failure is reported with
 *    that reason, so no failure is ever lost;
 *  - no working reload guard (storage unavailable): report the failure and
 *    skip the reload.
 * Platform-neutral: reloadPage / session storage are no-ops where they do not
 * apply (native, CLI).
 */

import {
  addDocumentListener,
  addWindowListener,
  getDocumentBody,
  getElementById,
  getReadyState,
  getVisibilityState,
  querySelector,
} from "next-vibe/ui/lib/dom";
import { getCurrentPathname, reloadPage } from "next-vibe/ui/lib/location";
import { isOnline } from "next-vibe/ui/lib/media";
import {
  getSessionItem,
  removeSessionItem,
  setSessionItem,
} from "next-vibe/ui/lib/storage";
import { z } from "zod";

import { sanitizeTelemetryUrl } from "../core/utils/telemetry-url";
import {
  readEdgeRequestId,
  readEdgeTimingNode,
} from "../realtime/core/proxy-timing";
import {
  browserTransportComparison,
  routeRenderTransportEvidence,
} from "./browser-transport-evidence";
import {
  CHUNK_LOAD_ERROR_MESSAGE,
  CHUNK_RELOAD_DELAY_MS,
  CHUNK_RELOAD_KEY,
  CHUNK_RELOAD_WINDOW_MS,
} from "./chunk-reload-policy";
import { OperationalOutcome } from "./operational-outcomes";
import {
  chunkLoadDiagnostics,
  describeUrl,
  isApplicationBundlePath,
  navigationTimingEvidence,
  retriedChunkResourceTiming,
} from "./resource-diagnostics";
import type { EndpointLogger, ErrorLogLevel, LoggerMetadata } from "./types";

/** webpack's default chunkLoadTimeout (next.config sets none). */
const CHUNK_LOADER_TIMEOUT_MS = 120_000;
/** Cap secondary chunks attached to one pending reload record. */
const MAX_SECONDARY_PENDING_CHUNKS = 5;
/** Window for correlating a `<script>` element error with its ChunkLoadError. */
const CHUNK_HANDLED_WINDOW_BEFORE_MS = 5_000;
const CHUNK_HANDLED_WINDOW_AFTER_MS = 10_000;
const MAX_HANDLED_CHUNK_URLS = 32;
/** If location.reload() has not unloaded the page after this long, it was aborted. */
const CHUNK_RELOAD_STALE_MS = 30_000;

interface SecondaryPendingChunk {
  source: string;
  chunkId: string | null;
  chunkUrl: string | null;
  failKind: string | null;
  responseStatus: number | null;
  edgeRequestId: string | null;
  elapsedMs: number;
  afterReloadRequested: boolean;
  timeoutBeforeLoaderLimit: boolean | null;
}

const secondaryPendingChunkSchema = z.object({
  source: z.string(),
  chunkId: z.string().nullable(),
  chunkUrl: z.string().nullable(),
  failKind: z.string().nullable(),
  responseStatus: z.number().nullable(),
  edgeRequestId: z.string().nullable(),
  elapsedMs: z.number(),
  afterReloadRequested: z.boolean(),
  timeoutBeforeLoaderLimit: z.boolean().nullable(),
});

const secondaryPendingChunksSchema = z.array(secondaryPendingChunkSchema);

/** One reload per page, including when several chunks fail before it starts. */
let pendingReload: ChunkReloadRecord | null = null;
let pendingReloadBrowserEntry: PerformanceResourceTiming | null = null;
let reloadRequestedAt: number | null = null;
let staleReloadClears = 0;
let failedAfterReloadAt: number | null = null;
let observedReloadAt: number | null = null;
/** Deduplicate identical chunk errors seen by both route-error and unhandledrejection on one page. */
const reportedPostReloadChunks = new Set<string>();
/** Chunk URLs already accepted by handleChunkLoadFailure on this document. */
const handledChunkUrls = new Map<string, number>();
let detectedBuildId: string | null | undefined;

/** Test hook: forget the reload scheduled on this page. */
export function resetChunkReloadForTests(): void {
  pendingReload = null;
  pendingReloadBrowserEntry = null;
  reloadRequestedAt = null;
  staleReloadClears = 0;
  failedAfterReloadAt = null;
  observedReloadAt = null;
  detectedBuildId = undefined;
  reportedPostReloadChunks.clear();
  handledChunkUrls.clear();
}

function recordHandledChunkUrl(chunkUrl: string | null, at: number): void {
  if (!chunkUrl) {
    return;
  }
  handledChunkUrls.delete(chunkUrl);
  handledChunkUrls.set(chunkUrl, at);
  while (handledChunkUrls.size > MAX_HANDLED_CHUNK_URLS) {
    const oldest = handledChunkUrls.keys().next().value;
    if (oldest === undefined) {
      break;
    }
    handledChunkUrls.delete(oldest);
  }
}

/**
 * Whether `handleChunkLoadFailure` already took ownership of a failed dynamic
 * webpack chunk URL around `failedAtMs`, so the window `<script>` resource
 * listener does not emit a duplicate `Resource failed to load: <script>` row
 * (prod `UKPfGQ4O2Dx4ztjM` + `7tSxb_5CCEtL6wLd`; `oX_GLnYz0oARoyxZ` + `2wdFMfzTRowCjNrL`).
 */
export function wasChunkUrlHandledByReload(
  resource: string | null,
  failedAtMs: number,
): boolean {
  if (!resource) {
    return false;
  }
  const handledAt = handledChunkUrls.get(resource);
  if (handledAt === undefined) {
    return false;
  }
  return (
    handledAt >= failedAtMs - CHUNK_HANDLED_WINDOW_BEFORE_MS &&
    handledAt <= failedAtMs + CHUNK_HANDLED_WINDOW_AFTER_MS
  );
}

interface ChunkReloadRecord {
  at: number;
  reloadRequestedAt: number | null;
  source: string;
  path: string | null;
  level: ErrorLogLevel;
  buildId: string | null;
  chunkId: string | null;
  chunkUrl: string | null;
  failKind: string | null;
  responseStatus: number | null;
  edgeRequestId: string | null;
  edgeTimingNode: ReturnType<typeof readEdgeTimingNode>;
  resourceStartedAtMs: number | null;
  outcome: "started" | "failed" | null;
  /** The first failure's full report, sent once with its outcome. */
  report: string | null;
  /** false while that report still waits for its outcome. */
  reported: boolean;
}

const storedReportSchema = z.record(z.string(), z.json());

function parseStoredReport(
  record: ChunkReloadRecord,
): Record<string, LoggerMetadata> {
  if (record.report === null) {
    return {};
  }
  try {
    const parsed = storedReportSchema.safeParse(JSON.parse(record.report));
    return parsed.success ? parsed.data : { storedReportUnreadable: true };
  } catch {
    return { storedReportUnreadable: true };
  }
}

/**
 * Stale client after a deploy or a chunk that never arrived. webpack:
 * ChunkLoadError "Loading chunk N failed" / "Loading CSS chunk N failed";
 * Vite/native ESM: "Failed to fetch dynamically imported module" (Chrome) /
 * "error loading dynamically imported module" (Firefox) / "Importing a module
 * script failed" (Safari).
 */
export function isChunkLoadError(error: {
  name?: string;
  message?: string;
}): boolean {
  return (
    error.name === "ChunkLoadError" ||
    CHUNK_LOAD_ERROR_MESSAGE.test(error.message ?? "")
  );
}

function readRecord(logger: EndpointLogger): ChunkReloadRecord | null {
  const raw = getSessionItem(CHUNK_RELOAD_KEY, logger);
  if (!raw) {
    return null;
  }
  try {
    const value: Partial<ChunkReloadRecord> | number | null = JSON.parse(raw);
    // An older build stored a bare timestamp.
    const parsed = typeof value === "number" ? { at: value } : value;
    if (typeof parsed?.at !== "number" || !Number.isFinite(parsed.at)) {
      return null;
    }
    return {
      at: parsed.at,
      reloadRequestedAt:
        typeof parsed.reloadRequestedAt === "number" &&
        Number.isFinite(parsed.reloadRequestedAt)
          ? parsed.reloadRequestedAt
          : null,
      source: typeof parsed.source === "string" ? parsed.source : "unknown",
      path: typeof parsed.path === "string" ? parsed.path : null,
      level: parsed.level === "warn" ? "warn" : "error",
      buildId: typeof parsed.buildId === "string" ? parsed.buildId : null,
      chunkId: typeof parsed.chunkId === "string" ? parsed.chunkId : null,
      chunkUrl: typeof parsed.chunkUrl === "string" ? parsed.chunkUrl : null,
      failKind: typeof parsed.failKind === "string" ? parsed.failKind : null,
      responseStatus:
        typeof parsed.responseStatus === "number"
          ? parsed.responseStatus
          : null,
      edgeRequestId: readEdgeRequestId(parsed.edgeRequestId ?? undefined),
      edgeTimingNode: readEdgeTimingNode(parsed.edgeTimingNode ?? undefined),
      resourceStartedAtMs:
        typeof parsed.resourceStartedAtMs === "number" &&
        Number.isFinite(parsed.resourceStartedAtMs)
          ? parsed.resourceStartedAtMs
          : null,
      outcome:
        parsed.outcome === "started" || parsed.outcome === "failed"
          ? parsed.outcome
          : null,
      report: typeof parsed.report === "string" ? parsed.report : null,
      // Records from older builds were reported when the failure happened.
      reported: parsed.reported !== false,
    };
  } catch {
    return null;
  }
}

export function currentBuildId(): string | null {
  if (typeof document === "undefined") {
    return null;
  }
  if (detectedBuildId !== undefined) {
    return detectedBuildId;
  }
  const buildId = detectBuildId();
  if (buildId !== null || getReadyState() === "complete") {
    detectedBuildId = buildId;
  }
  return buildId;
}

function detectBuildId(): string | null {
  try {
    const nextData = getElementById("__NEXT_DATA__")?.textContent;
    if (nextData) {
      const data: { buildId?: string } | null = JSON.parse(nextData);
      if (typeof data?.buildId === "string") {
        return data.buildId;
      }
    }
    // App Router publishes the deployment id in asset URLs when configured.
    const script = querySelector<HTMLScriptElement>(
      'script[src*="/_next/static/"][src*="dpl="]',
    );
    const deploymentId = script && new URL(script.src).searchParams.get("dpl");
    if (deploymentId) {
      return deploymentId;
    }
    // Otherwise the build id is on the root row of Next's inlined Flight data.
    let tail = "";
    const scripts =
      getDocumentBody()?.querySelectorAll<HTMLScriptElement>(
        "script:not([src])",
      );
    for (const inline of scripts ?? []) {
      const call = /^self\.__next_f\.push\((\[1,.*\])\)$/.exec(inline.text);
      if (!call?.[1]) {
        continue;
      }
      const [, data]: [number, string] = JSON.parse(call[1]);
      const rows = (tail + data).split("\n");
      tail = rows.pop() ?? "";
      const root = rows.find((row) => row.startsWith("0:{"));
      if (root) {
        const payload: { b?: string } = JSON.parse(root.slice(2));
        return typeof payload.b === "string" ? payload.b : null;
      }
    }
  } catch {
    // Optional build diagnostics must never interrupt the error report.
  }
  return null;
}

function logChunk(
  logger: EndpointLogger,
  level: ErrorLogLevel,
  message: string,
  details: Record<string, LoggerMetadata>,
): void {
  const report = { ...details, ...navigationTimingEvidence() };
  if (level === "warn") {
    logger.warn(message, report);
  } else {
    logger.error(message, report);
  }
}

function chunkNavigationType(): "reload" | "navigate" | "back_forward" | null {
  if (
    typeof performance === "undefined" ||
    typeof performance.getEntriesByType !== "function" ||
    !Number.isFinite(performance.timeOrigin)
  ) {
    return null;
  }
  const navigation = performance.getEntriesByType("navigation")[0];
  if (!navigation || !("type" in navigation)) {
    return null;
  }
  const type = navigation.type;
  return type === "reload" || type === "navigate" || type === "back_forward"
    ? type
    : null;
}

function navigationDocumentPath(): string | null {
  if (
    typeof performance === "undefined" ||
    typeof performance.getEntriesByType !== "function"
  ) {
    return null;
  }
  const navigation = performance.getEntriesByType("navigation")[0];
  if (!navigation || typeof navigation.name !== "string") {
    return null;
  }
  return describeUrl(navigation.name);
}

/**
 * Attribute a reloaded document even when SPA `history.replaceState` changed
 * `location.pathname` after navigation (e.g. `/threads/incognito/new` ->
 * `/threads/incognito/:id`, prod `eyvipln1ubvqw2zQ` / `2wdFMfzTRowCjNrL` /
 * `7tSxb_5CCEtL6wLd`).
 */
function matchesReloadPath(recordPath: string | null): boolean {
  if (recordPath === null) {
    return false;
  }
  if (recordPath === sanitizeTelemetryUrl(getCurrentPathname())) {
    return true;
  }
  const docPath = navigationDocumentPath();
  return docPath !== null && recordPath === docPath;
}

/**
 * When a visitor clicks a link or closes a tab on a healthy page while a lazy
 * webpack chunk is still loading, Chromium/WebKit aborts the `<script>` right
 * before non-persisted `pagehide` (`failKind: "error"`, `responseStatus: 0`,
 * `responseSource: "never-sent"`, `resourceTimingPhase: "no-request-start"`,
 * zero edge receipt while nearby edge assets loaded cleanly; prod
 * `EYsDgcGufO6J_nR0`). Count those verified unload teardowns instead of
 * reporting `[chunk] Load failed, page left before the reload`, while keeping
 * HTTP 404/500 errors, timeouts, network-outage failures, and bfcache hides
 * at error level.
 */
export function isPagehideAbortedChunkLoad(params: {
  reloadRequestedAt: number | null;
  persisted: boolean | null;
  failKind: string | null;
  edgeRequestId: string | null;
  responseStatus: number | null;
  responseSource: string | null;
  resourceTimingPhase: string | null;
  nearbyAssetEdgeTransfers: number | null;
  nearbyAssetHttpErrors: number | null;
  elapsedSinceFailureMs: number;
}): boolean {
  return (
    params.reloadRequestedAt === null &&
    params.persisted === false &&
    params.failKind === "error" &&
    params.edgeRequestId === null &&
    params.responseStatus === 0 &&
    params.responseSource === "never-sent" &&
    params.resourceTimingPhase === "no-request-start" &&
    params.nearbyAssetEdgeTransfers !== null &&
    params.nearbyAssetEdgeTransfers > 0 &&
    params.nearbyAssetHttpErrors === 0 &&
    params.elapsedSinceFailureMs >= 0 &&
    params.elapsedSinceFailureMs <= CHUNK_RELOAD_DELAY_MS
  );
}

function isObservedAutomaticReload(
  record: ChunkReloadRecord,
  navigationType: ReturnType<typeof chunkNavigationType>,
): boolean {
  return (
    navigationType === "reload" &&
    record.reloadRequestedAt !== null &&
    record.reloadRequestedAt >= record.at &&
    performance.timeOrigin >= record.reloadRequestedAt &&
    matchesReloadPath(record.path)
  );
}

/** Observe the next same-route document after the app installs its logger. */
export function observeChunkReloadOutcome(logger: EndpointLogger): void {
  const previous = readRecord(logger);
  if (
    !previous ||
    pendingReload !== null ||
    observedReloadAt === previous.at ||
    typeof performance === "undefined" ||
    !Number.isFinite(performance.timeOrigin) ||
    // Still the document that failed (it reports on its own).
    performance.timeOrigin < previous.at
  ) {
    return;
  }
  const navigationType = chunkNavigationType();
  const docStartedAfterFailureMs = Math.round(
    performance.timeOrigin - previous.at,
  );
  if (
    previous.outcome !== null ||
    docStartedAfterFailureMs >= CHUNK_RELOAD_WINDOW_MS ||
    !matchesReloadPath(previous.path) ||
    navigationType === null
  ) {
    if (!previous.reported) {
      // The outcome cannot be attributed to this document: never lose the
      // failure itself.
      observedReloadAt = previous.at;
      reportStoredFailure(
        logger,
        previous,
        "[chunk] Load failed, reload outcome not observed",
        {
          ...navigationTimingEvidence(),
          recoveredByReload: null,
          recoveryEvidence: "not-observed",
          sinceFailureMs: Date.now() - previous.at,
          outcomeDocumentStartedAfterFailureMs: docStartedAfterFailureMs,
          reloadRequestedAt: previous.reloadRequestedAt,
          buildIdAfter: currentBuildId(),
        },
      );
    }
    return;
  }
  const reloaded = isObservedAutomaticReload(previous, navigationType);
  observedReloadAt = previous.at;
  const onLoaded = (): void => {
    // Let startup errors already queued by hydration reach their handlers.
    setTimeout(() => {
      if (failedAfterReloadAt === previous.at) {
        return;
      }
      const { evidence: retriedAsset, assetMatch } = retriedChunkResourceTiming(
        previous.chunkUrl,
      );
      const navigationEvidence = navigationTimingEvidence();
      const context = {
        // The stored failure describes the old document. Keep the receipt
        // for the later document distinct from that and the retried asset.
        outcomeDocumentEdgeRequestId: navigationEvidence.documentEdgeRequestId,
        outcomeDocumentEdgeTimingNode:
          navigationEvidence.documentEdgeTimingNode,
        outcomeDocumentStartedAfterFailureMs: Math.round(
          performance.timeOrigin - previous.at,
        ),
        retriedAssetStatus: retriedAsset.responseStatus,
        retriedAssetMediaType: retriedAsset.responseMediaType,
        retriedAssetDeliveryType: retriedAsset.deliveryType,
        retriedAssetEdgeTimingNode: retriedAsset.edgeTimingNode,
        retriedAssetFailureKind: retriedAsset.resourceFailureKind,
        retriedAssetEdgeRequestId: retriedAsset.edgeRequestId,
        retriedAssetMatch: assetMatch,
        source: previous.source,
        chunkId: previous.chunkId,
        chunkUrl: previous.chunkUrl,
        chunkFailKind: previous.failKind,
        responseStatus: previous.responseStatus,
        firstEdgeRequestId: previous.edgeRequestId,
        firstEdgeTimingNode: previous.edgeTimingNode,
        firstResourceStartedAtMs: previous.resourceStartedAtMs,
        chunkReloadAt: previous.at,
        reloadRequestedAt: previous.reloadRequestedAt,
        buildIdBefore: previous.buildId,
        buildIdAfter: currentBuildId(),
        recoveredByReload: reloaded ? true : null,
        recoveryEvidence: reloaded ? "page-startup" : "later-navigation",
        observedNavigationType: navigationType,
      };
      if (reloaded || previous.reported) {
        logger.info(
          reloaded
            ? OperationalOutcome.CHUNK_RELOAD
            : OperationalOutcome.CHUNK_LATER_NAVIGATION,
          {
            ...parseStoredReport(previous),
            ...context,
            ...navigationEvidence,
          },
        );
        setSessionItem(
          CHUNK_RELOAD_KEY,
          JSON.stringify({ ...previous, reported: true, outcome: "started" }),
          logger,
        );
        return;
      }
      reportStoredFailure(
        logger,
        { ...previous, outcome: "started" },
        "[chunk] Load failed, page started on a later navigation",
        context,
      );
    }, CHUNK_RELOAD_DELAY_MS);
  };
  if (getReadyState() === "complete") {
    onLoaded();
  } else {
    addWindowListener("load", onLoaded, { once: true });
  }
}

/**
 * Send the stored first-failure report once, merged with what happened next,
 * and mark the record reported.
 */
function reportStoredFailure(
  logger: EndpointLogger,
  record: ChunkReloadRecord,
  message: string,
  outcome: Record<string, LoggerMetadata>,
): void {
  setSessionItem(
    CHUNK_RELOAD_KEY,
    JSON.stringify({ ...record, reported: true }),
    logger,
  );
  const report = { ...parseStoredReport(record), ...outcome };
  if (record.level === "warn") {
    logger.warn(message, report);
  } else {
    logger.error(message, report);
  }
}

/**
 * Report every chunk load failure and reload once within the guard window.
 * Returns true while a reload is in flight (the caller should render nothing
 * new / never resolve), false when the caller must show its error state.
 */
export function handleChunkLoadFailure(
  logger: EndpointLogger,
  {
    source,
    error,
    level = "error",
    context,
  }: {
    /** Who saw it: "route-error", "error-boundary:<name>", "definition-loader", ... */
    source: string;
    error: Error;
    level?: ErrorLogLevel;
    context?: Record<string, LoggerMetadata>;
  },
): boolean {
  const transfer: { failedEntry: PerformanceResourceTiming | null } = {
    failedEntry: null,
  };
  const diagnostics = chunkLoadDiagnostics(error.message, (entry) => {
    transfer.failedEntry = entry;
  });
  const failedBrowserEntry =
    isApplicationBundlePath(diagnostics.chunkUrl ?? null) &&
    diagnostics.resourceOrigin === "same-origin" &&
    diagnostics.resourceTimingInitiator === "script" &&
    diagnostics.chunkFailKind === "error" &&
    diagnostics.responseStatus === 0 &&
    diagnostics.resourceTimingPhase === "no-request-start"
      ? transfer.failedEntry
      : null;
  const buildId = currentBuildId();
  const now = Date.now();
  recordHandledChunkUrl(diagnostics.chunkUrl ?? null, now);
  const pageAgeMs =
    typeof performance === "undefined" ? null : Math.round(performance.now());
  const details = {
    source,
    errorName: error.name,
    errorMessage: error.message.slice(0, 300),
    stack: error.stack?.slice(0, 1500),
    ...diagnostics,
    chunkId: diagnostics.chunkId ?? null,
    pageAgeMs,
    wallClockPageAgeMs:
      typeof performance !== "undefined" &&
      Number.isFinite(performance.timeOrigin)
        ? Math.round(now - performance.timeOrigin)
        : null,
    // Compare both browser clocks when the 120 s loader timer appears to
    // fire early. Virtual time and clock changes can affect this evidence.
    timeoutBeforeLoaderLimit:
      diagnostics.chunkFailKind === "timeout" && pageAgeMs !== null
        ? pageAgeMs < CHUNK_LOADER_TIMEOUT_MS
        : null,
    ...context,
    browserTransportDetail: {
      ...routeRenderTransportEvidence(now),
      comparison: browserTransportComparison("http", now) ?? null,
    },
  };
  if (
    pendingReload !== null &&
    reloadRequestedAt !== null &&
    now - reloadRequestedAt >= CHUNK_RELOAD_STALE_MS
  ) {
    // A previously requested reload did not unload this document within 30 s
    // (e.g. mobile Firefox aborted an offline reload navigation and kept the
    // SPA alive; prod i5c9gjjj6JmPi7rh). Clear the stale pending state; allow
    // at most one fresh reload attempt on this document so a browser that
    // blocks reloadPage() can never loop.
    const staleAt = pendingReload.at;
    pendingReload = null;
    pendingReloadBrowserEntry = null;
    reloadRequestedAt = null;
    if (staleReloadClears === 0) {
      staleReloadClears++;
      const stored = readRecord(logger);
      if (stored?.at === staleAt && !stored.reported) {
        removeSessionItem(CHUNK_RELOAD_KEY, logger);
      }
    }
  }
  if (pendingReload !== null) {
    // The global rejection listener and the route boundary can see the same
    // failed script transfer. Keep both observers with the first report so
    // the reader can see the transfer and its reload outcome together.
    const sharedEdgeReceipt =
      pendingReload.edgeRequestId !== null &&
      pendingReload.edgeRequestId === diagnostics.edgeRequestId;
    // A script can fail before the browser observes a request start. A shared
    // timing entry identifies that attempt even when it has no edge receipt.
    const sharedBrowserEntry =
      reloadRequestedAt === null &&
      pendingReload.edgeRequestId === null &&
      diagnostics.edgeRequestId === null &&
      failedBrowserEntry !== null &&
      failedBrowserEntry === pendingReloadBrowserEntry &&
      ((pendingReload.source === "unhandledrejection" &&
        source === "route-error") ||
        (pendingReload.source === "route-error" &&
          source === "unhandledrejection"));
    if (
      pendingReload.source !== source &&
      pendingReload.chunkUrl !== null &&
      pendingReload.chunkUrl === diagnostics.chunkUrl &&
      (sharedEdgeReceipt || sharedBrowserEntry) &&
      diagnostics.resourceTimingCandidateCount === 1
    ) {
      const stored = readRecord(logger);
      if (stored?.at === pendingReload.at && !stored.reported) {
        const firstReport = parseStoredReport(stored);
        if (firstReport["resourceTimingCandidateCount"] === 1) {
          const merged: ChunkReloadRecord = {
            ...stored,
            level: level === "error" ? level : stored.level,
            report: JSON.stringify({
              ...firstReport,
              repeatedTransferObserver: source,
              repeatedTransferEvidence: sharedEdgeReceipt
                ? "edge-request-id"
                : "browser-resource-entry",
            }),
          };
          const serialized = JSON.stringify(merged);
          setSessionItem(CHUNK_RELOAD_KEY, serialized, logger);
          if (getSessionItem(CHUNK_RELOAD_KEY, logger) === serialized) {
            Object.assign(pendingReload, merged);
            return true;
          }
        }
      }
    }
    const isSamePendingChunk =
      (diagnostics.chunkUrl !== null &&
        pendingReload.chunkUrl !== null &&
        diagnostics.chunkUrl === pendingReload.chunkUrl) ||
      (diagnostics.chunkId !== null &&
        pendingReload.chunkId !== null &&
        diagnostics.chunkId === pendingReload.chunkId);
    const samePendingChunkWithoutNewTransfer =
      reloadRequestedAt === null &&
      isSamePendingChunk &&
      pendingReload.source === source &&
      pendingReload.failKind === (diagnostics.chunkFailKind ?? null) &&
      pendingReload.edgeRequestId === (diagnostics.edgeRequestId ?? null) &&
      (pendingReloadBrowserEntry === null ||
        failedBrowserEntry === null ||
        failedBrowserEntry === pendingReloadBrowserEntry);
    if (samePendingChunkWithoutNewTransfer) {
      // Multiple components sharing one lazy webpack chunk (e.g. sibling
      // `<Icon>` mounts calling `icon-loader`, prod G_ybILqqXQE3v1D2) receive
      // rejected promises in the same tick when that single chunk times out
      // before `reloadPage()` has been called. Merge their count onto the
      // pending record instead of opening a premature pending-reload warning.
      const stored = readRecord(logger);
      if (stored?.at === pendingReload.at && !stored.reported) {
        const firstReport = parseStoredReport(stored);
        const existingCount =
          typeof firstReport["duplicatePendingFailures"] === "number" &&
          Number.isFinite(firstReport["duplicatePendingFailures"])
            ? firstReport["duplicatePendingFailures"]
            : 0;
        const merged: ChunkReloadRecord = {
          ...stored,
          level: level === "error" ? level : stored.level,
          report: JSON.stringify({
            ...firstReport,
            duplicatePendingFailures: existingCount + 1,
          }),
        };
        const serialized = JSON.stringify(merged);
        setSessionItem(CHUNK_RELOAD_KEY, serialized, logger);
        if (getSessionItem(CHUNK_RELOAD_KEY, logger) === serialized) {
          Object.assign(pendingReload, merged);
          return true;
        }
      }
    }
    const isDistinctPendingChunk =
      (diagnostics.chunkUrl !== null &&
        pendingReload.chunkUrl !== null &&
        diagnostics.chunkUrl !== pendingReload.chunkUrl) ||
      (diagnostics.chunkId !== null &&
        pendingReload.chunkId !== null &&
        diagnostics.chunkId !== pendingReload.chunkId);
    if (isDistinctPendingChunk) {
      // A sibling chunk failing during the same pre-reload or unload window is
      // part of the same reload incident. Attach it to the pending record so
      // the reload outcome reports once instead of logging a premature error
      // before location.reload() finishes (prod 5T4ERMKBIEseMI0G / esK66MtoQGgK-NAL).
      const stored = readRecord(logger);
      if (stored?.at === pendingReload.at && !stored.reported) {
        const firstReport = parseStoredReport(stored);
        const existingParsed = secondaryPendingChunksSchema.safeParse(
          firstReport["secondaryChunkFailures"],
        );
        const existing: SecondaryPendingChunk[] = existingParsed.success
          ? existingParsed.data
          : [];
        const alreadyRecorded = existing.some(
          (entry) =>
            (diagnostics.chunkUrl !== null &&
              entry.chunkUrl === diagnostics.chunkUrl) ||
            (diagnostics.chunkId !== null &&
              entry.chunkId === diagnostics.chunkId),
        );
        const nextSecondary: SecondaryPendingChunk[] =
          alreadyRecorded || existing.length >= MAX_SECONDARY_PENDING_CHUNKS
            ? existing
            : [
                ...existing,
                {
                  source,
                  chunkId: diagnostics.chunkId ?? null,
                  chunkUrl: diagnostics.chunkUrl ?? null,
                  failKind: diagnostics.chunkFailKind ?? null,
                  responseStatus: diagnostics.responseStatus ?? null,
                  edgeRequestId: diagnostics.edgeRequestId ?? null,
                  elapsedMs: Math.max(0, now - pendingReload.at),
                  afterReloadRequested: reloadRequestedAt !== null,
                  timeoutBeforeLoaderLimit: details.timeoutBeforeLoaderLimit,
                },
              ];
        const merged: ChunkReloadRecord = {
          ...stored,
          level: level === "error" ? level : stored.level,
          report: JSON.stringify({
            ...firstReport,
            secondaryChunkFailures: nextSecondary,
          }),
        };
        const serialized = JSON.stringify(merged);
        setSessionItem(CHUNK_RELOAD_KEY, serialized, logger);
        if (getSessionItem(CHUNK_RELOAD_KEY, logger) === serialized) {
          Object.assign(pendingReload, merged);
          return true;
        }
      }
    }
    logChunk(logger, level, "[chunk] Load failed while a reload is pending", {
      ...details,
      chunkReloadAt: pendingReload.at,
      reloadRequestedAt,
      reloadTimerElapsedMs:
        (reloadRequestedAt ?? Date.now()) - pendingReload.at,
      firstSource: pendingReload.source,
      firstChunkId: pendingReload.chunkId,
      firstFailKind: pendingReload.failKind,
      firstResponseStatus: pendingReload.responseStatus,
      firstEdgeRequestId: pendingReload.edgeRequestId,
      firstEdgeTimingNode: pendingReload.edgeTimingNode,
      firstResourceStartedAtMs: pendingReload.resourceStartedAtMs,
      sameFailedAsset:
        diagnostics.chunkUrl && pendingReload.chunkUrl
          ? diagnostics.chunkUrl === pendingReload.chunkUrl
          : null,
      buildIdBefore: pendingReload.buildId,
      buildIdAfter: null,
      recoveredByReload: null,
    });
    return true;
  }
  const previous = readRecord(logger);
  if (previous && now - previous.at < CHUNK_RELOAD_WINDOW_MS) {
    failedAfterReloadAt = previous.at;
    const dedupKey =
      diagnostics.chunkUrl ??
      diagnostics.chunkId ??
      error.message.slice(0, 120);
    if (reportedPostReloadChunks.has(dedupKey)) {
      return false;
    }
    reportedPostReloadChunks.add(dedupKey);
    const navigationType = chunkNavigationType();
    const reloaded = isObservedAutomaticReload(previous, navigationType);
    const message =
      reloaded && previous.outcome !== "started"
        ? "[chunk] Load still failing after an automatic reload"
        : "[chunk] Load failed during the reload guard window";
    const firstReport = previous.reported ? null : parseStoredReport(previous);
    logChunk(logger, level, message, {
      ...details,
      ...(firstReport
        ? {
            firstErrorMessage: firstReport["errorMessage"] ?? null,
            firstStack: firstReport["stack"] ?? null,
            firstPageAgeMs: firstReport["pageAgeMs"] ?? null,
            firstWallClockPageAgeMs: firstReport["wallClockPageAgeMs"] ?? null,
            firstTimeoutBeforeLoaderLimit:
              firstReport["timeoutBeforeLoaderLimit"] ?? null,
            ...(firstReport["secondaryChunkFailures"] !== undefined
              ? {
                  secondaryChunkFailures: firstReport["secondaryChunkFailures"],
                }
              : {}),
          }
        : {}),
      sinceReloadMs: reloaded
        ? now - (previous.reloadRequestedAt ?? previous.at)
        : null,
      observedNavigationType: navigationType,
      chunkReloadAt: previous.at,
      reloadRequestedAt: previous.reloadRequestedAt,
      firstSource: previous.source,
      firstChunkId: previous.chunkId,
      firstChunkUrl: previous.chunkUrl,
      sameFailedAsset:
        diagnostics.chunkUrl && previous.chunkUrl
          ? diagnostics.chunkUrl === previous.chunkUrl
          : null,
      firstFailKind: previous.failKind,
      firstResponseStatus: previous.responseStatus,
      firstEdgeRequestId: previous.edgeRequestId,
      firstEdgeTimingNode: previous.edgeTimingNode,
      firstResourceStartedAtMs: previous.resourceStartedAtMs,
      buildIdBefore: previous.buildId,
      buildIdAfter: buildId,
      recoveredByReload: reloaded ? false : null,
    });
    if (previous.outcome === null || !previous.reported) {
      setSessionItem(
        CHUNK_RELOAD_KEY,
        JSON.stringify({
          ...previous,
          outcome: previous.outcome ?? "failed",
          reported: true,
        }),
        logger,
      );
    }
    return false;
  }
  const record: ChunkReloadRecord = {
    at: now,
    reloadRequestedAt: null,
    source,
    path:
      typeof window === "undefined"
        ? null
        : sanitizeTelemetryUrl(getCurrentPathname()),
    level,
    buildId,
    chunkId: diagnostics.chunkId ?? null,
    chunkUrl: diagnostics.chunkUrl ?? null,
    failKind: diagnostics.chunkFailKind ?? null,
    responseStatus: diagnostics.responseStatus ?? null,
    edgeRequestId: diagnostics.edgeRequestId ?? null,
    edgeTimingNode: diagnostics.edgeTimingNode ?? null,
    resourceStartedAtMs: diagnostics.resourceStartedAtMs ?? null,
    outcome: null,
    report: JSON.stringify({
      ...details,
      ...navigationTimingEvidence(),
      chunkReloadAt: now,
      buildIdBefore: buildId,
      buildIdAfter: null,
    }),
    reported: false,
  };
  const serialized = JSON.stringify(record);
  setSessionItem(CHUNK_RELOAD_KEY, serialized, logger);
  // Read back: without a working guard a reload could loop
  if (getSessionItem(CHUNK_RELOAD_KEY, logger) !== serialized) {
    logChunk(
      logger,
      level,
      "[chunk] Load failed and no reload guard is available",
      {
        ...details,
        buildIdBefore: buildId,
        buildIdAfter: null,
        reloadSkipped: true,
        recoveredByReload: false,
      },
    );
    return false;
  }
  pendingReload = record;
  pendingReloadBrowserEntry = failedBrowserEntry;
  // The report waits for the reloaded page, which sends it with its outcome.
  // Leaving before the reload starts means no next page will: send it now,
  // unless the browser provably aborted an in-flight lazy chunk on a healthy
  // document during page unload.
  addWindowListener(
    "pagehide",
    (event) => {
      if (reloadRequestedAt === null) {
        const stored = readRecord(logger);
        if (stored && stored.at === record.at && !stored.reported) {
          const persisted =
            "persisted" in event && typeof event.persisted === "boolean"
              ? event.persisted
              : null;
          const storedReport = parseStoredReport(stored);
          const responseSource =
            typeof storedReport["responseSource"] === "string"
              ? storedReport["responseSource"]
              : null;
          const resourceTimingPhase =
            typeof storedReport["resourceTimingPhase"] === "string"
              ? storedReport["resourceTimingPhase"]
              : null;
          const nearbyAssetEdgeTransfers =
            typeof storedReport["nearbyAssetEdgeTransfers"] === "number"
              ? storedReport["nearbyAssetEdgeTransfers"]
              : null;
          const nearbyAssetHttpErrors =
            typeof storedReport["nearbyAssetHttpErrors"] === "number"
              ? storedReport["nearbyAssetHttpErrors"]
              : null;
          if (
            isPagehideAbortedChunkLoad({
              reloadRequestedAt,
              persisted,
              failKind: stored.failKind,
              edgeRequestId: stored.edgeRequestId,
              responseStatus: stored.responseStatus,
              responseSource,
              resourceTimingPhase,
              nearbyAssetEdgeTransfers,
              nearbyAssetHttpErrors,
              elapsedSinceFailureMs: Date.now() - stored.at,
            })
          ) {
            stopWatchingTriggers();
            clearTimeout(reloadTimer);
            removeSessionItem(CHUNK_RELOAD_KEY, logger);
            logger.info(OperationalOutcome.CHUNK_ABORTED_ON_PAGEHIDE, {
              ...storedReport,
              recoveredByReload: null,
              recoveryEvidence: "page-left-aborted",
            });
            return;
          }
          stopWatchingTriggers();
          clearTimeout(reloadTimer);
          reportStoredFailure(
            logger,
            stored,
            "[chunk] Load failed, page left before the reload",
            {
              recoveredByReload: null,
              recoveryEvidence: "page-left",
            },
          );
        }
      }
    },
    { once: true },
  );
  const requestReload = (): void => {
    if (pendingReload !== record || reloadRequestedAt !== null) {
      return;
    }
    if (isOnline() === false) {
      // Calling location.reload() while offline fails or gets aborted by
      // mobile browsers, leaving pendingReload wedged (prod i5c9gjjj6JmPi7rh).
      // Wait for the browser's online event before reloading.
      return;
    }
    stopWatchingTriggers();
    clearTimeout(reloadTimer);
    reloadRequestedAt = Date.now();
    // Capture the pathname actually being reloaded in case the SPA navigated
    // (e.g. /threads/private/new -> /threads/private/:id) during the 800 ms
    // delay before location.reload().
    const reloadPath =
      typeof window === "undefined"
        ? record.path
        : (sanitizeTelemetryUrl(getCurrentPathname()) ?? record.path);
    const updatedRecord: ChunkReloadRecord = {
      ...record,
      path: reloadPath,
      reloadRequestedAt,
    };
    Object.assign(pendingReload, updatedRecord);
    setSessionItem(CHUNK_RELOAD_KEY, JSON.stringify(updatedRecord), logger);
    reloadPage();
  };
  const reloadTimer = setTimeout(requestReload, CHUNK_RELOAD_DELAY_MS);
  // Hidden tabs can defer the timer long after its wall-clock deadline.
  const stopWatchingVisibility = addDocumentListener("visibilitychange", () => {
    if (
      getVisibilityState() === "visible" &&
      isOnline() !== false &&
      Date.now() >= record.at + CHUNK_RELOAD_DELAY_MS
    ) {
      requestReload();
    }
  });
  const stopWatchingOnline = addWindowListener("online", () => {
    if (
      isOnline() !== false &&
      getVisibilityState() === "visible" &&
      Date.now() >= record.at + CHUNK_RELOAD_DELAY_MS
    ) {
      requestReload();
    }
  });
  const stopWatchingTriggers = (): void => {
    stopWatchingVisibility();
    stopWatchingOnline();
  };
  return true;
}
