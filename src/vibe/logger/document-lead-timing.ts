export const DOCUMENT_LEAD_TIMING_METRIC = "vibe-document-lead";
export const DOCUMENT_LEAD_HEADER = "x-vibe-document-lead";
export const TELEMETRY_PROXY_COOKIE_HEADER = "x-vibe-telemetry-proxy-cookie";

const visitorTelemetryEndpoints = [
  "analytics/web-vitals",
  "vibe/logger/error-monitor/client-log",
  "leads/tracking",
] as const;

export function getVisitorTelemetryEndpoint(
  method: string,
  pathname: string,
): (typeof visitorTelemetryEndpoints)[number] | null {
  if (method !== "POST") {
    return null;
  }
  const route = pathname.split("/").filter(Boolean).slice(2).join("/");
  return (
    visitorTelemetryEndpoints.find((endpoint) => endpoint === route) ?? null
  );
}

export function readTelemetryProxyCookieState(
  value: string | null,
): "absent" | "removed" | "forwarded-lead" | "forwarded-without-lead" | null {
  return value === "absent" ||
    value === "removed" ||
    value === "forwarded-lead" ||
    value === "forwarded-without-lead"
    ? value
    : null;
}

const documentLeadStates = [
  "cookie-set",
  "cookie-present",
  "degraded",
  "no-cookie",
] as const;

/** A reported document observation, never evidence of request identity. */
export function readDocumentLeadState(
  value: string | null | undefined,
): (typeof documentLeadStates)[number] | null {
  return documentLeadStates.find((state) => state === value) ?? null;
}
