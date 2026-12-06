import type { NextRequest } from "next-vibe/ui/lib/request";

import {
  AUTH_TOKEN_COOKIE_NAME,
  BEARER_LEAD_ID_SEPARATOR,
  LEAD_ID_COOKIE_NAME,
} from "@/env/constants";

import { coreEnv } from "../core/env";
import type { CountryLanguage } from "../core/i18n/core/config";
import type { VerifiedCrawlerId } from "../identity/middleware/lead-id/verified-crawler";
import { serverSystemEnv } from "../platforms/web/env";
import { userAgentFamily } from "./client-context";
import { hashHttpRefusalGroup } from "./fingerprint-identity";
import {
  forwardedHttpClientIp,
  readProxyCallerAddress,
} from "./http-client-address";
import { PAGE_BUILD_HEADER_NAME, readPageBuildId } from "./page-build-header";
import type { EndpointLogger, LoggerMetadata } from "./types";

const ID = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
const SESSION_JWT = /^[\w-]+\.[\w-]+\.[\w-]+$/;
const SERVER_GROUP = Symbol.for("next-vibe.logger.http-refusal-group");

type CallerOrigin = "app" | "extension" | "other-web" | "opaque" | "other" | null;

type CallerIdentity = { userId: string | null; leadId: string | null };
export type HttpCaller = CallerIdentity & {
  ip: string | null;
  ipSource: "ha-edge" | "proxy-peer" | "unavailable" | "forwarded";
  presentedLeadId: string | null;
  userAgentFamily: string;
  cookieHeaderPresent: boolean;
  sessionCookiePresent: boolean;
  leadCookiePresent: boolean;
  authorizationPresent: boolean;
  reportedPageBuildId: string | null;
  requestContext?: {
    origin: CallerOrigin;
    referer: CallerOrigin;
    fetchSite: string | null;
    fetchMode: string | null;
    fetchDestination: string | null;
    edgeClientHint: boolean;
    electronUserAgent: boolean;
  };
};
export type HttpRefusalLog = {
  [SERVER_GROUP]: string;
  httpRefusalGroup: string;
  httpRefusalClass: string;
  httpCaller: HttpCaller;
};

function loggableId(value: string | undefined | null): string | null {
  return value && ID.test(value) ? value.toLowerCase() : null;
}

function classifyCallerOrigin(
  value: string | null,
  appOrigin: string | undefined,
): CallerOrigin {
  if (value === null) {
    return null;
  }
  if (value === "null") {
    return "opaque";
  }
  const parsed = URL.parse(value);
  if (parsed?.protocol === "http:" || parsed?.protocol === "https:") {
    return parsed.origin === appOrigin ? "app" : "other-web";
  }
  if (
    parsed?.protocol === "chrome-extension:" ||
    parsed?.protocol === "moz-extension:" ||
    parsed?.protocol === "safari-web-extension:"
  ) {
    return "extension";
  }
  return "other";
}

export function describeHttpCaller(
  request: NextRequest,
  identity?: CallerIdentity,
): HttpCaller {
  const leadCookie = request.cookies.get(LEAD_ID_COOKIE_NAME)?.value;
  const address: Pick<HttpCaller, "ip" | "ipSource"> =
    serverSystemEnv.HA_DB_ADMISSION && !serverSystemEnv.VIBE_DISABLE_PROXY
      ? readProxyCallerAddress(request.headers)
      : { ip: forwardedHttpClientIp(request.headers), ipSource: "forwarded" };
  const headers = request.headers;
  const userAgent = headers.get("user-agent");
  const appOrigin = URL.parse(coreEnv.NEXT_PUBLIC_APP_URL)?.origin;
  const fetchSite = headers.get("sec-fetch-site");
  const fetchMode = headers.get("sec-fetch-mode");
  const fetchDestination = headers.get("sec-fetch-dest");
  return {
    ip: address.ip,
    ipSource: address.ipSource,
    userId: loggableId(identity?.userId),
    leadId: loggableId(identity?.leadId),
    // A cookie alone is an assertion, even if its format is valid.
    presentedLeadId: loggableId(leadCookie),
    userAgentFamily: userAgentFamily(userAgent),
    cookieHeaderPresent: headers.has("cookie"),
    sessionCookiePresent: request.cookies.has(AUTH_TOKEN_COOKIE_NAME),
    leadCookiePresent: request.cookies.has(LEAD_ID_COOKIE_NAME),
    authorizationPresent: headers.has("authorization"),
    reportedPageBuildId: readPageBuildId(headers.get(PAGE_BUILD_HEADER_NAME)),
    // These are client-supplied hints. Keep only fixed categories and never
    // use them to grant access or to change the refusal fingerprint.
    requestContext: {
      origin: classifyCallerOrigin(headers.get("origin"), appOrigin),
      referer: classifyCallerOrigin(headers.get("referer"), appOrigin),
      fetchSite:
        ["same-origin", "same-site", "cross-site", "none"].find(
          (site) => site === fetchSite,
        ) ?? null,
      fetchMode:
        ["cors", "navigate", "no-cors", "same-origin", "websocket"].find(
          (mode) => mode === fetchMode,
        ) ?? null,
      fetchDestination:
        ["empty", "document", "iframe", "image", "script", "worker"].find(
          (destination) => destination === fetchDestination,
        ) ?? null,
      edgeClientHint: /"Microsoft Edge"/.test(headers.get("sec-ch-ua") ?? ""),
      electronUserAgent: /\bElectron\//.test(userAgent ?? ""),
    },
  };
}

/** Early refusals happen before route auth. Verify a session without any DB or cookie writes. */
export async function verifyHttpCallerSession(
  request: NextRequest,
  logger: EndpointLogger,
  locale: CountryLanguage,
): Promise<CallerIdentity | undefined> {
  const authorization = request.headers.get("authorization");
  const token = authorization?.startsWith("Bearer ")
    ? authorization.slice(7).split(BEARER_LEAD_ID_SEPARATOR, 1)[0]
    : request.cookies.get(AUTH_TOKEN_COOKIE_NAME)?.value;
  if (!token || token.length > 4096 || !SESSION_JWT.test(token)) {
    return undefined;
  }
  const auth = await import("../identity/auth/repository").catch(
    () => undefined,
  );
  if (!auth) {
    return undefined;
  }
  const verified = await auth.AuthRepository.verifyJwt(token, logger, locale);
  return verified.success
    ? { userId: verified.data.id, leadId: verified.data.leadId }
    : undefined;
}

export function httpRefusalMetadata(
  refusalClass: string,
  caller: HttpCaller,
  cohort?: "source-ip" | { verifiedTelemetryCrawler: VerifiedCrawlerId | null },
  /**
   * Stable request shape (route, reason, client family). When given it
   * replaces the caller in the group, so one refusal class on one route is one
   * row however many callers hit it. The caller stays in the stored sample.
   */
  shape?: readonly (string | number | boolean | null)[],
): HttpRefusalLog {
  const callerKey =
    cohort === "source-ip"
      ? ["ip", caller.ip]
      : cohort
        ? ["bot-telemetry", cohort.verifiedTelemetryCrawler]
        : shape !== undefined
          ? ["shape", ...shape]
          : caller.userId
            ? ["user", caller.userId]
            : caller.leadId
              ? ["lead", caller.leadId]
              : caller.ip
                ? ["ip", caller.ip]
                : ["unattributed", caller.userAgentFamily];
  const group = hashHttpRefusalGroup(refusalClass, callerKey);
  return {
    [SERVER_GROUP]: group,
    httpRefusalGroup: group,
    httpRefusalClass: refusalClass,
    httpCaller: caller,
  };
}

/** Client-log reports may supply arbitrary metadata. Only use server groups. */
export function httpRefusalFingerprint(
  metadata: readonly LoggerMetadata[],
): string | undefined {
  for (const entry of metadata) {
    if (entry && typeof entry === "object" && SERVER_GROUP in entry) {
      const key = entry[SERVER_GROUP];
      if (typeof key === "string") {
        return key;
      }
    }
  }
  return undefined;
}
