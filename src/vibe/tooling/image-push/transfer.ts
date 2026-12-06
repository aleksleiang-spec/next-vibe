/**
 * Layer-reusing and adaptive-compression image transfer helpers for `vibe image-push`.
 *
 * Cuts both transfer hops without mutating server infrastructure or sending
 * bulk traffic over WireGuard:
 *  - Computes exact Docker/OCI ChainID prefixes of images already anchored on
 *    the receiver (excluding the incoming ref itself, which `docker rmi` drops
 *    before `docker load`). On containerd-backed daemons (`Driver=overlayfs`),
 *    also verifies each omitted layer blob exists in `ctr -n moby content ls`.
 *  - Filters `docker save` as a pure streaming pipe (zero temp files) to omit
 *    only verified reusable `blobs/sha256/<diffID>` layers while keeping OCI
 *    index, Docker manifest, image config, and all changed layers intact.
 *  - Uses multi-threaded `zstd` when both ends support it (local -> S1 and
 *    direct `--primary=false` -> S2), and `pigz` -> `gunzip` for the S1 -> S2
 *    public SSH relay so S2's restricted `command="gunzip | docker load"` key
 *    stays completely unchanged.
 */

import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const SHA256_DIGEST_RE = /^sha256:([0-9a-f]{64})$/;
const SHA256_HEX_RE = /^[0-9a-f]{64}$/;

export type TransferTool = "zstd" | "pigz" | "gunzip" | "python3";
export type TransferCompression = "zstd" | "pigz" | "gzip";

export interface TargetImageLayers {
  id: string;
  repoTags: string[];
  layers: string[];
}

export interface RemoteTransferCapabilities {
  driver: string;
  tools: ReadonlySet<TransferTool>;
  images: TargetImageLayers[];
  /**
   * Present when the remote daemon runs `overlayfs` (containerd image store)
   * and `ctr -n moby content ls -q` succeeded. `undefined` means content-store
   * blobs could not be verified, so delta omission must be disabled for
   * `overlayfs` targets.
   */
  contentBlobs: ReadonlySet<string> | undefined;
}

export interface SourceImageMetadata {
  configDigest: string;
  layers: string[];
}

export interface ReusableLayerSelection {
  /** Bare lowercase 64-char sha256 hex strings safe to omit from `docker save`. */
  omittableBlobHexes: string[];
  reusableLayerCount: number;
  totalLayerCount: number;
}

export interface CompressionPlan {
  codec: TransferCompression;
  compressCmd: string;
  decompressCmd: string;
}

/** Single-quotes a value for safe embedding in a POSIX `sh -c` string. */
export function shellQuote(value: string): string {
  return `'${value.replace(/'/g, `'\\''`)}'`;
}

/**
 * Snapshots a bash script into memory once and returns `bash` argv
 * (`["-c", scriptSource, scriptPath, ...scriptArgs]`) so concurrent edits to
 * the script file on disk during a long build can never shift Bash's lazy
 * file-offset parser mid-execution.
 */
export function buildSnapshotBashArgs(
  scriptPath: string,
  scriptArgs: readonly string[],
  readScript: (path: string) => string = (path) => readFileSync(path, "utf-8"),
): { ok: true; args: string[] } | { ok: false; error: string } {
  try {
    return {
      ok: true,
      args: ["-c", readScript(scriptPath), scriptPath, ...scriptArgs],
    };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

/**
 * Computes Docker/OCI ChainIDs bottom-to-top from uncompressed layer DiffIDs.
 * ChainID(0) = DiffID(0); ChainID(k) = sha256(ChainID(k-1) + " " + DiffID(k)).
 */
export function computeChainIds(diffIds: readonly string[]): string[] {
  const result: string[] = [];
  let current = "";
  for (const diffId of diffIds) {
    if (!current) {
      current = diffId;
    } else {
      const hash = createHash("sha256")
        .update(`${current} ${diffId}`)
        .digest("hex");
      current = `sha256:${hash}`;
    }
    result.push(current);
  }
  return result;
}

/**
 * Selects layer blob hexes that can be safely omitted from a `docker save`
 * stream because the target daemon already stores the exact ChainID prefix
 * (and, on containerd `overlayfs`, the uncompressed blob in its content store).
 */
export function selectReusableLayerBlobs(params: {
  source: SourceImageMetadata;
  target: RemoteTransferCapabilities;
  /**
   * Incoming ref that the remote load command removes with `docker rmi` before
   * `docker load`. Any target image anchored ONLY by this ref (or untagged) is
   * ignored so `docker rmi` can never delete a layer we planned to reuse.
   */
  excludeRef?: string;
}): ReusableLayerSelection {
  const { source, target, excludeRef } = params;
  const totalLayerCount = source.layers.length;
  const empty: ReusableLayerSelection = {
    omittableBlobHexes: [],
    reusableLayerCount: 0,
    totalLayerCount,
  };

  if (totalLayerCount === 0) {
    return empty;
  }

  // On containerd's image store (`overlayfs`), `docker load` resolves omitted
  // OCI layer descriptors from containerd's content store by exact digest. If
  // we could not read `ctr -n moby content ls -q`, skip delta omission safely.
  const isContainerd = target.driver === "overlayfs";
  if (isContainerd && target.contentBlobs === undefined) {
    return empty;
  }

  const targetChainIds = new Set<string>();
  for (const image of target.images) {
    if (excludeRef && !hasAnchorTagOtherThan(image.repoTags, excludeRef)) {
      continue;
    }
    for (const chainId of computeChainIds(image.layers)) {
      targetChainIds.add(chainId);
    }
  }

  if (targetChainIds.size === 0) {
    return empty;
  }

  const sourceChainIds = computeChainIds(source.layers);
  const reusableFlags: boolean[] = [];
  const nonReusableDiffIds = new Set<string>();

  if (SHA256_DIGEST_RE.test(source.configDigest)) {
    nonReusableDiffIds.add(source.configDigest);
  }

  for (let i = 0; i < source.layers.length; i += 1) {
    const diffId = source.layers[i] ?? "";
    const chainId = sourceChainIds[i] ?? "";
    const validDigest = SHA256_DIGEST_RE.test(diffId);
    const hasChain = validDigest && targetChainIds.has(chainId);
    const hasBlob =
      !isContainerd ||
      (target.contentBlobs !== undefined && target.contentBlobs.has(diffId));
    const reusable = hasChain && hasBlob;
    reusableFlags.push(reusable);
    if (!reusable && diffId) {
      nonReusableDiffIds.add(diffId);
    }
  }

  const omittableSet = new Set<string>();
  let reusableLayerCount = 0;
  for (let i = 0; i < source.layers.length; i += 1) {
    const diffId = source.layers[i] ?? "";
    if (!reusableFlags[i] || nonReusableDiffIds.has(diffId)) {
      continue;
    }
    reusableLayerCount += 1;
    const match = SHA256_DIGEST_RE.exec(diffId);
    if (match?.[1]) {
      omittableSet.add(match[1]);
    }
  }

  return {
    omittableBlobHexes: [...omittableSet].toSorted(),
    reusableLayerCount,
    totalLayerCount,
  };
}

function hasAnchorTagOtherThan(
  repoTags: readonly string[],
  excludeRef: string,
): boolean {
  for (const tag of repoTags) {
    if (tag && tag !== "<none>:<none>" && tag !== excludeRef) {
      return true;
    }
  }
  return false;
}

/**
 * Builds the 1-RTT read-only shell command that inspects a target Docker host's
 * storage driver, available compression/filter binaries, existing images' layer
 * DiffIDs, and (on `overlayfs`) containerd content-store digests.
 */
export function buildRemoteTransferProbeCmd(): string {
  return [
    'driver=$(docker info --format "{{.Driver}}" 2>/dev/null || true)',
    'printf "DRIVER:%s\\n" "$driver"',
    'printf "TOOLS:"',
    'for b in zstd pigz gunzip python3; do command -v "$b" >/dev/null 2>&1 && printf "%s " "$b"; done',
    'printf "\\n"',
    "ids=$(docker images -aq --no-trunc 2>/dev/null | sort -u)",
    'if [ -n "$ids" ]; then docker image inspect --format \'IMAGE:{{.Id}}|{{join .RepoTags ","}}|{{join .RootFS.Layers ","}}\' $ids 2>/dev/null || true; fi',
    'if [ "$driver" = "overlayfs" ] && command -v ctr >/dev/null 2>&1; then printf "CTR_OK:1\\n"; ctr -n moby content ls -q 2>/dev/null | sed "s/^/BLOB:/" || true; fi',
  ].join("; ");
}

/**
 * Builds the 1-RTT read-only command to inspect a sender host's available tools
 * and the outgoing image's config digest + layer DiffIDs (used on S1 before
 * relaying to S2).
 */
export function buildSenderInspectCmd(shaRef: string): string {
  return [
    'printf "TOOLS:"',
    'for b in zstd pigz gunzip python3; do command -v "$b" >/dev/null 2>&1 && printf "%s " "$b"; done',
    'printf "\\n"',
    `docker image inspect --format 'SOURCE:{{.Id}}|{{join .RootFS.Layers ","}}' ${shellQuote(shaRef)} 2>/dev/null || true`,
  ].join("; ");
}

/** Parses stdout from `buildSenderInspectCmd()`. Never throws. */
export function parseSenderInspect(stdout: string): {
  tools: ReadonlySet<TransferTool>;
  source: SourceImageMetadata | undefined;
} {
  const tools = new Set<TransferTool>();
  let source: SourceImageMetadata | undefined;

  for (const rawLine of stdout.split("\n")) {
    const line = rawLine.trim();
    if (!line) {
      continue;
    }
    if (line.startsWith("TOOLS:")) {
      parseToolsInto(line.slice("TOOLS:".length), tools);
      continue;
    }
    if (line.startsWith("SOURCE:")) {
      const parts = line.slice("SOURCE:".length).split("|");
      const configDigest = (parts[0] ?? "").trim();
      const layers = splitCommaList(parts[1] ?? "");
      if (configDigest && layers.length > 0) {
        source = { configDigest, layers };
      }
    }
  }

  return { tools, source };
}

/** Parses stdout from `buildRemoteTransferProbeCmd()`. Never throws. */
export function parseRemoteTransferProbe(
  stdout: string,
): RemoteTransferCapabilities {
  let driver = "";
  const tools = new Set<TransferTool>();
  const images: TargetImageLayers[] = [];
  let ctrOk = false;
  const contentBlobs = new Set<string>();

  for (const rawLine of stdout.split("\n")) {
    const line = rawLine.trim();
    if (!line) {
      continue;
    }
    if (line.startsWith("DRIVER:")) {
      driver = line.slice("DRIVER:".length).trim();
      continue;
    }
    if (line.startsWith("TOOLS:")) {
      parseToolsInto(line.slice("TOOLS:".length), tools);
      continue;
    }
    if (line === "CTR_OK:1") {
      ctrOk = true;
      continue;
    }
    if (line.startsWith("BLOB:")) {
      const digest = line.slice("BLOB:".length).trim();
      if (SHA256_DIGEST_RE.test(digest)) {
        contentBlobs.add(digest);
      }
      continue;
    }
    if (line.startsWith("IMAGE:")) {
      const parts = line.slice("IMAGE:".length).split("|");
      const id = (parts[0] ?? "").trim();
      const repoTags = splitCommaList(parts[1] ?? "");
      const layers = splitCommaList(parts[2] ?? "");
      if (id && layers.length > 0) {
        images.push({ id, repoTags, layers });
      }
    }
  }

  return {
    driver,
    tools,
    images,
    contentBlobs: ctrOk ? contentBlobs : undefined,
  };
}

/** Parses `docker image inspect --format '{{.Id}}|{{join .RootFS.Layers ","}}'`. */
export function parseSourceImageInspect(
  stdout: string,
): SourceImageMetadata | undefined {
  const line = stdout.trim();
  if (!line) {
    return undefined;
  }
  const parts = line.split("|");
  const configDigest = (parts[0] ?? "").trim();
  const layers = splitCommaList(parts[1] ?? "");
  if (!configDigest || layers.length === 0) {
    return undefined;
  }
  return { configDigest, layers };
}

function parseToolsInto(raw: string, out: Set<TransferTool>): void {
  for (const token of raw.trim().split(/\s+/)) {
    if (
      token === "zstd" ||
      token === "pigz" ||
      token === "gunzip" ||
      token === "python3"
    ) {
      out.add(token);
    }
  }
}

function splitCommaList(raw: string): string[] {
  return raw
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

/**
 * Picks the fastest mutually supported stream compressor.
 * - `forceGzipOnly`: required when the receiver's restricted SSH key forces
 *   `command="gunzip | docker load"` (S1 -> S2 public relay). Uses `pigz -1`
 *   when the sender has `pigz` (standard gzip stream, multi-core), else `gzip -1`.
 * - Otherwise prefers `zstd -T4 -3` when both ends have `zstd` (~35-44% fewer
 *   wire bytes and ~8x faster CPU than `gzip -1`), then `pigz -1`, then `gzip -1`.
 */
export function chooseCompression(params: {
  senderTools: ReadonlySet<TransferTool>;
  receiverTools: ReadonlySet<TransferTool>;
  forceGzipOnly: boolean;
}): CompressionPlan {
  const { senderTools, receiverTools, forceGzipOnly } = params;
  if (forceGzipOnly) {
    if (senderTools.has("pigz")) {
      return {
        codec: "pigz",
        compressCmd: "pigz -1 -c",
        decompressCmd: "gunzip",
      };
    }
    return {
      codec: "gzip",
      compressCmd: "gzip -1",
      decompressCmd: "gunzip",
    };
  }

  if (senderTools.has("zstd") && receiverTools.has("zstd")) {
    return {
      codec: "zstd",
      compressCmd: "zstd -T4 -3 -c",
      decompressCmd: "zstd -dc",
    };
  }
  if (senderTools.has("pigz")) {
    return {
      codec: "pigz",
      compressCmd: "pigz -1 -c",
      decompressCmd: receiverTools.has("pigz") ? "pigz -dc" : "gunzip",
    };
  }
  return {
    codec: "gzip",
    compressCmd: "gzip -1",
    decompressCmd: "gunzip",
  };
}

/**
 * Inline Python 3 streaming tar filter that drops only exact `blobs/sha256/<hex>`
 * (or legacy `<hex>/layer.tar` / `<hex>.tar`) regular-file members listed in
 * `sys.argv[1:]`, forwarding OCI index, Docker manifest, image config, and all
 * changed layers verbatim in constant memory.
 */
export const TAR_FILTER_PYTHON_SCRIPT = [
  "import sys, tarfile",
  "skip = set(sys.argv[1:])",
  'with tarfile.open(fileobj=sys.stdin.buffer, mode="r|") as src, tarfile.open(fileobj=sys.stdout.buffer, mode="w|", format=tarfile.PAX_FORMAT) as dst:',
  "  for m in src:",
  '    name = m.name[2:] if m.name.startswith("./") else m.name',
  '    if m.isfile() and ((name.startswith("blobs/sha256/") and name[13:] in skip) or (name.endswith("/layer.tar") and name[:-10] in skip) or (name.endswith(".tar") and "/" not in name and name[:-4] in skip)):',
  "      continue",
  "    dst.addfile(m, src.extractfile(m) if m.isfile() else None)",
].join("\n");

/**
 * Builds the `docker save ... | [python3 filter |] <compressCmd>` producer
 * half of a transfer pipeline. Only inserts the Python tar filter when there is
 * at least one valid hex digest to omit AND the sender has `python3`.
 */
export function buildSaveProducerPipeline(params: {
  shaRef: string;
  omittableBlobHexes: readonly string[];
  senderHasPython3: boolean;
  compressCmd: string;
}): string {
  const validHexes = params.omittableBlobHexes.filter((hex) =>
    SHA256_HEX_RE.test(hex),
  );
  const parts = [`docker save ${shellQuote(params.shaRef)}`];
  if (validHexes.length > 0 && params.senderHasPython3) {
    const quotedHexes = validHexes.map(shellQuote).join(" ");
    parts.push(
      `python3 -c ${shellQuote(TAR_FILTER_PYTHON_SCRIPT)} ${quotedHexes}`,
    );
  }
  parts.push(params.compressCmd);
  return parts.join(" | ");
}

/** Remote load command for Server 1 (preserves `:rollback` and moves `:latest`). */
export function buildPrimaryLoadCmd(params: {
  shaRef: string;
  refs: readonly string[];
  decompressCmd: string;
}): string {
  const { shaRef, refs, decompressCmd } = params;
  const imageName = shaRef.split(":")[0] ?? "";
  const latestRef =
    refs.find((ref) => ref.endsWith(":latest")) ?? `${imageName}:latest`;
  const rollbackRef = `${imageName}:rollback`;
  const extraRefs = [
    ...new Set([...refs.filter((ref) => ref !== shaRef), latestRef]),
  ];
  return (
    `docker tag ${shellQuote(latestRef)} ${shellQuote(rollbackRef)} 2>/dev/null; ` +
    `docker rmi ${shellQuote(shaRef)} 2>/dev/null; ` +
    `${decompressCmd} | docker load && ${extraRefs
      .map((ref) => `docker tag ${shellQuote(shaRef)} ${shellQuote(ref)}`)
      .join(" && ")}`
  );
}

/** Remote load command for Server 2 (never touches `:latest` / `:rollback`). */
export function buildSecondaryLoadCmd(params: {
  shaRef: string;
  decompressCmd: string;
}): string {
  return `docker rmi ${shellQuote(params.shaRef)} 2>/dev/null; ${params.decompressCmd} | docker load`;
}

/**
 * Builds the box-to-box S1 -> S2 public SSH relay pipeline executed on S1.
 * Targets S2's public IP/host (`relayAddr`, never WireGuard) with S1's
 * restricted `/root/.ssh/ha-image-relay` key (pinned to `gunzip | docker load`
 * on S2) and `-T` to avoid unnecessary PTY allocation.
 */
export function buildSecondaryRelayCmd(params: {
  shaRef: string;
  relayAddr: string;
  omittableBlobHexes: readonly string[];
  senderTools: ReadonlySet<TransferTool>;
}): { cmd: string; compression: CompressionPlan; deltaActive: boolean } {
  const [relayHost = "", relayPort = "22"] = params.relayAddr.split(":");
  const compression = chooseCompression({
    senderTools: params.senderTools,
    receiverTools: new Set<TransferTool>(["gunzip"]),
    forceGzipOnly: true,
  });
  const senderHasPython3 = params.senderTools.has("python3");
  const validHexes = params.omittableBlobHexes.filter((hex) =>
    SHA256_HEX_RE.test(hex),
  );
  const producer = buildSaveProducerPipeline({
    shaRef: params.shaRef,
    omittableBlobHexes: validHexes,
    senderHasPython3,
    compressCmd: compression.compressCmd,
  });
  const relaySsh = [
    "ssh -T -i /root/.ssh/ha-image-relay",
    "-o BatchMode=yes -o IdentitiesOnly=yes",
    "-o StrictHostKeyChecking=accept-new",
    "-o UserKnownHostsFile=/root/.ssh/ha-image-relay.known_hosts",
    `-p ${shellQuote(relayPort)}`,
    shellQuote(`root@${relayHost}`),
  ].join(" ");

  return {
    cmd: `set -o pipefail; ${producer} | ${relaySsh}`,
    compression,
    deltaActive: validHexes.length > 0 && senderHasPython3,
  };
}
