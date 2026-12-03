import { uiRecordRefSchema } from "../../../core/definition/ui-binding";
import type { z } from "zod";

/** Recovered or cached data must match the route before it offers actions. */
export function readBoundRecord(
  recordOf: string,
  id: string | null | undefined,
  requestedId: string | null | undefined,
): z.infer<typeof uiRecordRefSchema> | undefined {
  if (requestedId && requestedId !== id) {
    return undefined;
  }
  const parsed = uiRecordRefSchema.safeParse({ recordOf, id });
  return parsed.data;
}
