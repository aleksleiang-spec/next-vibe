import { Methods } from "next-vibe/core/definition/enums";
import type { UiActionRequest } from "next-vibe/core/definition/ui-action-result";
import { actionReviewRequestSchema } from "next-vibe/unified-ui/templates/action/quote-schema";
import { z } from "zod";

import { CreditGrantReason } from "../enum";

export const grantAction = {
  method: Methods.POST,
  path: ["credits", "admin-add"],
} satisfies UiActionRequest["action"];

export const grantDraftAmountSchema = z.string().regex(/^[0-9]+$/u);

export const reviewedGrantAmount = z.int().min(1).max(10_000);

export const grantReviewInputSchema = z
  .strictObject({
    amount: grantDraftAmountSchema,
    reason: z.enum(CreditGrantReason),
  })
  .refine(
    ({ amount }) => reviewedGrantAmount.safeParse(Number(amount)).success,
  );

export const grantEvaluationInputSchema = actionReviewRequestSchema.extend({
  amount: z.union([
    reviewedGrantAmount,
    grantDraftAmountSchema.transform(Number).pipe(reviewedGrantAmount),
  ]),
  reason: z.enum(CreditGrantReason),
});

export function grantRecords(
  id: string,
): UiActionRequest["selection"]["records"] {
  return [{ recordOf: "customer", id }];
}
