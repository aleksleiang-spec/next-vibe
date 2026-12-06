import { coreClientEnv } from "next-vibe/core/env-client";
import { isHermesDev, isPreviewMode } from "next-vibe/env/detect";
import { Environment } from "next-vibe/env/env-util";

export { REQUEST_ID_HEADER_NAME } from "next-vibe/logger/with-log-context";

export const GITHUB_REPO_URL = "https://github.com/techfreaque/next-vibe"; // eslint-disable-line i18next/no-literal-string
/** Year unbottled.ai launched (shared across about-us, llms.txt and JSON-LD). */
export const FOUNDED_YEAR = 2025;

/**
 * Canonical list of platforms that every next-vibe endpoint automatically becomes.
 * Add a new entry here when a new platform is supported - all platform counts across
 * the app derive from this array's length via PLATFORM_COUNT.
 */
export const ENDPOINT_PLATFORMS = [
  "webApi",
  "reactUi",
  "cli",
  "aiTool",
  "mcpServer",
  "reactNative",
  "cron",
  "websocket",
  "electron",
  "adminPanel",
  "vibeFrame",
  "remoteSkill",
  "vibeBoard",
] as const;

export type EndpointPlatformKey = (typeof ENDPOINT_PLATFORMS)[number];

/** Derived count - use this instead of the magic number 13. */
export const PLATFORM_COUNT = ENDPOINT_PLATFORMS.length;

export const LOCALE_COOKIE_NAME = "locale";

/**
 * Returns a port suffix string like "_3001" in non-production when
 * NEXT_PUBLIC_APP_URL has a non-standard port, otherwise "".
 * Used to scope cookies so different local projects on different ports
 * don't clobber each other's sessions.
 *
 * In production NODE_ENV the suffix is always empty - production servers
 * don't expose a port in the public URL.
 *
 * Port 80 and 443 map to the standard HTTP/HTTPS defaults and need no suffix.
 * Any other port (3000, 3001, 3002 …) gets a suffix so cookie names are unique
 * per running instance, even when port-collision detection bumps a project to
 * an unexpected port.
 */
function getPortSuffix(): string {
  // No suffix in production or preview mode. In preview (vibe start/build/rebuild)
  // the Bun proxy doesn't have NODE_ENV=production but must use the same empty
  // suffix as the Next.js child (which does). isPreviewMode detects this via argv.
  // Hermes DEV (`vibe --hermes dev`) is NOT a prod server: its Vite app worker
  // (no --hermes in argv, NODE_ENV=development) sets the port-suffixed cookies,
  // so the WS proxy in the CLI process must read those same names. Dropping the
  // suffix there made the proxy auth every browser socket as a public lead and
  // silently deny its user/{id}/ws-* subscriptions (no live updates on :3002).
  if (
    coreClientEnv.NODE_ENV === Environment.PRODUCTION ||
    (isPreviewMode && !isHermesDev)
  ) {
    return "";
  }
  try {
    const url = coreClientEnv.NEXT_PUBLIC_APP_URL;
    if (url) {
      const parsed = new URL(url);
      const port = parsed.port;
      // Explicit non-standard port → isolate with a suffix
      if (port && port !== "80" && port !== "443") {
        return `_${port}`;
      }
      // No explicit port but hostname is localhost → default HTTP port 80
      // which means no real port isolation is possible; return empty suffix.
    }
  } catch {
    // ignore - fall through to no suffix
  }
  return "";
}

const PORT_SUFFIX = getPortSuffix();

export const LEAD_ID_COOKIE_NAME = `lead_id${PORT_SUFFIX}`;

export const AUTH_TOKEN_COOKIE_MAX_AGE_DAYS = 36500; // 100 years - sessions never expire
export const AUTH_TOKEN_COOKIE_MAX_AGE_SECONDS =
  60 * 60 * 24 * AUTH_TOKEN_COOKIE_MAX_AGE_DAYS;
/**
 * Auth token cookie name - port-scoped in non-production to prevent
 * different local instances from clobbering each other's sessions.
 * In production there's only one port so no suffix is needed.
 */
export const AUTH_TOKEN_COOKIE_NAME = `token${PORT_SUFFIX}`;
export const RESET_TOKEN_EXPIRY = 4; // hours

/**
 * CSRF double-submit cookie name - port-scoped like the auth cookies so
 * two projects running on different ports don't mix up CSRF tokens.
 * Non-HttpOnly so JS can read and echo it as the X-CSRF-Token header.
 * The server validates header === cookie to confirm the request originated
 * from the same origin (cross-origin pages cannot read cookies).
 */
export const CSRF_TOKEN_COOKIE_NAME = `csrf_token${PORT_SUFFIX}`;
export const CSRF_TOKEN_HEADER_NAME = "x-csrf-token";
/** Set on a 403 CSRF rejection (value = reason) so the client can retry once. */
export const CSRF_REJECTED_HEADER_NAME = "x-csrf-rejected";
/** Links a retry to the original rejection via the same request id. */
export const CSRF_RETRY_HEADER_NAME = "x-csrf-retry";
/** Lead tracking diagnostic (0/1). It has no role in CSRF validation. */
export const CSRF_COOKIE_READABLE_HEADER_NAME = "x-vibe-csrf-cookie-readable";

/**
 * Separator used in the Bearer token to embed leadId alongside the JWT.
 * Format: "Authorization: Bearer <jwtToken>####<leadId>"
 * For public (unauthenticated) callers: "Bearer ####<leadId>"
 * This lets cross-origin clients pass both values in a single header
 * without relying on cookies.
 */
export const BEARER_LEAD_ID_SEPARATOR = "####";
