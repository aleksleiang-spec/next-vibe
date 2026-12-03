import { z } from "zod";

export const actionQuoteIdSchema = z.string().regex(/^[a-f0-9]{64}$/u);

export const actionReviewRequestSchema = z.strictObject({
  requestRevision: z.uuid(),
  quoteId: actionQuoteIdSchema.optional(),
});

export type ActionReviewRequest = z.infer<typeof actionReviewRequestSchema>;
