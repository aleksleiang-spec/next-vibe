/**
 * Mocked shell regression tests for `scripts/image-build.sh`.
 * Exercises the real script against a fake `docker` binary and fake cgroup
 * v2/v1 files so the live-cgroup vs HostConfig `docker update` decision flow
 * is verified without touching the live BuildKit daemon.
 */

import { afterEach, describe, expect, it } from "bun:test";
import { spawnSync } from "node:child_process";
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

import { buildSnapshotBashArgs } from "./transfer";

const SCRIPT_PATH = resolve(import.meta.dir, "../../../../scripts/image-build.sh");
const LIMIT_GB = 46;
const LIMIT_BYTES = Math.floor((LIMIT_GB * 1_000_000_000) / 1_048_576) * 1_048_576;
const STEP_MEM = LIMIT_BYTES + 1_048_576;
const STEP_SWAP = LIMIT_BYTES + 2_097_152;

const tempDirs: string[] = [];

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop();
    if (dir && existsSync(dir)) {
      rmSync(dir, { recursive: true, force: true });
    }
  }
});

interface MockBuildEnv {
  cgroupMode: "v2" | "v1" | "unreadable";
  hostConfigMemory: string;
  hostConfigSwap: string;
  builderMissing?: boolean;
  inspectFails?: boolean;
  cgroupMemory?: string;
  cgroupSwapOrMemsw?: string;
  updateIgnoresKernel?: boolean;
  lockBusy?: boolean;
  /** Rewrite a copied script file mid-build to test snapshot isolation. */
  rewriteScriptMidBuild?: boolean;
}

interface MockRunResult {
  status: number | null;
  stdout: string;
  stderr: string;
  creates: string[];
  updates: string[];
  buildRan: boolean;
  finalHostConfig: string;
  finalMemoryFile: string;
  finalSwapFile: string;
}

function runMockedImageBuild(cfg: MockBuildEnv): MockRunResult {
  const root = mkdtempSync(join(tmpdir(), "vibe-image-build-test-"));
  tempDirs.push(root);

  const binDir = join(root, "bin");
  const cgroupDir = join(root, "cgroup");
  const procDir = join(root, "proc");
  const stateDir = join(root, "state");
  mkdirSync(binDir, { recursive: true });
  mkdirSync(cgroupDir, { recursive: true });
  mkdirSync(join(procDir, "1"), { recursive: true });
  mkdirSync(stateDir, { recursive: true });

  writeFileSync(join(procDir, "1", "status"), "Name:\tbuildkitd\nVmRSS:\t1024 kB\n");
  writeFileSync(
    join(stateDir, "hostconfig"),
    `${cfg.hostConfigMemory} ${cfg.hostConfigSwap}\n`,
  );

  let memPath = "";
  let swapPath = "";
  if (cfg.cgroupMode === "v2") {
    memPath = join(cgroupDir, "memory.max");
    swapPath = join(cgroupDir, "memory.swap.max");
    writeFileSync(memPath, `${cfg.cgroupMemory ?? String(LIMIT_BYTES)}\n`);
    writeFileSync(swapPath, `${cfg.cgroupSwapOrMemsw ?? "0"}\n`);
    writeFileSync(join(cgroupDir, "memory.events"), "low 0\noom 0\noom_kill 0\n");
  } else if (cfg.cgroupMode === "v1") {
    const v1Dir = join(cgroupDir, "memory");
    mkdirSync(v1Dir, { recursive: true });
    memPath = join(v1Dir, "memory.limit_in_bytes");
    swapPath = join(v1Dir, "memory.memsw.limit_in_bytes");
    writeFileSync(memPath, `${cfg.cgroupMemory ?? String(LIMIT_BYTES)}\n`);
    writeFileSync(swapPath, `${cfg.cgroupSwapOrMemsw ?? String(LIMIT_BYTES)}\n`);
    writeFileSync(
      join(v1Dir, "memory.oom_control"),
      "oom_kill_disable 0\nunder_oom 0\noom_kill 0\n",
    );
  }

  const scriptCopyPath = join(root, "image-build-copy.sh");
  const targetScript = cfg.rewriteScriptMidBuild ? scriptCopyPath : SCRIPT_PATH;
  if (cfg.rewriteScriptMidBuild) {
    writeFileSync(scriptCopyPath, readFileSync(SCRIPT_PATH, "utf-8"));
    chmodSync(scriptCopyPath, 0o755);
  }

  // Faithful docker mock: `docker update` only rewrites a kernel cgroup file
  // when the requested value differs from the current HostConfig field,
  // reproducing the real Docker/runc skip behavior that caused the 12-03 bug.
  const mockDocker = `#!/usr/bin/env bash
set -euo pipefail
STATE=${JSON.stringify(stateDir)}
CGROUP=${JSON.stringify(cgroupDir)}
PROC=${JSON.stringify(procDir)}
MODE=${JSON.stringify(cfg.cgroupMode)}
BUILDER_MISSING=${cfg.builderMissing ? "1" : "0"}
INSPECT_FAILS=${cfg.inspectFails ? "1" : "0"}
UPDATE_IGNORES_KERNEL=${cfg.updateIgnoresKernel ? "1" : "0"}
LOCK_BUSY=${cfg.lockBusy ? "1" : "0"}
REWRITE_TARGET=${JSON.stringify(cfg.rewriteScriptMidBuild ? scriptCopyPath : "")}

case "$1" in
  buildx)
    case "$2" in
      inspect)
        if [[ "$BUILDER_MISSING" == "1" && ! -f "$STATE/created" ]]; then
          exit 1
        fi
        exit 0
        ;;
      create)
        echo "$*" >> "$STATE/creates"
        touch "$STATE/created"
        exit 0
        ;;
      build)
        echo "$*" >> "$STATE/builds"
        if [[ -n "$REWRITE_TARGET" ]]; then
          sleep 0.2
          printf '#!/usr/bin/env bash\\n# shifted offsets mid-build\\n((( syntax garbage\\n' > "$REWRITE_TARGET"
        fi
        exit 0
        ;;
      *)
        exit 0
        ;;
    esac
    ;;
  inspect)
    if [[ "$*" == *"HostConfig.Memory"* ]]; then
      if [[ "$INSPECT_FAILS" == "1" ]]; then
        echo "Error: mock inspect failed" >&2
        exit 1
      fi
      cat "$STATE/hostconfig"
      exit 0
    fi
    if [[ "$*" == *"State.OOMKilled"* ]]; then
      echo "false"
      exit 0
    fi
    exit 0
    ;;
  update)
    shift
    new_mem=""
    new_swap=""
    while [[ $# -gt 0 ]]; do
      case "$1" in
        --memory) new_mem="$2"; shift 2 ;;
        --memory-swap) new_swap="$2"; shift 2 ;;
        *) shift ;;
      esac
    done
    echo "$new_mem $new_swap" >> "$STATE/updates"
    read -r cur_mem cur_swap < "$STATE/hostconfig"
    if [[ "$UPDATE_IGNORES_KERNEL" != "1" ]]; then
      if [[ "$MODE" == "v2" ]]; then
        if [[ -n "$new_mem" && "$new_mem" != "$cur_mem" ]]; then
          printf '%s\\n' "$new_mem" > "$CGROUP/memory.max"
        fi
        if [[ -n "$new_swap" && "$new_swap" != "$cur_swap" ]]; then
          printf '%s\\n' "$((new_swap - new_mem))" > "$CGROUP/memory.swap.max"
        fi
      elif [[ "$MODE" == "v1" ]]; then
        if [[ -n "$new_mem" && "$new_mem" != "$cur_mem" ]]; then
          printf '%s\\n' "$new_mem" > "$CGROUP/memory/memory.limit_in_bytes"
        fi
        if [[ -n "$new_swap" && "$new_swap" != "$cur_swap" ]]; then
          printf '%s\\n' "$new_swap" > "$CGROUP/memory/memory.memsw.limit_in_bytes"
        fi
      fi
    fi
    printf '%s %s\\n' "\${new_mem:-$cur_mem}" "\${new_swap:-$cur_swap}" > "$STATE/hostconfig"
    exit 0
    ;;
  exec)
    shift
    if [[ "$1" == "-i" ]]; then
      shift
    fi
    # container name
    shift
    if [[ "$1" == "flock" ]]; then
      if [[ "$LOCK_BUSY" == "1" ]]; then
        exit 1
      fi
      echo "locked"
      cat >/dev/null
      exit 0
    fi
    if [[ "$1" == "sh" && "$2" == "-ec" ]]; then
      script_body="$3"
      shift 3
      rewritten="\${script_body//\\/sys\\/fs\\/cgroup/$CGROUP}"
      rewritten="\${rewritten//\\/proc\\//$PROC/}"
      exec sh -ec "$rewritten" "$@"
    fi
    exit 1
    ;;
  *)
    echo "unexpected docker command: $*" >&2
    exit 99
    ;;
esac
`;

  const dockerBin = join(binDir, "docker");
  writeFileSync(dockerBin, mockDocker);
  chmodSync(dockerBin, 0o755);

  const snap = cfg.rewriteScriptMidBuild
    ? buildSnapshotBashArgs(targetScript, [
        "test-builder",
        String(LIMIT_GB),
        "--load",
        ".",
      ])
    : undefined;
  const spawnArgs =
    snap && snap.ok
      ? snap.args
      : [targetScript, "test-builder", String(LIMIT_GB), "--load", "."];

  const proc = spawnSync("bash", spawnArgs, {
    encoding: "utf-8",
    timeout: 15_000,
    env: {
      ...process.env,
      PATH: `${binDir}:${process.env.PATH ?? ""}`,
    },
  });

  const createsPath = join(stateDir, "creates");
  const updatesPath = join(stateDir, "updates");
  const buildsPath = join(stateDir, "builds");
  return {
    status: proc.status,
    stdout: proc.stdout ?? "",
    stderr: proc.stderr ?? "",
    creates: existsSync(createsPath)
      ? readFileSync(createsPath, "utf-8").trim().split("\n").filter(Boolean)
      : [],
    updates: existsSync(updatesPath)
      ? readFileSync(updatesPath, "utf-8").trim().split("\n").filter(Boolean)
      : [],
    buildRan: existsSync(buildsPath),
    finalHostConfig: readFileSync(join(stateDir, "hostconfig"), "utf-8").trim(),
    finalMemoryFile: memPath && existsSync(memPath) ? readFileSync(memPath, "utf-8").trim() : "",
    finalSwapFile: swapPath && existsSync(swapPath) ? readFileSync(swapPath, "utf-8").trim() : "",
  };
}

describe("scripts/image-build.sh cgroup limit enforcement", () => {
  it("steps and rewrites memory.swap.max when HostConfig matches but live cgroup v2 swap reads max", () => {
    const res = runMockedImageBuild({
      cgroupMode: "v2",
      hostConfigMemory: String(LIMIT_BYTES),
      hostConfigSwap: String(LIMIT_BYTES),
      cgroupMemory: String(LIMIT_BYTES),
      cgroupSwapOrMemsw: "max",
    });

    expect(res.status).toBe(0);
    expect(res.buildRan).toBe(true);
    expect(res.updates).toEqual([
      `${String(STEP_MEM)} ${String(STEP_SWAP)}`,
      `${String(LIMIT_BYTES)} ${String(LIMIT_BYTES)}`,
    ]);
    expect(res.finalMemoryFile).toBe(String(LIMIT_BYTES));
    expect(res.finalSwapFile).toBe("0");
  });

  it("also rewrites memory.max when HostConfig matches but live cgroup v2 memory.max drifted to max", () => {
    const res = runMockedImageBuild({
      cgroupMode: "v2",
      hostConfigMemory: String(LIMIT_BYTES),
      hostConfigSwap: String(LIMIT_BYTES),
      cgroupMemory: "max",
      cgroupSwapOrMemsw: "0",
    });

    expect(res.status).toBe(0);
    expect(res.buildRan).toBe(true);
    expect(res.updates).toEqual([
      `${String(STEP_MEM)} ${String(STEP_SWAP)}`,
      `${String(LIMIT_BYTES)} ${String(LIMIT_BYTES)}`,
    ]);
    expect(res.finalMemoryFile).toBe(String(LIMIT_BYTES));
    expect(res.finalSwapFile).toBe("0");
  });

  it("skips docker update when both HostConfig and live cgroup v2 limits already match", () => {
    const res = runMockedImageBuild({
      cgroupMode: "v2",
      hostConfigMemory: String(LIMIT_BYTES),
      hostConfigSwap: String(LIMIT_BYTES),
      cgroupMemory: String(LIMIT_BYTES),
      cgroupSwapOrMemsw: "0",
    });

    expect(res.status).toBe(0);
    expect(res.buildRan).toBe(true);
    expect(res.updates).toEqual([]);
  });

  it("updates HostConfig when live cgroup matches but HostConfig is stale", () => {
    const res = runMockedImageBuild({
      cgroupMode: "v2",
      hostConfigMemory: "0",
      hostConfigSwap: "0",
      cgroupMemory: String(LIMIT_BYTES),
      cgroupSwapOrMemsw: "0",
    });

    expect(res.status).toBe(0);
    expect(res.buildRan).toBe(true);
    expect(res.updates).toHaveLength(2);
    expect(res.finalHostConfig).toBe(`${String(LIMIT_BYTES)} ${String(LIMIT_BYTES)}`);
    expect(res.finalSwapFile).toBe("0");
  });

  it("recovers even when docker inspect fails as long as docker update enforces live cgroup limits", () => {
    const res = runMockedImageBuild({
      cgroupMode: "v2",
      hostConfigMemory: String(LIMIT_BYTES),
      hostConfigSwap: String(LIMIT_BYTES),
      inspectFails: true,
      cgroupMemory: String(LIMIT_BYTES),
      cgroupSwapOrMemsw: "max",
    });

    expect(res.status).toBe(0);
    expect(res.buildRan).toBe(true);
    expect(res.updates).toHaveLength(2);
    expect(res.finalSwapFile).toBe("0");
  });

  it("fails loudly before starting the build when live memory.swap.max stays max after docker update", () => {
    const res = runMockedImageBuild({
      cgroupMode: "v2",
      hostConfigMemory: String(LIMIT_BYTES),
      hostConfigSwap: String(LIMIT_BYTES),
      cgroupMemory: String(LIMIT_BYTES),
      cgroupSwapOrMemsw: "max",
      updateIgnoresKernel: true,
    });

    expect(res.status).toBe(1);
    expect(res.buildRan).toBe(false);
    expect(res.updates).toHaveLength(2);
    expect(res.stderr).toContain(
      `BuildKit cgroup limits read '${String(LIMIT_BYTES)} max' after docker update, expected '${String(LIMIT_BYTES)} 0'.`,
    );
  });

  it("fails loudly before starting the build when cgroup files are unreadable", () => {
    const res = runMockedImageBuild({
      cgroupMode: "unreadable",
      hostConfigMemory: String(LIMIT_BYTES),
      hostConfigSwap: String(LIMIT_BYTES),
    });

    expect(res.status).toBe(1);
    expect(res.buildRan).toBe(false);
    expect(res.stderr).toContain("BuildKit cgroup limits read 'unreadable' after docker update");
  });

  it("handles cgroup v1 unlimited memsw even when HostConfig matches", () => {
    const res = runMockedImageBuild({
      cgroupMode: "v1",
      hostConfigMemory: String(LIMIT_BYTES),
      hostConfigSwap: String(LIMIT_BYTES),
      cgroupMemory: String(LIMIT_BYTES),
      cgroupSwapOrMemsw: "9223372036854771712",
    });

    expect(res.status).toBe(0);
    expect(res.buildRan).toBe(true);
    expect(res.updates).toHaveLength(2);
    expect(res.finalMemoryFile).toBe(String(LIMIT_BYTES));
    expect(res.finalSwapFile).toBe(String(LIMIT_BYTES));
  });

  it("exits 1 immediately when the builder lock is already held", () => {
    const res = runMockedImageBuild({
      cgroupMode: "v2",
      hostConfigMemory: String(LIMIT_BYTES),
      hostConfigSwap: String(LIMIT_BYTES),
      lockBusy: true,
    });

    expect(res.status).toBe(1);
    expect(res.buildRan).toBe(false);
    expect(res.updates).toEqual([]);
    expect(res.stderr).toContain("Image build lock unavailable");
  });

  it("creates a missing builder with BuildKit GC keepstorage flags so dependency layers stay cached", () => {
    const res = runMockedImageBuild({
      cgroupMode: "v2",
      hostConfigMemory: String(LIMIT_BYTES),
      hostConfigSwap: String(LIMIT_BYTES),
      builderMissing: true,
      cgroupMemory: String(LIMIT_BYTES),
      cgroupSwapOrMemsw: "0",
    });

    expect(res.status).toBe(0);
    expect(res.buildRan).toBe(true);
    expect(res.creates).toHaveLength(1);
    expect(res.creates[0]).toContain("--allow-insecure-entitlement=network.host");
    expect(res.creates[0]).toContain(
      "--oci-worker-gc-keepstorage=20000,15000,30000",
    );
  });

  it("completes cleanly via buildSnapshotBashArgs even when the script file on disk is rewritten mid-build", () => {
    const res = runMockedImageBuild({
      cgroupMode: "v2",
      hostConfigMemory: String(LIMIT_BYTES),
      hostConfigSwap: String(LIMIT_BYTES),
      cgroupMemory: String(LIMIT_BYTES),
      cgroupSwapOrMemsw: "0",
      rewriteScriptMidBuild: true,
    });

    expect(res.status).toBe(0);
    expect(res.buildRan).toBe(true);
    expect(res.stderr).toContain("Image build peak RSS:");
  });
});
