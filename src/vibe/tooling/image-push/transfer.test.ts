/**
 * Unit and streaming-tar regression tests for layer-reusing, adaptive-compression
 * `image-push` transfers (`transfer.ts`).
 */

import { describe, expect, it } from "bun:test";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";

import {
  buildPrimaryLoadCmd,
  buildRemoteTransferProbeCmd,
  buildSaveProducerPipeline,
  buildSecondaryLoadCmd,
  buildSecondaryRelayCmd,
  buildSenderInspectCmd,
  chooseCompression,
  computeChainIds,
  parseRemoteTransferProbe,
  parseSenderInspect,
  parseSourceImageInspect,
  selectReusableLayerBlobs,
  TAR_FILTER_PYTHON_SCRIPT,
  type TransferTool,
} from "./transfer";

const D0 = `sha256:${"0".repeat(64)}`;
const D1 = `sha256:${"1".repeat(64)}`;
const D2 = `sha256:${"2".repeat(64)}`;
const D3 = `sha256:${"3".repeat(64)}`;
const D4 = `sha256:${"4".repeat(64)}`;
const CFG = `sha256:${"a".repeat(64)}`;

describe("computeChainIds", () => {
  it("matches the Docker/OCI recursive sha256 ChainID formula", () => {
    const chains = computeChainIds([D0, D1, D2]);
    expect(chains).toHaveLength(3);
    expect(chains[0]).toBe(D0);

    const expected1 = `sha256:${createHash("sha256").update(`${D0} ${D1}`).digest("hex")}`;
    const expected2 = `sha256:${createHash("sha256").update(`${expected1} ${D2}`).digest("hex")}`;
    expect(chains[1]).toBe(expected1);
    expect(chains[2]).toBe(expected2);
  });
});

describe("selectReusableLayerBlobs", () => {
  it("omits only the shared ChainID prefix on overlay2 and keeps diverged layers", () => {
    const selection = selectReusableLayerBlobs({
      source: { configDigest: CFG, layers: [D0, D1, D3, D2] },
      target: {
        driver: "overlay2",
        tools: new Set<TransferTool>(["zstd", "gunzip", "python3"]),
        images: [
          {
            id: "sha256:old",
            repoTags: ["ghcr.io/techfreaque/next-vibe-app:latest"],
            layers: [D0, D1, D4, D2],
          },
        ],
        contentBlobs: undefined,
      },
      excludeRef: "ghcr.io/techfreaque/next-vibe-app:r1206p",
    });

    // D0 and D1 share exact ChainID prefix; D2 appears after diverged D3 vs D4 so must NOT be omitted.
    expect(selection.reusableLayerCount).toBe(2);
    expect(selection.totalLayerCount).toBe(4);
    expect(selection.omittableBlobHexes).toEqual(["0".repeat(64), "1".repeat(64)]);
  });

  it("ignores target images anchored only by excludeRef (removed before docker load)", () => {
    const selection = selectReusableLayerBlobs({
      source: { configDigest: CFG, layers: [D0, D1, D2] },
      target: {
        driver: "overlay2",
        tools: new Set<TransferTool>(["gunzip"]),
        images: [
          {
            id: "sha256:incoming-only",
            repoTags: ["ghcr.io/techfreaque/next-vibe-app:r1206p"],
            layers: [D0, D1, D2],
          },
          {
            id: "sha256:prev-prod",
            repoTags: ["ghcr.io/techfreaque/next-vibe-app:rollback"],
            layers: [D0],
          },
        ],
        contentBlobs: undefined,
      },
      excludeRef: "ghcr.io/techfreaque/next-vibe-app:r1206p",
    });

    expect(selection.omittableBlobHexes).toEqual(["0".repeat(64)]);
    expect(selection.reusableLayerCount).toBe(1);
  });

  it("never omits a DiffID that repeats after a diverged layer or equals the config digest", () => {
    const selection = selectReusableLayerBlobs({
      source: { configDigest: D0, layers: [D0, D1, D3, D1] },
      target: {
        driver: "overlay2",
        tools: new Set<TransferTool>(["gunzip"]),
        images: [
          {
            id: "sha256:prev",
            repoTags: ["ghcr.io/techfreaque/next-vibe-app:latest"],
            layers: [D0, D1, D2],
          },
        ],
        contentBlobs: undefined,
      },
    });

    // D0 collides with configDigest, D1 repeats at index 3 with a non-reusable ChainID.
    expect(selection.omittableBlobHexes).toEqual([]);
    expect(selection.reusableLayerCount).toBe(0);
  });

  it("requires verified containerd content-store blobs on overlayfs (S2)", () => {
    const targetWithoutCtr = {
      driver: "overlayfs",
      tools: new Set<TransferTool>(["gunzip", "zstd", "python3"]),
      images: [
        {
          id: "sha256:s2prev",
          repoTags: ["ghcr.io/techfreaque/next-vibe-app:unbottled"],
          layers: [D0, D1, D2],
        },
      ],
      contentBlobs: undefined,
    };

    expect(
      selectReusableLayerBlobs({
        source: { configDigest: CFG, layers: [D0, D1, D3] },
        target: targetWithoutCtr,
      }).omittableBlobHexes,
    ).toEqual([]);

    // When ctr verifies D0 is in the content store (but D1 is missing), only D0 is omitted.
    const verified = selectReusableLayerBlobs({
      source: { configDigest: CFG, layers: [D0, D1, D3] },
      target: {
        ...targetWithoutCtr,
        contentBlobs: new Set<string>([D0]),
      },
    });
    expect(verified.omittableBlobHexes).toEqual(["0".repeat(64)]);
    expect(verified.reusableLayerCount).toBe(1);
  });
});

describe("probe parsers", () => {
  it("parses overlayfs probe output including tools, images and ctr blobs", () => {
    const stdout = [
      "DRIVER:overlayfs",
      "TOOLS:zstd pigz gunzip python3 ",
      `IMAGE:sha256:712ad3|ghcr.io/techfreaque/next-vibe-app:unbottled,ghcr.io/techfreaque/next-vibe-app:r1206o|${D0},${D1}`,
      "CTR_OK:1",
      `BLOB:${D0}`,
      `BLOB:${D1}`,
      "BLOB:not-a-digest",
    ].join("\n");

    const parsed = parseRemoteTransferProbe(stdout);
    expect(parsed.driver).toBe("overlayfs");
    expect([...parsed.tools].toSorted()).toEqual([
      "gunzip",
      "pigz",
      "python3",
      "zstd",
    ]);
    expect(parsed.images).toEqual([
      {
        id: "sha256:712ad3",
        repoTags: [
          "ghcr.io/techfreaque/next-vibe-app:unbottled",
          "ghcr.io/techfreaque/next-vibe-app:r1206o",
        ],
        layers: [D0, D1],
      },
    ]);
    expect(parsed.contentBlobs?.has(D0)).toBe(true);
    expect(parsed.contentBlobs?.has(D1)).toBe(true);
    expect(parsed.contentBlobs?.size).toBe(2);
    expect(buildRemoteTransferProbeCmd()).toContain("ctr -n moby content ls -q");
  });

  it("parses sender inspect output and standalone source inspect", () => {
    const sender = parseSenderInspect(
      `TOOLS:pigz python3\nSOURCE:${CFG}|${D0},${D1}\n`,
    );
    expect(sender.tools.has("pigz")).toBe(true);
    expect(sender.tools.has("python3")).toBe(true);
    expect(sender.source).toEqual({ configDigest: CFG, layers: [D0, D1] });
    expect(buildSenderInspectCmd("app:sha")).toContain("SOURCE:{{.Id}}");

    expect(parseSourceImageInspect(`${CFG}|${D0},${D1}\n`)).toEqual({
      configDigest: CFG,
      layers: [D0, D1],
    });
    expect(parseSourceImageInspect("")).toBeUndefined();
  });
});

describe("compression & pipeline builders", () => {
  it("prefers zstd when both ends support it, and forces gzip-compatible pigz/gzip on S1->S2 relay", () => {
    const allTools = new Set<TransferTool>(["zstd", "pigz", "gunzip", "python3"]);
    expect(
      chooseCompression({
        senderTools: allTools,
        receiverTools: allTools,
        forceGzipOnly: false,
      }),
    ).toEqual({
      codec: "zstd",
      compressCmd: "zstd -T4 -3 -c",
      decompressCmd: "zstd -dc",
    });

    expect(
      chooseCompression({
        senderTools: allTools,
        receiverTools: allTools,
        forceGzipOnly: true,
      }),
    ).toEqual({
      codec: "pigz",
      compressCmd: "pigz -1 -c",
      decompressCmd: "gunzip",
    });

    expect(
      chooseCompression({
        senderTools: new Set<TransferTool>(["gunzip"]),
        receiverTools: new Set<TransferTool>(["gunzip"]),
        forceGzipOnly: true,
      }),
    ).toEqual({
      codec: "gzip",
      compressCmd: "gzip -1",
      decompressCmd: "gunzip",
    });
  });

  it("builds primary and secondary load commands without touching :latest on S2", () => {
    const primary = buildPrimaryLoadCmd({
      shaRef: "ghcr.io/techfreaque/next-vibe-app:r1206p",
      refs: [
        "ghcr.io/techfreaque/next-vibe-app:r1206p",
        "ghcr.io/techfreaque/next-vibe-app:d6c324f",
        "ghcr.io/techfreaque/next-vibe-app:latest",
      ],
      decompressCmd: "zstd -dc",
    });
    expect(primary).toContain("zstd -dc | docker load");
    expect(primary).toContain(":rollback");
    expect(primary).toContain(":latest");

    const secondary = buildSecondaryLoadCmd({
      shaRef: "ghcr.io/techfreaque/next-vibe-app:r1206p",
      decompressCmd: "zstd -dc",
    });
    expect(secondary).toContain("zstd -dc | docker load");
    expect(secondary).not.toContain(":latest");
    expect(secondary).not.toContain(":rollback");
  });

  it("builds a public SSH relay pipeline compatible with S2's restricted gunzip|docker load key", () => {
    const hex = "0".repeat(64);
    const relay = buildSecondaryRelayCmd({
      shaRef: "ghcr.io/techfreaque/next-vibe-app:r1206p",
      relayAddr: "179.198.214.41",
      omittableBlobHexes: [hex],
      senderTools: new Set<TransferTool>(["pigz", "python3", "zstd"]),
    });

    expect(relay.deltaActive).toBe(true);
    expect(relay.compression.codec).toBe("pigz");
    expect(relay.cmd).toContain("set -o pipefail;");
    expect(relay.cmd).toContain("python3 -c ");
    expect(relay.cmd).toContain(hex);
    expect(relay.cmd).toContain("| pigz -1 -c |");
    expect(relay.cmd).toContain("ssh -T -i /root/.ssh/ha-image-relay");
    expect(relay.cmd).toContain("'root@179.198.214.41'");
    expect(relay.cmd).not.toContain("10.88.0.");

    // Full fallback omits python3 filter cleanly.
    const fullProducer = buildSaveProducerPipeline({
      shaRef: "ghcr.io/techfreaque/next-vibe-app:r1206p",
      omittableBlobHexes: [],
      senderHasPython3: true,
      compressCmd: "zstd -T4 -3 -c",
    });
    expect(fullProducer).toBe(
      "docker save 'ghcr.io/techfreaque/next-vibe-app:r1206p' | zstd -T4 -3 -c",
    );
  });
});

describe("TAR_FILTER_PYTHON_SCRIPT streaming tar filter", () => {
  it("omits only specified shared layer blobs while preserving OCI/Docker metadata and changed layers verbatim", () => {
    const sharedHex = "a".repeat(64);
    const changedHex = "b".repeat(64);
    const configHex = "c".repeat(64);

    // Run a self-contained Python harness that synthesizes an OCI/Docker tar
    // archive (2 MiB shared layer + 4 KiB changed layer + metadata), pipes it
    // through TAR_FILTER_PYTHON_SCRIPT, and verifies exact member preservation
    // and wire-size reduction.
    const harness = `
import io, json, os, subprocess, sys, tarfile

filter_script = sys.argv[1]
shared_hex = sys.argv[2]
changed_hex = sys.argv[3]
config_hex = sys.argv[4]

shared_payload = os.urandom(2 * 1024 * 1024)
changed_payload = b"changed-layer-content-" * 200
config_payload = json.dumps({"rootfs": {"type": "layers", "diff_ids": [f"sha256:{shared_hex}", f"sha256:{changed_hex}"]}}).encode()
manifest_payload = json.dumps([{"Config": f"blobs/sha256/{config_hex}", "RepoTags": ["app:v2"], "Layers": [f"blobs/sha256/{shared_hex}", f"blobs/sha256/{changed_hex}"]}]).encode()
index_payload = json.dumps({"schemaVersion": 2, "manifests": []}).encode()
layout_payload = b'{"imageLayoutVersion":"1.0.0"}'

src_buf = io.BytesIO()
with tarfile.open(fileobj=src_buf, mode="w:", format=tarfile.PAX_FORMAT) as tf:
  for d in ("blobs", "blobs/sha256"):
    ti = tarfile.TarInfo(d)
    ti.type = tarfile.DIRTYPE
    ti.mode = 0o755
    tf.addfile(ti)
  entries = [
    ("oci-layout", layout_payload),
    ("index.json", index_payload),
    ("manifest.json", manifest_payload),
    (f"blobs/sha256/{config_hex}", config_payload),
    (f"blobs/sha256/{shared_hex}", shared_payload),
    (f"blobs/sha256/{changed_hex}", changed_payload),
  ]
  for name, data in entries:
    ti = tarfile.TarInfo(name)
    ti.size = len(data)
    tf.addfile(ti, io.BytesIO(data))

raw_tar = src_buf.getvalue()
proc = subprocess.run(
  ["python3", "-c", filter_script, shared_hex],
  input=raw_tar,
  capture_output=True,
  check=True,
)
out_tar = proc.stdout

members = {}
dirs = []
with tarfile.open(fileobj=io.BytesIO(out_tar), mode="r:") as tf:
  for m in tf.getmembers():
    if m.isdir():
      dirs.append(m.name)
    elif m.isfile():
      members[m.name] = tf.extractfile(m).read()

assert f"blobs/sha256/{shared_hex}" not in members, "shared layer was not omitted"
assert members[f"blobs/sha256/{changed_hex}"] == changed_payload
assert members[f"blobs/sha256/{config_hex}"] == config_payload
assert members["manifest.json"] == manifest_payload
assert members["index.json"] == index_payload
assert members["oci-layout"] == layout_payload
assert "blobs" in dirs and "blobs/sha256" in dirs
assert len(out_tar) < len(raw_tar) * 0.05, f"expected >95% savings, got {len(out_tar)} vs {len(raw_tar)}"
print(json.dumps({"rawBytes": len(raw_tar), "deltaBytes": len(out_tar)}))
`;

    const res = spawnSync(
      "python3",
      ["-c", harness, TAR_FILTER_PYTHON_SCRIPT, sharedHex, changedHex, configHex],
      { encoding: "utf-8", timeout: 10_000 },
    );
    expect(res.stderr).toBe("");
    expect(res.status).toBe(0);
    expect(res.stdout).toContain("deltaBytes");
  });
});
