/**
 * Unit tests for shared `NODE_OPTIONS` flag parsing, merging, supervisor
 * handoff, cgroup memory-limit heap sizing, and startup summary formatting
 * (`vibe start`, `vibe build`, `vibe rebuild`, `vibe dev`).
 */
import { describe, expect, it } from "bun:test";

import {
  BUILD_HEAP_POLICY,
  buildSupervisedChildEnv,
  type CgroupFileReader,
  DEFAULT_BUILD_HEAP_MB,
  DEFAULT_START_HEAP_MB,
  deriveHeapMbFromCgroup,
  extractMaxOldSpaceSizeMb,
  formatHeapResolutionSummary,
  hasMaxOldSpaceSize,
  mergeNodeOptionsHeap,
  parseCgroupMemoryLimitBytes,
  readCgroupMemoryLimitBytes,
  readCgroupMemoryLimitInfo,
  replaceNodeOptionsHeap,
  resolveBuildNodeOptions,
  resolveBuildNodeOptionsDetail,
  resolveStartNodeOptions,
  resolveStartNodeOptionsDetail,
  START_HEAP_POLICY,
  stripMaxOldSpaceSize,
} from "./node-options";

const MIB = 1024 * 1024;
const GIB = 1024 * MIB;

function mockFiles(map: Record<string, string>): CgroupFileReader {
  return (path: string): string | null =>
    Object.prototype.hasOwnProperty.call(map, path)
      ? (map[path] ?? null)
      : null;
}

describe("hasMaxOldSpaceSize & extractMaxOldSpaceSizeMb", () => {
  it("returns false / null when unset, empty, or only unrelated flags are present", () => {
    expect(hasMaxOldSpaceSize(undefined)).toBe(false);
    expect(hasMaxOldSpaceSize("")).toBe(false);
    expect(hasMaxOldSpaceSize("   \t  ")).toBe(false);
    expect(hasMaxOldSpaceSize("--enable-source-maps --inspect")).toBe(false);
    expect(hasMaxOldSpaceSize("--max-semi-space-size=64")).toBe(false);

    expect(extractMaxOldSpaceSizeMb(undefined)).toBeNull();
    expect(extractMaxOldSpaceSizeMb("")).toBeNull();
    expect(extractMaxOldSpaceSizeMb("--enable-source-maps")).toBeNull();
  });

  it("does not false-positive on flag values containing the substring", () => {
    expect(hasMaxOldSpaceSize("--require=/tmp/max-old-space-size.js")).toBe(
      false,
    );
    expect(
      hasMaxOldSpaceSize('--import="/my dir/max-old-space-size.mjs"'),
    ).toBe(false);
    expect(
      extractMaxOldSpaceSizeMb("--require=/tmp/max-old-space-size.js"),
    ).toBeNull();
  });

  it("detects equals, space-separated, quoted, and underscore variants", () => {
    expect(hasMaxOldSpaceSize("--max-old-space-size=1024")).toBe(true);
    expect(hasMaxOldSpaceSize("--max-old-space-size=0")).toBe(true);
    expect(hasMaxOldSpaceSize('--max-old-space-size="2048"')).toBe(true);
    expect(hasMaxOldSpaceSize("--max-old-space-size 1024")).toBe(true);
    expect(hasMaxOldSpaceSize("--max_old_space_size=4096")).toBe(true);
    expect(hasMaxOldSpaceSize("--max_old_space_size 4096")).toBe(true);
    expect(hasMaxOldSpaceSize("--max-old_space-size=2048")).toBe(true);
    expect(
      hasMaxOldSpaceSize(
        "--enable-source-maps --max-old-space-size=512 --inspect",
      ),
    ).toBe(true);

    expect(extractMaxOldSpaceSizeMb("--max-old-space-size=1024")).toBe(1024);
    expect(extractMaxOldSpaceSizeMb('--max-old-space-size="2048"')).toBe(2048);
    expect(extractMaxOldSpaceSizeMb("--max-old-space-size 1024")).toBe(1024);
    expect(extractMaxOldSpaceSizeMb("--max_old_space_size=4096")).toBe(4096);
    expect(extractMaxOldSpaceSizeMb("--max-old-space-size=0")).toBe(0);
  });

  it("uses the last --max-old-space-size when repeated (matching V8)", () => {
    expect(
      extractMaxOldSpaceSizeMb(
        "--max-old-space-size=2048 --enable-source-maps --max_old_space_size 6144",
      ),
    ).toBe(6144);
  });

  it("returns null for non-numeric values while still recognizing the flag", () => {
    expect(hasMaxOldSpaceSize("--max-old-space-size=abc")).toBe(true);
    expect(extractMaxOldSpaceSizeMb("--max-old-space-size=abc")).toBeNull();
  });

  it("returns false for incomplete flags missing a value", () => {
    expect(hasMaxOldSpaceSize("--max-old-space-size=")).toBe(false);
    expect(hasMaxOldSpaceSize("--max-old-space-size")).toBe(false);
    expect(hasMaxOldSpaceSize("--max-old-space-size --inspect")).toBe(false);
    expect(extractMaxOldSpaceSizeMb("--max-old-space-size=")).toBeNull();
    expect(
      extractMaxOldSpaceSizeMb("--max-old-space-size --inspect"),
    ).toBeNull();
  });
});

describe("mergeNodeOptionsHeap", () => {
  it("adds the default flag when NODE_OPTIONS is unset or blank", () => {
    expect(mergeNodeOptionsHeap(undefined, 8192)).toBe(
      "--max-old-space-size=8192",
    );
    expect(mergeNodeOptionsHeap("", 16384)).toBe("--max-old-space-size=16384");
    expect(mergeNodeOptionsHeap("   ", 640)).toBe("--max-old-space-size=640");
  });

  it("preserves existing non-heap flags and quoted values when appending default", () => {
    expect(mergeNodeOptionsHeap("--enable-source-maps", 8192)).toBe(
      "--enable-source-maps --max-old-space-size=8192",
    );
    expect(
      mergeNodeOptionsHeap('--require="/path/with spaces/hook.js"', 16384),
    ).toBe('--require="/path/with spaces/hook.js" --max-old-space-size=16384');
    expect(
      mergeNodeOptionsHeap("--require=/tmp/max-old-space-size.js", 8192),
    ).toBe("--require=/tmp/max-old-space-size.js --max-old-space-size=8192");
  });

  it("keeps an explicit user/env --max-old-space-size verbatim without appending a default", () => {
    expect(mergeNodeOptionsHeap("--max-old-space-size=1024", 8192)).toBe(
      "--max-old-space-size=1024",
    );
    expect(mergeNodeOptionsHeap("--max-old-space-size 2048", 8192)).toBe(
      "--max-old-space-size 2048",
    );
    expect(mergeNodeOptionsHeap("--max_old_space_size=12288", 16384)).toBe(
      "--max_old_space_size=12288",
    );
    expect(
      mergeNodeOptionsHeap(
        "  --inspect --max-old-space-size=512 --enable-source-maps  ",
        8192,
      ),
    ).toBe("--inspect --max-old-space-size=512 --enable-source-maps");
  });

  it("returns trimmed existing options when defaultHeapMb is non-positive", () => {
    expect(mergeNodeOptionsHeap("--enable-source-maps", 0)).toBe(
      "--enable-source-maps",
    );
    expect(mergeNodeOptionsHeap("--enable-source-maps", -100)).toBe(
      "--enable-source-maps",
    );
  });
});

describe("stripMaxOldSpaceSize & replaceNodeOptionsHeap", () => {
  it("strips equals, space-separated, underscore, and repeated heap flags while keeping other flags", () => {
    expect(
      stripMaxOldSpaceSize(
        '--require="/my dir/preload.js" --max-old-space-size=8192 --enable-source-maps --max_old_space_size 4096',
      ),
    ).toBe('--require="/my dir/preload.js" --enable-source-maps');
    expect(stripMaxOldSpaceSize("--max-old-space-size --inspect")).toBe(
      "--inspect",
    );
    expect(stripMaxOldSpaceSize(undefined)).toBe("");
  });

  it("replaces inherited heap cap with supervisor cap while preserving other flags", () => {
    expect(
      replaceNodeOptionsHeap(
        "--enable-source-maps --max-old-space-size=4096",
        256,
      ),
    ).toBe("--enable-source-maps --max-old-space-size=256");
    expect(replaceNodeOptionsHeap(undefined, 256)).toBe(
      "--max-old-space-size=256",
    );
  });
});

describe("buildSupervisedChildEnv", () => {
  it("restores the caller NODE_OPTIONS verbatim instead of leaking the supervisor 256 MB cap", () => {
    const inherited = "--enable-source-maps --max-old-space-size=1024";
    const supervisorEnv: NodeJS.ProcessEnv = {
      NODE_ENV: "production",
      PATH: "/usr/bin",
      NODE_OPTIONS: replaceNodeOptionsHeap(inherited, 256),
    };
    const childEnv = buildSupervisedChildEnv(supervisorEnv, inherited);
    expect(childEnv["VIBE_SUPERVISED"]).toBe("1");
    expect(childEnv["NODE_OPTIONS"]).toBe(inherited);
    expect(
      resolveStartNodeOptions(childEnv["NODE_OPTIONS"], mockFiles({})),
    ).toBe(inherited);
  });

  it("omits NODE_OPTIONS in the supervised child when the caller did not set one", () => {
    const supervisorEnv: NodeJS.ProcessEnv = {
      NODE_ENV: "production",
      PATH: "/usr/bin",
      NODE_OPTIONS: replaceNodeOptionsHeap(undefined, 256),
    };
    const childEnv = buildSupervisedChildEnv(supervisorEnv, undefined);
    expect(childEnv["VIBE_SUPERVISED"]).toBe("1");
    expect(childEnv["NODE_OPTIONS"]).toBeUndefined();
    expect("NODE_OPTIONS" in childEnv).toBe(false);
  });
});

describe("parseCgroupMemoryLimitBytes & readCgroupMemoryLimitInfo", () => {
  it("parses valid limits and ignores max, v1 LONG_MAX sentinels, and malformed values", () => {
    expect(parseCgroupMemoryLimitBytes("1073741824\n")).toBe(GIB);
    expect(parseCgroupMemoryLimitBytes("max\n")).toBeNull();
    expect(parseCgroupMemoryLimitBytes("9223372036854771712\n")).toBeNull();
    expect(parseCgroupMemoryLimitBytes("0\n")).toBeNull();
    expect(parseCgroupMemoryLimitBytes("-1024\n")).toBeNull();
    expect(parseCgroupMemoryLimitBytes("not-a-number")).toBeNull();
    expect(parseCgroupMemoryLimitBytes(null)).toBeNull();
  });

  it("reads cgroup v2 /sys/fs/cgroup/memory.max inside containers", () => {
    const reader = mockFiles({
      "/sys/fs/cgroup/memory.max": `${String(2 * GIB)}\n`,
      "/proc/self/cgroup": "0::/\n",
    });
    expect(readCgroupMemoryLimitBytes(reader)).toBe(2 * GIB);
    expect(readCgroupMemoryLimitInfo(reader)).toEqual({
      bytes: 2 * GIB,
      version: "v2",
      path: "/sys/fs/cgroup/memory.max",
    });
  });

  it("picks the tightest limit across nested cgroup v2 ancestors from /proc/self/cgroup", () => {
    const reader = mockFiles({
      "/sys/fs/cgroup/memory.max": "max\n",
      "/proc/self/cgroup": "0::/system.slice/docker-abc.scope\n",
      "/sys/fs/cgroup/system.slice/memory.max": `${String(4 * GIB)}\n`,
      "/sys/fs/cgroup/system.slice/docker-abc.scope/memory.max": `${String(GIB)}\n`,
    });
    expect(readCgroupMemoryLimitInfo(reader)).toEqual({
      bytes: GIB,
      version: "v2",
      path: "/sys/fs/cgroup/system.slice/docker-abc.scope/memory.max",
    });
  });

  it("rejects traversal segments in /proc/self/cgroup paths", () => {
    const reader = mockFiles({
      "/proc/self/cgroup": "0::/../etc/passwd\n",
      "/sys/fs/cgroup/etc/passwd/memory.max": `${String(512 * MIB)}\n`,
    });
    expect(readCgroupMemoryLimitBytes(reader)).toBeNull();
  });

  it("falls back to cgroup v1 memory.limit_in_bytes when v2 is unavailable or max", () => {
    const reader = mockFiles({
      "/sys/fs/cgroup/memory.max": "max\n",
      "/sys/fs/cgroup/memory/memory.limit_in_bytes": `${String(512 * MIB)}\n`,
    });
    expect(readCgroupMemoryLimitInfo(reader)).toEqual({
      bytes: 512 * MIB,
      version: "v1",
      path: "/sys/fs/cgroup/memory/memory.limit_in_bytes",
    });
  });

  it("reads nested cgroup v1 memory controller paths from /proc/self/cgroup", () => {
    const reader = mockFiles({
      "/proc/self/cgroup": "4:memory:/docker/pod123\n",
      "/sys/fs/cgroup/memory/memory.limit_in_bytes": "9223372036854771712\n",
      "/sys/fs/cgroup/memory/docker/pod123/memory.limit_in_bytes": `${String(2 * GIB)}\n`,
    });
    expect(readCgroupMemoryLimitInfo(reader)).toEqual({
      bytes: 2 * GIB,
      version: "v1",
      path: "/sys/fs/cgroup/memory/docker/pod123/memory.limit_in_bytes",
    });
  });

  it("returns null when cgroup v1 reports the uncapped LONG_MAX sentinel", () => {
    const reader = mockFiles({
      "/sys/fs/cgroup/memory/memory.limit_in_bytes": "9223372036854771712\n",
    });
    expect(readCgroupMemoryLimitBytes(reader)).toBeNull();
  });

  it("returns null when no cgroup files exist (macOS / uncapped Linux host)", () => {
    expect(readCgroupMemoryLimitBytes(mockFiles({}))).toBeNull();
  });
});

describe("deriveHeapMbFromCgroup", () => {
  it("derives 75% with 384 MiB headroom (50% floor) and caps at 8192 MB for runtime", () => {
    expect(deriveHeapMbFromCgroup(null, START_HEAP_POLICY)).toBe(
      DEFAULT_START_HEAP_MB,
    );
    expect(deriveHeapMbFromCgroup(512 * MIB, START_HEAP_POLICY)).toBe(256);
    expect(deriveHeapMbFromCgroup(768 * MIB, START_HEAP_POLICY)).toBe(384);
    expect(deriveHeapMbFromCgroup(GIB, START_HEAP_POLICY)).toBe(640);
    expect(deriveHeapMbFromCgroup(1536 * MIB, START_HEAP_POLICY)).toBe(1152);
    expect(deriveHeapMbFromCgroup(2 * GIB, START_HEAP_POLICY)).toBe(1536);
    expect(deriveHeapMbFromCgroup(4 * GIB, START_HEAP_POLICY)).toBe(3072);
    expect(deriveHeapMbFromCgroup(8 * GIB, START_HEAP_POLICY)).toBe(6144);
    expect(deriveHeapMbFromCgroup(12 * GIB, START_HEAP_POLICY)).toBe(8192);
    expect(deriveHeapMbFromCgroup(16 * GIB, START_HEAP_POLICY)).toBe(8192);
    expect(deriveHeapMbFromCgroup(32 * GIB, START_HEAP_POLICY)).toBe(8192);
  });

  it("scales build heap for cgroup-limited containers and caps at 16384 MB", () => {
    expect(deriveHeapMbFromCgroup(null, BUILD_HEAP_POLICY)).toBe(
      DEFAULT_BUILD_HEAP_MB,
    );
    expect(deriveHeapMbFromCgroup(2 * GIB, BUILD_HEAP_POLICY)).toBe(1024);
    expect(deriveHeapMbFromCgroup(4 * GIB, BUILD_HEAP_POLICY)).toBe(3072);
    expect(deriveHeapMbFromCgroup(8 * GIB, BUILD_HEAP_POLICY)).toBe(6144);
    expect(deriveHeapMbFromCgroup(16 * GIB, BUILD_HEAP_POLICY)).toBe(12288);
    expect(deriveHeapMbFromCgroup(24 * GIB, BUILD_HEAP_POLICY)).toBe(16384);
    expect(deriveHeapMbFromCgroup(46 * GIB, BUILD_HEAP_POLICY)).toBe(16384);
  });
});

describe("resolveStartNodeOptionsDetail & formatHeapResolutionSummary", () => {
  it("never overrides an explicit NODE_OPTIONS --max-old-space-size even inside a tight cgroup", () => {
    const oneGigPod = mockFiles({
      "/sys/fs/cgroup/memory.max": `${String(GIB)}\n`,
    });
    const resolved = resolveStartNodeOptionsDetail(
      "--enable-source-maps --max-old-space-size=768",
      oneGigPod,
    );
    expect(resolved).toEqual({
      nodeOptions: "--enable-source-maps --max-old-space-size=768",
      heapMb: 768,
      source: "env",
      cgroupLimitMb: null,
    });
    expect(formatHeapResolutionSummary(resolved)).toBe(
      "768 MB (from NODE_OPTIONS)",
    );

    expect(
      resolveStartNodeOptions("--max-old-space-size 768 --inspect", oneGigPod),
    ).toBe("--max-old-space-size 768 --inspect");
    expect(
      resolveBuildNodeOptions("--max-old-space-size=12288", oneGigPod),
    ).toBe("--max-old-space-size=12288");
  });

  it("formats non-numeric env --max-old-space-size cleanly without overriding it", () => {
    const resolved = resolveStartNodeOptionsDetail(
      "--max-old-space-size=custom",
      mockFiles({}),
    );
    expect(resolved).toEqual({
      nodeOptions: "--max-old-space-size=custom",
      heapMb: null,
      source: "env",
      cgroupLimitMb: null,
    });
    expect(formatHeapResolutionSummary(resolved)).toBe(
      "custom (from NODE_OPTIONS)",
    );
  });

  it("derives cgroup v2 and v1 heap limits and reports source details", () => {
    const twoGigV2 = mockFiles({
      "/sys/fs/cgroup/memory.max": `${String(2 * GIB)}\n`,
    });
    const resolvedV2 = resolveStartNodeOptionsDetail(
      "--enable-source-maps",
      twoGigV2,
    );
    expect(resolvedV2).toEqual({
      nodeOptions: "--enable-source-maps --max-old-space-size=1536",
      heapMb: 1536,
      source: "cgroup-v2",
      cgroupLimitMb: 2048,
    });
    expect(formatHeapResolutionSummary(resolvedV2)).toBe(
      "1536 MB (cgroup v2 limit 2048 MB)",
    );

    const oneGigV1 = mockFiles({
      "/sys/fs/cgroup/memory/memory.limit_in_bytes": `${String(GIB)}\n`,
    });
    const resolvedV1 = resolveStartNodeOptionsDetail(undefined, oneGigV1);
    expect(resolvedV1).toEqual({
      nodeOptions: "--max-old-space-size=640",
      heapMb: 640,
      source: "cgroup-v1",
      cgroupLimitMb: 1024,
    });
    expect(formatHeapResolutionSummary(resolvedV1)).toBe(
      "640 MB (cgroup v1 limit 1024 MB)",
    );
  });

  it("falls back to 8192 MB default on uncapped hosts (matching prod S1/S2)", () => {
    const uncappedProd = mockFiles({
      "/sys/fs/cgroup/memory.max": "max\n",
    });
    const resolved = resolveStartNodeOptionsDetail(undefined, uncappedProd);
    expect(resolved).toEqual({
      nodeOptions: "--max-old-space-size=8192",
      heapMb: 8192,
      source: "default",
      cgroupLimitMb: null,
    });
    expect(formatHeapResolutionSummary(resolved)).toBe(
      "8192 MB (default; cgroup unlimited)",
    );
  });

  it("preserves non-heap flags and applies cgroup-aware build default for vibe build / rebuild", () => {
    const sixteenGigContainer = mockFiles({
      "/sys/fs/cgroup/memory.max": `${String(16 * GIB)}\n`,
    });
    expect(resolveBuildNodeOptions("--enable-source-maps", mockFiles({}))).toBe(
      "--enable-source-maps --max-old-space-size=16384",
    );
    expect(
      resolveBuildNodeOptionsDetail(undefined, sixteenGigContainer),
    ).toEqual({
      nodeOptions: "--max-old-space-size=12288",
      heapMb: 12288,
      source: "cgroup-v2",
      cgroupLimitMb: 16384,
    });
  });
});
