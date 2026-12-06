/**
 * Which provider request ids a step bills, and which request is in flight.
 *
 * OpenRouter: the provider's generation-attempt tracker is authoritative. A
 * guard resend (garbled output, malformed tool call) keeps the first
 * attempt's response headers, so the `x-generation-id` the SDK reports names
 * the aborted attempt while the billed usage is the resend's. The tracker
 * returns the ids whose streamed usage was billed. Other providers (and an
 * OpenRouter step that streamed no usage) keep the SDK's response id.
 */

import "server-only";

import { extractLanguageModelRequestId } from "../../../shared/provider-job-id";
import type { StreamLoopParams } from "./state";

type LoopProvider = StreamLoopParams["provider"];

/**
 * Add the ids a finished step billed to `known` (ctx.providerJobIds) and
 * return the step's own id (its last billed attempt) for logs.
 * `aggregate`: the turn-level response after every step was recorded; it
 * only fills in when no step reported an id.
 */
export function recordBilledProviderRequestIds(
  provider: LoopProvider,
  response: Parameters<typeof extractLanguageModelRequestId>[0],
  known: string[],
  aggregate = false,
): string | undefined {
  const tracked =
    "generationAttempts" in provider
      ? provider.generationAttempts.takeBilledGenerationIds()
      : [];
  const ids =
    tracked.length > 0
      ? tracked
      : aggregate && "generationAttempts" in provider && known.length > 0
        ? []
        : [extractLanguageModelRequestId(response)];
  for (const id of ids) {
    if (id && !known.includes(id)) {
      known.push(id);
    }
  }
  return ids.at(-1) ?? (aggregate ? known.at(-1) : undefined);
}

/**
 * The generation id of the newest OpenRouter attempt of the current step
 * (known from its response headers, before the first chunk), or null.
 */
export function inFlightGenerationId(
  provider: LoopProvider,
  stepStartedAtMs: number | undefined,
): string | null {
  return "generationAttempts" in provider
    ? provider.generationAttempts.latestGenerationIdSince(stepStartedAtMs)
    : null;
}
