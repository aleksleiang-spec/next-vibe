/**
 * Client Error Log Repository
 * Receives client-side error reports and persists them via the same error-persist mechanism.
 */

import "server-only";

import type { NextRequest } from "next-vibe/ui/lib/request";

import type { CountryLanguage } from "../../../core/i18n/core/config";
import type { ResponseType } from "../../../core/route/response.schema";
import { success } from "../../../core/route/response.schema";
import type { JwtPayloadType } from "../../../identity/auth/types";
import { persistErrorLog } from "../../db-persist";
import { isFileLoggingEnabled } from "../../debug";
import { isForeignErrorSource } from "../../error-source";
import { clientFileLog } from "../../file";
import {
  boundedOutcomeCount,
  isClientOperationalOutcome,
  OUTCOME_REPORT_PREFIX,
} from "../../operational-outcomes";
import { securityClientIp } from "../../security-event";
import { recordOperationalOutcome } from "../operational-outcome-counter";
import { CLIENT_LOG_OCCURRENCES_KEY } from "./constants";
import type {
  ClientLogRequestOutput,
  ClientLogResponseOutput,
} from "./definition";
import {
  CLIENT_LOG_FINGERPRINT_IGNORE_KEYS,
  FOREIGN_SOURCE_FINGERPRINT_IGNORE_KEYS,
} from "./fingerprint-keys";
import { isNetworkFailureReport, leadNetworkEvidence } from "./lead-network";

function extractTabId(
  metadata: ClientLogRequestOutput["metadata"],
): string | undefined {
  if (!metadata) {
    return undefined;
  }
  for (const m of metadata) {
    if (
      m !== null &&
      m !== undefined &&
      typeof m === "object" &&
      !Array.isArray(m) &&
      !(m instanceof Date) &&
      "tabId" in m &&
      typeof m["tabId"] === "string"
    ) {
      return m["tabId"];
    }
  }
  return undefined;
}

/** First string value of `key` across the metadata records. */
function findString(
  metadata: ClientLogRequestOutput["metadata"],
  key: string,
): string | undefined {
  for (const m of metadata ?? []) {
    if (
      m !== null &&
      typeof m === "object" &&
      !Array.isArray(m) &&
      !(m instanceof Date) &&
      key in m
    ) {
      const v = m[key];
      if (typeof v === "string" && v.length > 0) {
        return v;
      }
    }
  }
  return undefined;
}

/** Deduplicated occurrence count flushed by the client logger (default 1). */
function findOccurrences(
  metadata: ClientLogRequestOutput["metadata"],
): number | undefined {
  for (const m of metadata ?? []) {
    if (
      m !== null &&
      typeof m === "object" &&
      !Array.isArray(m) &&
      !(m instanceof Date) &&
      CLIENT_LOG_OCCURRENCES_KEY in m
    ) {
      const v = m[CLIENT_LOG_OCCURRENCES_KEY];
      if (typeof v === "number" && Number.isInteger(v) && v > 0) {
        // Bounded: a client can't inflate a row arbitrarily
        return Math.min(v, 10_000);
      }
    }
  }
  return undefined;
}

export class ClientLogRepository {
  static async log(
    data: ClientLogRequestOutput,
    locale: CountryLanguage,
    user: JwtPayloadType,
    request?: NextRequest,
  ): Promise<ResponseType<ClientLogResponseOutput>> {
    if (
      data.level === "warn" &&
      data.message.startsWith(OUTCOME_REPORT_PREFIX)
    ) {
      const outcome = data.message.slice(OUTCOME_REPORT_PREFIX.length);
      if (isClientOperationalOutcome(outcome)) {
        await recordOperationalOutcome(
          outcome,
          boundedOutcomeCount(findOccurrences(data.metadata) ?? 1),
        );
        return success({ ok: true });
      }
    }
    const message = `[client] ${data.message}`;
    // A lost request from a client that routes every call through another
    // network (rotating proxy automation) explains itself here: the browser
    // cannot see it. Pattern only, never the addresses.
    const leadNetwork =
      request && isNetworkFailureReport(data.message)
        ? await leadNetworkEvidence(
            user.leadId,
            securityClientIp(request.headers),
          )
        : null;
    // Who hit it, from the verified JWT - ids and roles only, never PII.
    const metadata = [
      ...(data.metadata ?? []),
      {
        userId: user.isPublic ? null : user.id,
        leadId: user.leadId,
        isPublic: user.isPublic,
        userRoles: (user.roles ?? []).join(","),
      },
      ...(leadNetwork ? [leadNetwork] : []),
    ];

    // DB gets locale in metadata, file does not
    persistErrorLog(data.level, message, undefined, metadata, locale, {
      occurrences: findOccurrences(data.metadata),
      // The browser's stack/class name - fills error_logs.stack_trace/error_type
      stackTrace:
        findString(data.metadata, "errorStack") ??
        findString(data.metadata, "componentStack"),
      errorType: findString(data.metadata, "errorName"),
      // Injected/extension/opaque errors group across routes (route stays
      // in metadata); everything else keeps its per-route rows.
      fingerprintIgnoreKeys: isForeignErrorSource(
        findString(data.metadata, "errorSource"),
      )
        ? FOREIGN_SOURCE_FINGERPRINT_IGNORE_KEYS
        : CLIENT_LOG_FINGERPRINT_IGNORE_KEYS,
    });

    if (isFileLoggingEnabled()) {
      const tabId = extractTabId(data.metadata);
      if (tabId) {
        const metaObj = metadata.length > 0 ? { metadata } : undefined;
        void clientFileLog(tabId, message, metaObj);
      }
    }

    return success({ ok: true });
  }
}
