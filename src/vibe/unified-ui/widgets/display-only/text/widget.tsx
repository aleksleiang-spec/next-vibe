"use client";
import { Div } from "next-vibe/ui/components/div";
import { Span } from "next-vibe/ui/components/span";
import type { JSX } from "react";
import type { z } from "zod";

import type { CreateApiEndpointAny } from "../../../../core/definition/endpoint-base";
import { type WidgetData, WidgetDataSchema } from "../../../../core/utils/json";
import { cn } from "../../../_shared/cn";
import type {
  ReactRequestResponseWidgetProps,
  ReactStaticWidgetProps,
  ReactWidgetPropsNoValue,
} from "../../../_shared/react-types";
import type { FieldUsageConfig } from "../../../_shared/types";
import {
  useWidgetContext,
  useWidgetForm,
  useWidgetLocale,
  useWidgetResponseOnly,
  useWidgetTranslation,
} from "../../../_shared/use-widget-context";
import {
  getSpacingClassName,
  getTextFormatClassName,
  getTextSizeClassName,
} from "../../../_shared/widget-helpers";
import { extractTextData, formatIfDate, formatText } from "./shared";
import type {
  TextEmphasis,
  TextVariant,
  TextWidgetConfig,
  TextWidgetSchema,
} from "./types";

function isTextSchemaValue(
  value: WidgetData,
): value is z.output<TextWidgetSchema> {
  if (value === null || typeof value !== "object") {
    return true;
  }
  return (
    !Array.isArray(value) &&
    !(value instanceof Date) &&
    typeof value.text === "string" &&
    (value.truncate === undefined || typeof value.truncate === "number") &&
    (value.format === undefined || typeof value.format === "string")
  );
}

/**
 * Get CSS class for text variant styling
 */
function getTextVariantClassName(variant: TextVariant): string {
  switch (variant) {
    case "error":
      return "text-destructive";
    case "success":
      return "text-success";
    case "warning":
      return "text-yellow-600 dark:text-yellow-400";
    case "info":
      return "text-info";
    case "muted":
      return "text-muted-foreground";
    default:
      return "";
  }
}

/**
 * Get CSS class for text emphasis styling
 */
function getTextEmphasisClassName(emphasis: TextEmphasis): string {
  switch (emphasis) {
    case "bold":
      return "font-bold";
    case "italic":
      return "italic";
    case "underline":
      return "underline";
    default:
      return "";
  }
}

/**
 * Text Widget - Displays text data with comprehensive formatting options
 *
 * Renders text values with support for labels, links, dates, variants, emphasis, and alignment.
 * All rendering logic uses shared functions for consistency across platforms.
 *
 * UI Config Options:
 * - content: Static translation key for fixed text
 * - fieldType: Special formatting (DATE, DATETIME)
 * - label: Optional label displayed above text (TKey)
 * - variant: Color styling (error, success, warning, info, default)
 * - multiline: Multi-line text display (preserves newlines)
 * - emphasis: Text styling (bold, italic, underline)
 * - maxLength: Text truncation limit
 * - format: Display format (link, plain)
 * - href: Link destination when format="link"
 * - textAlign: Text alignment (left, center, right)
 *
 * Data Sources (priority order):
 * 1. Static content from field.content
 * 2. Date formatting if fieldType is DATE or DATETIME
 * 3. Link formatting if format="link"
 * 4. Text data from value
 *
 * Data Formats Supported:
 * - string: Direct text (translated if translation key exists)
 * - number/boolean: Converted to string
 * - { text: string, truncate?: number, format?: TextFormat }: Full text object
 * - Date: Locale-aware formatting
 * - null/undefined: Shows a placeholder
 *
 * @param value - Text value to display (properly typed from schema)
 * @param field - Field definition with UI config
 * @param context - Rendering context with locale and translator
 */
export function TextWidget<
  TEndpoint extends CreateApiEndpointAny,
  TKey extends (TEndpoint extends CreateApiEndpointAny
    ? TEndpoint["scopedTranslation"]["ScopedTranslationKey"]
    : never),
  TUsage extends FieldUsageConfig,
>(
  props:
    | ReactRequestResponseWidgetProps<
        TEndpoint,
        TUsage,
        TextWidgetConfig<TKey, TextWidgetSchema, TUsage, "primitive">
      >
    | ReactStaticWidgetProps<
        TEndpoint,
        TUsage,
        TextWidgetConfig<TKey, never, TUsage, "widget">
      >
    | ReactWidgetPropsNoValue<
        TEndpoint,
        TUsage,
        TextWidgetConfig<TKey, TextWidgetSchema, TUsage, "primitive">
      >,
): JSX.Element {
  const { field } = props;
  const fieldName = "fieldName" in props ? props.fieldName : undefined;
  const locale = useWidgetLocale();
  const t = useWidgetTranslation<TEndpoint>();
  const { t: tField } = useWidgetContext();
  const form = useWidgetForm();
  const responseOnly = useWidgetResponseOnly();

  const tContext = (
    key: string,
    params?: Parameters<typeof tField>[1],
  ): string => {
    return tField(key, params);
  };
  const {
    content,
    contentParams,
    fieldType,
    label: labelKey,
    variant,
    multiline,
    emphasis,
    maxLength,
    textAlign,
    size = "base",
    gap,
    className: fieldClassName,
  } = field;
  const usage = "usage" in field ? field.usage : undefined;
  const label = labelKey ? t(labelKey, contentParams) : undefined;
  // Display-only widget fields (widgetField()) carry no data schema - their
  // label IS the text to show, not a caption above a value.
  const isDisplayWidget =
    "schemaType" in field && field.schemaType === "widget";

  if (responseOnly && usage?.request && !usage.response && !isDisplayWidget) {
    return <></>;
  }

  // Get value from form for request fields, otherwise from value
  let rawValue;
  if (!responseOnly && usage?.request && fieldName && form) {
    rawValue = form.watch(fieldName);
    if (rawValue === undefined && !usage.response && "value" in field) {
      rawValue = field.value;
    }
  } else if ("value" in field) {
    rawValue = field.value;
  }
  const parsedValue = WidgetDataSchema.safeParse(rawValue);
  const value = parsedValue.success ? parsedValue.data : undefined;

  // Text alignment classes
  const alignmentClass =
    textAlign === "center"
      ? "text-center"
      : textAlign === "right"
        ? "text-right"
        : "";

  // Size class from config
  const sizeClass = getTextSizeClassName(size);

  // Spacing classes from config
  const gapClass = getSpacingClassName("gap", gap);

  // Variant and emphasis styling classes
  const variantClass = variant ? getTextVariantClassName(variant) : "";
  const emphasisClass = emphasis ? getTextEmphasisClassName(emphasis) : "";

  // Apply dynamic className callback if present
  const dynamicClassName = field.getClassName
    ? field.getClassName(
        isTextSchemaValue(value) ? value : undefined,
        field.parentValue,
      )
    : "";

  // Merge all className sources: field className, dynamic className, and external className
  const styleClasses = cn(
    sizeClass,
    variantClass,
    emphasisClass,
    fieldClassName,
    dynamicClassName,
  );

  // Handle date formatting if fieldType is DATE or DATETIME
  const dateFormatted = formatIfDate(value, fieldType, locale);
  if (dateFormatted) {
    const displayText = formatText(dateFormatted, maxLength);
    return (
      <Div
        className={cn(
          "flex min-w-0 flex-col",
          gapClass || "gap-1.5",
          alignmentClass,
        )}
      >
        {label && (
          <Span className="text-sm font-medium text-muted-foreground">
            {label}
          </Span>
        )}
        <Span className={cn("tabular-nums", styleClasses)}>{displayText}</Span>
      </Div>
    );
  }

  // Extract data using shared logic with translation context
  const data = extractTextData(value, tContext, locale);

  // No data - show empty placeholder
  if (!data) {
    // Handle static content from UI config
    if (content) {
      const translatedContent = t(content, contentParams);
      const displayText = formatText(translatedContent, maxLength);

      const textElement = multiline ? (
        <Span className={cn("whitespace-pre-wrap", styleClasses)}>
          {displayText}
        </Span>
      ) : (
        <Span className={styleClasses}>{displayText}</Span>
      );

      if (label) {
        return (
          <Div
            className={cn(
              "flex flex-col",
              gapClass || "gap-1.5",
              alignmentClass,
            )}
          >
            <Span className="text-sm font-medium text-muted-foreground">
              {label}
            </Span>
            {textElement}
          </Div>
        );
      }

      return <Div className={cn("flex", alignmentClass)}>{textElement}</Div>;
    }

    // Display-only widget with a label and no content/value: the label IS the
    // display text. Render it as text rather than a field caption above an
    // placeholder.
    if (label && isDisplayWidget) {
      const displayText = formatText(label, maxLength);
      const textElement = multiline ? (
        <Span className={cn("whitespace-pre-wrap", styleClasses)}>
          {displayText}
        </Span>
      ) : (
        <Span className={styleClasses}>{displayText}</Span>
      );

      return <Div className={cn("flex", alignmentClass)}>{textElement}</Div>;
    }

    const emptyElement = <Span className="text-muted-foreground">-</Span>;

    if (label) {
      return (
        <Div
          className={cn("flex flex-col", gapClass || "gap-1.5", alignmentClass)}
        >
          <Span className="text-sm font-medium text-muted-foreground">
            {label}
          </Span>
          {emptyElement}
        </Div>
      );
    }

    return <></>;
  }

  const { text, truncate, format: dataFormat } = data;
  const displayText = formatText(text, maxLength || truncate);
  const normalizedFormat =
    dataFormat === "plain" || dataFormat === "link" ? "normal" : dataFormat;
  const formatClassName = getTextFormatClassName(normalizedFormat);

  const textElement = (
    <Span
      className={cn(
        "min-w-0 wrap-anywhere",
        formatClassName,
        (multiline || dataFormat === "pre") && "whitespace-pre-wrap",
        typeof value === "number" && "tabular-nums",
        styleClasses,
      )}
    >
      {displayText}
    </Span>
  );

  if (label) {
    return (
      <Div
        className={cn("flex flex-col", gapClass || "gap-1.5", alignmentClass)}
      >
        <Span className="text-sm font-medium text-muted-foreground">
          {label}
        </Span>
        {textElement}
      </Div>
    );
  }

  return <Div className={alignmentClass}>{textElement}</Div>;
}

TextWidget.displayName = "TextWidget";

export default TextWidget;
