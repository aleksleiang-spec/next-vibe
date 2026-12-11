/** Bun and Node do not expose the same WebSocket connection error codes. */
export function classifyHubWsFailure(detail: string): string {
  if (/failed to connect|connection refused|ECONNREFUSED/i.test(detail)) {
    return "connect-failed";
  }
  const status =
    /(?:unexpected server response:|HTTP(?:\/\d(?:\.\d)?)?\s+)\s*([1-5]\d\d)\b/i.exec(
      detail,
    )?.[1];
  if (status) {
    return `http-${status}`;
  }
  if (/non-101|upgrade failed/i.test(detail)) {
    return "upgrade-or-network-failed";
  }
  if (/ECONNRESET|socket hang up/i.test(detail)) {
    return "connection-reset";
  }
  if (/timed? out|ETIMEDOUT/i.test(detail)) {
    return "timeout";
  }
  return "unclassified";
}
