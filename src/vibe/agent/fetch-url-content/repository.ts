/**
 * Fetch URL Content Repository
 * Production-ready implementation with Scrappey API integration and HTML to Markdown conversion.
 * Includes:
 *   - 5-minute cache with a bounded in-process tier and shared file storage
 *   - Middle-anchored truncation at MAX_CHARS with hint to re-query
 *   - Regex-based query filtering to extract matching paragraphs
 */

import "server-only";

import { createHash } from "node:crypto";

import type { ToolExecutionContext } from "next-vibe/core/execution-context";
import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import type { EndpointLogger } from "next-vibe/logger/types";

import { createFixtureFetch } from "../ai-stream/testing/fetch-cache";
import { getStorageAdapter } from "../chat/storage/index";
import { agentEnv } from "../env";
import { PROVIDER_SETUP_INSTRUCTIONS } from "../env-availability";
import { selectFetchUrlContent } from "./content-preview";
import type { FetchUrlContentGetResponseOutput } from "./definition";
import { convertHtmlInWorker } from "./html-conversion";
import type { FetchUrlContentT } from "./i18n";
import { stripInlineImageData } from "./inline-image-data";
import { fetchUrlRejection, PUBLIC_FETCH_URL_HINT } from "./public-url";
import {
  type TargetNetworkFailure,
  targetNetworkFailure,
} from "./scrappey-envelope";
import { decodeScrappeyBody } from "./scrappey-response";

interface FetchUrlResult {
  url: string;
  content: string;
  statusCode: number;
  timeElapsed: number;
  timestamp: number;
}
interface ScrappeyResponse {
  solution: { response: string; currentUrl: string; statusCode: number };
  timeElapsed: number;
}

/** Scrappey render mode: a full browser (default) or a plain HTTP request. */
type ScrapeMode = "browser" | "request";

interface ScrapeResponseEvidence {
  headersMs?: number;
  bodyMs?: number;
  bodyChars?: number;
  decodeMs?: number;
  decodeMode?: "inline" | "worker";
  proxyBodyRead?:
    | "complete"
    | "deadline"
    | "stream-error"
    | "invalid-json"
    | "decode-worker-failed";
  proxyBodyDeclaredBytes?: number;
  proxyBodyEncoding?: "identity" | "gzip" | "br" | "deflate" | "zstd" | "other";
  proxyPageIssues?: string[];
  invalidTargetStatusShape?:
    | "missing"
    | "numeric-string"
    | "other-string"
    | "number-outside-schema"
    | "other-type";
  solutionVerified?: boolean;
  proxyRequestId?: string;
  proxyEdgeRequestId?: string;
  proxySessionId?: string;
  proxyErrorCode?: string;
  proxyReportedElapsedMs?: number;
  proxyBodyStatus?: string;
  transportCode?: string;
  transportErrorName?:
    | "AbortError"
    | "TimeoutError"
    | "TypeError"
    | "Error"
    | "other";
  transportSyscall?: "getaddrinfo" | "connect" | "read" | "write";
  failureStage?:
    | "proxy-headers"
    | "proxy-body"
    | "proxy-status"
    | "proxy-result"
    | "target-network"
    | "target-status";
  upstreamStatus?: number;
  targetStatusCode?: number;
  targetNetworkFailure?: TargetNetworkFailure;
  targetUrlEvidence?: ReturnType<typeof describeTargetUrl>;
}

function scraperFailureKind(
  evidence: ScrapeResponseEvidence,
  timedOut: boolean,
): string {
  if (evidence.failureStage === "target-status") {
    return `http-${evidence.targetStatusCode ?? "unknown"}`;
  }
  if (
    evidence.failureStage === "target-network" &&
    evidence.targetNetworkFailure
  ) {
    return evidence.targetNetworkFailure;
  }
  if (evidence.targetStatusCode === 407) {
    return "proxy-authentication";
  }
  if (evidence.failureStage === "proxy-status") {
    const status = `http-${evidence.upstreamStatus ?? "unknown"}`;
    return evidence.proxyErrorCode
      ? `${status}-${evidence.proxyErrorCode}`
      : status;
  }
  if (
    evidence.failureStage === "proxy-body" &&
    evidence.invalidTargetStatusShape
  ) {
    return `invalid-target-status-${evidence.invalidTargetStatusShape}`;
  }
  return timedOut
    ? "deadline"
    : (evidence.proxyErrorCode ?? evidence.proxyBodyRead ?? "unclassified");
}

/** One scraper call inside a fetch, kept for the log row of its outcome. */
export interface ScrapeAttempt extends ScrapeResponseEvidence {
  mode: ScrapeMode;
  ok: boolean;
  startedAt: string;
  elapsedMs: number;
  deadlineMs: number;
  deadlineFired: boolean;
  deadlineAbortMs?: number;
  otherAttemptsAtStart?: number;
  otherAttemptsAtFinish?: number;
  error?: string;
}

type FetchResult<T> =
  | { ok: true; data: T; scraperAttempts?: ScrapeAttempt[] }
  | (ScrapeResponseEvidence & {
      ok: false;
      /** Every scraper call this fetch made, in order. */
      scraperAttempts?: ScrapeAttempt[];
      error: string;
      isTimeout?: boolean;
      proxyElapsedMs?: number;
      deadlineFired?: boolean;
      /** The caller's input was unfetchable (bad URL, scraper answered 4xx). */
      isCallerError?: boolean;
      urlRejection?: NonNullable<ReturnType<typeof fetchUrlRejection>>;
      htmlConversionDetail?: {
        status: "parser-failed" | "worker-failed" | "deadline";
        elapsedMs: number;
        inputChars: number;
      };
    });

type ScrappeyAttemptResult = FetchResult<ScrappeyResponse> &
  ScrapeResponseEvidence;

interface CacheLookupEvidence {
  elapsedMs: number;
  outcome: "hit" | "miss" | "deadline" | "read-failed";
  source: "memory" | "storage";
  phase?: "prefix-list" | "legacy-list" | "content";
}

type RequestModePreferenceEvidence = {
  prior: "absent" | "active" | "expired";
  saved: boolean;
};

type FetchUrlOutcome = FetchResult<FetchUrlResult> & {
  cacheLookup?: CacheLookupEvidence;
  requestModePreference?: RequestModePreferenceEvidence;
};

// ─── Constants ───────────────────────────────────────────────────────────────

/** Cache TTL in milliseconds (5 minutes) */
const CACHE_TTL_MS = 5 * 60 * 1000;
const LEGACY_CACHE_READ_UNTIL_MS = Date.now() + CACHE_TTL_MS;

/** Keep the optional cache lookup within the 90 s route budget. */
const CACHE_LOOKUP_DEADLINE_MS = 2_000;

const HOT_CACHE_MAX_BYTES = 4 * 1024 * 1024;
const HOT_CACHE_MAX_ENTRIES = 128;

/** Virtual threadId namespace for URL cache - never a real chat thread */
const CACHE_THREAD_ID = "url-fetch-cache";
const CACHE_READ_FAILED = Symbol("URL cache read failed");

// ─── Cache helpers ────────────────────────────────────────────────────────────

function cacheKey(url: string): string {
  return createHash("sha256").update(url).digest("hex").slice(0, 16);
}

function cacheFilename(url: string): string {
  return `${cacheKey(url)}.md`;
}

function cacheFileIdPrefix(url: string): string {
  const key = cacheKey(url);
  return `${key.slice(0, 8)}-${key.slice(8, 12)}-`;
}

async function readFromCache(
  url: string,
  signal: AbortSignal,
  setPhase: (phase: NonNullable<CacheLookupEvidence["phase"]>) => void,
): Promise<string | null | typeof CACHE_READ_FAILED> {
  try {
    const adapter = getStorageAdapter();
    const filename = cacheFilename(url);
    const now = Date.now();
    const options = {
      signal,
      strict: true,
      uploadedAfter: new Date(now - CACHE_TTL_MS),
    };
    let files = await adapter.listFilesByThread(CACHE_THREAD_ID, {
      ...options,
      fileIdPrefix: cacheFileIdPrefix(url),
    });
    // Keep serving old entries during their remaining cache lifetime. The
    // prefix avoids listing the whole namespace on cold requests thereafter.
    if (
      !signal.aborted &&
      now < LEGACY_CACHE_READ_UNTIL_MS &&
      !files.some((file) => file.originalFilename === filename)
    ) {
      setPhase("legacy-list");
      files = await adapter.listFilesByThread(CACHE_THREAD_ID, options);
    }
    const metadata = files
      .filter((file) => file.originalFilename === filename)
      .toSorted((a, b) => b.uploadedAt.getTime() - a.uploadedAt.getTime())[0];
    if (signal.aborted || !metadata) {
      return null;
    }

    setPhase("content");
    const base64 = await adapter.readFileAsBase64(metadata.id, CACHE_THREAD_ID);
    if (!base64) {
      return CACHE_READ_FAILED;
    }

    return Buffer.from(base64, "base64").toString("utf-8");
  } catch {
    return CACHE_READ_FAILED;
  }
}

/** Undefined means the cache deadline expired and the scrape can start. */
async function readFromCacheWithinBudget(
  url: string,
): Promise<{
  cached: string | null | typeof CACHE_READ_FAILED | undefined;
  phase: NonNullable<CacheLookupEvidence["phase"]>;
}> {
  const controller = new AbortController();
  let phase: NonNullable<CacheLookupEvidence["phase"]> = "prefix-list";
  let timer: ReturnType<typeof setTimeout> | undefined;
  const deadline = new Promise<undefined>((resolve) => {
    timer = setTimeout(() => {
      resolve(undefined);
      controller.abort();
    }, CACHE_LOOKUP_DEADLINE_MS);
  });
  try {
    const cached = await Promise.race([
      readFromCache(url, controller.signal, (nextPhase) => {
        phase = nextPhase;
      }),
      deadline,
    ]);
    return { cached, phase };
  } finally {
    clearTimeout(timer);
  }
}

async function writeToCache(url: string, content: string): Promise<void> {
  try {
    const adapter = getStorageAdapter();
    const buffer = Buffer.from(content, "utf-8");
    await adapter.uploadFile(buffer, {
      filename: cacheFilename(url),
      mimeType: "text/markdown",
      threadId: CACHE_THREAD_ID,
      fileIdPrefix: cacheFileIdPrefix(url),
    });
  } catch {
    // Cache write failures are non-fatal
  }
}

// ─── FetchUrlService ──────────────────────────────────────────────────────────

/** Whether trying the other Scrappey mode could recover this failure. */
export function shouldRetryScrapeMode(failure: {
  isCallerError?: boolean;
  solutionVerified?: boolean;
  upstreamStatus?: number;
  targetStatusCode?: number;
}): boolean {
  if (failure.isCallerError) {
    return false;
  }
  const target = failure.targetStatusCode;
  // Keep reporting known target refusals immediately. A proxy authentication
  // or explicitly unverified status can recover in plain-request mode.
  if (
    failure.solutionVerified !== false &&
    target !== undefined &&
    target >= 400 &&
    target < 500 &&
    target !== 407
  ) {
    return false;
  }
  const status = failure.upstreamStatus;
  // No headers / dropped body / empty 2xx solution, or a scraper 5xx.
  return status === undefined || status < 300 || status >= 500;
}

function describeScraperTransportError(
  error: Error,
): Pick<
  ScrapeResponseEvidence,
  "transportErrorName" | "transportCode" | "transportSyscall"
> {
  const { name } = error;
  let transportCode: string | undefined;
  let transportSyscall: ScrapeResponseEvidence["transportSyscall"];
  for (const source of [error.cause, error]) {
    if (!source || typeof source !== "object") {
      continue;
    }
    if (
      transportCode === undefined &&
      "code" in source &&
      typeof source.code === "string" &&
      /^(?:E[A-Z0-9_]{2,32}|UND_ERR_[A-Z_]{1,32}|CERT_HAS_EXPIRED|CERT_NOT_YET_VALID|DEPTH_ZERO_SELF_SIGNED_CERT|SELF_SIGNED_CERT_IN_CHAIN|UNABLE_TO_VERIFY_LEAF_SIGNATURE|UNABLE_TO_GET_ISSUER_CERT_LOCALLY)$/.test(source.code)
    ) {
      transportCode = source.code;
    }
    if (transportSyscall === undefined && "syscall" in source) {
      const { syscall } = source;
      if (
        syscall === "getaddrinfo" ||
        syscall === "connect" ||
        syscall === "read" ||
        syscall === "write"
      ) {
        transportSyscall = syscall;
      }
    }
  }
  return {
    transportCode,
    transportSyscall,
    transportErrorName:
      name === "AbortError" ||
      name === "TimeoutError" ||
      name === "TypeError" ||
      name === "Error"
        ? name
        : "other",
  };
}

type TargetUrlEvidence = Readonly<{
  reportedRelation:
    | "unreported"
    | "different-origin"
    | "different-path"
    | "different-query"
    | "same-url";
  requestedPathDepth: number;
  requestedPathTag: string;
  requestedHasQuery: boolean;
}>;

/** Compare the target addresses without retaining their paths or query values. */
function describeTargetUrl(
  requestUrl: string,
  reportedUrl: string | undefined,
): TargetUrlEvidence | undefined {
  const requested = URL.parse(requestUrl);
  if (!requested) {
    return undefined;
  }
  const reported = reportedUrl ? URL.parse(reportedUrl) : null;
  let reportedRelation: TargetUrlEvidence["reportedRelation"] = "unreported";
  if (reported?.protocol === "http:" || reported?.protocol === "https:") {
    if (reported.origin !== requested.origin) {
      reportedRelation = "different-origin";
    } else if (reported.pathname !== requested.pathname) {
      reportedRelation = "different-path";
    } else if (reported.search !== requested.search) {
      reportedRelation = "different-query";
    } else {
      reportedRelation = "same-url";
    }
  }
  return {
    reportedRelation,
    requestedPathDepth: Math.min(
      requested.pathname.split("/").filter(Boolean).length,
      16,
    ),
    requestedPathTag: cacheKey(requested.origin + requested.pathname),
    requestedHasQuery: requested.search.length > 0,
  };
}

class FetchUrlService {
  /**
   * Scrappey solves anti-bot pages in a real browser; ordinary pages (Google
   * Books, Open Library, fandom wikis, AliExpress) regularly passed 30 s, and
   * every such run came back as a timeout (prod error log, Aug-Nov 2026).
   * The browser run gets 50 s, the plain-request fallback 25 s: both together
   * leave room for cache lookup and conversion in the 90 s tool timeout.
   */
  readonly BROWSER_DEADLINE_MS = 50_000;
  /** Plain-request fallback: no rendering, so a page answers in seconds. */
  readonly REQUEST_MODE_DEADLINE_MS = 25_000;
  /** Worst case of both attempts, still under the 90 s tool timeout. */
  readonly TIMEOUT = this.BROWSER_DEADLINE_MS + this.REQUEST_MODE_DEADLINE_MS;
  private readonly SCRAPPEY_API_URL = "https://publisher.scrappey.com/api/v1";
  private readonly REQUEST_MODE_PREFERENCE_MS = 30 * 60 * 1000;
  private readonly MAX_REQUEST_MODE_PREFERENCES = 256;
  private readonly requestModeUntil = new Map<string, number>();
  private activeScrappeyAttempts = 0;
  private readonly hotCache = new Map<
    string,
    { content: string; byteLength: number; expiresAt: number }
  >();
  private hotCacheBytes = 0;

  private forgetHotCacheEntry(urlKey: string): void {
    const entry = this.hotCache.get(urlKey);
    if (entry) {
      this.hotCache.delete(urlKey);
      this.hotCacheBytes -= entry.byteLength;
    }
  }

  private rememberHotCacheEntry(urlKey: string, content: string): void {
    const byteLength = Buffer.byteLength(content);
    if (byteLength > HOT_CACHE_MAX_BYTES) {
      return;
    }
    this.forgetHotCacheEntry(urlKey);
    this.hotCache.set(urlKey, {
      content,
      byteLength,
      expiresAt: Date.now() + CACHE_TTL_MS,
    });
    this.hotCacheBytes += byteLength;
    for (const key of this.hotCache.keys()) {
      if (
        this.hotCacheBytes <= HOT_CACHE_MAX_BYTES &&
        this.hotCache.size <= HOT_CACHE_MAX_ENTRIES
      ) {
        break;
      }
      this.forgetHotCacheEntry(key);
    }
  }

  private cachedResult(
    url: string,
    content: string,
    cacheLookup: CacheLookupEvidence,
  ): FetchResult<FetchUrlResult> & { cacheLookup: CacheLookupEvidence } {
    return {
      ok: true,
      cacheLookup,
      data: {
        url,
        // Entries cached before inline images were stripped.
        content: stripInlineImageData(content),
        statusCode: 200,
        timeElapsed: 0,
        timestamp: Date.now(),
      },
    };
  }

  private isVerifiedRequestNotFound(
    attempt: ScrapeAttempt | undefined,
  ): boolean {
    return (
      attempt?.mode === "request" &&
      attempt.failureStage === "target-status" &&
      attempt.targetStatusCode === 404 &&
      attempt.solutionVerified === true &&
      attempt.targetUrlEvidence?.reportedRelation === "same-url"
    );
  }

  private rememberRequestMode(urlKey: string): void {
    this.requestModeUntil.set(
      urlKey,
      Date.now() + this.REQUEST_MODE_PREFERENCE_MS,
    );
    if (this.requestModeUntil.size > this.MAX_REQUEST_MODE_PREFERENCES) {
      const oldest = this.requestModeUntil.keys().next().value;
      if (oldest !== undefined) {
        this.requestModeUntil.delete(oldest);
      }
    }
  }

  async fetchUrl(
    url: string,
    fetchImpl: typeof globalThis.fetch,
  ): Promise<FetchUrlOutcome> {
    const validateResult = this.validateUrl(url);
    if (!validateResult.ok) {
      return validateResult;
    }

    // Reuse a freshly scraped page while its shared storage write finishes,
    // even if enumerating the shared cache is currently slow.
    const urlKey = cacheKey(url);
    const cacheStartedAt = performance.now();
    const hot = this.hotCache.get(urlKey);
    if (hot && hot.expiresAt > Date.now()) {
      return this.cachedResult(url, hot.content, {
        elapsedMs: Math.round(performance.now() - cacheStartedAt),
        outcome: "hit",
        source: "memory",
      });
    }
    this.forgetHotCacheEntry(urlKey);

    const { cached, phase } = await readFromCacheWithinBudget(url);
    const cacheLookup: CacheLookupEvidence = {
      elapsedMs: Math.round(performance.now() - cacheStartedAt),
      source: "storage",
      phase,
      outcome:
        cached === undefined
          ? "deadline"
          : cached === CACHE_READ_FAILED
            ? "read-failed"
            : cached === null
              ? "miss"
              : "hit",
    };
    if (typeof cached === "string") {
      return this.cachedResult(url, cached, cacheLookup);
    }

    const preference = this.requestModeUntil.get(urlKey);
    const preferRequest = preference !== undefined && preference > Date.now();
    const requestModePreference: RequestModePreferenceEvidence = {
      prior:
        preference === undefined ? "absent" : preferRequest ? "active" : "expired",
      saved: false,
    };
    const scrappeyResult = await this.fetchFromScrappey(
      url,
      fetchImpl,
      false,
      preferRequest,
    );
    const [firstAttempt, secondAttempt] = scrappeyResult.scraperAttempts ?? [];
    if (
      preference !== undefined &&
      (!preferRequest ||
        (firstAttempt?.ok === false &&
          !this.isVerifiedRequestNotFound(firstAttempt))) &&
      this.requestModeUntil.get(urlKey) === preference
    ) {
      this.requestModeUntil.delete(urlKey);
    }

    if (!scrappeyResult.ok) {
      // The origin answered for the exact URL. Retry requests still read the
      // origin status, while skipping the browser lane that timed out.
      if (
        firstAttempt?.mode === "browser" &&
        firstAttempt.failureStage === "proxy-headers" &&
        firstAttempt.deadlineFired &&
        this.isVerifiedRequestNotFound(secondAttempt)
      ) {
        this.rememberRequestMode(urlKey);
        requestModePreference.saved = true;
      }
      return { ...scrappeyResult, cacheLookup, requestModePreference };
    }

    const scrappeyResponse = scrappeyResult.data;

    const conversionStartedAt = performance.now();
    const markdownResult = await convertHtmlInWorker(
      scrappeyResponse.solution.response,
      scrappeyResponse.solution.currentUrl,
    );
    if (!markdownResult.ok) {
      return {
        ok: false,
        error: markdownResult.error,
        cacheLookup,
        requestModePreference,
        scraperAttempts: scrappeyResult.scraperAttempts,
        htmlConversionDetail: {
          status: markdownResult.conversionStatus,
          elapsedMs: Math.round(performance.now() - conversionStartedAt),
          inputChars: scrappeyResponse.solution.response.length,
        },
      };
    }

    const content = markdownResult.data;

    const browserAttempt = firstAttempt;
    const requestAttempt = secondAttempt;
    // Remember a verified exact-URL recovery after a browser-route failure.
    // Other URLs on the host still start with their usual mode.
    if (
      browserAttempt?.mode === "browser" &&
      ((browserAttempt.failureStage === "proxy-headers" &&
        browserAttempt.deadlineFired) ||
        (browserAttempt.failureStage === "proxy-body" &&
          browserAttempt.invalidTargetStatusShape === "missing" &&
          browserAttempt.solutionVerified === true) ||
        (browserAttempt.failureStage === "proxy-result" &&
          browserAttempt.targetStatusCode === 407) ||
        (browserAttempt.failureStage === "proxy-result" &&
          browserAttempt.upstreamStatus === 200 &&
          browserAttempt.proxyErrorCode === "CODE-0002" &&
          browserAttempt.solutionVerified === false &&
          browserAttempt.invalidTargetStatusShape === "missing") ||
        (browserAttempt.failureStage === "proxy-status" &&
          browserAttempt.upstreamStatus === 500 &&
          browserAttempt.proxyErrorCode === "CODE-0019")) &&
      requestAttempt?.mode === "request" &&
      requestAttempt.solutionVerified === true &&
      scrappeyResponse.solution.statusCode === 200 &&
      requestAttempt.targetUrlEvidence?.reportedRelation === "same-url" &&
      content.trim().length > 0
    ) {
      this.rememberRequestMode(urlKey);
      requestModePreference.saved = true;
    }

    if (scrappeyResponse.solution.statusCode === 200) {
      this.rememberHotCacheEntry(urlKey, content);
      // Cache entries represent successful content and replay as HTTP 200.
      void writeToCache(url, content);
    }

    return {
      ok: true,
      cacheLookup,
      requestModePreference,
      scraperAttempts: scrappeyResult.scraperAttempts,
      data: {
        url: scrappeyResponse.solution.currentUrl,
        content,
        statusCode: scrappeyResponse.solution.statusCode,
        timeElapsed: scrappeyResponse.timeElapsed,
        timestamp: Date.now(),
      },
    };
  }

  /**
   * Fetch a page's raw HTML through Scrappey (no cache, no Markdown). For
   * callers that parse page data themselves (embedded JSON on anti-bot sites).
   */
  async fetchRawHtml(
    url: string,
    fetchImpl: typeof globalThis.fetch,
  ): Promise<
    FetchResult<{ html: string; statusCode: number; currentUrl: string }>
  > {
    const validateResult = this.validateUrl(url);
    if (!validateResult.ok) {
      return validateResult;
    }
    const result = await this.fetchFromScrappey(url, fetchImpl, true);
    if (!result.ok) {
      return result;
    }
    return {
      ok: true,
      scraperAttempts: result.scraperAttempts,
      data: {
        html: result.data.solution.response,
        statusCode: result.data.solution.statusCode,
        currentUrl: result.data.solution.currentUrl,
      },
    };
  }

  /** Try the other mode once when the first mode could not verify the page. */
  private async fetchFromScrappey(
    url: string,
    fetchImpl: typeof globalThis.fetch,
    allowTargetErrorHtml: boolean,
    preferRequest = false,
  ): Promise<FetchResult<ScrappeyResponse>> {
    // GitHub serves raw repository files from its download origin. The
    // browser lane took 50 s to time out on a saved production sample that
    // plain request mode fetched in 4 s. Keep the browser fallback.
    const requestFirst =
      preferRequest || URL.parse(url)?.hostname === "raw.githubusercontent.com";
    const attempts: ScrapeAttempt[] = [];
    const first = await this.timedScrappeyAttempt(
      url,
      requestFirst ? "request" : "browser",
      fetchImpl,
      allowTargetErrorHtml,
      attempts,
    );
    if (first.ok || !shouldRetryScrapeMode(first)) {
      return { ...first, scraperAttempts: attempts };
    }
    const second = await this.timedScrappeyAttempt(
      url,
      requestFirst ? "browser" : "request",
      fetchImpl,
      allowTargetErrorHtml,
      attempts,
    );
    return { ...second, scraperAttempts: attempts };
  }

  private async timedScrappeyAttempt(
    url: string,
    mode: ScrapeMode,
    fetchImpl: typeof globalThis.fetch,
    allowTargetErrorHtml: boolean,
    attempts: ScrapeAttempt[],
  ): Promise<FetchResult<ScrappeyResponse>> {
    const deadlineMs =
      mode === "browser"
        ? this.BROWSER_DEADLINE_MS
        : this.REQUEST_MODE_DEADLINE_MS;
    const startedAt = performance.now();
    const startedAtUtc = new Date().toISOString();
    const signal = AbortSignal.timeout(deadlineMs);
    // Measure callback delivery separately from when the fetch settles.
    let deadlineAbortMs: number | undefined;
    const recordAbortTime = (): void => {
      deadlineAbortMs = Math.round(performance.now() - startedAt);
    };
    signal.addEventListener("abort", recordAbortTime, { once: true });
    const otherAttemptsAtStart = this.activeScrappeyAttempts++;
    let result: ScrappeyAttemptResult;
    try {
      result = await this.requestScrappey(
        url,
        signal,
        fetchImpl,
        mode,
        allowTargetErrorHtml,
      );
    } finally {
      this.activeScrappeyAttempts--;
      signal.removeEventListener("abort", recordAbortTime);
    }
    attempts.push({
      mode,
      ok: result.ok,
      startedAt: startedAtUtc,
      elapsedMs: Math.round(performance.now() - startedAt),
      deadlineMs,
      deadlineFired: (!result.ok && result.deadlineFired) || signal.aborted,
      deadlineAbortMs,
      otherAttemptsAtStart,
      otherAttemptsAtFinish: this.activeScrappeyAttempts,
      failureStage: result.failureStage,
      headersMs: result.headersMs,
      bodyMs: result.bodyMs,
      bodyChars: result.bodyChars,
      decodeMs: result.decodeMs,
      decodeMode: result.decodeMode,
      transportCode: result.transportCode,
      transportErrorName: result.transportErrorName,
      transportSyscall: result.transportSyscall,
      proxyBodyRead: result.proxyBodyRead,
      proxyBodyDeclaredBytes: result.proxyBodyDeclaredBytes,
      proxyBodyEncoding: result.proxyBodyEncoding,
      proxyPageIssues: result.proxyPageIssues,
      invalidTargetStatusShape: result.invalidTargetStatusShape,
      proxyBodyStatus: result.proxyBodyStatus,
      proxyRequestId: result.proxyRequestId,
      proxyEdgeRequestId: result.proxyEdgeRequestId,
      proxySessionId: result.proxySessionId,
      proxyErrorCode: result.proxyErrorCode,
      proxyReportedElapsedMs: result.proxyReportedElapsedMs,
      solutionVerified: result.solutionVerified,
      upstreamStatus: result.upstreamStatus,
      targetStatusCode: result.targetStatusCode,
      targetNetworkFailure: result.targetNetworkFailure,
      targetUrlEvidence: result.targetUrlEvidence,
      error: result.ok ? undefined : result.error,
    });
    return result;
  }

  private async requestScrappey(
    url: string,
    signal: AbortSignal,
    fetchImpl: typeof globalThis.fetch,
    mode: ScrapeMode,
    allowTargetErrorHtml: boolean,
  ): Promise<ScrappeyAttemptResult> {
    const apiUrl = `${this.SCRAPPEY_API_URL}?key=${agentEnv.SCRAPPEY_API_KEY}`;
    const proxyStartedAt = performance.now();
    const evidence: ScrapeResponseEvidence = {};

    try {
      const response = await fetchImpl(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cmd: "request.get",
          url: url,
          // "browser" is Scrappey's default; only the fallback names a mode.
          ...(mode === "request" ? { requestType: "request" } : {}),
        }),
        signal,
      });
      const headersAt = performance.now();
      evidence.headersMs = Math.round(headersAt - proxyStartedAt);
      evidence.upstreamStatus = response.status;
      evidence.proxyRequestId = response.headers
        .get("x-request-id")
        ?.match(/^[a-zA-Z0-9._:-]{1,128}$/)?.[0];
      evidence.proxyEdgeRequestId = response.headers
        .get("cf-ray")
        ?.match(/^[a-f0-9]{16}-[A-Z]{3}$/)?.[0];

      // Error bodies can contain target content, cookies and proxy details.
      // Keep only documented correlation and outcome fields.
      let raw: string | undefined;
      try {
        raw = await response.text();
        evidence.proxyBodyRead = "complete";
      } catch (error) {
        evidence.proxyBodyRead = signal.aborted ? "deadline" : "stream-error";
        const contentLength = response.headers.get("content-length");
        if (contentLength && /^\d{1,15}$/.test(contentLength)) {
          evidence.proxyBodyDeclaredBytes = Number(contentLength);
        }
        const encoding = response.headers
          .get("content-encoding")
          ?.toLowerCase() || "identity";
        evidence.proxyBodyEncoding =
          encoding === "identity" ||
          encoding === "gzip" ||
          encoding === "br" ||
          encoding === "deflate" ||
          encoding === "zstd"
            ? encoding
            : "other";
        if (error instanceof Error) {
          Object.assign(evidence, describeScraperTransportError(error));
        }
      }
      evidence.bodyMs = Math.round(performance.now() - headersAt);

      evidence.bodyChars = raw?.length;
      const decoded =
        raw === undefined
          ? undefined
          : await decodeScrappeyBody(raw, response.ok, signal);
      const envelope = decoded?.envelope;
      const page = envelope?.page;
      if (decoded) {
        evidence.decodeMs = decoded.elapsedMs;
        evidence.decodeMode = decoded.mode;
        evidence.proxyBodyRead =
          envelope?.outcome === "decoded"
            ? "complete"
            : envelope?.outcome === "invalid-json"
              ? "invalid-json"
              : signal.aborted
                ? "deadline"
                : "decode-worker-failed";
        const status = envelope?.status;
        evidence.proxyBodyStatus = status?.data ?? status?.status;
        evidence.proxySessionId = status?.session;
        evidence.proxyReportedElapsedMs = status?.timeElapsed;
        evidence.proxyErrorCode = status?.error?.match(/\bCODE-\d{4}\b/)?.[0];
        evidence.targetStatusCode = status?.solution?.statusCode;
        evidence.solutionVerified = status?.solution?.verified;
        evidence.targetNetworkFailure = targetNetworkFailure(status?.error);
        evidence.invalidTargetStatusShape = envelope?.invalidTargetStatusShape;
        if (
          response.ok &&
          evidence.solutionVerified === true &&
          evidence.targetStatusCode !== undefined
        ) {
          evidence.targetUrlEvidence = describeTargetUrl(
            url,
            status?.solution?.currentUrl,
          );
        }
      }

      const failure = {
        ...evidence,
        proxyElapsedMs: Math.round(performance.now() - proxyStartedAt),
        deadlineFired: signal.aborted,
      };

      if (!response.ok) {
        const target = evidence.targetStatusCode
          ? `Target HTTP ${evidence.targetStatusCode}.`
          : "No target HTTP status reported.";
        const verification =
          evidence.solutionVerified === false
            ? " Scraper solution unverified."
            : "";
        return {
          ...failure,
          ok: false,
          // eslint-disable-next-line i18next/no-literal-string
          error: `Scrappey HTTP ${response.status}. ${target}${verification}`,
          failureStage: "proxy-status",
          // Scrappey's status is about OUR API call, not the target page (a
          // page 404 comes back as 200 + solution.statusCode). Only a rejected
          // URL (400/422) is the caller's; 401/402/403/429 mean our key,
          // balance or quota broke - those must stay errors.
          isCallerError: response.status === 400 || response.status === 422,
        };
      }

      const targetStatusCode = evidence.targetStatusCode;
      const targetRejected =
        targetStatusCode !== undefined && targetStatusCode >= 400;
      const rawTargetPage =
        targetRejected && targetStatusCode !== 407 && allowTargetErrorHtml && page !== undefined;
      if (
        targetRejected &&
        targetStatusCode !== 407 &&
        !rawTargetPage &&
        evidence.solutionVerified !== false
      ) {
        return {
          ...failure,
          ok: false,
          // eslint-disable-next-line i18next/no-literal-string
          error: `Target HTTP ${targetStatusCode}.`,
          failureStage: "target-status",
        };
      }

      const reportedFailure =
        evidence.proxyBodyStatus !== undefined && evidence.proxyBodyStatus !== "success";
      if (targetStatusCode === 407) {
        return {
          ...failure,
          ok: false,
          error: "Scrappey proxy authentication required",
          failureStage: "proxy-result",
        };
      }
      if (
        evidence.targetNetworkFailure &&
        (reportedFailure || evidence.solutionVerified === false)
      ) {
        return {
          ...failure,
          ok: false,
          error: "Scrappey reported a target connection failure",
          failureStage: "target-network",
        };
      }
      if (!rawTargetPage && (reportedFailure || evidence.solutionVerified === false)) {
        return {
          ...failure,
          ok: false,
          error: reportedFailure
            ? "Scrappey reported a failed request"
            : "Scrappey could not verify the page",
          failureStage: "proxy-result",
        };
      }

      if (!page) {
        return {
          ...failure,
          proxyPageIssues: envelope?.pageIssues,
          ok: false,
          // eslint-disable-next-line i18next/no-literal-string
          error: "No content received from Scrappey API",
          isTimeout: evidence.proxyBodyRead === "deadline",
          failureStage: "proxy-body",
        };
      }

      return {
        ...evidence,
        ok: true,
        data: {
          solution: {
            ...page.solution,
            currentUrl: page.solution.currentUrl ?? url,
          },
          timeElapsed:
            evidence.proxyReportedElapsedMs ?? failure.proxyElapsedMs,
        },
      };
    } catch (error) {
      // Transport messages may echo the authenticated scraper URL.
      const isTimeout =
        signal.aborted ||
        (error instanceof Error &&
          (error.name === "AbortError" || error.name === "TimeoutError"));
      return {
        ...evidence,
        ...(error instanceof Error
          ? describeScraperTransportError(error)
          : {}),
        ok: false,
        error: isTimeout
          ? "Scrappey request timed out"
          : "Scrappey request failed",
        proxyElapsedMs: Math.round(performance.now() - proxyStartedAt),
        deadlineFired: signal.aborted,
        isTimeout,
        failureStage:
          evidence.upstreamStatus === undefined
            ? "proxy-headers"
            : "proxy-body",
      };
    }
  }

  private validateUrl(url: string): FetchResult<void> {
    const refusal = fetchUrlRejection(url);
    return refusal
      ? {
          ok: false,
          error: PUBLIC_FETCH_URL_HINT,
          isCallerError: true,
          urlRejection: refusal,
        }
      : { ok: true, data: undefined };
  }
}

// ─── Repository ───────────────────────────────────────────────────────────────

export class FetchUrlContentRepository {
  private static fetchUrlInstance: FetchUrlService | null = null;

  static getFetchUrlService(): FetchUrlService {
    if (!FetchUrlContentRepository.fetchUrlInstance) {
      FetchUrlContentRepository.fetchUrlInstance = new FetchUrlService();
    }
    return FetchUrlContentRepository.fetchUrlInstance;
  }

  static async fetchUrl(
    url: string,
    query: string | undefined,
    logger: EndpointLogger,
    t: FetchUrlContentT,
    toolExecutionContext: ToolExecutionContext,
  ): Promise<ResponseType<FetchUrlContentGetResponseOutput>> {
    if (!agentEnv.SCRAPPEY_API_KEY) {
      const {
        envKey,
        url: setupUrl,
        label,
      } = PROVIDER_SETUP_INSTRUCTIONS.scrappey;
      return fail({
        message: t("get.errors.notConfigured.title", {
          label,
          envKey,
          url: setupUrl,
        }),
        errorType: ErrorResponseTypes.BAD_REQUEST,
      });
    }

    if (!url || typeof url !== "string" || url.trim() === "") {
      return fail({
        message: t("get.errors.validation.title"),
        errorType: ErrorResponseTypes.VALIDATION_ERROR,
      });
    }

    const fetchService = FetchUrlContentRepository.getFetchUrlService();
    const startedAt = Date.now();
    const result = await fetchService.fetchUrl(
      url,
      createFixtureFetch(toolExecutionContext, logger),
    );
    const target = URL.parse(url);
    const targetHost = target?.hostname ?? null;
    // Available even when the scraper never sends response headers.
    const requestedPathTag =
      target && (target.protocol === "https:" || target.protocol === "http:")
        ? cacheKey(target.origin + target.pathname)
        : undefined;
    const requestedUrlTag =
      requestedPathTag && (result.ok || !result.urlRejection)
        ? cacheKey(url)
        : undefined;
    const phases =
      result.scraperAttempts?.map((attempt) => ({ ...attempt })) ?? [];
    const scrapeCallerContext = {
      hasAssistantTurn: !!toolExecutionContext.aiMessageId,
      hasToolMessage: !!toolExecutionContext.currentToolMessageId,
      assistantTurnTag: toolExecutionContext.aiMessageId
        ? cacheKey(toolExecutionContext.aiMessageId)
        : null,
      toolMessageTag: toolExecutionContext.currentToolMessageId
        ? cacheKey(toolExecutionContext.currentToolMessageId)
        : null,
      headless: toolExecutionContext.headless === true,
      relayReceiver: toolExecutionContext.relayReceiver === true,
      subAgent: toolExecutionContext.subAgentDepth > 0,
    };

    if (!result.ok) {
      const firstAttempt = phases[0];
      const firstStatus = firstAttempt?.targetStatusCode;
      // The fallback may fail at the proxy after the preferred mode received
      // a verified site response. Keep that status for the caller.
      // A failure of our scraper key or quota still takes precedence.
      const proxyFallbackFailed =
        phases.length > 1 &&
        result.failureStage?.startsWith("proxy-") &&
        (result.upstreamStatus === undefined ||
          (result.upstreamStatus >= 200 && result.upstreamStatus < 300) ||
          result.upstreamStatus >= 500);
      const priorVerifiedStatus =
        proxyFallbackFailed &&
        firstStatus !== undefined &&
        firstStatus >= 500 &&
        firstAttempt?.failureStage === "target-status" &&
        firstAttempt.solutionVerified === true
          ? firstStatus
          : undefined;
      const targetStatusCode =
        result.failureStage === "target-status" &&
        result.solutionVerified === true
          ? result.targetStatusCode
          : priorVerifiedStatus;
      const networkFailure =
        result.failureStage === "target-network"
          ? result.targetNetworkFailure
          : proxyFallbackFailed && firstAttempt?.failureStage === "target-network"
            ? firstAttempt.targetNetworkFailure
            : undefined;
      const targetMessage = networkFailure
        ? t(`get.errors.target.network.${networkFailure}`)
        : this.targetRefusalMessage(targetStatusCode, url, t);
      const failureStage = result.htmlConversionDetail
        ? "html-conversion"
        : result.failureStage;
      const requestEvidence = {
        provider: "scrappey",
        attemptCount: phases.length,
        phases,
        cacheLookup: result.cacheLookup && { ...result.cacheLookup },
        requestModePreference: result.requestModePreference,
        scrapeCallerContext,
        timeoutMs: fetchService.TIMEOUT,
        elapsedMs: Date.now() - startedAt,
        targetHost: result.urlRejection ? undefined : targetHost,
        requestedPathTag: result.urlRejection ? undefined : requestedPathTag,
        requestedUrlTag,
      };
      const evidence = {
        ...requestEvidence,
        urlRejection: result.urlRejection,
        scraperMode: phases.at(-1)?.mode ?? null,
        error: result.error,
        isTimeout: result.isTimeout ?? false,
        isCallerError: result.isCallerError ?? false,
        proxyElapsedMs: result.proxyElapsedMs,
        proxyBodyStatus: result.proxyBodyStatus,
        proxyBodyRead: result.proxyBodyRead,
        proxyBodyDeclaredBytes: result.proxyBodyDeclaredBytes,
        proxyBodyEncoding: result.proxyBodyEncoding,
        bodyChars: result.bodyChars,
        decodeMs: result.decodeMs,
        decodeMode: result.decodeMode,
        htmlConversionDetail: result.htmlConversionDetail,
        proxyPageIssues: result.proxyPageIssues,
        invalidTargetStatusShape: result.invalidTargetStatusShape,
        targetStatusCode: result.targetStatusCode,
        solutionVerified: result.solutionVerified,
        deadlineFired: result.deadlineFired,
        upstreamStatus: result.upstreamStatus,
        failureStage,
        failureKind:
          result.htmlConversionDetail?.status ??
          scraperFailureKind(result, result.isTimeout === true),
      };

      if (targetMessage) {
        const siteRefusal = {
          statusCode: targetStatusCode,
          networkFailure,
        };
        if (
          result.failureStage !== "target-status" &&
          result.failureStage !== "target-network"
        ) {
          logger.error("Fetch URL error", { ...evidence, siteRefusal });
        } else if (
          phases.length > 1 &&
          firstAttempt?.failureStage?.startsWith("proxy-")
        ) {
          const timedOut =
            firstAttempt.deadlineFired ||
            firstAttempt.transportErrorName === "TimeoutError";
          logger.error("Fetch URL error", {
            ...firstAttempt,
            ...requestEvidence,
            siteRefusal,
            scraperMode: firstAttempt.mode,
            isTimeout: timedOut,
            failureKind: scraperFailureKind(firstAttempt, timedOut),
          });
        }
        logger.info("[Fetch URL] Site returned a refusal", {
          ...evidence,
          failureStage: networkFailure ? "target-network" : "target-status",
          failureKind: networkFailure ?? `http-${targetStatusCode ?? "unknown"}`,
          targetStatusCode,
        });
        return success(
          {
            message: targetMessage,
            content: "",
            fetchedUrl: url,
            statusCode: targetStatusCode,
            timeElapsed: Date.now() - startedAt,
          },
          { isErrorResponse: true },
        );
      }

      const isWarn = result.isCallerError;
      (isWarn ? logger.warn : logger.error).bind(logger)(
        result.urlRejection ? "[Fetch URL] Target rejected" : "Fetch URL error",
        evidence,
      );

      if (result.isCallerError) {
        return fail({
          message: t("get.errors.internal.detail", { message: result.error }),
          errorType: ErrorResponseTypes.BAD_REQUEST,
        });
      }

      if (result.isTimeout) {
        return fail({
          message: t("get.errors.scraperUnavailable"),
          errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        });
      }

      if (result.failureStage && result.failureStage !== "target-status") {
        return fail({
          message: t("get.errors.scraperUnavailable"),
          errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        });
      }

      return fail({
        message: t("get.errors.internal.detail", { message: result.error }),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }

    const recoveredFrom = result.scraperAttempts?.find((a) => !a.ok);
    if (recoveredFrom) {
      // Keep the failed attempt visible even when the fallback delivered the page.
      const browserFailed = recoveredFrom.mode === "browser";
      logger.warn(
        browserFailed
          ? "Fetch URL recovered via scraper request mode"
          : "Fetch URL recovered via scraper browser mode",
        {
          provider: "scrappey",
          targetHost,
          requestedPathTag,
          requestedUrlTag,
          failureKind: scraperFailureKind(
            recoveredFrom,
            recoveredFrom.deadlineFired ||
              recoveredFrom.transportErrorName === "TimeoutError",
          ),
          ...(browserFailed
            ? {
                browserFailureStage: recoveredFrom.failureStage ?? null,
                browserUpstreamStatus: recoveredFrom.upstreamStatus ?? null,
                browserTargetStatus: recoveredFrom.targetStatusCode ?? null,
              }
            : {
                requestFailureStage: recoveredFrom.failureStage ?? null,
                requestUpstreamStatus: recoveredFrom.upstreamStatus ?? null,
                requestTargetStatus: recoveredFrom.targetStatusCode ?? null,
              }),
          phases,
          cacheLookup: result.cacheLookup && { ...result.cacheLookup },
          requestModePreference: result.requestModePreference,
          scrapeCallerContext,
          elapsedMs: Date.now() - startedAt,
        },
      );
    }

    const {
      content: rawContent,
      url: fetchedUrl,
      statusCode,
      timeElapsed,
    } = result.data;

    const processed = selectFetchUrlContent(rawContent, query);

    return success({
      success: true,
      message: t("get.success.detail", { url: fetchedUrl }),
      content: processed.content,
      fetchedUrl,
      statusCode,
      timeElapsed,
      truncated: processed.truncated,
      truncatedNote: processed.truncatedNote,
    });
  }

  private static targetRefusalMessage(
    statusCode: number | undefined,
    url: string,
    t: FetchUrlContentT,
  ): string | undefined {
    switch (statusCode) {
      case 400:
        return t("get.errors.target.badRequest");
      case 401:
        return t("get.errors.target.authenticationRequired");
      case 403:
        return t("get.errors.target.accessDenied");
      case 404:
        return t("get.errors.target.notFound");
      case 405:
        return t("get.errors.target.methodNotAllowed");
      case 522:
        return t("get.errors.timeout.detail", { url });
      default:
        // Any other verified answer (451, 410, 429, 502, 504, 565 ...) is
        // still the site's answer, not a fault of ours: same unbilled retry
        // message, without naming a status the locale texts do not cover.
        return statusCode !== undefined && statusCode >= 400 && statusCode < 600
          ? t("get.errors.target.httpStatus", { status: String(statusCode) })
          : undefined;
    }
  }
}
