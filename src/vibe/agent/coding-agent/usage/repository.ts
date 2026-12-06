import "server-only";

import { spawn } from "node:child_process";
import { readFile as readTextFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";

import {
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";

import { resolveAgyBinary } from "../providers/antigravity/run";
import { spawnCodexAppServer } from "../providers/codex/process";
import type { JsonObject } from "../providers/codex/protocol";
import { JsonRpcClient } from "../providers/codex/rpc";
import { readQuotaSnapshot, saveQuotaSnapshot } from "../runtime/journal";
import { stateDir } from "../runtime/paths";
import { AgentError } from "../types";
import type { UsageRequest, UsageResponse } from "./definition";
import { QuotaProvider } from "./schema";
import {
  asIso,
  codexAccountSchema,
  FIVE_HOUR_MINUTES,
  normalizeWindow,
  parseAgyUsage,
  parseCodexAccount,
  parseSnapshot,
  readCodexRollouts,
  snapshotTime,
  WEEKLY_MINUTES,
} from "./snapshots";

async function readFile(
  file: string,
): Promise<ReturnType<typeof parseSnapshot>> {
  try {
    return parseSnapshot(await readTextFile(file, "utf8"));
  } catch {
    return undefined;
  }
}

type Snapshot = NonNullable<ReturnType<typeof parseSnapshot>>;

function newest(
  ...snapshots: Array<Snapshot | undefined>
): Snapshot | undefined {
  return snapshots.reduce<Snapshot | undefined>(
    (latest, item) =>
      item && (!latest || snapshotTime(item) > snapshotTime(latest))
        ? item
        : latest,
    undefined,
  );
}

function cachedQuota(key: string): Snapshot | undefined {
  try {
    const raw = readQuotaSnapshot(stateDir(), key);
    return raw ? parseSnapshot(raw) : undefined;
  } catch {
    return undefined;
  }
}

function cacheQuota(key: string, snapshot: Snapshot): void {
  try {
    saveQuotaSnapshot(
      stateDir(),
      key,
      snapshotTime(snapshot),
      JSON.stringify(snapshot),
    );
  } catch {
    // The current read is still usable if the local cache cannot be written.
  }
}

async function liveCodexQuota(
  signal: AbortSignal,
): Promise<Snapshot | undefined> {
  if (signal.aborted) {
    return undefined;
  }
  const transport = spawnCodexAppServer(undefined);
  if (transport instanceof AgentError) {
    return undefined;
  }
  const rpc = new JsonRpcClient(transport, {
    onNotification: (): void => undefined,
    onRequest: (): Promise<JsonObject> =>
      Promise.reject(new Error("Unsupported account request.")),
  });
  const stop = (): void => {
    void rpc.close();
  };
  signal.addEventListener("abort", stop, { once: true });
  try {
    await rpc.request("initialize", {
      clientInfo: {
        name: "vibe-coding-agent-usage",
        title: null,
        version: "1.0.0",
      },
    });
    rpc.notify("initialized");
    const account = await rpc.requestAs(
      "account/rateLimits/read",
      {},
      codexAccountSchema,
    );
    return parseCodexAccount(account, Date.now() / 1000);
  } catch {
    return undefined;
  } finally {
    signal.removeEventListener("abort", stop);
    await rpc.close();
  }
}

async function liveAgyQuota(
  bin: string,
  signal: AbortSignal,
): Promise<Snapshot | undefined> {
  if (signal.aborted) {
    return undefined;
  }
  return new Promise((resolve) => {
    const child = spawn(
      bin,
      [
        "--print",
        "/usage",
        "--output-format",
        "json",
        "--settings",
        '{"disableSlashCommands":false}',
      ],
      {
        stdio: ["ignore", "pipe", "ignore"],
        signal,
        timeout: 30_000,
        killSignal: "SIGKILL",
      },
    );
    const output: Buffer[] = [];
    child.stdout.on("data", (chunk: Buffer) => output.push(chunk));
    child.on("error", () => resolve(undefined));
    child.on("close", (code) => {
      resolve(
        code === 0
          ? parseAgyUsage(
              Buffer.concat(output).toString("utf8"),
              Date.now() / 1000,
            )
          : undefined,
      );
    });
  });
}

async function codexUsage(
  refresh: boolean,
  signal: AbortSignal,
): Promise<ReturnType<typeof parseSnapshot>> {
  const home = homedir();
  const codexHome = process.env.CODEX_HOME || join(home, ".codex");
  const file =
    process.env.CODEX_USAGE_LIMITS_FILE ||
    join(home, ".claude", "codex-usage-limits.json");
  const [rollout, legacyCache, live] = await Promise.all([
    readCodexRollouts(codexHome).catch(() => undefined),
    readFile(file),
    refresh ? liveCodexQuota(signal).catch(() => undefined) : undefined,
  ]);
  const cached = cachedQuota(QuotaProvider.CODEX);
  const snapshot = newest(live, rollout, cached, legacyCache);
  if (snapshot && snapshot !== cached) {
    cacheQuota(QuotaProvider.CODEX, snapshot);
  }
  return snapshot;
}

async function agyUsage(
  refresh: boolean,
  signal: AbortSignal,
): Promise<Snapshot | undefined> {
  const file =
    process.env.AGY_USAGE_LIMITS_FILE ||
    join(homedir(), ".claude", "agy-usage-limits.json");
  const cached = newest(cachedQuota("antigravity"), await readFile(file));
  if (!refresh && cached?.windows && Object.keys(cached.windows).length) {
    return cached;
  }
  const binary = resolveAgyBinary();
  if (typeof binary !== "string") {
    return cached;
  }
  const live = await liveAgyQuota(binary, signal).catch(() => undefined);
  if (live) {
    cacheQuota("antigravity", live);
  }
  return live ?? cached;
}

export function recommendProvider(
  providers: UsageResponse["providers"],
  now: number,
): UsageResponse["recommend"] {
  let recommend: UsageResponse["recommend"] = null;
  let mostLeft = -1;
  for (const { provider, weekly } of providers) {
    if (
      weekly &&
      (!weekly.resetsAt || Date.parse(weekly.resetsAt) > now * 1000)
    ) {
      const left = 100 - weekly.usedPercent;
      if (left > mostLeft) {
        mostLeft = left;
        recommend = provider;
      }
    }
  }
  return recommend;
}

/** Where each provider's windows live inside its saved snapshot. */
const WINDOW_KEYS: Record<
  (typeof QuotaProvider)[keyof typeof QuotaProvider],
  { weekly: string; fiveHour: string }
> = {
  [QuotaProvider.CLAUDE_CODE]: { weekly: "seven_day", fiveHour: "five_hour" },
  [QuotaProvider.CODEX]: { weekly: "seven_day", fiveHour: "five_hour" },
  [QuotaProvider.ANTIGRAVITY_GOOGLE]: {
    weekly: "gemini-weekly",
    fiveHour: "gemini-5h",
  },
  [QuotaProvider.ANTIGRAVITY_CLAUDE]: {
    weekly: "3p-weekly",
    fiveHour: "3p-5h",
  },
};

function providerEntry(
  provider: (typeof QuotaProvider)[keyof typeof QuotaProvider],
  snapshot: Snapshot | undefined,
  now: number,
): UsageResponse["providers"][number] {
  const keys = WINDOW_KEYS[provider];
  // Claude Code and Codex save `rate_limits`, agy saves `windows`.
  const windows = snapshot?.rate_limits ?? snapshot?.windows;
  return {
    provider,
    capturedAt: asIso(snapshotTime(snapshot)),
    weekly: normalizeWindow(windows?.[keys.weekly], WEEKLY_MINUTES, now),
    fiveHour: normalizeWindow(windows?.[keys.fiveHour], FIVE_HOUR_MINUTES, now),
  };
}

function claudeUsage(): Promise<Snapshot | undefined> {
  return readFile(join(homedir(), ".claude", "usage-limits.json"));
}

/**
 * One provider's quota windows from saved snapshots only: never spawns a CLI
 * (the native agent provider checks this before every turn).
 */
export async function readSavedQuota(
  provider: (typeof QuotaProvider)[keyof typeof QuotaProvider],
): Promise<UsageResponse["providers"][number]> {
  const snapshot =
    provider === QuotaProvider.CLAUDE_CODE
      ? await claudeUsage()
      : provider === QuotaProvider.CODEX
        ? await codexUsage(false, new AbortController().signal)
        : newest(
            cachedQuota("antigravity"),
            await readFile(
              process.env.AGY_USAGE_LIMITS_FILE ||
                join(homedir(), ".claude", "agy-usage-limits.json"),
            ),
          );
  return providerEntry(provider, snapshot, Date.now() / 1000);
}

export async function getCodingAgentUsage(
  data: UsageRequest,
  signal: AbortSignal,
): Promise<ResponseType<UsageResponse>> {
  const [claude, codex, agy] = await Promise.all([
    claudeUsage(),
    codexUsage(data.refresh ?? false, signal),
    agyUsage(data.refresh ?? false, signal),
  ]);
  const now = Date.now() / 1000;
  const providers: UsageResponse["providers"] = [
    providerEntry(QuotaProvider.CLAUDE_CODE, claude, now),
    providerEntry(QuotaProvider.CODEX, codex, now),
    providerEntry(QuotaProvider.ANTIGRAVITY_GOOGLE, agy, now),
    providerEntry(QuotaProvider.ANTIGRAVITY_CLAUDE, agy, now),
  ];
  return success({ providers, recommend: recommendProvider(providers, now) });
}
