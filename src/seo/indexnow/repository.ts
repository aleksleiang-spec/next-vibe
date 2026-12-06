import "server-only";

/**
 * IndexNow submitter: diffs the live sitemap URL set against the fingerprints
 * stored after previous pings and streams new or changed URLs in small
 * incremental batches (prioritizing dated blog posts, skills and changelog
 * ahead of bulk compare pages). Idempotent; submits on production only.
 */
import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import type { EndpointLogger } from "next-vibe/logger/types";
import { RunningTaskRegistry } from "next-vibe/tasks/watchdog/registry";

import { listSitemapUrls } from "@/_pages/_root/sitemap.xml/build-sitemap";
import { loadSitemapInputs } from "@/_pages/_root/sitemap.xml/sitemap-source";
import { warmModelFacts } from "@/_pages/models/_shared/model-facts";
import { configScopedTranslation } from "@/env/i18n";

import {
  INDEXNOW_MAX_URLS_PER_REQUEST,
  INDEXNOW_STREAM_BATCH_DELAY_MS,
  INDEXNOW_STREAM_BATCH_SIZE,
  INDEXNOW_STREAM_MAX_URLS_PER_TICK,
  INDEXNOW_URL_SLICE,
} from "./constants";
import type {
  IndexNowPostRequestOutput,
  IndexNowPostResponseOutput,
} from "./definition";
import {
  chunk,
  fingerprintUrls,
  pendingUrls,
  prioritizePendingUrls,
  withContentRevisions,
} from "./diff";
import { IndexNowStatus } from "./enum";
import type { IndexNowT } from "./i18n";
import { checkIndexNowKey, indexNowKeyUrl } from "./key-check";
import {
  type IndexNowBatchResult,
  isIndexNowProductionInstance,
  readSubmittedFingerprints,
  submitIndexNowUrls,
  writeSubmittedFingerprints,
} from "./notify";

function pause(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function observeSitemapPhase<T>(
  phase: string,
  run: () => T | Promise<T>,
): Promise<T> {
  const end = RunningTaskRegistry.beginPhase(`indexnow:${phase}`);
  try {
    return await run();
  } finally {
    end();
  }
}

export class IndexNowRepository {
  static async run(
    data: IndexNowPostRequestOutput,
    logger: EndpointLogger,
    t: IndexNowT,
  ): Promise<ResponseType<IndexNowPostResponseOutput>> {
    try {
      const { t: configT } = configScopedTranslation.scopedT("en-GLOBAL");
      const baseUrl = configT("websiteUrl").replace(/\/+$/, "");
      const host = new URL(baseUrl).host;

      const { availability, skillPages } = await observeSitemapPhase(
        "read-inputs",
        () => loadSitemapInputs(logger),
      );
      await warmModelFacts(availability);
      const rawUrls = await observeSitemapPhase("list-urls", () =>
        listSitemapUrls(availability, skillPages, baseUrl),
      );
      await pause(0);
      const urls = await observeSitemapPhase("content-revisions", () =>
        withContentRevisions(rawUrls),
      );
      // Hashing every sitemap URL in one go stalled the event loop (~380 ms
      // on prod); fingerprintUrls yields between slices.
      const fingerprints = await observeSitemapPhase("fingerprint-urls", () =>
        fingerprintUrls(urls, INDEXNOW_URL_SLICE),
      );
      const current = new Set(fingerprints);
      const previous = await readSubmittedFingerprints();
      await pause(0);
      const pending = await observeSitemapPhase("prioritize-urls", () =>
        prioritizePendingUrls(
          pendingUrls(urls, previous, data.force, fingerprints),
        ),
      );

      const base = {
        host,
        totalUrls: urls.length,
        pendingUrls: pending.length,
      };

      if (pending.length === 0) {
        logger.debug("IndexNow: sitemap unchanged, nothing to submit", base);
        return success({
          ...base,
          status: IndexNowStatus.UNCHANGED,
          submittedUrls: 0,
          requests: 0,
        });
      }

      if (data.dryRun || !isIndexNowProductionInstance()) {
        const status = data.dryRun
          ? IndexNowStatus.DRY_RUN
          : IndexNowStatus.NOT_PRODUCTION;
        logger.info("IndexNow: pending URLs not submitted", {
          ...base,
          status,
        });
        return success({ ...base, status, submittedUrls: 0, requests: 0 });
      }

      // The search engines verify the key file first and reject everything
      // when it redirects or is missing: check it ourselves before sending.
      const keyCheck = await checkIndexNowKey(baseUrl);
      if (!keyCheck.ok) {
        logger.error("IndexNow: key file unreachable, submission skipped", {
          ...base,
          keyUrl: keyCheck.keyUrl,
          httpStatus: keyCheck.status,
          location: keyCheck.location,
          finalUrl: keyCheck.finalUrl,
          contentType: keyCheck.contentType,
          body: keyCheck.body,
        });
        return fail({
          message: t("post.errors.keyUnreachable.description"),
          errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        });
      }

      // Keep only fingerprints still in the sitemap, so the row stays small.
      const submitted = new Set(
        [...previous].filter((fingerprint) => current.has(fingerprint)),
      );
      // Routine scheduled runs stream in small batches with a per-tick cap so
      // Bing sees streaming updates rather than giant periodic dumps.
      const toSubmit = data.force
        ? pending
        : pending.slice(0, INDEXNOW_STREAM_MAX_URLS_PER_TICK);
      const batchSize = data.force
        ? INDEXNOW_MAX_URLS_PER_REQUEST
        : INDEXNOW_STREAM_BATCH_SIZE;
      const batches = chunk(toSubmit, batchSize);

      let submittedUrls = 0;
      let requests = 0;
      let failure: IndexNowBatchResult | null = null;

      for (let index = 0; index < batches.length; index++) {
        const batch = batches[index];
        if (!batch) {
          continue;
        }
        if (index > 0 && !data.force) {
          await pause(INDEXNOW_STREAM_BATCH_DELAY_MS);
        }
        requests++;
        const result = await submitIndexNowUrls(host, baseUrl, batch);
        if (!result.ok) {
          failure = result;
          break;
        }
        submittedUrls += batch.length;
        for (const fingerprint of await fingerprintUrls(
          batch,
          INDEXNOW_URL_SLICE,
        )) {
          submitted.add(fingerprint);
        }
        logger.info("IndexNow: streaming batch accepted", {
          host,
          urls: batch.length,
          status: result.status,
        });
      }

      await writeSubmittedFingerprints(submitted);

      if (failure) {
        // The key file passed the preflight above, so a 403
        // "SiteVerificationNotCompleted" means the engine has not finished
        // verifying the (newly reachable) key yet, not that the key is wrong
        // (prod 2026-11-25 10:02, right after the key file stopped 307ing).
        const rejectionCode =
          /"errorCode"\s*:\s*"([A-Za-z]{1,64})"/.exec(failure.body)?.[1] ??
          null;
        logger.error("IndexNow: submission rejected", {
          ...base,
          submittedUrls,
          httpStatus: failure.status,
          response: failure.body,
          transportFailure: failure.transportFailure,
          batchSize: batches[requests - 1]?.length,
          rejectionCode,
          keyReachable: true,
          keyUrl: indexNowKeyUrl(baseUrl),
          verificationPending: rejectionCode === "SiteVerificationNotCompleted",
        });
        return fail({
          message: failure.transportFailure
            ? t("post.errors.network.description")
            : t("post.errors.server.description"),
          errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        });
      }

      logger.info("IndexNow: streamed sitemap URLs", {
        ...base,
        submittedUrls,
        remainingUrls: Math.max(0, pending.length - submittedUrls),
        requests,
      });
      return success({
        ...base,
        status: IndexNowStatus.SUBMITTED,
        submittedUrls,
        requests,
      });
    } catch (error) {
      logger.error("IndexNow: run failed", parseError(error));
      return fail({
        message: t("post.errors.server.description"),
        errorType: ErrorResponseTypes.INTERNAL_ERROR,
      });
    }
  }
}
