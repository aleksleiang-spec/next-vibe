import { type FetchWorkerEvidence, runFetchWorker } from "./fetch-worker";
import {
  parseScrappeyBody,
  type ScrappeyEnvelope,
  scrappeyEnvelopeSchema,
} from "./scrappey-envelope";

// Small bodies carry inexpensive status evidence. Large successful bodies
// contain the fetched HTML and can stall the request thread during JSON.parse.
const INLINE_BODY_LIMIT = 64_000;

export async function decodeScrappeyBody(
  raw: string,
  upstreamOk: boolean,
  deadline: AbortSignal,
): Promise<
  | {
      mode: "inline" | "worker";
      elapsedMs: number;
      envelope: ScrappeyEnvelope | undefined;
      workerEvidence?: FetchWorkerEvidence;
    }
  | undefined
> {
  const large = raw.length > INLINE_BODY_LIMIT;
  // Error bodies can contain arbitrary HTML and proxy credentials.
  if (!upstreamOk && (large || !raw.trimStart().startsWith("{"))) {
    return undefined;
  }
  const start = performance.now();
  const worker = large
    ? await runFetchWorker(
        "scrappey-response.worker.ts",
        [raw, upstreamOk],
        scrappeyEnvelopeSchema,
        deadline,
      )
    : undefined;
  const envelope = worker ? worker.value : parseScrappeyBody(raw, upstreamOk);
  return {
    mode: large ? "worker" : "inline",
    elapsedMs: Math.round(performance.now() - start),
    envelope,
    workerEvidence: worker?.evidence,
  };
}
