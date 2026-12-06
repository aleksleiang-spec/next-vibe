import "server-only";

import type { Experimental_DownloadFunction } from "ai";
import type { ToolExecutionContext } from "next-vibe/core/execution-context";
import { MAX_UPLOAD_BYTES } from "next-vibe/core/route/body-limit";
import { fetchPublicUrl } from "next-vibe/core/utils/ssrf-guard";
import type { EndpointLogger } from "next-vibe/logger/types";

import { createFixtureFetch } from "../ai-stream/testing/fetch-cache";
import { describeOwnMediaPath } from "./remote-media-reference";

export type FixtureDownloadEvidence = {
  disposition:
    | "provider-url"
    | "request"
    | "response"
    | "policy-refusal"
    | "http-failure"
    | "transport-failure"
    | "empty"
    | "too-large"
    | "downloaded";
  status?: number;
  mimeType?: string;
  byteLength?: number;
  transportStage?: "headers" | "body";
  callerAborted?: boolean;
  redirectHops?: number;
  terminalOwnPathKind?: ReturnType<typeof describeOwnMediaPath>["ownPathKind"];
  policyReason?: string;
  container?: "iso-bmff" | "ebml" | "empty" | "unrecognized";
};

function reportedMediaType(value: string | undefined): string | undefined {
  const mimeType = value?.split(";", 1)[0]?.trim().toLowerCase();
  if (!mimeType) {
    return undefined;
  }
  switch (mimeType) {
    case "image/avif":
    case "image/gif":
    case "image/jpeg":
    case "image/png":
    case "image/webp":
    case "video/mp4":
    case "video/webm":
    case "video/quicktime":
    case "video/mpeg":
    case "video/x-matroska":
    case "application/octet-stream":
    case "application/json":
    case "text/html":
    case "text/plain":
      return mimeType;
    default:
      return "other";
  }
}

function mediaContainer(
  data: Uint8Array,
): FixtureDownloadEvidence["container"] {
  if (data.byteLength === 0) {
    return "empty";
  }
  const header = Buffer.from(
    data.buffer,
    data.byteOffset,
    Math.min(8, data.byteLength),
  );
  if (header.length === 8 && header.toString("latin1", 4, 8) === "ftyp") {
    return "iso-bmff";
  }
  if (header.toString("hex", 0, 4) === "1a45dfa3") {
    return "ebml";
  }
  return "unrecognized";
}

async function readBoundedBody(
  response: Response,
  maxBytes: number,
): Promise<
  { tooLarge: true; byteLength: number } | { tooLarge: false; data: Uint8Array }
> {
  const reader = response.body?.getReader();
  if (!reader) {
    return { tooLarge: false, data: new Uint8Array(0) };
  }
  const chunks: Uint8Array[] = [];
  let byteLength = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) {
        break;
      }
      byteLength += value.byteLength;
      if (byteLength > maxBytes) {
        await reader.cancel().catch(() => undefined);
        return { tooLarge: true, byteLength };
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const merged = new Uint8Array(byteLength);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return { tooLarge: false, data: merged };
}

/**
 * AI SDK `experimental_download` bound to the fixture chain.
 *
 * When a prompt carries a media URL the model can't take by reference
 * (e.g. video/mp4 on OpenRouter, an image URL without an extension), the AI
 * SDK downloads it itself with the GLOBAL fetch — a live external call that
 * escapes record/replay. Routing the download through createFixtureFetch keeps
 * it on the same scope/ordinal chain as the model call, and through
 * fetchPublicUrl so untrusted /v1 URLs cannot reach local files or internal
 * hosts. URLs the model accepts natively are passed through untouched (null =
 * keep the URL).
 */
export function createFixtureDownload(
  toolExecutionContext: ToolExecutionContext,
  logger: EndpointLogger,
  observe?: (evidence: FixtureDownloadEvidence) => void,
): Experimental_DownloadFunction {
  const fetchImpl = createFixtureFetch(toolExecutionContext, logger);
  return async (requests) => {
    const results: Array<{
      data: Uint8Array;
      mediaType: string | undefined;
    } | null> = [];
    // Sequential: fixture ordinals replay by position.
    for (const { url, isUrlSupportedByModel } of requests) {
      if (isUrlSupportedByModel) {
        observe?.({ disposition: "provider-url" });
        results.push(null);
        continue;
      }
      observe?.({ disposition: "request" });
      const response = await fetchPublicUrl(url.href, fetchImpl, {
        signal: toolExecutionContext.abortSignal,
      });
      if (!response) {
        observe?.({ disposition: "policy-refusal" });
        results.push(null);
        continue;
      }
      const mediaType = response.headers.get("content-type") ?? undefined;
      const status = response.status;
      const mimeType = observe ? reportedMediaType(mediaType) : undefined;
      if (!response.ok) {
        void response.body?.cancel().catch(() => undefined);
        // Let the model/provider report the unreachable URL itself
        observe?.({ disposition: "provider-url", status, mimeType });
        results.push(null);
        continue;
      }
      observe?.({ disposition: "response", status, mimeType });
      const bodyResult = await readBoundedBody(response, MAX_UPLOAD_BYTES);
      if (bodyResult.tooLarge) {
        observe?.({
          disposition: "too-large",
          status,
          mimeType,
          byteLength: bodyResult.byteLength,
        });
        results.push(null);
        continue;
      }
      const data = bodyResult.data;
      observe?.({
        disposition: "downloaded",
        status,
        mimeType,
        byteLength: data.byteLength,
        container: mediaContainer(data),
      });
      results.push({ data, mediaType });
    }
    return results;
  };
}

type VisionMediaDownload =
  | {
      ok: true;
      data: Uint8Array;
      mediaType?: string;
      evidence: FixtureDownloadEvidence;
    }
  | { ok: false; evidence: FixtureDownloadEvidence };

/** Load external media once through the public URL guard and fixture chain.
 * Both vision attempts receive the same bytes. Provider adapters never have
 * to resolve an unverified URL or fetch one that the guard refused. */
export async function downloadVisionMedia(
  url: URL,
  toolExecutionContext: ToolExecutionContext,
  logger: EndpointLogger,
): Promise<VisionMediaDownload> {
  const fetchImpl = createFixtureFetch(toolExecutionContext, logger);
  let transportStage: "headers" | "body" = "headers";
  try {
    let redirectHops: number | undefined;
    let policyReason: string | undefined;
    let terminalOwnPathKind: FixtureDownloadEvidence["terminalOwnPathKind"];
    const trackFetch: typeof globalThis.fetch = Object.assign(
      (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
        // The URL guard calls this only after checking each hop. A replayed
        // response has no Response.url, so take the category from its request.
        terminalOwnPathKind = describeOwnMediaPath(
          typeof input === "string" ? URL.parse(input) : null,
        ).ownPathKind;
        return fetchImpl(input, init);
      },
      { preconnect: (): void => undefined },
    );
    const response = await fetchPublicUrl(
      url.href,
      trackFetch,
      { signal: toolExecutionContext.abortSignal },
      (outcome) => {
        redirectHops = outcome.redirectHops;
        policyReason = outcome.refusal ?? undefined;
      },
    );
    if (!response) {
      return {
        ok: false,
        evidence: { disposition: "policy-refusal", redirectHops, policyReason },
      };
    }
    const mediaType = response.headers.get("content-type") ?? undefined;
    const headers = {
      status: response.status,
      mimeType: reportedMediaType(mediaType),
      redirectHops,
    };
    if (!response.ok) {
      void response.body?.cancel().catch(() => undefined);
      return {
        ok: false,
        evidence: {
          disposition: "http-failure",
          ...headers,
          terminalOwnPathKind: redirectHops ? terminalOwnPathKind : undefined,
        },
      };
    }
    transportStage = "body";
    const reader = response.body?.getReader();
    if (!reader) {
      return { ok: false, evidence: { disposition: "empty", ...headers } };
    }
    const chunks: Uint8Array[] = [];
    let byteLength = 0;
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) {
          break;
        }
        byteLength += value.byteLength;
        if (byteLength > MAX_UPLOAD_BYTES) {
          await reader.cancel().catch(() => undefined);
          return {
            ok: false,
            evidence: { disposition: "too-large", ...headers, byteLength },
          };
        }
        chunks.push(value);
      }
    } finally {
      reader.releaseLock();
    }
    if (byteLength === 0) {
      return { ok: false, evidence: { disposition: "empty", ...headers } };
    }
    const data = Buffer.concat(chunks, byteLength);
    const evidence: FixtureDownloadEvidence = {
      disposition: "downloaded",
      ...headers,
      byteLength,
      container: mediaContainer(data),
    };
    return { ok: true, data, mediaType, evidence };
  } catch {
    return {
      ok: false,
      evidence: {
        disposition: "transport-failure",
        transportStage,
        callerAborted: toolExecutionContext.abortSignal.aborted,
      },
    };
  }
}
