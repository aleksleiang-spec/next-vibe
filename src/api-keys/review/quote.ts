import "server-only";

import { Methods } from "next-vibe/core/definition/enums";
import type {
  UiActionRequest,
  UiActionResult,
} from "next-vibe/core/definition/ui-action-result";
import {
  actionReceipt,
  actionScope,
  signActionQuote,
} from "next-vibe/unified-ui/templates/action/quote";
import type { z } from "zod";

import {
  accountRecords,
  apiKeyCreateAction,
  apiKeyRevokeAction,
  keyRecords,
  type revokeKeyInputSchema,
} from "../action";

interface KeyQuote {
  binding: Omit<UiActionRequest, "quoteId">;
  quoteId: string;
}

export function bindKeyCreation(
  actorId: string,
  requestRevision: string,
  name: string,
  monthlySpendLimit: number | null,
): KeyQuote & { effects: UiActionResult["effects"] } {
  const binding = {
    action: apiKeyCreateAction,
    selection: {
      scope: actionScope(actorId),
      requestRevision,
      records: accountRecords(actorId),
    },
  };
  const quoteId = signActionQuote(actorId, binding, {
    name,
    monthlySpendLimit,
  });
  const effects: UiActionResult["effects"] =
    monthlySpendLimit === null
      ? []
      : [
          {
            account: "monthlyCreditCap",
            unit: { kind: "count" },
            delta: String(monthlySpendLimit),
          },
        ];
  return { binding, quoteId, effects };
}

export function bindKeyRevocation(
  actorId: string,
  requestRevision: string,
  key: z.infer<typeof revokeKeyInputSchema>,
): KeyQuote {
  const binding = {
    action: apiKeyRevokeAction,
    selection: {
      scope: actionScope(actorId),
      requestRevision,
      records: keyRecords(key.id),
    },
  };
  const quoteId = signActionQuote(actorId, binding, key);
  return { binding, quoteId };
}

export function keyActionReceipt(
  review: KeyQuote,
  keyId: string,
  change: "created" | "updated",
  disposition: UiActionResult["disposition"],
  effects: UiActionResult["effects"] = [],
): UiActionResult & { quoteId: string } {
  const key = { recordOf: "apiKey", id: keyId };
  return actionReceipt(
    { ...review.binding, quoteId: review.quoteId },
    {
      disposition,
      receipt: key,
      changedRecords: [{ ...key, change }],
      references: [key],
      effects,
      remainingWork: [],
      nextDestination: {
        endpoint: { method: Methods.GET, path: ["api-keys"] },
        scope: review.binding.selection.scope,
      },
    },
  );
}
