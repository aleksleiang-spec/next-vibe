import { z } from "zod";

import type { CreateApiEndpointAny } from "../../../core/definition/endpoint-base";
import { FieldDataType } from "../../../core/definition/enums";
import type { WidgetData } from "../../../core/utils/json";
import { extractAllFields } from "../../_shared/field-helpers";
import { isRequestField } from "../../_shared/type-guards";
import type { EmptyFacts } from "./model";

const boundQueueSchema = z.object({ reviews: z.array(z.json()) });
const companyScopeSchema = z.object({ companyId: z.uuid() });

/** The mailbox returns an empty list without a company as well as an empty queue. */
export function readLegacyQueueFacts(
  path: readonly string[],
  initialRequest: WidgetData,
  data: WidgetData,
): EmptyFacts | undefined {
  if (
    path.join("/") !== "messenger/system-mailbox/bills" ||
    !companyScopeSchema.safeParse(initialRequest).success
  ) {
    return undefined;
  }
  const parsed = boundQueueSchema.safeParse(data);
  return parsed.success
    ? { kind: "queue", count: parsed.data.reviews.length }
    : undefined;
}

function isMissing(value: WidgetData): boolean {
  return value === undefined || value === null || value === "";
}

function readInput(values: WidgetData, key: string): WidgetData {
  return values &&
    typeof values === "object" &&
    !(values instanceof Date) &&
    !Array.isArray(values) &&
    Object.hasOwn(values, key)
    ? values[key]
    : undefined;
}

export function needsEndpointArgument(
  endpoint: CreateApiEndpointAny,
  pathParams: WidgetData,
  values: WidgetData,
): boolean {
  const missingPathParam = endpoint.path.some((segment) => {
    const key =
      /^\[(?:\.\.\.)?([\w]+)\]$/u.exec(segment)?.[1] ??
      /^:([\w]+)$/u.exec(segment)?.[1];
    return (
      key !== undefined &&
      isMissing(readInput(pathParams, key)) &&
      isMissing(readInput(values, key))
    );
  });
  if (missingPathParam) {
    return true;
  }
  const autoFetchRequires: readonly string[] | undefined =
    endpoint.options && "autoFetchRequires" in endpoint.options
      ? endpoint.options.autoFetchRequires
      : undefined;
  return extractAllFields(endpoint.fields).some(
    ([key, field]) =>
      "fieldType" in field &&
      field.fieldType === FieldDataType.ENTITY_PICKER &&
      isRequestField(field) &&
      !field.hidden &&
      isMissing(readInput(values, key)) &&
      isMissing(readInput(pathParams, key)) &&
      (autoFetchRequires?.includes(key) ||
        !field.schema.safeParse(undefined).success),
  );
}
