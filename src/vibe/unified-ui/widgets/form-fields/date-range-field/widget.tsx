/**
 * Date Range Field Widget - Platform-agnostic React implementation
 */

"use client";

import { DatePicker } from "next-vibe/ui/components/date-picker";
import { Div } from "next-vibe/ui/components/div";
import { FormField } from "next-vibe/ui/components/form/form";
import type { JSX } from "react";

import type { CreateApiEndpointAny } from "../../../../core/definition/endpoint-base";
import type { WidgetData } from "../../../../core/utils/json";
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
import { parseFormDate } from "../_shared/date-value";
import { FieldFrame } from "../_shared/field-frame";
import {
  FieldValue,
  type FieldValueSource,
  useFieldReadRole,
} from "../_shared/field-value";
import { renderPrefillDisplay } from "../_shared/prefill";
import { getFieldStyleClassName } from "../_shared/styling";
import { getFieldValidationState } from "../_shared/validation";
import type { DateRangeFieldWidgetConfig } from "./types";

function parseRangeDay(value: WidgetData): Date | undefined {
  return typeof value === "string" || value instanceof Date
    ? parseFormDate(value)
    : undefined;
}

const formatDate = (date: Date | undefined): string => {
  if (!date) {
    return "";
  }
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export function DateRangeFieldWidget<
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
  DateRangeFieldWidgetConfig<TKey, TSchema, TUsage>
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
        const value: WidgetData = formField.value;
        const range =
          value &&
          typeof value === "object" &&
          !Array.isArray(value) &&
          !(value instanceof Date)
            ? value
            : {};
        const start = parseRangeDay(range.from);
        const end = parseRangeDay(range.to);
        const min = formatDate(field.minDate) || undefined;
        const max = formatDate(field.maxDate) || undefined;
        const startLabel = widgetT("widgets.formFields.common.startDate");
        const endLabel = widgetT("widgets.formFields.common.endDate");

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
                <Div className="grid min-w-0 grid-cols-1 gap-2 @sm:grid-cols-2">
                  <DatePicker
                    {...accessibility}
                    ref={formField.ref}
                    aria-label={startLabel}
                    placeholder={startLabel}
                    locale={locale}
                    value={start}
                    onChange={(date) =>
                      formField.onChange({
                        ...range,
                        from: formatDate(date) || undefined,
                      })
                    }
                    onBlur={formField.onBlur}
                    disabled={isDisabled || field.disabled || field.readonly}
                    minDate={parseFormDate(min)}
                    maxDate={parseFormDate(max)}
                    inputClassName={styleClassName.inputClassName}
                  />
                  <DatePicker
                    {...accessibility}
                    id={`${accessibility.id}-secondary`}
                    aria-label={endLabel}
                    placeholder={endLabel}
                    locale={locale}
                    value={end}
                    onChange={(date) =>
                      formField.onChange({
                        ...range,
                        to: formatDate(date) || undefined,
                      })
                    }
                    onBlur={formField.onBlur}
                    disabled={isDisabled || field.disabled || field.readonly}
                    minDate={start ?? parseFormDate(min)}
                    maxDate={parseFormDate(max)}
                    inputClassName={styleClassName.inputClassName}
                  />
                </Div>
              )
            }
          </FieldFrame>
        );
      }}
    />
  );
}

export default DateRangeFieldWidget;
