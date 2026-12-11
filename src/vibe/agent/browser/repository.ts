/**
 * Browser API Repository
 *
 * One shared chrome-devtools-mcp process per Bun server instance.
 * Session ID = String(process.pid) - stable for the server lifetime, unique per instance.
 *
 * A session owns N Chrome tabs (pages). `new_page` replaces the session's pages by default
 * (replacePage=true), or accumulates when replacePage=false. `close_page`
 * removes the active page and falls back to a remaining one, `select_page` switches
 * the active page within the session. CDP target IDs are stable across MCP restarts;
 * MCP integer page IDs reset on each restart and are re-resolved from CDP targets.
 *
 * select_page + tool call are serialized atomically via a global mutex so concurrent
 * requests within a server don't stomp each other's selected page.
 * When Chrome closes, chrome-devtools-mcp exits → MCP process dies cleanly.
 */

import "server-only";

import type { ChildProcess } from "node:child_process";
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { getStorageAdapter } from "next-vibe/agent/chat/storage/index";
import type { ResponseType } from "next-vibe/core/route/response.schema";
import {
  type ContentBlock,
  type ContentResponse,
  createContentResponse,
  ErrorResponseTypes,
  fail,
  success,
} from "next-vibe/core/route/response.schema";
import type { WidgetData } from "next-vibe/core/utils/json";
import { loggerEnv } from "next-vibe/logger/env";
import type { EndpointLogger } from "next-vibe/logger/types";
import type { Platform } from "next-vibe/platforms/platforms";
import { isCliPlatform } from "next-vibe/platforms/platforms";

import { CHROME_REMOTE_DEBUG_PORT, getChromeMCPConfig } from "./config";
import { BrowserTool, BrowserToolStatus } from "./enum";
import { browserEnv } from "./env";
import type { BrowserT } from "./i18n";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface MCPBridgeResponse {
  success: boolean;
  result: Array<{
    type: string;
    text?: string;
    data?: string;
    mimeType?: string;
  }>;
  status: string[];
  executionId: string;
}

interface MCPRequest {
  jsonrpc: "2.0";
  id: number;
  method: string;
  params?: Record<string, WidgetData>;
}

interface MCPResponse {
  jsonrpc: "2.0";
  id: number;
  result?: WidgetData;
  error?: { code: number; message: string; data?: WidgetData };
}

interface PendingRequest {
  resolve: (r: MCPResponse) => void;
  reject: (e: Error) => void;
}

/** Shared chrome-devtools-mcp process (one per Bun server instance). */
interface MCPProcess {
  proc: ChildProcess;
  nextId: number;
  pending: Map<number, PendingRequest>;
  initialized: boolean;
  mutex: Promise<void>;
  /**
   * Pages (by MCP page id) that have a snapshot inside THIS chrome-devtools-mcp
   * process, mapped to caller uid → live uid. An empty map means the caller's
   * uids are live as-is. Snapshots exist only in MCP memory, so a fresh process
   * (CLI call, restart) starts with none - see {@link resolveCallerUids}.
   */
  liveSnapshots: Map<number, Map<string, string>>;
}

/** One `uid=… ` line of an a11y snapshot: the uid and the rest of its line. */
type SnapshotEntry = [uid: string, signature: string];

/** A single page (tab) owned by a session. */
interface SessionPage {
  /** Stable Chrome-level target ID (hex string from /json endpoint). Survives chrome-devtools-mcp restarts. */
  cdpTargetId: string;
  /** Current MCP integer page ID - reassigned each time chrome-devtools-mcp restarts. */
  mcpPageId: number;
  /** Last known URL of the page (used to re-resolve MCP page IDs after a restart). */
  url: string;
  /** Last snapshot the caller saw - its uids stay valid in later processes. */
  snapshot?: SnapshotEntry[];
}

/** Per-session state: all tabs this session owns and which one is currently active. */
interface SessionState {
  /** All open pages for this session. */
  pages: SessionPage[];
  /** Index into `pages` of the currently active page. */
  activeIndex: number;
}

/** Old single-page persisted shape (pre multi-page). */
interface LegacySessionState {
  cdpTargetId: string;
  mcpPageId: number;
}

// ---------------------------------------------------------------------------
// Shared chrome-devtools-mcp process singleton
// Stored on globalThis so it survives hot-reload module re-imports within the
// same MCP process. Each dynamic import() re-executes the module, but
// globalThis persists for the lifetime of the process.
// ---------------------------------------------------------------------------

declare global {
  // eslint-disable-next-line no-var
  var __sharedMCP: MCPProcess | null | undefined;
  // eslint-disable-next-line no-var
  var __browserSessions: Map<string, SessionState> | undefined;
  /**
   * Global MCP startup mutex. Serializes the single chrome-devtools-mcp startup
   * so concurrent first-callers don't each spawn their own process.
   */
  // eslint-disable-next-line no-var
  var __mcpInitMutex: Promise<MCPProcess | null> | undefined;
  /**
   * Global tool-call mutex. Everything that touches chrome-devtools-mcp state
   * (ensureSession + select_page + tool_call) runs inside this single lock.
   * select_page is global state — the only safe model is full serialization.
   */
  // eslint-disable-next-line no-var
  var __mcpToolMutex: Promise<void> | undefined;
}

function getSharedMCP(): MCPProcess | null {
  return globalThis.__sharedMCP ?? null;
}
function setSharedMCP(mcp: MCPProcess | null): void {
  globalThis.__sharedMCP = mcp;
}

function isMCPAlive(mcp: MCPProcess): boolean {
  return mcp.proc.exitCode === null && mcp.proc.pid !== undefined;
}

function createMCPProcess(logger: EndpointLogger): MCPProcess {
  const config = getChromeMCPConfig();
  const proc = spawn(config.command, config.args, {
    stdio: ["pipe", "pipe", "pipe"],
    env: { ...process.env, ...config.env },
  });

  const mcp: MCPProcess = {
    proc,
    nextId: 1,
    pending: new Map(),
    initialized: false,
    mutex: Promise.resolve(),
    liveSnapshots: new Map(),
  };

  let buf = "";
  proc.stdout?.on("data", (chunk: Buffer) => {
    buf += chunk.toString();
    const lines = buf.split("\n");
    buf = lines.pop() ?? "";
    for (const line of lines) {
      if (!line.trim()) {
        continue;
      }
      try {
        const msg = JSON.parse(line) as MCPResponse;
        const cb = mcp.pending.get(msg.id);
        if (cb) {
          mcp.pending.delete(msg.id);
          if (msg.error) {
            cb.reject(new Error(msg.error.message));
          } else {
            cb.resolve(msg);
          }
        }
      } catch {
        // ignore unparseable lines
      }
    }
  });

  proc.stderr?.on("data", (chunk: Buffer) => {
    // chrome-devtools-mcp prints a fixed disclaimer/usage-statistics banner on
    // every start. Only THAT known text is downgraded - any other stderr
    // (whatever its wording) stays a warning, so unknown failures surface.
    const data = chunk.toString().trim();
    const isKnownBanner =
      /^(chrome-devtools-mcp exposes content|Avoid sharing sensitive|Performance tools may send trace URLs|Google collects usage statistics|For more details, visit: https:\/\/github\.com\/ChromeDevTools)/.test(
        data,
      ) &&
      !/error|fail|exception|cannot|could not|unable|denied|refused|crash/i.test(
        data,
      );
    (isKnownBanner ? logger.info : logger.warn).bind(logger)(
      "[Browser] chrome-devtools-mcp stderr",
      { data },
    );
  });

  proc.on("exit", (code) => {
    logger.warn("[Browser] chrome-devtools-mcp exited", { code });
    for (const cb of mcp.pending.values()) {
      cb.reject(new Error("chrome-devtools-mcp exited"));
    }
    mcp.pending.clear();
    // Do NOT clear sessions here. Chrome tabs may still be alive; ensureSession
    // will re-resolve MCP integer page IDs when the process restarts.
    // Only dead CDP targets (Chrome itself closed) get cleaned up inside ensureSession.
    if (getSharedMCP() === mcp) {
      setSharedMCP(null);
    }
  });

  return mcp;
}

function sendRaw(mcp: MCPProcess, req: MCPRequest): Promise<MCPResponse> {
  return new Promise((resolve, reject) => {
    mcp.pending.set(req.id, { resolve, reject });
    mcp.proc.stdin?.write(`${JSON.stringify(req)}\n`);
    setTimeout(() => {
      if (mcp.pending.has(req.id)) {
        mcp.pending.delete(req.id);
        reject(new Error(`chrome-devtools-mcp timeout: ${req.method}`));
      }
    }, 120_000);
  });
}

async function doEnsureMCP(logger: EndpointLogger): Promise<MCPProcess | null> {
  const existing = getSharedMCP();
  if (existing && isMCPAlive(existing)) {
    return existing;
  }

  logger.info("[Browser] Starting chrome-devtools-mcp");
  const mcp = createMCPProcess(logger);

  await new Promise<void>((resolve) => {
    setTimeout(resolve, 2000);
  });

  try {
    const resp = await sendRaw(mcp, {
      jsonrpc: "2.0",
      id: mcp.nextId++,
      method: "initialize",
      params: {
        protocolVersion: "2024-11-05",
        capabilities: { tools: { listChanged: true } },
        clientInfo: { name: "next-vibe-browser", version: "1.0.0" },
      },
    });
    if (resp.error) {
      logger.error("[Browser] chrome-devtools-mcp init error", {
        message: resp.error.message,
      });
      mcp.proc.kill();
      return null;
    }
    mcp.initialized = true;
    setSharedMCP(mcp);
    logger.info("[Browser] chrome-devtools-mcp ready");
    return mcp;
  } catch (e) {
    logger.error("[Browser] chrome-devtools-mcp init failed", {
      error: e instanceof Error ? e.message : String(e),
    });
    mcp.proc.kill();
    return null;
  }
}

/**
 * Get or start the single chrome-devtools-mcp process.
 * Serialized via a global promise so concurrent first-callers don't each
 * spawn their own process.
 */
async function ensureMCP(logger: EndpointLogger): Promise<MCPProcess | null> {
  // Fast path: already alive, no lock needed.
  const existing = getSharedMCP();
  if (existing && isMCPAlive(existing)) {
    return existing;
  }
  // Serialize startup: chain onto the global init mutex.
  if (!globalThis.__mcpInitMutex) {
    globalThis.__mcpInitMutex = doEnsureMCP(logger).finally(() => {
      globalThis.__mcpInitMutex = undefined;
    });
  }
  return globalThis.__mcpInitMutex;
}

// ---------------------------------------------------------------------------
// Chrome management
// ---------------------------------------------------------------------------

async function isChromeReady(): Promise<boolean> {
  try {
    // oxlint-disable-next-line restricted/no-raw-fetch
    const r = await fetch(
      `http://127.0.0.1:${CHROME_REMOTE_DEBUG_PORT}/json/version`,
      { signal: AbortSignal.timeout(1000) },
    );
    return r.ok;
  } catch {
    return false;
  }
}

function findChromeBinary(): string {
  if (browserEnv.CHROME_EXECUTABLE_PATH) {
    return browserEnv.CHROME_EXECUTABLE_PATH;
  }
  const candidates =
    process.platform === "darwin"
      ? [
          "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
          "/Applications/Chromium.app/Contents/MacOS/Chromium",
        ]
      : process.platform === "win32"
        ? ["C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"]
        : [
            "/usr/bin/google-chrome",
            "/usr/bin/google-chrome-stable",
            "/usr/bin/chromium",
            "/usr/bin/chromium-browser",
            "/snap/bin/chromium",
          ];
  return candidates.find(existsSync) ?? "chromium";
}

async function ensureChrome(logger: EndpointLogger): Promise<void> {
  if (await isChromeReady()) {
    return;
  }

  logger.info("[Browser] Launching Chrome");
  const isLinux = process.platform === "linux";
  const waylandDisplay = process.env["WAYLAND_DISPLAY"];
  const homeDir =
    process.env["HOME"] ??
    process.env["USERPROFILE"] ??
    (process.platform === "win32" ? "C:\\Users\\Default" : "/root");
  const userDataDir =
    browserEnv.CHROME_USER_DATA_DIR ??
    (process.platform === "win32"
      ? `${process.env["LOCALAPPDATA"] ?? homeDir}\\chrome-devtools-mcp\\chrome-profile`
      : `${homeDir}/.cache/chrome-devtools-mcp/chrome-profile`);

  // Use headless mode when explicitly requested, or when on Linux without any
  // display (neither X11 nor Wayland). With a display available, prefer X11
  // over Wayland because Chrome on Wayland needs a visible window to have a
  // compositor surface - without one, Puppeteer screenshots return black.
  const x11Display = process.env["DISPLAY"];
  const noDisplay = isLinux && !x11Display && !waylandDisplay;
  const useHeadless = browserEnv.CHROME_HEADLESS || noDisplay;

  const args = [
    `--remote-debugging-port=${CHROME_REMOTE_DEBUG_PORT}`,
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-background-networking",
    "--disable-sync",
    "--disable-extensions",
    "--no-sandbox",
    "--disable-setuid-sandbox",
    "--disable-dev-shm-usage",
    "--disable-features=IsolateOrigins,site-per-process",
    `--user-data-dir=${userDataDir}`,
    "--no-startup-window",
    ...(useHeadless ? ["--headless=new"] : []),
    // Only use Wayland if X11 is not available. Chrome on Wayland without a
    // visible window cannot capture screenshots (black output).
    ...(isLinux && waylandDisplay && !x11Display
      ? ["--enable-features=UseOzonePlatform", "--ozone-platform=wayland"]
      : []),
  ];

  const chromeEnv: NodeJS.ProcessEnv = { ...process.env };
  if (isLinux) {
    chromeEnv["XDG_RUNTIME_DIR"] =
      process.env["XDG_RUNTIME_DIR"] ??
      `/run/user/${process.getuid?.() ?? 1000}`;
    if (waylandDisplay) {
      chromeEnv["WAYLAND_DISPLAY"] = waylandDisplay;
    }
    if (process.env["DBUS_SESSION_BUS_ADDRESS"]) {
      chromeEnv["DBUS_SESSION_BUS_ADDRESS"] =
        process.env["DBUS_SESSION_BUS_ADDRESS"];
    }
  }

  const chromeBinary = findChromeBinary();
  const proc = spawn(chromeBinary, args, {
    stdio: "ignore",
    detached: true,
    env: chromeEnv,
  });
  // Keep WHY Chrome never came up (missing binary, sandbox crash in a
  // container) - without this the only trace was "did not become ready".
  let chromeSpawnError: string | null = null;
  let chromeExit: { code: number | null; signal: string | null } | null = null;
  proc.on("error", (spawnErr) => {
    chromeSpawnError = spawnErr.message;
  });
  proc.on("exit", (code, signal) => {
    chromeExit = { code, signal };
  });
  proc.unref();

  for (let i = 0; i < 20; i++) {
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 500);
    });
    if (await isChromeReady()) {
      logger.info("[Browser] Chrome ready");
      // Chrome creates an initial blank tab on startup even with --no-startup-window.
      // Close it now so that the first session tab creation results in exactly 1 tab.
      // This runs only once: when Chrome was just launched (not when already running).
      const initialTargets = await listCDPTargets();
      for (const t of initialTargets) {
        try {
          // oxlint-disable-next-line restricted/no-raw-fetch
          await fetch(
            `http://127.0.0.1:${CHROME_REMOTE_DEBUG_PORT}/json/close/${t.id}`,
            { signal: AbortSignal.timeout(2000) },
          );
          logger.info("[Browser] Closed initial Chrome tab", {
            targetId: t.id,
            url: t.url,
          });
        } catch {
          // Non-fatal — tab may already be gone.
        }
      }
      return;
    }
  }
  logger.warn("[Browser] Chrome did not become ready in time", {
    chromeBinary,
    headless: useHeadless,
    port: CHROME_REMOTE_DEBUG_PORT,
    spawnError: chromeSpawnError,
    exitedEarly: chromeExit,
  });
}

// ---------------------------------------------------------------------------
// CDP target list (stable Chrome-level IDs, survives chrome-devtools-mcp restarts)
// ---------------------------------------------------------------------------

interface CDPTarget {
  id: string;
  url: string;
  webSocketDebuggerUrl: string;
}

async function listCDPTargets(): Promise<CDPTarget[]> {
  try {
    // oxlint-disable-next-line restricted/no-raw-fetch
    const resp = await fetch(
      `http://127.0.0.1:${CHROME_REMOTE_DEBUG_PORT}/json`,
      { signal: AbortSignal.timeout(3000) },
    );
    const targets = (await resp.json()) as Array<{
      id: string;
      url: string;
      type: string;
      webSocketDebuggerUrl: string;
    }>;
    return targets.filter((t) => t.type === "page");
  } catch {
    return [];
  }
}

// ---------------------------------------------------------------------------
// chrome-devtools-mcp page list (MCP integer IDs - reset on each restart)
// ---------------------------------------------------------------------------

interface PageListEntry {
  id: number;
  url: string;
  /** Full text after the id, e.g. `My Title (https://x.test/)` or a bare URL. */
  label: string;
  selected: boolean;
}

/**
 * Parse a chrome-devtools-mcp page list. Tolerates an optional "## Pages"
 * markdown header and indexes that may be prefixed with the line number.
 * Lines look like: `0: https://example.com [selected]`
 */
function parsePageList(text: string): PageListEntry[] {
  const pages: PageListEntry[] = [];
  for (const line of text.split("\n")) {
    const trimmed = line.trim();
    // Skip the markdown header if present.
    if (trimmed.startsWith("##")) {
      continue;
    }
    const m = /^(\d+):\s+(.+?)(?:\s+\[selected\])?$/.exec(trimmed);
    if (m) {
      const label = m[2] ?? "";
      // Newer chrome-devtools-mcp prints `<title> (<url>)`; older prints `<url>`.
      const titled = /\s\((\S+)\)$/.exec(label);
      pages.push({
        id: parseInt(m[1] ?? "0", 10),
        url: titled?.[1] ?? label,
        label,
        selected: trimmed.endsWith("[selected]"),
      });
    }
  }
  return pages;
}

async function listMCPPages(mcp: MCPProcess): Promise<PageListEntry[]> {
  const resp = await sendRaw(mcp, {
    jsonrpc: "2.0",
    id: mcp.nextId++,
    method: "tools/call",
    params: { name: "list_pages", arguments: {} },
  });
  const result = resp.result as
    | { content?: Array<{ type: string; text?: string }> }
    | undefined;
  const text = result?.content?.find((c) => c.type === "text")?.text ?? "";
  return parsePageList(text);
}

// ---------------------------------------------------------------------------
// Per-session state (keyed by sessionId; each session owns N pages).
// Persisted to .tmp/browser-sessions.json so it survives process restarts.
// ---------------------------------------------------------------------------

const SESSIONS_FILE = join(process.cwd(), ".tmp", "browser-sessions.json");

/**
 * Normalize one persisted entry into the current SessionState shape.
 * Accepts both the new multi-page format and the legacy single-page format.
 */
function isMultiPageEntry(
  entry: SessionState | LegacySessionState,
): entry is SessionState {
  return "pages" in entry && Array.isArray(entry.pages);
}

function normalizeSessionEntry(
  entry: SessionState | LegacySessionState,
): SessionState {
  if (isMultiPageEntry(entry)) {
    const activeIndex =
      typeof entry.activeIndex === "number" ? entry.activeIndex : 0;
    return {
      pages: entry.pages.map((p) => ({
        cdpTargetId: p.cdpTargetId,
        mcpPageId: p.mcpPageId,
        url: typeof p.url === "string" ? p.url : "",
        ...(Array.isArray(p.snapshot) && { snapshot: p.snapshot }),
      })),
      activeIndex,
    };
  }
  // Legacy single-page format → one-page session.
  return {
    pages: [
      {
        cdpTargetId: entry.cdpTargetId,
        mcpPageId: entry.mcpPageId,
        url: "",
      },
    ],
    activeIndex: 0,
  };
}

function loadSessions(): Map<string, SessionState> {
  try {
    const raw = readFileSync(SESSIONS_FILE, "utf-8");
    const obj = JSON.parse(raw) as Record<
      string,
      SessionState | LegacySessionState
    >;
    const map = new Map<string, SessionState>();
    for (const [k, v] of Object.entries(obj)) {
      map.set(k, normalizeSessionEntry(v));
    }
    return map;
  } catch {
    return new Map();
  }
}

function saveSessions(sessions: Map<string, SessionState>): void {
  try {
    mkdirSync(join(process.cwd(), ".tmp"), { recursive: true });
    const obj: Record<string, SessionState> = {};
    for (const [k, v] of sessions) {
      obj[k] = v;
    }
    writeFileSync(SESSIONS_FILE, JSON.stringify(obj, null, 2), "utf-8");
  } catch {
    // Non-fatal - session will be re-created on next call.
  }
}

// ---------------------------------------------------------------------------
// Snapshot uids across chrome-devtools-mcp processes
// ---------------------------------------------------------------------------

/** MCP tools whose arguments reference snapshot uids. */
const UID_TOOLS = new Set([
  "click",
  "hover",
  "fill",
  "fill_form",
  "drag",
  "upload_file",
]);

/**
 * Parse the `uid=…` lines of a tool response, or null if it holds no snapshot.
 * The signature keeps the indentation so identical rows at different depths
 * stay distinct.
 */
function parseSnapshot(text: string): SnapshotEntry[] | null {
  const entries: SnapshotEntry[] = [];
  for (const line of text.split(/\r?\n/)) {
    const match = /^(\s*)uid=(\S+) (.*)$/.exec(line);
    if (match?.[2] !== undefined) {
      entries.push([match[2], `${match[1] ?? ""}${match[3] ?? ""}`]);
    }
  }
  return entries.length > 0 ? entries : null;
}

/**
 * Map caller uids (from `previous`) onto a fresh snapshot of the same page: the
 * n-th row with a given signature maps to the n-th row with that signature.
 * Rows that no longer exist stay unmapped, so MCP reports them as gone.
 */
function mapSnapshotUids(
  previous: SnapshotEntry[],
  fresh: SnapshotEntry[],
): Map<string, string> {
  const freshBySignature = new Map<string, string[]>();
  for (const [uid, signature] of fresh) {
    const uids = freshBySignature.get(signature) ?? [];
    uids.push(uid);
    freshBySignature.set(signature, uids);
  }
  const seen = new Map<string, number>();
  const remap = new Map<string, string>();
  for (const [uid, signature] of previous) {
    const occurrence = seen.get(signature) ?? 0;
    seen.set(signature, occurrence + 1);
    const freshUid = freshBySignature.get(signature)?.[occurrence];
    if (freshUid !== undefined) {
      remap.set(uid, freshUid);
    }
  }
  return remap;
}

/** Replace caller uids in a uid tool's arguments with their live uids. */
function remapUidArgs(
  args: Record<string, WidgetData>,
  remap: Map<string, string>,
): Record<string, WidgetData> {
  if (remap.size === 0) {
    return args;
  }
  const live = (value: WidgetData): WidgetData =>
    typeof value === "string" ? (remap.get(value) ?? value) : value;
  const next: Record<string, WidgetData> = { ...args };
  for (const key of ["uid", "from_uid", "to_uid"]) {
    if (key in next) {
      next[key] = live(next[key]);
    }
  }
  const elements = next["elements"];
  if (Array.isArray(elements)) {
    next["elements"] = elements.map((element) =>
      element !== null &&
      typeof element === "object" &&
      !Array.isArray(element) &&
      !(element instanceof Date)
        ? { ...element, uid: live(element["uid"]) }
        : element,
    );
  }
  return next;
}

/**
 * Make the caller's snapshot uids usable in this MCP process. Snapshots live in
 * MCP memory only, so a uid from an earlier process (every CLI call spawns
 * one) fails with "No snapshot found". When this process has no snapshot of
 * the page yet, take one and map the caller's last snapshot onto it.
 */
async function resolveCallerUids(
  mcp: MCPProcess,
  page: SessionPage,
  args: Record<string, WidgetData>,
): Promise<Record<string, WidgetData>> {
  let remap = mcp.liveSnapshots.get(page.mcpPageId);
  if (!remap && page.snapshot) {
    const resp = await sendRaw(mcp, {
      jsonrpc: "2.0",
      id: mcp.nextId++,
      method: "tools/call",
      params: { name: "take_snapshot", arguments: {} },
    });
    const result = resp.result as
      | { content?: Array<{ type: string; text?: string }> }
      | undefined;
    const text = result?.content?.find((c) => c.type === "text")?.text ?? "";
    const fresh = parseSnapshot(text);
    if (fresh) {
      remap = mapSnapshotUids(page.snapshot, fresh);
      mcp.liveSnapshots.set(page.mcpPageId, remap);
    }
  }
  return remap ? remapUidArgs(args, remap) : args;
}

// Use globalThis so the Map survives hot-reload module re-imports.
if (!globalThis.__browserSessions) {
  globalThis.__browserSessions = loadSessions();
}
const sessions: Map<string, SessionState> = globalThis.__browserSessions;

/**
 * Find the MCP integer page ID that corresponds to a given page.
 * Matches by URL, since each open page has a known URL.
 */
function findMCPPageForUrl(
  mcpPages: PageListEntry[],
  url: string,
): number | null {
  const match = mcpPages.find((p) => p.url === url);
  return match?.id ?? null;
}

/**
 * Return true if the process that owns the given sessionId is still running.
 * SessionIds are PIDs set by the vibe runtime on startup (VIBE_PID=process.pid).
 * A dead session's tabs can be safely reclaimed.
 */
function isSessionAlive(sessionId: string): boolean {
  const pid = parseInt(sessionId, 10);
  if (isNaN(pid) || pid <= 0) {
    return true; // non-PID session IDs (future-proofing) - assume alive
  }
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

/**
 * Close a Chrome tab directly via CDP HTTP endpoint (stable, not MCP integer IDs).
 * Safe to call even if chrome-devtools-mcp has restarted.
 */
async function closeCDPTab(targetId: string): Promise<void> {
  try {
    // oxlint-disable-next-line restricted/no-raw-fetch
    await fetch(
      `http://127.0.0.1:${CHROME_REMOTE_DEBUG_PORT}/json/close/${targetId}`,
      { signal: AbortSignal.timeout(3000) },
    );
  } catch {
    // Non-fatal — tab may already be gone.
  }
}

interface CDPCookie {
  name: string;
  value: string;
  domain: string;
  path?: string;
  httpOnly?: boolean;
  secure?: boolean;
}

/**
 * Inject cookies into a Chrome tab via raw CDP Network.setCookies.
 * Works for httpOnly cookies (unlike document.cookie).
 * targetId comes from the CDPTarget returned by listCDPTargets().
 */
export async function setCookiesViaCDP(
  targetId: string,
  cookies: CDPCookie[],
): Promise<void> {
  const targets = await listCDPTargets();
  const target = targets.find((t) => t.id === targetId);
  if (!target) {
    return;
  }
  await new Promise<void>((resolve) => {
    const ws = new WebSocket(target.webSocketDebuggerUrl);
    ws.addEventListener("open", () => {
      ws.send(
        JSON.stringify({
          id: 1,
          method: "Network.setCookies",
          params: { cookies },
        }),
      );
    });
    ws.addEventListener("message", () => {
      ws.close();
      resolve();
    });
    ws.addEventListener("error", () => {
      ws.close();
      resolve();
    });
    setTimeout(() => {
      ws.close();
      resolve();
    }, 3000);
  });
}

/**
 * Get the CDP target ID for the active page in a session.
 */
export async function getSessionCDPTargetId(
  sessionId: string,
): Promise<string | null> {
  const state = sessions.get(sessionId);
  if (!state || state.pages.length === 0) {
    return null;
  }
  const active = state.pages[state.activeIndex] ?? state.pages[0];
  return active?.cdpTargetId ?? null;
}

export async function getCDPPageWebSocketUrl(
  targetId: string,
): Promise<string | null> {
  const targets = await listCDPTargets();
  return (
    targets.find((target) => target.id === targetId)?.webSocketDebuggerUrl ??
    null
  );
}

/**
 * Navigate a tab to a URL via raw CDP Page.navigate (does not wait for load event).
 * Cookie injection must happen before calling this.
 */
export async function cdpNavigatePage(
  targetId: string,
  url: string,
  waitMs = 30_000,
): Promise<void> {
  const targets = await listCDPTargets();
  const target = targets.find((t) => t.id === targetId);
  if (!target) {
    return;
  }
  await new Promise<void>((resolve) => {
    const ws = new WebSocket(target.webSocketDebuggerUrl);
    ws.addEventListener("open", () => {
      ws.send(
        JSON.stringify({
          id: 1,
          method: "Page.navigate",
          params: { url },
        }),
      );
    });
    ws.addEventListener("message", (ev: MessageEvent) => {
      const msg = JSON.parse(String(ev.data)) as { id?: number };
      if (msg.id === 1) {
        ws.close();
        resolve();
      }
    });
    ws.addEventListener("error", () => {
      ws.close();
      resolve();
    });
    setTimeout(() => {
      ws.close();
      resolve();
    }, waitMs);
  });
}

/**
 * Close orphan Chrome tabs left behind by dead sessions.
 * Uses CDP target IDs (stable across MCP restarts) rather than MCP integer IDs.
 * Must be called inside the global tool mutex.
 */
async function evictDeadSessions(logger: EndpointLogger): Promise<void> {
  for (const [sid, state] of sessions) {
    if (isSessionAlive(sid)) {
      continue;
    }
    logger.info("[Browser] Evicting dead session and closing its tabs", {
      evictedSessionId: sid,
      pageCount: state.pages.length,
    });
    sessions.delete(sid);
    saveSessions(sessions);
    // Close every tab the dead session owned, via CDP target IDs.
    for (const page of state.pages) {
      await closeCDPTab(page.cdpTargetId);
    }
  }
}

/**
 * Re-resolve a session's pages against the live Chrome / MCP state.
 * Drops pages whose CDP target is gone, and re-resolves MCP integer page IDs
 * (which reset whenever chrome-devtools-mcp restarts).
 * Returns the (possibly empty) list of pages that are still alive.
 */
async function reconcilePages(
  state: SessionState,
  mcp: MCPProcess,
  cdpTargets: CDPTarget[],
): Promise<SessionPage[]> {
  const aliveCdpIds = new Set(cdpTargets.map((t) => t.id));
  const surviving = state.pages.filter((p) => aliveCdpIds.has(p.cdpTargetId));
  if (surviving.length === 0) {
    return [];
  }

  // Re-resolve MCP integer IDs if the stored ones are no longer valid.
  const mcpPages = await listMCPPages(mcp);
  const result: SessionPage[] = [];
  for (const page of surviving) {
    // Keep the latest URL from CDP for accurate re-resolution next time.
    const cdpTarget = cdpTargets.find((t) => t.id === page.cdpTargetId);
    const url = cdpTarget?.url ?? page.url;
    let mcpPageId = page.mcpPageId;
    // MCP ids restart at 1 in every chrome-devtools-mcp process, so a stored
    // id can exist again but point at another tab. Trust it only while it
    // still shows this page's URL.
    const storedPage = mcpPages.find((p) => p.id === mcpPageId);
    if (storedPage?.url !== url) {
      const resolved = findMCPPageForUrl(mcpPages, url);
      if (resolved !== null) {
        mcpPageId = resolved;
      } else if (storedPage === undefined) {
        // Can't find the page in MCP — treat it as gone.
        continue;
      }
    }
    result.push({ ...page, mcpPageId, url });
  }
  return result;
}

/**
 * Open a new page via chrome-devtools-mcp's new_page tool and register it as
 * the session's active page (without closing any existing pages).
 * Must be called inside the global tool mutex.
 *
 * @returns the freshly created SessionPage, or null on failure.
 */
async function openPage(
  sessionId: string,
  url: string,
  mcp: MCPProcess,
  logger: EndpointLogger,
  timeout?: number,
): Promise<SessionPage | null> {
  // Snapshot CDP targets before opening so we can identify the new one.
  const beforeTargets = await listCDPTargets();
  const beforeIds = new Set(beforeTargets.map((t) => t.id));

  const newPageArgs: Record<string, string | number> = { url };
  if (timeout) {
    newPageArgs["timeout"] = timeout;
  }
  interface NewPageResult {
    content?: Array<{ type: string; text?: string }>;
    isError?: boolean;
  }
  const callNewPage = async (): Promise<{
    failed: boolean;
    text: string;
    error: string;
  }> => {
    const resp = await sendRaw(mcp, {
      jsonrpc: "2.0",
      id: mcp.nextId++,
      method: "tools/call",
      params: { name: "new_page", arguments: newPageArgs },
    });
    const result = resp.result as NewPageResult | undefined;
    const text = result?.content?.find((c) => c.type === "text")?.text ?? "";
    return {
      failed: Boolean(resp.error || result?.isError),
      text,
      error: resp.error?.message ?? text,
    };
  };

  let attempt = await callNewPage();
  if (attempt.failed) {
    // Right after a CDP tab close (replacePage) chrome-devtools-mcp can still
    // hold the closed page as selected and rejects new_page once. Re-listing
    // pages resyncs its state, then a single retry succeeds.
    logger.warn("[Browser] new_page failed, resyncing pages and retrying", {
      sessionId,
      url,
      error: attempt.error,
    });
    await listMCPPages(mcp);
    attempt = await callNewPage();
  }
  const text = attempt.text;

  if (attempt.failed) {
    logger.error("[Browser] new_page failed", {
      sessionId,
      url,
      error: attempt.error,
    });
    return null;
  }

  // new_page returns the page list with the new page [selected].
  const pages = parsePageList(text);
  const selected = pages.find((p) => p.selected);
  if (!selected) {
    logger.error("[Browser] new_page did not return selected page", {
      sessionId,
      text,
    });
    return null;
  }

  // Give Chrome a moment to register the new target, then diff to find it.
  await new Promise<void>((resolve) => {
    setTimeout(resolve, 200);
  });
  const afterTargets = await listCDPTargets();
  const newTarget = afterTargets.find((t) => !beforeIds.has(t.id));

  const page: SessionPage = {
    cdpTargetId: newTarget?.id ?? `unknown-${selected.id}`,
    mcpPageId: selected.id,
    url: newTarget?.url ?? selected.url,
  };

  const existing = sessions.get(sessionId);
  if (existing) {
    existing.pages.push(page);
    existing.activeIndex = existing.pages.length - 1;
    sessions.set(sessionId, existing);
  } else {
    sessions.set(sessionId, { pages: [page], activeIndex: 0 });
  }
  saveSessions(sessions);

  logger.info("[Browser] Opened session page via MCP new_page", {
    sessionId,
    cdpTargetId: page.cdpTargetId,
    mcpPageId: page.mcpPageId,
    url: page.url,
  });
  return page;
}

/**
 * Ensure this session has a live, active Chrome page and return it.
 * Must be called inside the global tool mutex.
 *
 * - If the session has live pages, reconcile them and return the active one
 *   (falling back to the first alive page if the active one died).
 * - If no live pages remain and createIfMissing is true, open a fresh page.
 * - Otherwise return null.
 *
 * @param createIfMissing - When false, return null for sessions without live
 *   pages instead of creating one. Used by new_page (its own initializer) and
 *   close_page (no-op when there's nothing to close).
 */
async function ensureSession(
  sessionId: string,
  mcp: MCPProcess,
  logger: EndpointLogger,
  createIfMissing = true,
): Promise<SessionPage | null> {
  // Evict dead sessions and close their orphan tabs first.
  await evictDeadSessions(logger);

  const state = sessions.get(sessionId);
  if (state && state.pages.length > 0) {
    const cdpTargets = await listCDPTargets();
    const alivePages = await reconcilePages(state, mcp, cdpTargets);
    if (alivePages.length > 0) {
      // Clamp activeIndex into the surviving set; prefer the previously active
      // page if it survived, else fall back to the first alive page.
      const prevActive = state.pages[state.activeIndex];
      let activeIndex = 0;
      if (prevActive) {
        const idx = alivePages.findIndex(
          (p) => p.cdpTargetId === prevActive.cdpTargetId,
        );
        if (idx >= 0) {
          activeIndex = idx;
        }
      }
      const next: SessionState = { pages: alivePages, activeIndex };
      sessions.set(sessionId, next);
      saveSessions(sessions);
      return alivePages[activeIndex] ?? alivePages[0] ?? null;
    }
    // All pages are dead — drop the session.
    logger.warn("[Browser] Session pages all closed externally", {
      sessionId,
    });
    sessions.delete(sessionId);
    saveSessions(sessions);
  }

  if (!createIfMissing) {
    return null;
  }
  return openPage(sessionId, "about:blank", mcp, logger);
}

// ---------------------------------------------------------------------------
// Tool name map
// ---------------------------------------------------------------------------

const TOOL_NAME_MAP: Record<string, string> = {
  [BrowserTool.CLICK]: "click",
  [BrowserTool.DRAG]: "drag",
  [BrowserTool.FILL]: "fill",
  [BrowserTool.FILL_FORM]: "fill_form",
  [BrowserTool.HANDLE_DIALOG]: "handle_dialog",
  [BrowserTool.HOVER]: "hover",
  [BrowserTool.PRESS_KEY]: "press_key",
  [BrowserTool.UPLOAD_FILE]: "upload_file",
  [BrowserTool.CLOSE_PAGE]: "close_page",
  [BrowserTool.LIST_PAGES]: "list_pages",
  [BrowserTool.NAVIGATE_PAGE]: "navigate_page",
  [BrowserTool.NEW_PAGE]: "new_page",
  [BrowserTool.SELECT_PAGE]: "select_page",
  [BrowserTool.WAIT_FOR]: "wait_for",
  [BrowserTool.EMULATE]: "emulate",
  [BrowserTool.RESIZE_PAGE]: "resize_page",
  [BrowserTool.PERFORMANCE_ANALYZE_INSIGHT]: "performance_analyze_insight",
  [BrowserTool.PERFORMANCE_START_TRACE]: "performance_start_trace",
  [BrowserTool.PERFORMANCE_STOP_TRACE]: "performance_stop_trace",
  [BrowserTool.GET_NETWORK_REQUEST]: "get_network_request",
  [BrowserTool.LIST_NETWORK_REQUESTS]: "list_network_requests",
  [BrowserTool.EVALUATE_SCRIPT]: "evaluate_script",
  [BrowserTool.GET_CONSOLE_MESSAGE]: "get_console_message",
  [BrowserTool.LIST_CONSOLE_MESSAGES]: "list_console_messages",
  [BrowserTool.TAKE_SCREENSHOT]: "take_screenshot",
  [BrowserTool.TAKE_SNAPSHOT]: "take_snapshot",
};

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export class BrowserRepository {
  static async executeTool(
    data: { tool: string; arguments?: string; instanceId?: string },
    t: BrowserT,
    logger: EndpointLogger,
    platform: Platform,
    threadId: string | undefined,
  ): Promise<ResponseType<MCPBridgeResponse> | ContentResponse> {
    // instanceId (CLI-only field) overrides session routing when provided.
    // CLI invocations are short-lived (new PID per call). Use a single shared
    // session ID so all CLI calls reuse one stable tab instead of each creating
    // a new one. Every other platform (MCP, web, …) has a stable process PID.
    const sessionId =
      data.instanceId ?? (isCliPlatform(platform) ? "cli" : loggerEnv.VIBE_PID);
    logger.debug("[Browser] Executing tool", {
      tool: data.tool,
      sessionId,
    });

    try {
      await ensureChrome(logger);

      const mcp = await ensureMCP(logger);
      if (!mcp) {
        return fail({
          message: t("repository.mcp.connect.failedToInitialize"),
          errorType: ErrorResponseTypes.INTERNAL_ERROR,
        });
      }

      let parsedArgs: Record<string, WidgetData> = {};
      if (data.arguments) {
        try {
          parsedArgs = JSON.parse(data.arguments) as Record<string, WidgetData>;
        } catch {
          return fail({
            message: t("repository.mcp.tool.call.invalidJsonArguments"),
            errorType: ErrorResponseTypes.VALIDATION_ERROR,
          });
        }
      }

      const mcpToolName = TOOL_NAME_MAP[data.tool] ?? data.tool;

      // Single global mutex: ensureSession + select_page + tool_call are all
      // atomic. select_page sets global state in chrome-devtools-mcp so there
      // is no safe way to run any of this concurrently across sessions.
      let releaseMutex!: () => void;
      const acquired = new Promise<void>((resolve) => {
        releaseMutex = resolve;
      });
      const prev = globalThis.__mcpToolMutex ?? Promise.resolve();
      globalThis.__mcpToolMutex = prev.then(() => acquired);
      await prev;

      try {
        const isNewPage = mcpToolName === "new_page";
        const isClosePage = mcpToolName === "close_page";

        // ── new_page: its own session initializer. ──────────────────────────
        // replacePage=true (default): close all existing session pages first,
        // then open a fresh one — one tab per session.
        // replacePage=false: accumulate pages (add another tab regardless).
        // Either way, other sessions are never touched.
        if (isNewPage) {
          const url =
            typeof parsedArgs["url"] === "string"
              ? parsedArgs["url"]
              : "about:blank";
          const replacePage = parsedArgs["replacePage"] !== false;

          if (replacePage) {
            const existing = sessions.get(sessionId);
            if (existing && existing.pages.length > 0) {
              const cdpTargets = await listCDPTargets();
              const alivePages = await reconcilePages(
                existing,
                mcp,
                cdpTargets,
              );
              for (const p of alivePages) {
                await closeCDPTab(p.cdpTargetId);
              }
              sessions.delete(sessionId);
              saveSessions(sessions);
              logger.info(
                "[Browser] replacePage=true: closed existing session pages",
                { sessionId, count: alivePages.length },
              );
            }
          }

          const navTimeout =
            typeof parsedArgs["timeout"] === "number"
              ? (parsedArgs["timeout"] as number)
              : undefined;
          const page = await openPage(sessionId, url, mcp, logger, navTimeout);
          if (!page) {
            return fail({
              message: t("repository.mcp.tool.call.newPageFailed"),
              errorType: ErrorResponseTypes.INTERNAL_ERROR,
            });
          }
          // openPage already selected the new page in MCP. Re-list to return
          // an accurate, current page list to the caller.
          const listText = (await listMCPPages(mcp))
            .map((p) => `${p.id}: ${p.label}${p.selected ? " [selected]" : ""}`)
            .join("\n");
          return success({
            success: true,
            result: [{ type: "text", text: listText }],
            status: [BrowserToolStatus.COMPLETED],
            executionId: `exec_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
          });
        }

        // ── close_page: remove the active page, fall back to a remaining one ─
        if (isClosePage) {
          const s = await ensureSession(sessionId, mcp, logger, false);
          if (!s) {
            return success({
              success: true,
              result: [
                { type: "text", text: t("repository.mcp.closePage.noSession") },
              ],
              status: [BrowserToolStatus.COMPLETED],
              executionId: `noop-${Date.now()}`,
            });
          }

          // Close the requested page (default: the active one). Only pages
          // owned by this session may be closed.
          const closeMcpId =
            typeof parsedArgs["pageId"] === "number"
              ? parsedArgs["pageId"]
              : s.mcpPageId;
          const closeIndex =
            sessions
              .get(sessionId)
              ?.pages.findIndex((p) => p.mcpPageId === closeMcpId) ?? -1;
          if (closeIndex < 0) {
            return success({
              success: false,
              result: [
                {
                  type: "text",
                  text: t("repository.mcp.closePage.pageNotInSession", {
                    pageId: String(closeMcpId),
                  }),
                },
              ],
              status: [BrowserToolStatus.FAILED],
              executionId: `exec_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
            });
          }
          const closeResp = await sendRaw(mcp, {
            jsonrpc: "2.0",
            id: mcp.nextId++,
            method: "tools/call",
            params: { name: "close_page", arguments: { pageId: closeMcpId } },
          });
          const closeResult = closeResp.result as
            | {
                content?: Array<{ type: string; text?: string }>;
                isError?: boolean;
              }
            | undefined;
          const closeOk = !closeResp.error && !closeResult?.isError;

          if (!closeOk) {
            const errText =
              closeResp.error?.message ??
              closeResult?.content?.find((c) => c.type === "text")?.text ??
              "";
            return success({
              success: false,
              result: [{ type: "text", text: errText }],
              status: [BrowserToolStatus.FAILED],
              executionId: `exec_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
            });
          }

          // Remove the closed page from session state.
          const state = sessions.get(sessionId);
          if (state) {
            const closedWasActive = closeIndex === state.activeIndex;
            state.pages.splice(closeIndex, 1);
            if (!closedWasActive) {
              // Closed a background tab: keep the active page, fix its index.
              if (closeIndex < state.activeIndex) {
                state.activeIndex -= 1;
              }
              sessions.set(sessionId, state);
              saveSessions(sessions);
              return success({
                success: true,
                result: [
                  {
                    type: "text",
                    text: t("repository.mcp.closePage.closedPage", {
                      pageId: String(closeMcpId),
                    }),
                  },
                ],
                status: [BrowserToolStatus.COMPLETED],
                executionId: `exec_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
              });
            }
            if (state.pages.length === 0) {
              sessions.delete(sessionId);
              saveSessions(sessions);
              logger.info("[Browser] Closed last page, session evicted", {
                sessionId,
              });
              return success({
                success: true,
                result: [
                  {
                    type: "text",
                    text: t("repository.mcp.closePage.noSession"),
                  },
                ],
                status: [BrowserToolStatus.COMPLETED],
                executionId: `exec_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
              });
            }
            // Jump to the last remaining page and select it.
            state.activeIndex = state.pages.length - 1;
            sessions.set(sessionId, state);
            saveSessions(sessions);
            const nextPage = state.pages[state.activeIndex];
            if (nextPage) {
              await sendRaw(mcp, {
                jsonrpc: "2.0",
                id: mcp.nextId++,
                method: "tools/call",
                params: {
                  name: "select_page",
                  arguments: { pageId: nextPage.mcpPageId },
                },
              });
              logger.info("[Browser] Closed page, switched to remaining page", {
                sessionId,
                mcpPageId: nextPage.mcpPageId,
              });
              return success({
                success: true,
                result: [
                  {
                    type: "text",
                    text: t("repository.mcp.closePage.switchedToPage", {
                      pageId: String(nextPage.mcpPageId),
                    }),
                  },
                ],
                status: [BrowserToolStatus.COMPLETED],
                executionId: `exec_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
              });
            }
          }
          // Should not happen (we had a session) — succeed defensively.
          return success({
            success: true,
            result: [
              { type: "text", text: t("repository.mcp.closePage.noSession") },
            ],
            status: [BrowserToolStatus.COMPLETED],
            executionId: `exec_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
          });
        }

        // ── all other tools: operate on the active page ────────────────────
        const s = await ensureSession(sessionId, mcp, logger, true);
        if (!s) {
          return fail({
            message: t("repository.mcp.connect.failedToInitialize"),
            errorType: ErrorResponseTypes.INTERNAL_ERROR,
          });
        }

        // Chrome can stall viewport capture after resizing a background tab.
        // Give the screenshot target a foreground surface before capturing.
        await sendRaw(mcp, {
          jsonrpc: "2.0",
          id: mcp.nextId++,
          method: "tools/call",
          params: {
            name: "select_page",
            arguments: {
              pageId: s.mcpPageId,
              ...(mcpToolName === "take_screenshot" && { bringToFront: true }),
            },
          },
        });

        // For select_page, inject the session's active page ID when the caller
        // didn't provide one explicitly.
        const isSelectPage = mcpToolName === "select_page";
        const activePage =
          sessions.get(sessionId)?.pages[
            sessions.get(sessionId)?.activeIndex ?? 0
          ];
        const finalArgs =
          isSelectPage && parsedArgs["pageId"] === undefined
            ? { ...parsedArgs, pageId: s.mcpPageId }
            : UID_TOOLS.has(mcpToolName) && activePage
              ? await resolveCallerUids(mcp, activePage, parsedArgs)
              : parsedArgs;

        const resp = await sendRaw(mcp, {
          jsonrpc: "2.0",
          id: mcp.nextId++,
          method: "tools/call",
          params: { name: mcpToolName, arguments: finalArgs },
        });

        const executionId = `exec_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
        const mcpResult = resp.result as
          | {
              content?: Array<{
                type: string;
                text?: string;
                data?: string;
                mimeType?: string;
              }>;
              isError?: boolean;
            }
          | undefined;

        const toolSuccess = !resp.error && !mcpResult?.isError;

        // A snapshot the caller saw (take_snapshot, or a tool that returns one)
        // becomes the uid baseline: persisted for later processes, live here.
        if (toolSuccess && activePage) {
          const snapshot = parseSnapshot(
            mcpResult?.content?.find((c) => c.type === "text")?.text ?? "",
          );
          if (snapshot) {
            activePage.snapshot = snapshot;
            mcp.liveSnapshots.set(activePage.mcpPageId, new Map());
            saveSessions(sessions);
          }
        }

        // select_page: update which page in our session is active.
        if (toolSuccess && isSelectPage) {
          const requestedId =
            typeof finalArgs["pageId"] === "number"
              ? finalArgs["pageId"]
              : s.mcpPageId;
          const state = sessions.get(sessionId);
          if (state) {
            const idx = state.pages.findIndex(
              (p) => p.mcpPageId === requestedId,
            );
            if (idx >= 0) {
              state.activeIndex = idx;
              sessions.set(sessionId, state);
              saveSessions(sessions);
            }
          }
        }

        // For tools that may switch the selected page (e.g. click opening a new
        // tab), follow it: update the active page's MCP id / CDP target / URL.
        if (toolSuccess && !isSelectPage) {
          const text =
            mcpResult?.content?.find((c) => c.type === "text")?.text ?? "";
          const pageList = parsePageList(text);
          const selected = pageList.find((p) => p.selected);
          if (selected && selected.id !== s.mcpPageId) {
            const state = sessions.get(sessionId);
            if (state) {
              const page = state.pages[state.activeIndex];
              if (page) {
                const nowTargets = await listCDPTargets();
                const nowTarget = nowTargets.find(
                  (tgt) =>
                    tgt.url === selected.url && tgt.id !== page.cdpTargetId,
                );
                page.mcpPageId = selected.id;
                page.url = selected.url;
                if (nowTarget) {
                  page.cdpTargetId = nowTarget.id;
                }
                sessions.set(sessionId, state);
                saveSessions(sessions);
                logger.info("[Browser] Active page followed page switch", {
                  sessionId,
                  mcpPageId: selected.id,
                  cdpTargetId: page.cdpTargetId,
                });
              }
            }
          }
        }

        const content = mcpResult?.content ?? [];
        const resultContent = toolSuccess
          ? content
          : resp.error
            ? [{ type: "text" as const, text: resp.error.message }]
            : content;

        const hasImages = resultContent.some((b) => b.type === "image");
        if (hasImages && toolSuccess) {
          const storage = getStorageAdapter();
          const blocks: ContentBlock[] = await Promise.all(
            resultContent.map(async (b) => {
              if (b.type === "image" && b.data && b.mimeType) {
                try {
                  const buffer = Buffer.from(b.data, "base64");
                  const uploaded = await storage.uploadFile(buffer, {
                    filename: `screenshot-${Date.now()}.png`,
                    mimeType: b.mimeType,
                    threadId: threadId ?? sessionId,
                  });
                  return {
                    type: "image_url" as const,
                    url: uploaded.url,
                    mimeType: b.mimeType,
                  };
                } catch {
                  // Fall back to inline base64 if upload fails
                  return {
                    type: "image" as const,
                    data: b.data,
                    mimeType: b.mimeType,
                  };
                }
              }
              return { type: "text" as const, text: b.text ?? "" };
            }),
          );
          return createContentResponse(blocks);
        }

        return success({
          success: toolSuccess,
          result: resultContent,
          status: [
            toolSuccess
              ? BrowserToolStatus.COMPLETED
              : BrowserToolStatus.FAILED,
          ],
          executionId,
        });
      } finally {
        releaseMutex();
      }
    } catch (error) {
      logger.error("[Browser] Tool execution error", {
        tool: data.tool,
        error: error instanceof Error ? error.message : String(error),
      });
      return fail({
        message: t("repository.mcp.tool.call.executionFailed", {
          error: error instanceof Error ? error.message : String(error),
        }),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }
}
