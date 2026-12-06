/**
 * Shared `NODE_OPTIONS` heap sizing for `vibe start`, `vibe build`,
 * `vibe rebuild`, and `vibe dev`.
 *
 * Rules:
 * 1. An explicit `--max-old-space-size` (or `--max_old_space_size`, with `=` or
 *    space-separated value) in the caller's `NODE_OPTIONS` always wins verbatim.
 * 2. All other flags in `NODE_OPTIONS` (e.g. `--enable-source-maps`,
 *    `--inspect`, quoted `--require="..."`) are preserved untouched.
 * 3. Only when no heap limit is set in `NODE_OPTIONS`, append a default derived
 *    from the active Linux cgroup memory limit (v2 `/sys/fs/cgroup/memory.max`
 *    or v1 `/sys/fs/cgroup/memory/memory.limit_in_bytes`, plus any
 *    `/proc/self/cgroup` ancestors), falling back to the host default when
 *    unlimited or non-Linux.
 */

import { readFileSync } from "node:fs";

const MIB_BYTES = 1024 * 1024;

/**
 * Threshold above which a cgroup memory limit is treated as unlimited.
 * cgroup v1 reports PAGE_ALIGN(LONG_MAX) (~9.22e18 bytes / 8 EiB) when uncapped;
 * 1 PiB is safely below that sentinel and far above any real container RAM.
 */
const CGROUP_UNLIMITED_THRESHOLD_BYTES = 1024 ** 5;

const CGROUP_V2_ROOT_MEMORY_MAX = "/sys/fs/cgroup/memory.max";
const CGROUP_V1_ROOT_MEMORY_LIMIT =
  "/sys/fs/cgroup/memory/memory.limit_in_bytes";
const PROC_SELF_CGROUP = "/proc/self/cgroup";

export const DEFAULT_START_HEAP_MB = 8192;
export const DEFAULT_BUILD_HEAP_MB = 16384;

export interface HeapSizingPolicy {
  fallbackHeapMb: number;
  reserveMb: number;
  maxRatio: number;
  minRatio: number;
}

/**
 * Runtime (`vibe start` / `vibe dev`) policy for the Next.js child process:
 * uses up to 75% of container RAM (leaving >= 384 MiB headroom for the Bun
 * supervisor/proxy/task-runner + OS, floored at 50% on very small 512 MiB
 * pods), capped at 8192 MiB when unlimited or on large hosts.
 */
export const START_HEAP_POLICY: HeapSizingPolicy = {
  fallbackHeapMb: DEFAULT_START_HEAP_MB,
  reserveMb: 384,
  maxRatio: 0.75,
  minRatio: 0.5,
};

/**
 * Build (`vibe build` / `vibe rebuild`) policy for the Next.js build child:
 * no long-running web proxy shares the container, so allocate up to 75% of
 * container RAM (leaving >= 1024 MiB for parent CLI / SWC / OS when possible),
 * capped at 16384 MiB.
 */
export const BUILD_HEAP_POLICY: HeapSizingPolicy = {
  fallbackHeapMb: DEFAULT_BUILD_HEAP_MB,
  reserveMb: 1024,
  maxRatio: 0.75,
  minRatio: 0.5,
};

export type CgroupFileReader = (path: string) => string | null;

export type CgroupVersion = "v2" | "v1";

export interface CgroupMemoryLimitInfo {
  bytes: number;
  version: CgroupVersion;
  path: string;
}

export type HeapSizeSource = "env" | "cgroup-v2" | "cgroup-v1" | "default";

export interface ResolvedNodeOptions {
  /** Final `NODE_OPTIONS` string passed to the child process. */
  nodeOptions: string;
  /** Effective `--max-old-space-size` value in MiB, or null if non-numeric in env. */
  heapMb: number | null;
  /** Where the heap limit came from. */
  source: HeapSizeSource;
  /** Detected container cgroup limit in MiB when derived from cgroup, otherwise null. */
  cgroupLimitMb: number | null;
}

interface NodeOptionToken {
  raw: string;
  value: string;
}

interface MaxOldSpaceSizeMatch {
  consumed: number;
  rawValue: string | null;
}

const MAX_OLD_SPACE_SIZE_FLAG = "--max-old-space-size";

function defaultReadCgroupFile(path: string): string | null {
  try {
    return readFileSync(path, "utf8");
  } catch {
    return null;
  }
}

/**
 * Tokenize `NODE_OPTIONS` the way Node.js parses it: ASCII whitespace splits
 * tokens while double-quoted segments keep spaces and `\"` / `\\` escapes.
 * Each token retains both its exact `raw` slice and unquoted `value`.
 */
function splitNodeOptionsTokens(input: string): NodeOptionToken[] {
  const tokens: NodeOptionToken[] = [];
  const len = input.length;
  let i = 0;

  while (i < len) {
    while (i < len && /\s/.test(input[i] ?? "")) {
      i++;
    }
    if (i >= len) {
      break;
    }

    const start = i;
    let value = "";
    let inQuotes = false;

    while (i < len) {
      const ch = input[i] ?? "";
      if (inQuotes) {
        if (ch === "\\") {
          const next = input[i + 1];
          if (next === '"' || next === "\\") {
            value += next;
            i += 2;
            continue;
          }
          value += ch;
          i++;
          continue;
        }
        if (ch === '"') {
          inQuotes = false;
          i++;
          continue;
        }
        value += ch;
        i++;
        continue;
      }

      if (/\s/.test(ch)) {
        break;
      }
      if (ch === '"') {
        inQuotes = true;
        i++;
        continue;
      }
      value += ch;
      i++;
    }

    tokens.push({ raw: input.slice(start, i), value });
  }

  return tokens;
}

function normalizeFlagName(flag: string): string {
  return flag.replaceAll("_", "-");
}

/**
 * Match a `--max-old-space-size` (or `--max_old_space_size`) option at index
 * `index` in `tokens`. Returns how many tokens it occupies (1 for `=value`,
 * 2 for space-separated `flag value`, 0 if not a match) and its raw argument.
 */
function matchMaxOldSpaceSizeAt(
  tokens: NodeOptionToken[],
  index: number,
  { matchIncomplete }: { matchIncomplete: boolean },
): MaxOldSpaceSizeMatch {
  const current = tokens[index];
  if (!current) {
    return { consumed: 0, rawValue: null };
  }

  const eqIdx = current.value.indexOf("=");
  if (eqIdx !== -1) {
    const flagName = normalizeFlagName(current.value.slice(0, eqIdx));
    if (flagName !== MAX_OLD_SPACE_SIZE_FLAG) {
      return { consumed: 0, rawValue: null };
    }
    const argValue = current.value.slice(eqIdx + 1);
    if (argValue.length > 0) {
      return { consumed: 1, rawValue: argValue };
    }
    return matchIncomplete
      ? { consumed: 1, rawValue: null }
      : { consumed: 0, rawValue: null };
  }

  if (normalizeFlagName(current.value) !== MAX_OLD_SPACE_SIZE_FLAG) {
    return { consumed: 0, rawValue: null };
  }

  const next = tokens[index + 1];
  if (next && next.value.length > 0 && !next.value.startsWith("-")) {
    return { consumed: 2, rawValue: next.value };
  }
  return matchIncomplete
    ? { consumed: 1, rawValue: null }
    : { consumed: 0, rawValue: null };
}

/**
 * Returns true if `nodeOptions` already configures `--max-old-space-size`
 * (including underscore variants like `--max_old_space_size` and both `=N`
 * and space-separated `N` forms). Does not false-positive on flag values that
 * merely contain the substring (e.g. `--require=/tmp/max-old-space-size.js`).
 */
export function hasMaxOldSpaceSize(nodeOptions: string | undefined): boolean {
  if (!nodeOptions) {
    return false;
  }
  const tokens = splitNodeOptionsTokens(nodeOptions);
  for (let i = 0; i < tokens.length; i++) {
    const match = matchMaxOldSpaceSizeAt(tokens, i, {
      matchIncomplete: false,
    });
    if (match.consumed > 0) {
      return true;
    }
  }
  return false;
}

/**
 * Extract the effective numeric `--max-old-space-size` value (in MiB) from
 * `nodeOptions`. When repeated, V8 uses the last flag, so the last valid match
 * wins. Returns `null` when absent or non-numeric.
 */
export function extractMaxOldSpaceSizeMb(
  nodeOptions: string | undefined,
): number | null {
  if (!nodeOptions) {
    return null;
  }
  const tokens = splitNodeOptionsTokens(nodeOptions);
  let lastNumeric: number | null = null;
  for (let i = 0; i < tokens.length; i++) {
    const match = matchMaxOldSpaceSizeAt(tokens, i, {
      matchIncomplete: false,
    });
    if (match.consumed > 0) {
      if (match.rawValue !== null && /^\d+$/.test(match.rawValue)) {
        const parsed = Number(match.rawValue);
        if (Number.isSafeInteger(parsed) && parsed >= 0) {
          lastNumeric = parsed;
        }
      }
      i += match.consumed - 1;
    }
  }
  return lastNumeric;
}

/**
 * Remove all `--max-old-space-size` / `--max_old_space_size` flags (both `=N`
 * and space-separated `N` forms) while preserving every other flag verbatim.
 */
export function stripMaxOldSpaceSize(nodeOptions: string | undefined): string {
  if (!nodeOptions) {
    return "";
  }
  const tokens = splitNodeOptionsTokens(nodeOptions);
  const kept: string[] = [];
  for (let i = 0; i < tokens.length; i++) {
    const match = matchMaxOldSpaceSizeAt(tokens, i, {
      matchIncomplete: true,
    });
    if (match.consumed > 0) {
      i += match.consumed - 1;
      continue;
    }
    const token = tokens[i];
    if (token) {
      kept.push(token.raw);
    }
  }
  return kept.join(" ");
}

/**
 * Append `--max-old-space-size=<defaultHeapMb>` to `existingNodeOptions` ONLY
 * when no `--max-old-space-size` flag is already set. Existing flags and an
 * explicit user/env heap limit are always preserved verbatim.
 */
export function mergeNodeOptionsHeap(
  existingNodeOptions: string | undefined,
  defaultHeapMb: number,
): string {
  const trimmed = (existingNodeOptions ?? "").trim();
  if (hasMaxOldSpaceSize(trimmed)) {
    return trimmed;
  }
  const normalizedHeapMb = Math.floor(defaultHeapMb);
  if (!Number.isFinite(normalizedHeapMb) || normalizedHeapMb <= 0) {
    return trimmed;
  }
  const heapFlag = `${MAX_OLD_SPACE_SIZE_FLAG}=${String(normalizedHeapMb)}`;
  return trimmed.length > 0 ? `${trimmed} ${heapFlag}` : heapFlag;
}

/**
 * Replace any inherited `--max-old-space-size` with `heapMb` while keeping
 * every other flag in `existingNodeOptions`. Intended only for the lightweight
 * supervisor process itself (never for the user's application child).
 */
export function replaceNodeOptionsHeap(
  existingNodeOptions: string | undefined,
  heapMb: number,
): string {
  return mergeNodeOptionsHeap(
    stripMaxOldSpaceSize(existingNodeOptions),
    heapMb,
  );
}

/**
 * Build the supervised child's environment from the supervisor's current env
 * while restoring the original caller-supplied `NODE_OPTIONS` verbatim so the
 * supervisor's small cap never strips a user/container `--max-old-space-size`.
 */
export function buildSupervisedChildEnv(
  supervisorEnv: NodeJS.ProcessEnv,
  inheritedNodeOptions: string | undefined,
): NodeJS.ProcessEnv {
  const childEnv: NodeJS.ProcessEnv = {
    ...supervisorEnv,
    VIBE_SUPERVISED: "1",
  };
  if (inheritedNodeOptions !== undefined) {
    childEnv["NODE_OPTIONS"] = inheritedNodeOptions;
  } else {
    delete childEnv["NODE_OPTIONS"];
  }
  return childEnv;
}

/**
 * Parse a cgroup memory limit file (`memory.max` or `memory.limit_in_bytes`).
 * Returns the finite limit in bytes, or `null` when unlimited (`"max"`, huge
 * cgroup v1 sentinel, missing, or malformed).
 */
export function parseCgroupMemoryLimitBytes(raw: string | null): number | null {
  if (!raw) {
    return null;
  }
  const trimmed = raw.trim();
  if (trimmed === "" || trimmed === "max" || !/^\d+$/.test(trimmed)) {
    return null;
  }
  const bytes = Number(trimmed);
  if (
    !Number.isFinite(bytes) ||
    bytes <= 0 ||
    bytes >= CGROUP_UNLIMITED_THRESHOLD_BYTES
  ) {
    return null;
  }
  return bytes;
}

function sanitizeCgroupRelativePath(rawPath: string): string | null {
  const trimmed = rawPath.trim();
  if (!trimmed.startsWith("/") || trimmed === "/") {
    return null;
  }
  const segments = trimmed.split("/").filter((s) => s.length > 0);
  if (segments.some((s) => s === "." || s === "..")) {
    return null;
  }
  return `/${segments.join("/")}`;
}

function ancestorCgroupPaths(relativePath: string): string[] {
  const segments = relativePath.split("/").filter((s) => s.length > 0);
  const paths: string[] = [];
  for (let depth = segments.length; depth >= 1; depth--) {
    paths.push(`/${segments.slice(0, depth).join("/")}`);
  }
  return paths;
}

function parseProcSelfCgroupPaths(raw: string | null): {
  v2Path: string | null;
  v1MemoryPath: string | null;
} {
  let v2Path: string | null = null;
  let v1MemoryPath: string | null = null;
  if (!raw) {
    return { v2Path, v1MemoryPath };
  }
  for (const line of raw.split("\n")) {
    const firstColon = line.indexOf(":");
    if (firstColon === -1) {
      continue;
    }
    const secondColon = line.indexOf(":", firstColon + 1);
    if (secondColon === -1) {
      continue;
    }
    const hierarchyId = line.slice(0, firstColon);
    const controllers = line.slice(firstColon + 1, secondColon);
    const relPath = sanitizeCgroupRelativePath(line.slice(secondColon + 1));
    if (!relPath) {
      continue;
    }
    if (hierarchyId === "0" && controllers === "") {
      v2Path = relPath;
    } else if (controllers.split(",").includes("memory")) {
      v1MemoryPath = relPath;
    }
  }
  return { v2Path, v1MemoryPath };
}

function minLimitInfoAcrossPaths(
  paths: string[],
  version: CgroupVersion,
  readFile: CgroupFileReader,
): CgroupMemoryLimitInfo | null {
  let tightest: CgroupMemoryLimitInfo | null = null;
  for (const filePath of paths) {
    const limit = parseCgroupMemoryLimitBytes(readFile(filePath));
    if (limit !== null && (tightest === null || limit < tightest.bytes)) {
      tightest = { bytes: limit, version, path: filePath };
    }
  }
  return tightest;
}

/**
 * Read the effective Linux cgroup memory limit with version/source details,
 * checking cgroup v2 (`/sys/fs/cgroup/memory.max` plus `/proc/self/cgroup`
 * unified hierarchy ancestors) first and falling back to cgroup v1
 * (`memory.limit_in_bytes`). Returns `null` when uncapped or outside Linux.
 */
export function readCgroupMemoryLimitInfo(
  readFile: CgroupFileReader = defaultReadCgroupFile,
): CgroupMemoryLimitInfo | null {
  const { v2Path, v1MemoryPath } = parseProcSelfCgroupPaths(
    readFile(PROC_SELF_CGROUP),
  );

  const v2Candidates: string[] = [CGROUP_V2_ROOT_MEMORY_MAX];
  if (v2Path) {
    for (const rel of ancestorCgroupPaths(v2Path)) {
      v2Candidates.push(`/sys/fs/cgroup${rel}/memory.max`);
    }
  }
  const v2Limit = minLimitInfoAcrossPaths(v2Candidates, "v2", readFile);
  if (v2Limit !== null) {
    return v2Limit;
  }

  const v1Candidates: string[] = [CGROUP_V1_ROOT_MEMORY_LIMIT];
  if (v1MemoryPath) {
    for (const rel of ancestorCgroupPaths(v1MemoryPath)) {
      v1Candidates.push(`/sys/fs/cgroup/memory${rel}/memory.limit_in_bytes`);
    }
  }
  return minLimitInfoAcrossPaths(v1Candidates, "v1", readFile);
}

/**
 * Read the effective Linux cgroup memory limit in bytes, or `null` when
 * uncapped or outside Linux cgroups.
 */
export function readCgroupMemoryLimitBytes(
  readFile: CgroupFileReader = defaultReadCgroupFile,
): number | null {
  return readCgroupMemoryLimitInfo(readFile)?.bytes ?? null;
}

/**
 * Derive a V8 `--max-old-space-size` value (in MiB) from a cgroup memory limit
 * according to `policy`. Falls back to `policy.fallbackHeapMb` when no cgroup
 * limit is active.
 */
export function deriveHeapMbFromCgroup(
  cgroupLimitBytes: number | null,
  policy: HeapSizingPolicy,
): number {
  if (
    cgroupLimitBytes === null ||
    !Number.isFinite(cgroupLimitBytes) ||
    cgroupLimitBytes <= 0
  ) {
    return policy.fallbackHeapMb;
  }
  const limitMb = Math.floor(cgroupLimitBytes / MIB_BYTES);
  if (limitMb <= 0) {
    return 1;
  }
  const byRatio = Math.floor(limitMb * policy.maxRatio);
  const byReserve = limitMb - policy.reserveMb;
  const floorMb = Math.max(1, Math.floor(limitMb * policy.minRatio));
  const targetMb = Math.min(byRatio, Math.max(floorMb, byReserve));
  return Math.max(1, Math.min(policy.fallbackHeapMb, targetMb));
}

function resolveNodeOptionsForPolicy(
  existingNodeOptions: string | undefined,
  policy: HeapSizingPolicy,
  readFile: CgroupFileReader,
): ResolvedNodeOptions {
  if (hasMaxOldSpaceSize(existingNodeOptions)) {
    return {
      nodeOptions: (existingNodeOptions ?? "").trim(),
      heapMb: extractMaxOldSpaceSizeMb(existingNodeOptions),
      source: "env",
      cgroupLimitMb: null,
    };
  }
  const cgroupInfo = readCgroupMemoryLimitInfo(readFile);
  if (cgroupInfo !== null) {
    const heapMb = deriveHeapMbFromCgroup(cgroupInfo.bytes, policy);
    const cgroupLimitMb = Math.floor(cgroupInfo.bytes / MIB_BYTES);
    return {
      nodeOptions: mergeNodeOptionsHeap(existingNodeOptions, heapMb),
      heapMb,
      source: cgroupInfo.version === "v2" ? "cgroup-v2" : "cgroup-v1",
      cgroupLimitMb,
    };
  }
  const heapMb = policy.fallbackHeapMb;
  return {
    nodeOptions: mergeNodeOptionsHeap(existingNodeOptions, heapMb),
    heapMb,
    source: "default",
    cgroupLimitMb: null,
  };
}

/**
 * Resolve `NODE_OPTIONS` with source metadata for a Next.js runtime process
 * (`vibe start`, `vibe dev`). Preserves any explicit `--max-old-space-size`
 * in `existingNodeOptions`; otherwise derives a cgroup-aware default (capped
 * at 8192 MiB when unlimited).
 */
export function resolveStartNodeOptionsDetail(
  existingNodeOptions: string | undefined,
  readFile: CgroupFileReader = defaultReadCgroupFile,
): ResolvedNodeOptions {
  return resolveNodeOptionsForPolicy(
    existingNodeOptions,
    START_HEAP_POLICY,
    readFile,
  );
}

/**
 * Resolve `NODE_OPTIONS` for a Next.js runtime process (`vibe start`, `vibe dev`).
 */
export function resolveStartNodeOptions(
  existingNodeOptions: string | undefined,
  readFile: CgroupFileReader = defaultReadCgroupFile,
): string {
  return resolveStartNodeOptionsDetail(existingNodeOptions, readFile)
    .nodeOptions;
}

/**
 * Resolve `NODE_OPTIONS` with source metadata for a Next.js build process
 * (`vibe build`, `vibe rebuild`). Preserves any explicit `--max-old-space-size`
 * in `existingNodeOptions`; otherwise derives a cgroup-aware default (capped
 * at 16384 MiB when unlimited).
 */
export function resolveBuildNodeOptionsDetail(
  existingNodeOptions: string | undefined,
  readFile: CgroupFileReader = defaultReadCgroupFile,
): ResolvedNodeOptions {
  return resolveNodeOptionsForPolicy(
    existingNodeOptions,
    BUILD_HEAP_POLICY,
    readFile,
  );
}

/**
 * Resolve `NODE_OPTIONS` for a Next.js build process (`vibe build`, `vibe rebuild`).
 */
export function resolveBuildNodeOptions(
  existingNodeOptions: string | undefined,
  readFile: CgroupFileReader = defaultReadCgroupFile,
): string {
  return resolveBuildNodeOptionsDetail(existingNodeOptions, readFile)
    .nodeOptions;
}

/**
 * Format a single-line human-readable summary of the chosen heap size and its
 * source for startup logging.
 */
export function formatHeapResolutionSummary(
  resolved: ResolvedNodeOptions,
): string {
  const heapLabel =
    resolved.heapMb !== null ? `${String(resolved.heapMb)} MB` : "custom";
  if (resolved.source === "env") {
    return `${heapLabel} (from NODE_OPTIONS)`;
  }
  if (resolved.source === "cgroup-v2") {
    return `${heapLabel} (cgroup v2 limit ${String(resolved.cgroupLimitMb ?? 0)} MB)`;
  }
  if (resolved.source === "cgroup-v1") {
    return `${heapLabel} (cgroup v1 limit ${String(resolved.cgroupLimitMb ?? 0)} MB)`;
  }
  return `${heapLabel} (default; cgroup unlimited)`;
}
