import { z } from "zod";

import type { senseUnitSchema } from "../../dataflow/views/contracts/schema";
import {
  uiBindingScopeSchema,
  uiCurrencySchema,
  uiEndpointRefSchema,
  uiIdSchema,
  uiReadRefSchema,
  uiRecordRefSchema,
} from "./ui-binding";

const mutationRefSchema = uiEndpointRefSchema.extend({
  method: uiEndpointRefSchema.shape.method.exclude(["GET"]),
});

/** A server-validated projection of the request. IDs are public references. */
export const uiActionSelectionSchema = z.strictObject({
  scope: uiBindingScopeSchema,
  /** Opaque, non-secret revision echoed by the server for the reviewed inputs. */
  requestRevision: uiIdSchema,
  records: z
    .array(uiRecordRefSchema)
    .refine(
      (records) =>
        new Set(
          records.map(({ recordOf, id }) => JSON.stringify([recordOf, id])),
        ).size === records.length,
    ),
});

const moneyUnitSchema = z.strictObject({
  kind: z.literal("money"),
  currency: uiCurrencySchema,
  precision: z.int().min(0).max(8),
  scale: z.enum(["minor", "decimal"]),
}) satisfies z.ZodType<
  Extract<z.infer<typeof senseUnitSchema>, { kind: "money" }>
>;

const exactAmountSchema = z
  .string()
  .regex(/^-?\d+(?:\.\d+)?$/u)
  .max(64);

const moneyEffectSchema = z
  .strictObject({
    account: uiIdSchema,
    unit: moneyUnitSchema,
    delta: exactAmountSchema,
    balanceAfter: exactAmountSchema.optional(),
  })
  .refine(({ unit, delta, balanceAfter }) =>
    [delta, balanceAfter].every((value) => {
      const fraction = value?.split(".")[1];
      return (
        fraction === undefined ||
        (unit.scale === "decimal" && fraction.length <= unit.precision)
      );
    }),
  );

const effectSchema = z.union([
  moneyEffectSchema,
  z.strictObject({
    account: uiIdSchema,
    unit: z.strictObject({ kind: z.literal("count") }),
    delta: exactAmountSchema,
    balanceAfter: exactAmountSchema.optional(),
  }),
]);

/** Resolve view/binding IDs in the destination through its authorized reads. */
const resultDestinationSchema = z.strictObject({
  endpoint: uiReadRefSchema,
  scope: uiBindingScopeSchema,
  record: uiRecordRefSchema.optional(),
  viewId: uiIdSchema.optional(),
  bindingId: uiIdSchema.optional(),
});

type ActionScope = z.infer<typeof uiBindingScopeSchema>;
type RecordRef = z.infer<typeof uiRecordRefSchema>;

function sameRecord(left: RecordRef, right: RecordRef): boolean {
  return left.recordOf === right.recordOf && left.id === right.id;
}

function sameScope(left: ActionScope, right: ActionScope): boolean {
  if (left.kind !== right.kind || left.instanceId !== right.instanceId) {
    return false;
  }
  if (left.kind === "company" && right.kind === "company") {
    return left.companyId === right.companyId;
  }
  if (left.kind === "self" && right.kind === "self") {
    return left.userId === right.userId;
  }
  return true;
}

/** Durable, public receipt. Never pass an endpoint's raw input or output here. */
export const uiActionResultSchema = z
  .strictObject({
    version: z.literal(1),
    action: mutationRefSchema,
    selection: uiActionSelectionSchema,
    receipt: uiRecordRefSchema,
    quoteId: uiIdSchema.optional(),
    disposition: z.enum(["committed", "already-committed"]),
    changedRecords: z.array(
      uiRecordRefSchema.extend({
        change: z.enum(["created", "updated", "deleted"]),
      }),
    ),
    references: z.array(uiRecordRefSchema),
    effects: z.array(effectSchema),
    remainingWork: z.array(
      z.strictObject({
        id: uiIdSchema,
        count: z.int().nonnegative(),
        destination: resultDestinationSchema,
      }),
    ),
    nextDestination: resultDestinationSchema,
  })
  .refine(
    ({
      selection,
      receipt,
      changedRecords,
      references,
      nextDestination,
      remainingWork,
    }) => {
      const knownRecords = [
        receipt,
        ...selection.records,
        ...changedRecords,
        ...references,
      ];
      return [
        nextDestination,
        ...remainingWork.map(({ destination }) => destination),
      ].every(
        ({ scope, record }) =>
          sameScope(selection.scope, scope) &&
          (!record ||
            (knownRecords.some((known) => sameRecord(known, record)) &&
              !changedRecords.some(
                (changed) =>
                  changed.change === "deleted" && sameRecord(changed, record),
              ))),
      );
    },
  );

type BoundAction = Pick<
  z.infer<typeof uiActionResultSchema>,
  "action" | "selection"
>;

/** Match the endpoint, ordered selection and current reviewed input revision. */
export function matchesUiAction(
  left: BoundAction,
  right: BoundAction,
): boolean {
  return (
    left.action.method === right.action.method &&
    left.action.path.length === right.action.path.length &&
    left.action.path.every(
      (part, index) => part === right.action.path[index],
    ) &&
    sameScope(left.selection.scope, right.selection.scope) &&
    left.selection.requestRevision === right.selection.requestRevision &&
    left.selection.records.length === right.selection.records.length &&
    left.selection.records.every(
      ({ recordOf, id }, index) =>
        recordOf === right.selection.records[index]?.recordOf &&
        id === right.selection.records[index]?.id,
    )
  );
}

const consumedResultSchema = uiActionResultSchema.safeExtend({
  quoteId: uiIdSchema,
});

/**
 * One server response drives row, review and confirmation. A quote ID refers
 * to server state. Execution independently checks actor, selection, input,
 * eligibility and consumption before writing.
 */
export const uiActionEvaluationSchema = z
  .strictObject({
    version: z.literal(1),
    action: mutationRefSchema,
    selection: uiActionSelectionSchema,
    outcome: z.discriminatedUnion("status", [
      z.strictObject({
        status: z.literal("eligible"),
        quoteId: uiIdSchema,
        effects: z.array(effectSchema),
      }),
      z.strictObject({
        status: z.literal("ineligible"),
        reason: uiIdSchema,
      }),
      z.strictObject({
        status: z.literal("consumed"),
        result: consumedResultSchema,
      }),
    ]),
  })
  .refine(
    (evaluation) =>
      evaluation.outcome.status !== "consumed" ||
      matchesUiAction(evaluation, evaluation.outcome.result),
  );

export type UiActionResult = z.infer<typeof uiActionResultSchema>;
export type UiActionEvaluation = z.infer<typeof uiActionEvaluationSchema>;

export type UiActionRequest = BoundAction & { quoteId?: string };

/** Call after parsing to correlate a receipt with the current request. */
export function matchesUiActionResult(
  request: UiActionRequest,
  result: UiActionResult,
): boolean {
  return matchesUiAction(request, result) && request.quoteId === result.quoteId;
}

/** A consumed outcome can reopen only the quote the caller requested. */
export function matchesUiActionEvaluation(
  request: UiActionRequest,
  evaluation: UiActionEvaluation,
): boolean {
  if (!matchesUiAction(request, evaluation)) {
    return false;
  }
  const { outcome } = evaluation;
  if (outcome.status === "consumed") {
    return matchesUiActionResult(request, outcome.result);
  }
  return (
    outcome.status === "ineligible" ||
    request.quoteId === undefined ||
    request.quoteId === outcome.quoteId
  );
}
