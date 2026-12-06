"use client";
import { Badge } from "next-vibe/ui/components/badge";
import { Div } from "next-vibe/ui/components/div";
import { Span } from "next-vibe/ui/components/span";
import type { JSX } from "react";

import type { CreateApiEndpointAny } from "../../../../core/definition/endpoint-base";
import { cn } from "../../../_shared/cn";
import { exactNumberFormat } from "../../../_shared/format-number";
import type { ReactRequestResponseWidgetProps } from "../../../_shared/react-types";
import type { FieldUsageConfig } from "../../../_shared/types";
import {
  useWidgetContext,
  useWidgetForm,
  useWidgetLocale,
  useWidgetResponseOnly,
  useWidgetTranslation,
} from "../../../_shared/use-widget-context";
import type { KeyValueWidgetConfig, KeyValueWidgetSchema } from "./types";

/**
 * KeyValue Widget - Displays record/dictionary data as key-value pairs
 *
 * Renders object/record data with proper formatting for keys and values.
 * Automatically translates keys if they match translation patterns.
 *
 * Features:
 * - Clean horizontal key-value layout
 * - Automatic translation of keys
 * - Number formatting with badges
 * - Compact, professional design
 * - Optional label/title display
 *
 * Data Format:
 * - Record<string, string | number> - Key-value pairs
 * - null/undefined: Shows a placeholder
 */
export function KeyValueWidget<
  TEndpoint extends CreateApiEndpointAny,
  TKey extends (TEndpoint extends CreateApiEndpointAny
    ? TEndpoint["scopedTranslation"]["ScopedTranslationKey"]
    : never),
  TSchema extends KeyValueWidgetSchema,
  TUsage extends FieldUsageConfig,
>({
  field,
  fieldName,
}: ReactRequestResponseWidgetProps<
  TEndpoint,
  TUsage,
  KeyValueWidgetConfig<TKey, TSchema, TUsage, "primitive">
>): JSX.Element {
  const locale = useWidgetLocale();
  const t = useWidgetTranslation<TEndpoint>();
  const { t: tContext } = useWidgetContext();
  const form = useWidgetForm();
  const responseOnly = useWidgetResponseOnly();
  const { label: labelKey, className, usage } = field;
  const label = labelKey ? t(labelKey) : undefined;

  if (responseOnly && !usage.response) {
    return <></>;
  }

  // Get value from form for request fields, otherwise from field.value
  let value;
  if (!responseOnly && usage.request && fieldName && form) {
    value = form.watch(fieldName);
    if (value === undefined && !usage.response) {
      value = field.value;
    }
  } else {
    value = field.value;
  }

  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return (
      <Div className={cn("flex flex-col gap-2", className)}>
        {label && (
          <Span className="text-sm font-medium text-muted-foreground">
            {label}
          </Span>
        )}
        <Span className="text-sm">-</Span>
      </Div>
    );
  }

  const record = value;
  const entries = Object.entries(record);

  if (entries.length === 0) {
    return (
      <Div className={cn("flex flex-col gap-2", className)}>
        {label && (
          <Span className="text-sm font-medium text-muted-foreground">
            {label}
          </Span>
        )}
        <Span className="text-sm">-</Span>
      </Div>
    );
  }

  const numberFormat = exactNumberFormat(locale);
  return (
    <Div className={cn("flex flex-col gap-2", className)}>
      {label && (
        <Span className="text-sm font-medium text-muted-foreground">
          {label}
        </Span>
      )}
      <Div className="flex flex-wrap gap-3">
        {entries.map(([key, val]) => {
          const translatedKey = tContext(key);
          const displayValue =
            typeof val === "number" ? numberFormat.format(val) : String(val);

          return (
            <Div
              key={key}
              className="flex min-w-0 flex-wrap items-center gap-2 rounded-lg bg-muted/50 px-3 py-2"
            >
              <Span className="wrap-anywhere text-sm text-muted-foreground">
                {translatedKey}:
              </Span>
              <Badge
                variant="secondary"
                className="wrap-anywhere font-semibold tabular-nums"
              >
                {displayValue}
              </Badge>
            </Div>
          );
        })}
      </Div>
    </Div>
  );
}

KeyValueWidget.displayName = "KeyValueWidget";

export default KeyValueWidget;
