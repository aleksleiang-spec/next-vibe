/**
 * Int Field Widget - Platform-agnostic React implementation
 */

"use client";

import { Div } from "next-vibe/ui/components/div";
import { FormField } from "next-vibe/ui/components/form/form";
import { Input } from "next-vibe/ui/components/input";
import type { JSX } from "react";

import type { CreateApiEndpointAny } from "../../../../core/definition/endpoint-base";
import type { ReactFormFieldProps } from "../../../_shared/react-types";
import type { NumberWidgetSchema } from "../../../_shared/schema-constraints";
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
import type { IntFieldWidgetConfig } from "./types";

export function IntFieldWidget<
  TEndpoint extends CreateApiEndpointAny,
  TKey extends (TEndpoint extends CreateApiEndpointAny
    ? TEndpoint["scopedTranslation"]["ScopedTranslationKey"]
    : never),
  TSchema extends NumberWidgetSchema,
  TUsage extends FieldUsageConfig,
>({
  field,
  fieldName,
}: ReactFormFieldProps<
  TEndpoint,
  TUsage,
  IntFieldWidgetConfig<TKey, TSchema, TUsage>
> & { field: FieldValueSource }): JSX.Element {
  const { t: tField } = useWidgetContext();
  const locale = useWidgetLocale();
  const form = useWidgetForm();
  const isDisabled = useWidgetDisabled();
  const readRole = useFieldReadRole(field.usage);

  const { t: widgetT } = unifiedInterfaceScopedTranslation.scopedT(locale);

  const theme = getTheme(field.theme);

  const label = field.label ? tField(field.label) : undefined;

  if (readRole) {
    return (
      <FieldValue field={field} label={label} className={field.className} />
    );
  }

  if (!form || !fieldName) {
    return <Div>{widgetT("widgets.formField.requiresContext")}</Div>;
  }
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
                renderPrefillDisplay(
                  formField.value,
                  field.label,
                  field.prefillDisplay,
                  tField,
                )
              ) : (
                <Input
                  {...accessibility}
                  ref={formField.ref}
                  type="number"
                  value={formField.value}
                  onChange={(e) => {
                    formField.onChange(e.target.value);
                  }}
                  onBlur={formField.onBlur}
                  placeholder={
                    field.placeholder ? tField(field.placeholder) : undefined
                  }
                  min={field.min}
                  max={field.max}
                  step={field.step ?? 1}
                  disabled={isDisabled || field.disabled || field.readonly}
                  className={styleClassName.inputClassName}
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

export default IntFieldWidget;
