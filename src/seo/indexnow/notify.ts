import "server-only";

/**
 * Streaming IndexNow submission helpers.
 *
 * Uses single-URL GET pings when notifying 1 URL (per IndexNow protocol) and
 * small streaming JSON POSTs (<= INDEXNOW_STREAM_BATCH_SIZE) when an entity
 * updates across locales (e.g., publishing a community skill across 9 SEO
 * locales). Updates platform_kv fingerprints so the periodic reconciliation
 * cron skips already-streamed URLs.
 */
import { eq } from "drizzle-orm";
import { platformKv } from "next-vibe/agent/cortex/db";
import { coreEnv } from "next-vibe/core/env";
import { parseError } from "next-vibe/core/utils/parse-error";
import { db } from "next-vibe/database";
import { Environment } from "next-vibe/env/env-util";
import type { EndpointLogger } from "next-vibe/logger/types";

import type { SitemapUrl } from "@/_pages/_root/sitemap.xml/build-sitemap";
import { configScopedTranslation } from "@/env/i18n";
import { PAGE_CONTENT_REVISIONS } from "@/generated/seo/page-revisions";

import {
  INDEXNOW_ENDPOINT,
  INDEXNOW_KEY,
  INDEXNOW_KV_KEY,
  INDEXNOW_REQUEST_TIMEOUT_MS,
  INDEXNOW_STREAM_BATCH_SIZE,
} from "./constants";
import {
  chunk,
  expandPathsToSeoUrls,
  fingerprintUrl,
  parseFingerprints,
  serializeFingerprints,
} from "./diff";
import { indexNowKeyUrl } from "./key-check";

export interface IndexNowBatchResult {
  ok: boolean;
  status: number | null;
  body: string;
  transportFailure?: {
    method: "GET" | "POST";
    phase: "response-headers" | "response-body";
    errorName: string;
    nativeCode: string | null;
  };
}

export function isIndexNowProductionInstance(): boolean {
  return (
    coreEnv.NODE_ENV === Environment.PRODUCTION && !coreEnv.IS_PREVIEW_MODE
  );
}

export async function readSubmittedFingerprints(): Promise<Set<string>> {
  const [row] = await db
    .select({ value: platformKv.value })
    .from(platformKv)
    .where(eq(platformKv.key, INDEXNOW_KV_KEY))
    .limit(1);
  return parseFingerprints(row?.value ?? null);
}

export async function writeSubmittedFingerprints(
  fingerprints: Set<string>,
): Promise<void> {
  const value = serializeFingerprints(fingerprints);
  await db
    .insert(platformKv)
    .values({ key: INDEXNOW_KV_KEY, value })
    .onConflictDoUpdate({
      target: platformKv.key,
      set: { value, updatedAt: new Date() },
    });
}

/**
 * Submit 1 URL via IndexNow's single-URL GET endpoint (streaming mode) or
 * multiple URLs via JSON POST. Accepts an optional endpoint override for tests.
 */
export async function submitIndexNowUrls(
  host: string,
  baseUrl: string,
  batch: readonly SitemapUrl[],
  endpoint: string = INDEXNOW_ENDPOINT,
): Promise<IndexNowBatchResult> {
  if (batch.length === 0) {
    return { ok: true, status: 200, body: "" };
  }
  const keyLocation = indexNowKeyUrl(baseUrl);
  const method = batch.length === 1 ? "GET" : "POST";
  let phase: "response-headers" | "response-body" = "response-headers";
  let responseStatus: number | null = null;
  try {
    let response: Response;
    if (method === "GET" && batch[0]) {
      const target = new URL(endpoint);
      target.searchParams.set("url", batch[0].url);
      target.searchParams.set("key", INDEXNOW_KEY);
      target.searchParams.set("keyLocation", keyLocation);
      // oxlint-disable-next-line restricted/no-raw-fetch -- external API
      response = await fetch(target.toString(), {
        method: "GET",
        signal: AbortSignal.timeout(INDEXNOW_REQUEST_TIMEOUT_MS),
      });
    } else {
      // oxlint-disable-next-line restricted/no-raw-fetch -- external API
      response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({
          host,
          key: INDEXNOW_KEY,
          keyLocation,
          urlList: batch.map(({ url }) => url),
        }),
        signal: AbortSignal.timeout(INDEXNOW_REQUEST_TIMEOUT_MS),
      });
    }
    phase = "response-body";
    responseStatus = response.status;
    // 200 = accepted, 202 = accepted while the key file is being verified.
    const body = (await response.text()).slice(0, 500);
    return { ok: response.ok, status: response.status, body };
  } catch (error) {
    const parsed = error instanceof Error ? error : parseError(error);
    const native = parsed.cause instanceof Error ? parsed.cause : parsed;
    const nativeCode =
      "code" in native &&
      typeof native.code === "string" &&
      /^[A-Z][A-Z0-9_]{1,39}$/.test(native.code)
        ? native.code
        : null;
    return {
      ok: false,
      status: responseStatus,
      body: "",
      transportFailure: { method, phase, errorName: native.name, nativeCode },
    };
  }
}

/**
 * Fire-and-forget immediate IndexNow notification when a public page changes
 * (skill published/updated/unpublished, benchmark updated, etc.).
 * Safe no-op outside production; never throws or blocks the caller.
 */
export function notifyIndexNowPaths(
  paths: readonly string[],
  logger: EndpointLogger,
  options?: { lastmod?: string | null },
): void {
  if (!isIndexNowProductionInstance() || paths.length === 0) {
    return;
  }
  const lastmod = options?.lastmod ?? null;
  void (async (): Promise<void> => {
    try {
      const { t: configT } = configScopedTranslation.scopedT("en-GLOBAL");
      const baseUrl = configT("websiteUrl").replace(/\/+$/, "");
      const host = new URL(baseUrl).host;
      const entries = expandPathsToSeoUrls(
        baseUrl,
        paths,
        lastmod,
        PAGE_CONTENT_REVISIONS,
      );
      if (entries.length === 0) {
        return;
      }

      const accepted: SitemapUrl[] = [];
      for (const batch of chunk(entries, INDEXNOW_STREAM_BATCH_SIZE)) {
        const result = await submitIndexNowUrls(host, baseUrl, batch);
        if (!result.ok) {
          logger.warn("IndexNow: immediate ping rejected", {
            host,
            urls: batch.length,
            httpStatus: result.status,
            response: result.body,
            transportFailure: result.transportFailure,
          });
          break;
        }
        accepted.push(...batch);
      }

      if (accepted.length > 0) {
        const previous = await readSubmittedFingerprints();
        for (const entry of accepted) {
          previous.add(fingerprintUrl(entry));
        }
        await writeSubmittedFingerprints(previous);
        logger.info("IndexNow: immediate streaming ping accepted", {
          host,
          paths: paths.length,
          urls: accepted.length,
        });
      }
    } catch (error) {
      logger.warn("IndexNow: immediate streaming ping failed", {
        error: parseError(error).message,
      });
    }
  })();
}
