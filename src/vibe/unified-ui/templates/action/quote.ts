import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";

import type {
  UiActionEvaluation,
  UiActionRequest,
  UiActionResult,
} from "../../../core/definition/ui-action-result";
import type { WidgetData } from "../../../core/utils/json";
import { identityEnv } from "../../../identity/env";
import { RemoteConnectionRepository } from "../../../remote-connection/repository";
import type { ActionReviewRequest } from "./quote-schema";

export function actionScope(actorId?: string): UiActionRequest["selection"]["scope"] {
  const instanceId = RemoteConnectionRepository.deriveDefaultSelfInstanceId();
  return actorId === undefined
    ? { kind: "platform", instanceId }
    : { kind: "self", instanceId, userId: actorId };
}

function canonicalInput(input: WidgetData): WidgetData {
  if (Array.isArray(input)) {
    return input.map(canonicalInput);
  }
  if (input && typeof input === "object" && !(input instanceof Date)) {
    return Object.fromEntries(
      Object.keys(input).toSorted().map((key) => [key, canonicalInput(input[key])]),
    );
  }
  return input;
}

export function signActionQuote(
  actorId: string,
  binding: Omit<UiActionRequest, "quoteId">,
  input: WidgetData,
): string {
  return createHmac("sha256", identityEnv.JWT_SECRET_KEY)
    .update(JSON.stringify(["ui-action-v1", actorId, canonicalInput(binding), canonicalInput(input)]))
    .digest("hex");
}

export function matchesActionQuote(
  quote: ActionReviewRequest,
  expected: string,
): boolean {
  return quote.quoteId !== undefined &&
    quote.quoteId.length === expected.length &&
    timingSafeEqual(Buffer.from(quote.quoteId), Buffer.from(expected));
}

/** Stable version-8 UUID derived from the signed quote for a preassigned row ID. */
export function actionQuoteUuid(quoteId: string): string {
  return `${quoteId.slice(0, 8)}-${quoteId.slice(8, 12)}-8${quoteId.slice(13, 16)}-a${quoteId.slice(17, 20)}-${quoteId.slice(20, 32)}`;
}

export function actionEvaluation(
  binding: Omit<UiActionRequest, "quoteId">,
  outcome: UiActionEvaluation["outcome"],
): UiActionEvaluation {
  return { version: 1, ...binding, outcome };
}

export function actionReceipt(
  binding: UiActionRequest & { quoteId: string },
  result: Omit<UiActionResult, "version" | "action" | "selection" | "quoteId">,
): UiActionResult & { quoteId: string } {
  return { version: 1, ...binding, ...result };
}
