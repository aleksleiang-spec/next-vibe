/**
 * JSON Field Widget - Platform-agnostic React implementation
 */

"use client";

import { Div } from "next-vibe/ui/components/div";
import { FormField } from "next-vibe/ui/components/form/form";
import { Textarea } from "next-vibe/ui/components/textarea";
import { type JSX, useState } from "react";
import { z } from "zod";

import type { CreateApiEndpointAny } from "../../../../core/definition/endpoint-base";
import type { WidgetData } from "../../../../core/utils/json";
import { cn } from "../../../_shared/cn";
import type { ReactFormFieldProps } from "../../../_shared/react-types";
import type { StringWidgetSchema } from "../../../_shared/schema-constraints";
import type { FieldUsageConfig } from "../../../_shared/types";
import {
  useWidgetContext,
  useWidgetDisabled,
  useWidgetForm,
  useWidgetLocale,
} from "../../../_shared/use-widget-context";
import { scopedTranslation as unifiedInterfaceScopedTranslation } from "../../../hooks/i18n";
import { formatValueSource } from "../../display-only/text/shared";
import { getTheme } from "../_shared/constants";
import { FieldFrame } from "../_shared/field-frame";
import {
  FieldValue,
  type FieldValueSource,
  useFieldReadRole,
} from "../_shared/field-value";
import { renderPrefillDisplay } from "../_shared/prefill";
import { getFieldStyleClassName } from "../_shared/styling";
import { getFieldValidationState } from "../_shared/validation";
import { scopedTranslation as fieldTranslation } from "../i18n";
import type { JsonFieldWidgetConfig } from "./types";

function parseJsonSource(source: string): { value: WidgetData } | undefined {
  try {
    const value: WidgetData = JSON.parse(source);
    return { value };
  } catch {
    return undefined;
  }
}

/** Use structured drafts only for schemas with a declared structured input. */
function usesStructuredInput(schema: z.ZodType): boolean {
  if (
    schema instanceof z.ZodOptional ||
    schema instanceof z.ZodNullable ||
    schema instanceof z.ZodDefault
  ) {
    const inner = schema.unwrap();
    return inner instanceof z.ZodType && usesStructuredInput(inner);
  }
  return (
    schema instanceof z.ZodObject ||
    schema instanceof z.ZodRecord ||
    schema instanceof z.ZodArray
  );
}

export function JsonFieldWidget<
  TEndpoint extends CreateApiEndpointAny,
  TKey extends (TEndpoint extends CreateApiEndpointAny
    ? TEndpoint["scopedTranslation"]["ScopedTranslationKey"]
    : never),
  TSchema extends StringWidgetSchema,
  TUsage extends FieldUsageConfig,
>({
  field,
  fieldName,
}: ReactFormFieldProps<
  TEndpoint,
  TUsage,
  JsonFieldWidgetConfig<TKey, TSchema, TUsage>
> & { field: FieldValueSource }): JSX.Element {
  const { t: tField } = useWidgetContext();
  const locale = useWidgetLocale();
  const form = useWidgetForm();
  const isDisabled = useWidgetDisabled();
  const readRole = useFieldReadRole(field.usage);
  const [draft, setDraft] = useState<{ source: string; value: WidgetData }>();

  const { t: widgetT } = unifiedInterfaceScopedTranslation.scopedT(locale);
  const { t: fieldT } = fieldTranslation.scopedT(locale);
  const label = field.label ? tField(field.label) : undefined;

  if (readRole) {
    return (
      <FieldValue
        field={field}
        label={label}
        className={field.className}
        source
      />
    );
  }

  if (!form || !fieldName) {
    return <Div>{widgetT("widgets.formField.requiresContext")}</Div>;
  }
  const theme = getTheme(field.theme);
  const isRequired = !field.schema.isOptional();
  const structured = usesStructuredInput(field.schema);

  return (
    <FormField
      control={form.control}
      name={fieldName}
      render={({ field: formField, fieldState }) => {
        const validationState = getFieldValidationState(
          formField.value,
          fieldState.error,
          isRequired,
        );
        const styleClassName = getFieldStyleClassName(validationState, theme);
        const source =
          draft && Object.is(draft.value, formField.value)
            ? draft.source
            : formatValueSource(formField.value);
        const validationMessage =
          fieldState.invalid && source.trim() && !parseJsonSource(source)
            ? fieldT("jsonSyntax")
            : undefined;

        return (
          <FieldFrame
            label={label}
            description={
              field.description ? tField(field.description) : undefined
            }
            required={isRequired}
            theme={theme}
            styles={styleClassName}
            className={field.className}
            persistentHelp
            validationMessage={validationMessage}
            t={tField}
          >
            {(accessibility) =>
              field.prefillDisplay && formField.value && !fieldState.isDirty ? (
                renderPrefillDisplay(
                  formField.value,
                  field.label,
                  field.prefillDisplay,
                  tField,
                )
              ) : (
                <Textarea
                  {...accessibility}
                  ref={formField.ref}
                  value={source}
                  onChange={(e) => {
                    const nextSource = e.target.value;
                    const parsed = structured
                      ? parseJsonSource(nextSource)
                      : undefined;
                    const value = parsed ? parsed.value : nextSource;
                    setDraft({ source: nextSource, value });
                    formField.onChange(value);
                  }}
                  onBlur={formField.onBlur}
                  placeholder={
                    field.placeholder ? tField(field.placeholder) : undefined
                  }
                  disabled={isDisabled || field.disabled || field.readonly}
                  rows={field.rows ?? 6}
                  className={cn(styleClassName.inputClassName, "font-mono")}
                  name={formField.name}
                />
              )
            }
          </FieldFrame>
        );
      }}
    />
  );
}

export default JsonFieldWidget;
