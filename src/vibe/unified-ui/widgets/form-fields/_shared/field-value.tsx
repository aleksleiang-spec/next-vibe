"use client";

import { Div } from "next-vibe/ui/components/div";
import { Span } from "next-vibe/ui/components/span";
import type { JSX } from "react";

import type { FieldDataType } from "../../../../core/definition/enums";
import type { WidgetData } from "../../../../core/utils/json";
import { cn } from "../../../_shared/cn";
import type { FieldUsageConfig } from "../../../_shared/types";
import {
  useWidgetLocale,
  useWidgetResponseOnly,
} from "../../../_shared/use-widget-context";
import {
  extractTextData,
  formatIfDate,
  formatValueSource,
} from "../../display-only/text/shared";

/** Definitions passed directly to editors may omit runtime usage and value. */
export interface FieldValueSource {
  usage?: FieldUsageConfig;
  value?: WidgetData;
}

export function useFieldReadRole(usage: FieldUsageConfig | undefined): boolean {
  const responseOnly = useWidgetResponseOnly();
  return responseOnly === true || (usage?.response === true && !usage.request);
}

export function FieldValue({
  field,
  label,
  className,
  fieldType,
  source = false,
}: {
  field: FieldValueSource;
  label?: string;
  className?: string;
  fieldType?: FieldDataType;
  source?: boolean;
}): JSX.Element {
  const locale = useWidgetLocale();
  const { usage, value } = field;
  if (!usage?.response || value === undefined) {
    return <></>;
  }

  // Keep the response value independent of the edit form or its translation keys.
  const date = formatIfDate(value, fieldType, locale);
  const data = source
    ? undefined
    : extractTextData(value, (text) => text, locale);
  const text = source
    ? formatValueSource(value)
    : (date ?? data?.text ?? formatValueSource(value));
  return (
    <Div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      {label && (
        <Span className="text-sm font-medium text-muted-foreground">
          {label}
        </Span>
      )}
      <Span
        className={cn(
          "whitespace-pre-wrap wrap-anywhere text-sm",
          (source || data?.format === "pre") && "font-mono",
          (date || typeof value === "number") && "tabular-nums",
        )}
      >
        {text}
      </Span>
    </Div>
  );
}
