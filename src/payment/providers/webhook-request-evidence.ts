import { readProxyCallerAddress } from "next-vibe/logger/http-client-address";

/** Record enough of the delivery envelope to trace a rejected webhook. */
export function webhookRequestEvidence(
  headers: Headers,
  body: string,
): {
  callerAddressSource: ReturnType<typeof readProxyCallerAddress>["ipSource"];
  contentType: "json" | "absent" | "other";
  bodyShape: "empty" | "json-object" | "other";
  bodyLength: number;
  hasOrigin: boolean;
  hasBrowserFetchMetadata: boolean;
} {
  const contentType = headers.get("content-type");
  const firstCharacter = body.trimStart().at(0);
  return {
    callerAddressSource: readProxyCallerAddress(headers).ipSource,
    contentType: !contentType
      ? "absent"
      : /^application\/(?:[\w.+-]+\+)?json\s*(?:;|$)/i.test(contentType)
        ? "json"
        : "other",
    bodyShape: !firstCharacter
      ? "empty"
      : firstCharacter === "{"
        ? "json-object"
        : "other",
    bodyLength: body.length,
    hasOrigin: headers.has("origin"),
    hasBrowserFetchMetadata: headers.has("sec-fetch-site"),
  };
}
