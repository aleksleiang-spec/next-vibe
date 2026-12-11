import { Methods } from "next-vibe/core/definition/enums";
import type { UiActionRequest } from "next-vibe/core/definition/ui-action-result";
import type { UiReadRef } from "next-vibe/core/definition/ui-binding";
import { actionReviewRequestSchema } from "next-vibe/unified-ui/templates/action/quote-schema";
import { z } from "zod";

export const apiKeyCreateAction = {
  method: Methods.POST,
  path: ["api-keys"],
} satisfies UiActionRequest["action"];

export const apiKeyRevokeAction = {
  method: Methods.DELETE,
  path: ["api-keys", "[id]"],
} satisfies UiActionRequest["action"];

export const apiKeyReviewEndpoint: UiReadRef = {
  method: Methods.GET,
  path: ["api-keys", "review"],
};

export const apiKeyNameSchema = z.string().trim().min(1).max(100);

/** A key is only created after its creator accepts the providers' usage policies. */
export const apiKeyProviderPoliciesSchema = z
  .boolean()
  .refine((accepted) => accepted, {
    message: "create.form.acceptProviderPoliciesRequired",
  });

const reviewedCap = z.int().min(1).max(100_000);
const digits = z.string().regex(/^[0-9]+$/u);

export const apiKeyCreateDraftSchema = z.strictObject({
  name: z.string().refine((name) => apiKeyNameSchema.safeParse(name).success),
  cap: z
    .string()
    .refine(
      (cap) =>
        cap === "" ||
        (digits.safeParse(cap).success &&
          reviewedCap.safeParse(Number(cap)).success),
    ),
<<<<<<< Updated upstream
  acceptProviderPolicies: apiKeyProviderPoliciesSchema,
=======
>>>>>>> Stashed changes
});

export const apiKeyCreateReviewSchema = actionReviewRequestSchema.extend({
  kind: z.literal("create"),
  name: apiKeyNameSchema,
  monthlySpendLimit: z
    .union([reviewedCap, digits.transform(Number).pipe(reviewedCap)])
    .optional(),
});

export const apiKeyRevokeReviewSchema = actionReviewRequestSchema.extend({
  kind: z.literal("revoke"),
  id: z.uuid(),
});

export const apiKeyEvaluateInputSchema = z.discriminatedUnion("kind", [
  apiKeyCreateReviewSchema,
  apiKeyRevokeReviewSchema,
]);

export const revokeKeyInputSchema = z.strictObject({
  id: z.uuid(),
  name: z.string(),
  keyPrefix: z.string(),
});

export function keyRecords(
  id: string,
): UiActionRequest["selection"]["records"] {
  return [{ recordOf: "apiKey", id }];
}

export function accountRecords(
  id: string,
): UiActionRequest["selection"]["records"] {
  return [{ recordOf: "account", id }];
}
