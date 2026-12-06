/**
 * DateTime Field Widget - Platform-agnostic React implementation
 */

"use client";

import { DatePicker } from "next-vibe/ui/components/date-picker";
import { Div } from "next-vibe/ui/components/div";
import { FormField } from "next-vibe/ui/components/form/form";
import { Input } from "next-vibe/ui/components/input";
import type { JSX } from "react";

import type { CreateApiEndpointAny } from "../../../../core/definition/endpoint-base";
import { FieldDataType } from "../../../../core/definition/enums";
import { cn } from "../../../_shared/cn";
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
import type { DateTimeFieldWidgetConfig } from "./types";

/** HH:MM in local time for the time input. */
function toTimeValue(date: Date | undefined): string {
  if (!date) {
    return "";
  }
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

function startOfDay(date: Date | undefined): Date | undefined {
  if (!date) {
    return undefined;
  }
  const day = new Date(date);
  day.setHours(0, 0, 0, 0);
  return day;
}

/** A copy of `date` at the "HH:MM" time, or undefined for a partial value. */
function applyTime(date: Date, time: string): Date | undefined {
  const match = /^(\d{2}):(\d{2})/.exec(time);
  if (!match) {
    return undefined;
  }
  const next = new Date(date);
  next.setHours(Number(match[1]), Number(match[2]), 0, 0);
  return next;
}

/** The picked day, keeping the time already chosen (midnight when none). */
function withTime(day: Date, current: Date | undefined): Date {
  const next = new Date(day);
  next.setHours(
    current?.getHours() ?? 0,
    current?.getMinutes() ?? 0,
    current?.getSeconds() ?? 0,
    current?.getMilliseconds() ?? 0,
  );
  return next;
}

export function DateTimeFieldWidget<
  TEndpoint extends CreateApiEndpointAny,
  TKey extends (TEndpoint extends CreateApiEndpointAny
    ? TEndpoint["scopedTranslation"]["ScopedTranslationKey"]
    : never),
  TSchema extends DateWidgetSchema,
  TUsage extends FieldUsageConfig,
>({
  field,
  fieldName,
}: ReactFormFieldProps<
  TEndpoint,
  TUsage,
  DateTimeFieldWidgetConfig<TKey, TSchema, TUsage>
> & { field: FieldValueSource }): JSX.Element {
  const { t: tField } = useWidgetContext();
  const locale = useWidgetLocale();
  const form = useWidgetForm();
  const isDisabled = useWidgetDisabled();
  const readRole = useFieldReadRole(field.usage);

  const { t: widgetT } = unifiedInterfaceScopedTranslation.scopedT(locale);

  const label = field.label ? tField(field.label) : undefined;

  if (readRole) {
    return (
      <FieldValue
        field={field}
        label={label}
        className={field.className}
        fieldType={FieldDataType.DATETIME}
      />
    );
  }

  if (!form || !fieldName) {
    return <Div>{widgetT("widgets.formField.requiresContext")}</Div>;
  }
  const theme = getTheme(field.theme);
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
                <Div className="flex min-w-0 gap-2">
                  <DatePicker
                    {...accessibility}
                    className="min-w-0 flex-1"
                    value={parseFormDate(formField.value)}
                    onChange={(date) =>
                      formField.onChange(
                        date
                          ? withTime(date, parseFormDate(formField.value))
                          : null,
                      )
                    }
                    ref={formField.ref}
                    onBlur={formField.onBlur}
                    locale={locale}
                    aria-label={field.label && tField(field.label)}
                    minDate={startOfDay(field.minDateTime)}
                    maxDate={field.maxDateTime}
                    disabled={isDisabled || field.disabled || field.readonly}
                    inputClassName={styleClassName.inputClassName}
                    name={formField.name}
                  />
                  <Input
                    {...accessibility}
                    id={`${accessibility.id}-secondary`}
                    type="time"
                    aria-label={widgetT("widgets.formFields.common.time")}
                    value={toTimeValue(parseFormDate(formField.value))}
                    onChange={(e) => {
                      const current = parseFormDate(formField.value);
                      const next = applyTime(
                        current ?? new Date(new Date().setHours(0, 0, 0, 0)),
                        e.target.value,
                      );
                      if (next) {
                        formField.onChange(next);
                      }
                    }}
                    onBlur={formField.onBlur}
                    disabled={isDisabled || field.disabled || field.readonly}
                    className={cn(
                      "h-10 w-28 shrink-0",
                      styleClassName.inputClassName,
                    )}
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

export default DateTimeFieldWidget;
