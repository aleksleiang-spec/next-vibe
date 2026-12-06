import "server-only";

import type { Redis } from "ioredis";
import type { NextRequest } from "next-vibe/ui/lib/request";
import { NextResponse } from "next-vibe/ui/lib/request";
import { z } from "zod";

import { REQUEST_ID_HEADER_NAME } from "@/env/constants";

import { Environment } from "../../env/env-util";
import { readProxyCallerAddress } from "../../logger/http-client-address";
import {
  type HttpCaller,
  httpRefusalMetadata,
} from "../../logger/http-refusal";
import type { EndpointLogger } from "../../logger/types";
import { serverSystemEnv } from "../../platforms/web/env";
import { V1_API_PATH_REGEX } from "../../platforms/web/middleware/utils";
import { realtimeEnv } from "../../realtime/server/env";
import { coreEnv } from "../env";
import type { CountryLanguage } from "../i18n/core/config";
import { scopedTranslation } from "../i18n/shared";
import { ErrorResponseTypes, fail } from "./response.schema";

const WINDOW_MS = 5 * 60_000;
const BLOCK_MS = 2 * 60_000;
const ROUTE_LIMIT = 16;
const MAX_SOURCES = 4096;
const MAX_PENDING_RECORDS = 128;
const BLOCKS_KEY = "vibe:http-refusal:blocks";
const REFRESH_MS = 1000;

const recordRoute = `
local time = redis.call('TIME')
local now = tonumber(time[1]) * 1000 + math.floor(tonumber(time[2]) / 1000)
local untilMs = tonumber(redis.call('ZSCORE', KEYS[1], ARGV[1]) or '0')
if untilMs > now then return now - untilMs end
local window = tonumber(ARGV[3])
redis.call('ZREMRANGEBYSCORE', KEYS[2], '-inf', now - window)
redis.call('ZADD', KEYS[2], now, ARGV[2])
redis.call('PEXPIRE', KEYS[2], window)
if redis.call('ZCARD', KEYS[2]) < tonumber(ARGV[4]) then return 0 end
local block = tonumber(ARGV[5])
redis.call('DEL', KEYS[2])
redis.call('ZREMRANGEBYSCORE', KEYS[1], '-inf', now)
redis.call('ZADD', KEYS[1], now + block, ARGV[1])
redis.call('ZREMRANGEBYRANK', KEYS[1], 0, -tonumber(ARGV[6]) - 1)
redis.call('PEXPIRE', KEYS[1], block)
return block
`;

const readBlocks = `
local time = redis.call('TIME')
local now = tonumber(time[1]) * 1000 + math.floor(tonumber(time[2]) / 1000)
return {now, redis.call('ZRANGEBYSCORE', KEYS[1], '(' .. now, '+inf', 'WITHSCORES')}
`;

interface Source {
  expiresAt: number;
  routes: Set<string>;
}
interface GuardState {
  sources: Map<string, Source>;
  blocked: Map<string, number>;
  refreshAfter: number;
  pendingRecords: number;
  redis?: Promise<Redis>;
}

declare global {
  var __vibeHttpRefusalGuard: GuardState | undefined;
}

function state(): GuardState {
  globalThis.__vibeHttpRefusalGuard ??= {
    sources: new Map(),
    blocked: new Map(),
    refreshAfter: 0,
    pendingRecords: 0,
  };
  return globalThis.__vibeHttpRefusalGuard;
}

function redisConnection(guard: GuardState): Promise<Redis> | undefined {
  const url = realtimeEnv.REDIS_URL;
  if (realtimeEnv.WS_PUBSUB_TYPE !== "redis" || !url) {
    return undefined;
  }
  guard.redis ??= import("ioredis").then(({ default: RedisClient }) => {
    const client = new RedisClient(url, {
      commandTimeout: REFRESH_MS,
      connectTimeout: REFRESH_MS,
      enableOfflineQueue: false,
      maxRetriesPerRequest: 0,
    });
    client.on("error", () => {
      // The local guard remains active during Redis disconnects.
    });
    return client;
  });
  return guard.redis;
}

function rememberBlock(guard: GuardState, ip: string, expiresAt: number): void {
  if (!guard.blocked.has(ip) && guard.blocked.size >= MAX_SOURCES) {
    const oldest = guard.blocked.keys().next().value;
    if (oldest !== undefined) {
      guard.blocked.delete(oldest);
    }
  }
  guard.blocked.set(ip, Math.max(expiresAt, guard.blocked.get(ip) ?? 0));
}

const blocksSchema = z.tuple([z.number(), z.array(z.string())]);

async function refreshBlocks(
  guard: GuardState,
  connection: Promise<Redis>,
): Promise<void> {
  try {
    const [redisNow, blocks] = blocksSchema.parse(
      await (await connection).eval(readBlocks, 1, BLOCKS_KEY),
    );
    const localNow = Date.now();
    for (let index = 0; index < blocks.length; index += 2) {
      const ip = blocks[index];
      const remaining = Number(blocks[index + 1]) - redisNow;
      if (ip && remaining > 0) {
        rememberBlock(guard, ip, localNow + remaining);
      }
    }
  } catch {
    // Admission uses the available local block leases.
  }
}

/** Leave OpenAI/Anthropic clients on their existing authenticated rate limits. */
export function refusalGuardIp(request: NextRequest): string | null {
  if (
    (!serverSystemEnv.HA_DB_ADMISSION &&
      coreEnv.NODE_ENV !== Environment.TEST) ||
    serverSystemEnv.VIBE_DISABLE_PROXY ||
    V1_API_PATH_REGEX.test(request.nextUrl.pathname)
  ) {
    return null;
  }
  const { ip, ipSource } = readProxyCallerAddress(request.headers);
  return ipSource === "ha-edge" ? ip : null;
}

export function refusalGuardRetryAfter(ip: string | null): number {
  if (!ip) {
    return 0;
  }
  const guard = state();
  const now = Date.now();
  if (now >= guard.refreshAfter) {
    guard.refreshAfter = now + REFRESH_MS;
    const connection = redisConnection(guard);
    if (connection) {
      void refreshBlocks(guard, connection);
    }
  }
  const remaining = (guard.blocked.get(ip) ?? 0) - now;
  if (remaining <= 0) {
    guard.blocked.delete(ip);
    return 0;
  }
  return Math.ceil(remaining / 1000);
}

/** Snapshot the local window before recording this refusal. */
export function refusalGuardEvidence(
  ip: string | null,
  route: string,
): { priorDistinctRoutes: number; repeatedRoute: boolean } | null {
  if (!ip || route.length > 200) {
    return null;
  }
  const source = globalThis.__vibeHttpRefusalGuard?.sources.get(ip);
  const current = source && source.expiresAt > Date.now() ? source : undefined;
  return {
    priorDistinctRoutes: current?.routes.size ?? 0,
    repeatedRoute: current?.routes.has(route) ?? false,
  };
}

async function sharedBlock(
  guard: GuardState,
  ip: string,
  route: string,
): Promise<number | null> {
  const connection = redisConnection(guard);
  if (!connection || guard.pendingRecords >= MAX_PENDING_RECORDS) {
    return null;
  }
  guard.pendingRecords++;
  try {
    return z
      .number()
      .parse(
        await (
          await connection
        ).eval(
          recordRoute,
          2,
          BLOCKS_KEY,
          `vibe:http-refusal:routes:${ip}`,
          ip,
          route,
          WINDOW_MS,
          ROUTE_LIMIT,
          BLOCK_MS,
          MAX_SOURCES,
        ),
      );
  } catch {
    return null;
  } finally {
    guard.pendingRecords--;
  }
}

export async function recordHttpRefusal(
  ip: string | null,
  route: string,
  caller: HttpCaller,
  logger: EndpointLogger,
  requestId?: string | null,
): Promise<void> {
  if (!ip || route.length > 200) {
    return;
  }
  const guard = state();
  const now = Date.now();
  if ((guard.blocked.get(ip) ?? 0) > now) {
    return;
  }
  let source = guard.sources.get(ip);
  if (!source || now >= source.expiresAt) {
    if (!source && guard.sources.size >= MAX_SOURCES) {
      const oldest = guard.sources.keys().next().value;
      if (oldest !== undefined) {
        guard.sources.delete(oldest);
      }
    }
    source = { expiresAt: now + WINDOW_MS, routes: new Set() };
    guard.sources.delete(ip);
    guard.sources.set(ip, source);
  }
  if (source.routes.has(route)) {
    return;
  }
  source.routes.add(route);
  const localBlock = source.routes.size >= ROUTE_LIMIT;
  if (localBlock) {
    guard.sources.delete(ip);
  }
  const shared = await sharedBlock(guard, ip, route);
  const lease = shared ?? (localBlock ? BLOCK_MS : 0);
  if (lease) {
    guard.sources.delete(ip);
    rememberBlock(guard, ip, Date.now() + Math.abs(lease));
  }
  if (lease > 0) {
    logger.warn("API caller temporarily rate limited after repeated refusals", {
      ...httpRefusalMetadata("refusal-rate-limit", caller, "source-ip"),
      route,
      ...(requestId ? { requestId } : {}),
      decisionScope: shared === null ? "local" : "shared",
      distinctRouteThreshold: ROUTE_LIMIT,
      windowSeconds: WINDOW_MS / 1000,
      retryAfterSeconds: BLOCK_MS / 1000,
      refusalDetail: {
        locallyObservedRoutes: source.routes.size,
        localThresholdReached: localBlock,
        sharedDecisionReceived: shared !== null,
        localWindowAgeMs: Math.max(0, now - (source.expiresAt - WINDOW_MS)),
      },
    });
  }
}

export function refusalGuardResponse(
  retryAfter: number,
  requestId: string | null,
  locale: CountryLanguage,
): NextResponse<ReturnType<typeof fail>> {
  const { t } = scopedTranslation.scopedT(locale);
  return NextResponse.json(
    fail({
      message: t("errorTypes.too_many_requests"),
      errorType: ErrorResponseTypes.TOO_MANY_REQUESTS,
    }),
    {
      status: 429,
      headers: {
        "Cache-Control": "no-store",
        "Retry-After": String(retryAfter),
        ...(requestId ? { [REQUEST_ID_HEADER_NAME]: requestId } : {}),
      },
    },
  );
}
