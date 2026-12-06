/**
 * Text Field Widget - Platform-agnostic React implementation
 * Handles TEXT, EMAIL, URL, TEL field types
 */

"use client";

import { Div } from "next-vibe/ui/components/div";
import { FormField } from "next-vibe/ui/components/form/form";
import { Input } from "next-vibe/ui/components/input";
import type { JSX } from "react";

import type { CreateApiEndpointAny } from "../../../../core/definition/endpoint-base";
import { FieldDataType } from "../../../../core/definition/enums";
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
import type { TextFieldWidgetConfig } from "./types";

/**
 * Text Field Widget Component
 *
 * Platform-agnostic text input field that works on both web and native.
 * Supports text, email, url, and tel input types.
 *
 * Features:
 * - Auto-inferred config from endpoint fields
 * - Schema-based validation
 * - Required field styling with themes
 * - Prefill display support
 * - Description tooltips
 * - Platform-agnostic (web/native via next-vibe-ui)
 *
 * @param props - React widget props
 * @returns Platform-agnostic text field component
 */
export function TextFieldWidget<
  TEndpoint extends CreateApiEndpointAny,
  TKey extends (TEndpoint extends CreateApiEndpointAny
    ? TEndpoint["scopedTranslation"]["ScopedTranslationKey"]
    : never),
  TSchema extends StringWidgetSchema,
  TUsage extends FieldUsageConfig,
>({
  field,
  fieldName,
}: {
  fieldName: ReactFormFieldProps<
    TEndpoint,
    TUsage,
    TextFieldWidgetConfig<TKey, TSchema, TUsage>
  >["fieldName"];
  field: ReactFormFieldProps<
    TEndpoint,
    TUsage,
    TextFieldWidgetConfig<TKey, TSchema, TUsage>
  >["field"] &
    FieldValueSource & { fieldType?: FieldDataType };
}): JSX.Element {
  const { t: tField } = useWidgetContext();
  const locale = useWidgetLocale();
  const form = useWidgetForm();
  const isDisabled = useWidgetDisabled();
  const readRole = useFieldReadRole(field.usage);

  const { t: widgetT } = unifiedInterfaceScopedTranslation.scopedT(locale);

  const theme = getTheme(field.theme);
  const fieldType = field.fieldType;
  const inputType =
    fieldType === FieldDataType.EMAIL ||
    fieldType === FieldDataType.URL ||
    fieldType === FieldDataType.TEL ||
    fieldType === FieldDataType.DATE
      ? fieldType
      : "text";

  const label = field.label ? tField(field.label) : undefined;

  if (readRole) {
    return (
      <FieldValue
        field={field}
        label={label}
        className={field.className}
        fieldType={fieldType}
      />
    );
  }

  if (!form || !fieldName) {
    return <Div>{widgetT("widgets.formField.requiresContext")}</Div>;
  }

  // Get theme from config or use default
  const isRequired = !field.schema.isOptional();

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
            t={tField}
          >
            {(accessibility) =>
              field.prefillDisplay && formField.value && !fieldState.isDirty ? (
                // Render prefilled readonly display
                renderPrefillDisplay(
                  formField.value,
                  field.label,
                  field.prefillDisplay,
                  tField,
                )
              ) : (
                // Render normal text input
                <Input
                  {...accessibility}
                  ref={formField.ref}
                  name={formField.name}
                  value={formField.value ?? ""}
                  onChange={(e) => formField.onChange(e.target.value)}
                  onBlur={formField.onBlur}
                  type={inputType}
                  placeholder={
                    field.placeholder ? tField(field.placeholder) : undefined
                  }
                  disabled={isDisabled || field.disabled || field.readonly}
                  className={cn(
                    styleClassName.inputClassName,
                    field.size === "lg" ? "h-12 text-base rounded-xl" : "h-10",
                  )}
                />
              )
            }
          </FieldFrame>
        );
      }}
    />
  );
}

export default TextFieldWidget;
