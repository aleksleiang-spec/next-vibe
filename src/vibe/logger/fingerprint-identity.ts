import { createHash } from "node:crypto";

import type { ErrorLogLevel, LoggerMetadata } from "./types";

export type FingerprintField = string | number | boolean | null;

export function fingerprintField(value: LoggerMetadata): FingerprintField {
  return typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean"
    ? value
    : null;
}

export function fingerprintFields(
  metadata: readonly LoggerMetadata[],
): ReadonlyMap<string, LoggerMetadata> {
  return new Map(
    metadata.flatMap((entry): [string, LoggerMetadata][] =>
      entry !== null &&
      typeof entry === "object" &&
      !Array.isArray(entry) &&
      !(entry instanceof Error) &&
      !(entry instanceof Date)
        ? Object.entries(entry)
        : [],
    ),
  );
}

export function normalizeEndpointTemplate(
  endpoint: FingerprintField,
): string | null {
  if (typeof endpoint !== "string") {
    return null;
  }
  return (
    endpoint
      .split(/[?#]/, 1)[0]
      ?.replace(/^\/?(?:api\/)?[a-z]{2}-[A-Z]{2,6}\//, "")
      .replace(/^\//, "")
      .split("/")
      .map((part) =>
        /^(?:\[{1,2}(?:\.\.\.)?[\w-]+\]{1,2}|:[\w-]+|[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}|[0-9A-HJKMNP-TV-Z]{26}|\d+)$/i.test(
          part,
        )
          ? ":param"
          : part,
      )
      .join("/") ?? null
  );
}

export function hashHttpRefusalGroup(
  refusalClass: string,
  callerKey: readonly FingerprintField[],
): string {
  return createHash("sha256")
    .update(JSON.stringify(["http-refusal", refusalClass, callerKey]))
    .digest("base64url")
    .slice(0, 16);
}

/**
 * Mapped stacks supply the source file and function. An anonymous minified
 * chunk cannot establish either, even when its line and column are available.
 */
function sourceLocation(stack: string | null): readonly string[] | undefined {
  for (const line of stack?.split("\n") ?? []) {
    const frame =
      /^\s*at (?:async )?([\w.$<>[\]-]+) \((.*)\)\s*$/.exec(line) ??
      /^([\w.$<>[\]-]+)@(.*)$/.exec(line);
    const name = frame?.[1];
    const file = frame?.[2];
    const source =
      /(?:^|\/)src\/([^?#:]+\.[cm]?[jt]sx?)(?:\?[^:]*)?:\d+:\d+$/.exec(
        file ?? "",
      )?.[1];
    if (name && name !== "<anonymous>" && source) {
      return [source, name];
    }
  }
  return undefined;
}

/** Use the logger's original message before concatenating the exception text. */
export function fingerprintFromSource(
  level: ErrorLogLevel,
  errorType: string | null,
  message: string,
  stack: string | null,
  metadata: readonly LoggerMetadata[],
): string | undefined {
  const location = sourceLocation(stack);
  if (!location) {
    return undefined;
  }
  const fields = fingerprintFields(metadata);
  const field = (key: string): FingerprintField =>
    fingerprintField(fields.get(key));
  const endpoint = normalizeEndpointTemplate(
    field("endpointPath") ?? field("endpoint"),
  );
  const causes = fields.get("errorCauses");
  const firstCause: LoggerMetadata = Array.isArray(causes) ? causes[0] : null;
  const nativeCode =
    firstCause && typeof firstCause === "object" && "code" in firstCause
      ? (field("nativeErrorCode") ?? fingerprintField(firstCause.code))
      : field("nativeErrorCode");
  return createHash("sha256")
    .update(
      JSON.stringify([
        "source",
        level,
        message,
        errorType,
        location,
        endpoint,
        field("method"),
        field("errorKey"),
        field("causeKey"),
        field("errorCode") ?? field("status"),
        nativeCode,
      ]),
    )
    .digest("base64url")
    .slice(0, 16);
}
