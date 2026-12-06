/**
 * Date Field Widget - Platform-agnostic React implementation
 */

"use client";

import { DatePicker } from "next-vibe/ui/components/date-picker";
import { Div } from "next-vibe/ui/components/div";
import { FormField } from "next-vibe/ui/components/form/form";
import type { JSX } from "react";

import type { CreateApiEndpointAny } from "../../../../core/definition/endpoint-base";
import { FieldDataType } from "../../../../core/definition/enums";
import type { ReactFormFieldProps } from "../../../_shared/react-types";
import type { DateWidgetSchema } from "../../../_shared/schema-constraints";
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
import { pickerDateFromUtcDay, utcDayFromPickerDate } from "./calendar-date";
import type { DateFieldWidgetConfig } from "./types";

export function DateFieldWidget<
  TEndpoint extends CreateApiEndpointAny,
  TKey extends (TEndpoint extends CreateApiEndpointAny
    ? TEndpoint["scopedTranslation"]["ScopedTranslationKey"]
    : never),
  TSchema extends DateWidgetSchema,
  TUsage extends FieldUsageConfig,
>({
  field,
  fieldName,
  utcCalendarDay = false,
  localizedDate = true,
}: ReactFormFieldProps<
  TEndpoint,
  TUsage,
  DateFieldWidgetConfig<TKey, TSchema, TUsage>
> & {
  field: FieldValueSource;
  utcCalendarDay?: boolean;
  localizedDate?: boolean;
}): JSX.Element {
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
      <FieldValue
        field={field}
        label={label}
        className={field.className}
        fieldType={FieldDataType.DATE}
      />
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
                <DatePicker
                  {...accessibility}
                  value={
                    utcCalendarDay
                      ? pickerDateFromUtcDay(formField.value)
                      : parseFormDate(formField.value)
                  }
                  onChange={(date) =>
                    formField.onChange(
                      utcCalendarDay ? utcDayFromPickerDate(date) : date,
                    )
                  }
                  ref={formField.ref}
                  onBlur={formField.onBlur}
                  locale={locale}
                  localizedDate={localizedDate}
                  aria-label={field.label && tField(field.label)}
                  placeholder={
                    field.placeholder ? tField(field.placeholder) : undefined
                  }
                  minDate={
                    utcCalendarDay
                      ? pickerDateFromUtcDay(field.minDate)
                      : field.minDate
                  }
                  maxDate={
                    utcCalendarDay
                      ? pickerDateFromUtcDay(field.maxDate)
                      : field.maxDate
                  }
                  disabled={isDisabled || field.disabled || field.readonly}
                  inputClassName={styleClassName.inputClassName}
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

export default DateFieldWidget;
