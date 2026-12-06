/**
 * WebSocket Channel Authorization
 *
 * Channel-level access control for WS subscriptions.
 * Called at both upgrade time (channel query param) and subscribe-message time.
 *
 * Auth model:
 *   user/{userId}/ws-*       — user-scoped endpoint channels; only the matching
 *                              user (also how a reverse-ws connector, authed as
 *                              the peer user, joins the bridge endpoint's channel)
 *   ws-* endpoint channels   — rebuilt from the client's structured descriptor
 *                              (anti-spoof), role check via permissionsRegistry,
 *                              then the route's resolveChannel decides admission
 */

import {
  AUTH_TOKEN_COOKIE_NAME,
  CSRF_TOKEN_COOKIE_NAME,
  LEAD_ID_COOKIE_NAME,
} from "@/env/constants";

import {
  type CountryLanguage,
  defaultLocale,
} from "../../core/i18n/core/config";
import type { EndpointAccessDenial } from "../../core/permissions/types";
import type { JwtPayloadType } from "../../identity/auth/types";
import { UserPermissionRole } from "../../identity/roles/enum";
import { createEndpointLogger } from "../../logger/server";
import type { EndpointLogger } from "../../logger/types";
import { buildWsChannel } from "../core/channel";
import type { WsChannelDescriptor } from "../core/types";
import type { WsChannelEntry } from "./ws-channel-registry";

// ─── Endpoint registry lookup ─────────────────────────────────────────────────
// Endpoint channels are authorized from the client's structured descriptor, not
// by parsing the channel string. We index registry entries by endpointPath+method
// so a descriptor maps straight to its entry (and its resolveChannel).

interface IndexedChannelEntry {
  /** "path/segments|METHOD" key for descriptor lookup. */
  key: string;
  entry: WsChannelEntry;
}

let endpointChannelCache: IndexedChannelEntry[] | null = null;

function descriptorKey(
  endpointPath: readonly string[],
  method: string,
): string {
  return `${endpointPath.join("/")}|${method}`;
}

async function getEndpointChannels(): Promise<IndexedChannelEntry[]> {
  if (endpointChannelCache) {
    return endpointChannelCache;
  }
  const { getWsEndpoints } = await import("./ws-channel-registry");
  const wsEndpoints = await getWsEndpoints();
  endpointChannelCache = wsEndpoints.map((entry) => ({
    key: descriptorKey(entry.endpoint.path, entry.endpoint.method),
    entry,
  }));
  return endpointChannelCache;
}

// ─── Cookie auth ──────────────────────────────────────────────────────────────

/** Host comparisons are diagnostic only. They never participate in admission. */
export function describeWsUpgradeOrigin(
  headers: Headers,
  requestUrl: URL,
  publicAppUrl: string,
): {
  originRelation: string;
  originHostMatchesUpgradeHost: boolean | null;
} {
  const origin = headers.get("origin");
  const parsed = origin === null ? null : URL.parse(origin);
  if (
    !parsed ||
    (parsed.protocol !== "https:" && parsed.protocol !== "http:")
  ) {
    return {
      originRelation:
        origin === null
          ? "absent"
          : origin === "null"
            ? "opaque"
            : "invalid-or-non-web",
      originHostMatchesUpgradeHost: null,
    };
  }
  // Reverse proxies may rewrite the upstream host. Compare to the ingress
  // host when it is available, including any non-default port.
  const host =
    headers.get("x-forwarded-host")?.split(",")[0]?.trim() ||
    headers.get("host") ||
    requestUrl.host;
  const upgradeUrl = URL.parse(`${parsed.protocol}//${host}`);
  const publicUrl = URL.parse(publicAppUrl);
  return {
    originRelation: !publicUrl
      ? "public-origin-unavailable"
      : parsed.origin === publicUrl.origin
        ? "public-app"
        : "other-web-origin",
    originHostMatchesUpgradeHost: upgradeUrl
      ? parsed.host === upgradeUrl.host
      : null,
  };
}

/** Parse a single cookie value from a Cookie header string */
function parseCookieValue(
  cookieHeader: string,
  name: string,
): string | undefined {
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`));
  return match?.[1];
}

function credentialState(
  value: string | null | undefined,
): "absent" | "empty" | "present" {
  return value === null || value === undefined
    ? "absent"
    : value === ""
      ? "empty"
      : "present";
}

/** Mirror the authentication parser and record only credential presence. */
export function describeWsUpgradeCredentials(
  cookieHeader: string,
  query: URLSearchParams,
): {
  leadCookieState: "absent" | "empty" | "present";
  leadQueryState: "absent" | "empty" | "present";
  sessionCookieState: "absent" | "empty" | "present";
  csrfCookieState: "absent" | "empty" | "present";
} {
  return {
    leadCookieState: credentialState(
      parseCookieValue(cookieHeader, LEAD_ID_COOKIE_NAME),
    ),
    leadQueryState: credentialState(query.get("leadId")),
    sessionCookieState: credentialState(
      parseCookieValue(cookieHeader, AUTH_TOKEN_COOKIE_NAME),
    ),
    csrfCookieState: credentialState(
      parseCookieValue(cookieHeader, CSRF_TOKEN_COOKIE_NAME),
    ),
  };
}

/**
 * Verify JWT and extract userId + leadId from the connection request.
 *
 * Sources (checked in order):
 *   1. httpOnly cookies (browser clients)
 *   2. URL query params ?token=...&leadId=... (server-to-server, e.g. self-hosted relay)
 */
export async function authenticateWsRequest(
  req: Request,
  logger: EndpointLogger,
): Promise<{
  user: JwtPayloadType;
  source:
    | "browser-session"
    | "cookie-jwt"
    | "query-token"
    | "guest"
    | "rejected-cookie"
    | "rejected-query";
} | null> {
  const cookieHeader = req.headers.get("cookie") ?? "";
  const url = new URL(req.url);

  const cookieToken = parseCookieValue(cookieHeader, AUTH_TOKEN_COOKIE_NAME);
  const token = cookieToken ?? url.searchParams.get("token") ?? null;
  const leadId =
    parseCookieValue(cookieHeader, LEAD_ID_COOKIE_NAME) ||
    url.searchParams.get("leadId") ||
    null;

  if (!leadId) {
    return null;
  }

  if (token) {
    try {
      const { validateWsSession, verifyWsJwt } =
        await import("../../identity/auth/ws-auth");
      const result = await verifyWsJwt(token, logger, defaultLocale);

      if (result.success && (result.data.isPublic || !cookieToken)) {
        return {
          user: result.data,
          source: cookieToken ? "cookie-jwt" : "query-token",
        };
      }
      if (result.success) {
        // Browser cookie: the page treats a JWT whose session row is gone
        // (logout elsewhere, deleted or suspended account) as a guest, so the
        // socket must too. Otherwise the tab renders as guest and asks for
        // user/{leadId}/… while the socket claims the user id, and every
        // subscribe is denied ("client-guest-socket-user"; 2026-11-16/17 two
        // deleted accounts kept a valid JWT cookie for a day).
        const session = await validateWsSession(
          token,
          result.data.id,
          defaultLocale,
          logger,
        );
        if (session) {
          return { user: session, source: "browser-session" };
        }
        logger.debug("[WS] Cookie JWT has no live session - socket is public", {
          userId: result.data.id,
        });
      } else if (!cookieToken) {
        // Server-to-server connector token rejected: it will fall back to a
        // guest socket whose user/{id} subscriptions all get denied. Say why.
        logger.warn("[WS] Query token rejected - connecting as guest", {
          connectorInstanceId:
            url.searchParams.get("connectorInstanceId") ?? undefined,
          reason: result.message,
        });
      }
    } catch {
      logger.debug("[WS] JWT verification failed during upgrade");
    }
  }

  // Public (unauthenticated) connection
  return {
    user: {
      isPublic: true,
      leadId,
      roles: [UserPermissionRole.PUBLIC],
    },
    source: cookieToken
      ? "rejected-cookie"
      : token
        ? "rejected-query"
        : "guest",
  };
}

// ─── Denial diagnostics ───────────────────────────────────────────────────────

/**
 * Diagnostic fields for a denied subscribe. For `user/{uid}/…` channels it
 * tells WHY the prefix did not match: a tab that still holds the guest identity
 * after a login (in this or another tab) asks for `user/{leadId}/…` while its
 * reconnected socket carries the logged-in cookie (`identityMismatch:
 * "client-guest-socket-user"`); that tab then receives no user-channel events
 * until it reloads. `"socket-guest-other-uid"` = a guest socket asked for a uid
 * that is not its lead (logout elsewhere, expired session, rotated lead
 * cookie). `"foreign"` = a logged-in socket asked for an unrelated uid.
 *
 * `requestedUidIsLinkedLead`: the requested uid is an older lead of the socket
 * user (user_lead_links). The JWT only carries the CURRENT lead cookie, so a
 * guest tab left open across a signup (lead rotated on signup) asks for a lead
 * the socket no longer names; without the link check that read as "foreign"
 * (2026-11-15, lead 04de8f9b of user f6e5cfb8).
 */
export function describeSubscribeIdentity(
  user: JwtPayloadType,
  channel: string,
  requestedUidIsLinkedLead = false,
): {
  requestedUid?: string;
  socketUid?: string;
  identityMismatch?:
    | "client-guest-socket-user"
    | "socket-guest-other-uid"
    | "foreign";
} {
  const socketUid = user.isPublic ? user.leadId : user.id;
  const match = /^user\/([^/]+)\//.exec(channel);
  if (!match) {
    // Endpoint (resource) channel: the socket identity still tells a guest
    // socket left over from a signup (private folder denied) from a stranger.
    return { socketUid };
  }
  const requestedUid = match[1];
  if (
    !user.isPublic &&
    (requestedUid === user.leadId || requestedUidIsLinkedLead)
  ) {
    return {
      requestedUid,
      socketUid,
      identityMismatch: "client-guest-socket-user",
    };
  }
  return {
    requestedUid,
    socketUid,
    identityMismatch: user.isPublic ? "socket-guest-other-uid" : "foreign",
  };
}

/**
 * Denial-path only: is `channel`'s `user/{uid}/` an older lead of the
 * logged-in socket user? One indexed lookup per denied subscribe.
 */
export async function isRequestedUidLinkedLead(
  user: JwtPayloadType,
  channel: string,
): Promise<boolean> {
  if (user.isPublic) {
    return false;
  }
  const requestedUid = /^user\/([^/]+)\//.exec(channel)?.[1];
  if (!requestedUid || requestedUid === user.leadId) {
    return false;
  }
  try {
    const [{ db }, { userLeadLinks }, { and, eq }] = await Promise.all([
      import("../../database"),
      import("../../identity/lead/db"),
      import("drizzle-orm"),
    ]);
    const [row] = await db
      .select({ id: userLeadLinks.id })
      .from(userLeadLinks)
      .where(
        and(
          eq(userLeadLinks.userId, user.id),
          eq(userLeadLinks.leadId, requestedUid),
        ),
      )
      .limit(1);
    return row !== undefined;
  } catch {
    // Not a uuid / DB hiccup: the denial still logs, just unclassified.
    return false;
  }
}

/**
 * Denial-path only, for "socket-guest-other-uid": compare the socket's guest
 * lead with the lead the page rendered. Prod 11-26: 22 denials came from one
 * IP that minted 38 bot-classified leads with rotating user agents, while
 * the page kept rendering a lead from another IP. These fields name that
 * pattern in the row (no IP or user agent is logged, only whether they
 * match). Two primary-key reads, denial path only.
 */
export async function describeGuestLeadMismatch(
  socketLeadId: string,
  channel: string,
): Promise<{
  socketLeadDeviceType?: string | null;
  requestedLeadDeviceType?: string | null;
  requestedLeadFound?: boolean;
  requestedLeadAgeMin?: number;
  leadsShareIp?: boolean;
  leadsShareUserAgent?: boolean;
}> {
  const requestedUid = /^user\/([^/]+)\//.exec(channel)?.[1];
  if (!requestedUid || requestedUid === socketLeadId) {
    return {};
  }
  try {
    const [{ db }, { leads }, { inArray }] = await Promise.all([
      import("../../database"),
      import("../../identity/lead/db"),
      import("drizzle-orm"),
    ]);
    const rows = await db
      .select({
        id: leads.id,
        deviceType: leads.deviceType,
        ipAddress: leads.ipAddress,
        userAgent: leads.userAgent,
        createdAt: leads.createdAt,
      })
      .from(leads)
      .where(inArray(leads.id, [socketLeadId, requestedUid]));
    const socketLead = rows.find((row) => row.id === socketLeadId);
    const requestedLead = rows.find((row) => row.id === requestedUid);
    return {
      socketLeadDeviceType: socketLead?.deviceType ?? null,
      requestedLeadDeviceType: requestedLead?.deviceType ?? null,
      requestedLeadFound: requestedLead !== undefined,
      requestedLeadAgeMin: requestedLead
        ? Math.round((Date.now() - requestedLead.createdAt.getTime()) / 60_000)
        : undefined,
      leadsShareIp:
        socketLead && requestedLead
          ? socketLead.ipAddress !== null &&
            socketLead.ipAddress === requestedLead.ipAddress
          : undefined,
      leadsShareUserAgent:
        socketLead && requestedLead
          ? socketLead.userAgent !== null &&
            socketLead.userAgent === requestedLead.userAgent
          : undefined,
    };
  } catch {
    // Not a uuid / DB hiccup: the denial still logs without the lead facts.
    return {};
  }
}

// ─── Channel authorization ────────────────────────────────────────────────────

type WsChannelAccess =
  | { allowed: true }
  | {
      allowed: false;
      reason:
        | "identity-mismatch"
        | "channel-format"
        | "descriptor-missing"
        | "resolver-missing"
        | "resource-denied";
    }
  | {
      allowed: false;
      reason: "endpoint-missing";
      registryMatch: "method-mismatch" | "route-parameter" | "unregistered";
    }
  | {
      allowed: false;
      reason: "descriptor-mismatch";
      canonical: string;
      channelKeyMismatch: "endpoint" | "path-params" | "request-data";
    }
  | {
      allowed: false;
      reason: "endpoint-permission";
      permission: EndpointAccessDenial;
    };

/**
 * Authorize a channel subscription request.
 *
 * Rules:
 *   user/{userId}/ws-*       → only the owner (incl. a reverse-ws connector authed
 *                              as the peer user, for the bridge transport event)
 *   ws-* endpoint channels   → role check + resolveChannel; the route resolver
 *                              decides the channel from the structured descriptor
 *                              and we admit ONLY if it matches the one requested
 *   anything else            → denied
 */
export async function authorizeWsChannel(
  user: JwtPayloadType,
  channel: string,
  descriptor: WsChannelDescriptor | undefined,
  logger: EndpointLogger,
  locale: CountryLanguage,
  requestId?: string,
): Promise<WsChannelAccess> {
  const userId = user.isPublic ? user.leadId : user.id;

  if (channel.startsWith("user/")) {
    // User-scoped endpoint channels: `user/{uid}/ws-…`. Identity is the
    // boundary — only the owner may join their own prefix. Everything the
    // emitter delivers under that prefix is the owner's own data by
    // construction, so no per-endpoint resolver runs here. (A reverse-ws
    // connector authenticates as the peer-account user and joins the bridge
    // endpoint's user-scoped channel exactly this way.)
    return channel.startsWith(`user/${userId}/`)
      ? { allowed: true }
      : { allowed: false, reason: "identity-mismatch" };
  }

  if (!channel.startsWith("ws-")) {
    return { allowed: false, reason: "channel-format" };
  }

  // Endpoint channel — MUST carry a structured descriptor. We never parse params
  // back out of the channel string; the descriptor is the source of truth and
  // the channel is re-derived from it server-side (anti-spoof).
  if (!descriptor) {
    return { allowed: false, reason: "descriptor-missing" };
  }

  const endpointChannels = await getEndpointChannels();
  const key = descriptorKey(descriptor.endpointPath, descriptor.method);
  const match = endpointChannels.find((c) => c.key === key);
  if (!match) {
    const samePath = endpointChannels.some(
      ({ entry }) =>
        descriptorKey(entry.endpoint.path, descriptor.method) === key,
    );
    const similarPath = endpointChannels.some(({ entry }) => {
      const { path, method } = entry.endpoint;
      return (
        method === descriptor.method &&
        path.length === descriptor.endpointPath.length &&
        path.every(
          (segment, index) =>
            segment === descriptor.endpointPath[index] ||
            /^\[\w+\]$/.test(segment),
        )
      );
    });
    return {
      allowed: false,
      reason: "endpoint-missing",
      registryMatch: samePath
        ? "method-mismatch"
        : similarPath
          ? "route-parameter"
          : "unregistered",
    };
  }
  const { entry } = match;

  // Re-derive the canonical channel server-side from the descriptor. A client
  // that lies about the channel string is caught here: if the rebuilt channel
  // doesn't equal what they asked to join, deny.
  const canonical = buildWsChannel(
    entry.endpoint,
    descriptor.urlPathParams,
    descriptor.requestData,
    logger,
  );
  if (canonical !== channel) {
    const base = buildWsChannel(entry.endpoint, {}, undefined, logger);
    const pathKey = buildWsChannel(
      entry.endpoint,
      descriptor.urlPathParams,
      undefined,
      logger,
    );
    const hasKey = (keyPart: string): boolean =>
      channel === keyPart || channel.startsWith(`${keyPart}-`);
    return {
      allowed: false,
      reason: "descriptor-mismatch",
      canonical,
      channelKeyMismatch: !hasKey(base)
        ? "endpoint"
        : !hasKey(pathKey)
          ? "path-params"
          : "request-data",
    };
  }

  const { permissionsRegistry } =
    await import("../../core/permissions/registry");
  const { Platform } = await import("../../platforms/platforms");
  const roleResult = permissionsRegistry.validateEndpointAccess(
    entry.endpoint,
    user,
    Platform.NEXT_PAGE,
  );
  if (!roleResult.allowed) {
    return {
      allowed: false,
      reason: "endpoint-permission",
      permission: roleResult.denial,
    };
  }

  // FAIL-CLOSED: every registered channel carries a resolveChannel (the generator
  // wires lazyResolveChannel for each, which itself denies when the route declares
  // none). Absent here means a malformed registry — deny.
  if (!entry.resolveChannel) {
    logger.error(
      "[WS] Channel subscription denied — registry entry has no resolveChannel",
      { channel },
    );
    return { allowed: false, reason: "resolver-missing" };
  }

  // Run the route resolver with the SUBSCRIBER's identity. The decision both
  // authorizes the subscription AND names where the events ride:
  //   kind "deny"     → the subscriber may not see this resource; reject.
  //   kind "user"     → owner/private: events ride the subscriber's OWN user/{id}
  //                     channel (which they subscribe to separately and which is
  //                     identity-authorized). The path channel they asked for is
  //                     theirs and carries nothing extra — admit (harmless; the
  //                     canonical rebuild above already proved it's their own
  //                     resource key, so they cannot join another user's channel).
  //   kind "resource" → public/shared: events ride this canonical path channel;
  //                     admit. The emitter delivers here for every viewer.
  const decision = await entry.resolveChannel({
    user,
    urlPathParams: descriptor.urlPathParams,
    requestData: descriptor.requestData,
    logger: requestId
      ? createEndpointLogger(logger.isDebugEnabled, locale, { requestId })
      : logger,
    locale,
  });
  return decision.kind === "deny"
    ? { allowed: false, reason: "resource-denied" }
    : { allowed: true };
}
