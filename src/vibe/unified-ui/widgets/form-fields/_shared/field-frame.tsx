"use client";

import { Badge } from "next-vibe/ui/components/badge";
import { Div } from "next-vibe/ui/components/div";
import {
  FormDescription,
  FormItem,
  FormLabel,
  FormMessage,
  useFormField,
} from "next-vibe/ui/components/form/form";
import { Span } from "next-vibe/ui/components/span";
import type { JSX, ReactNode } from "react";

import { cn } from "../../../_shared/cn";
import type {
  FieldStyleClassName,
  RequiredFieldTheme,
} from "../../../_shared/field-config-types";
import { useWidgetLocale } from "../../../_shared/use-widget-context";
import { scopedTranslation } from "../../../hooks/i18n";
import { useFormFieldDescriptionStyle } from "./description-style";
import { FieldInfoTooltip } from "./field-info-tooltip";

interface FieldAccessibility {
  id: string;
  "aria-describedby": string | undefined;
  "aria-invalid": boolean;
  "aria-required": boolean | undefined;
}

interface FieldFrameProps {
  label?: string;
  description?: string;
  required: boolean;
  theme: RequiredFieldTheme;
  styles: FieldStyleClassName;
  className?: string;
  persistentHelp?: boolean;
  validationMessage?: string;
  t(key: string): string;
  children(accessibility: FieldAccessibility): ReactNode;
}

export function FieldFrame(props: FieldFrameProps): JSX.Element {
  return (
    <FormItem
      className={cn(
        props.styles.containerClassName,
        "min-w-0 space-y-0 gap-1.5",
        props.className,
      )}
    >
      <FieldFrameContent {...props} />
    </FormItem>
  );
}

function FieldFrameContent({
  label,
  description,
  required,
  theme,
  styles,
  persistentHelp,
  validationMessage,
  t,
  children,
}: FieldFrameProps): JSX.Element {
  const { formItemId, formDescriptionId, formMessageId, invalid } =
    useFormField();
  const locale = useWidgetLocale();
  const { t: widgetT } = scopedTranslation.scopedT(locale);
  const descriptionStyle = useFormFieldDescriptionStyle(
    theme.descriptionStyle,
    required || persistentHelp,
  );
  const inline =
    description &&
    (required || persistentHelp || descriptionStyle === "inline");
  const disclosure = description && !inline && descriptionStyle === "tooltip";
  const badge = required && theme.style === "badge";
  const hasError = invalid || Boolean(validationMessage);
  const describedBy = [
    (inline || disclosure) && formDescriptionId,
    hasError && formMessageId,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      {(label || disclosure || badge) && (
        <Div className="flex min-w-0 flex-row flex-wrap items-center gap-x-1.5 gap-y-1">
          {label && (
            <FormLabel className={cn(styles.labelClassName, "leading-tight")}>
              {label}
              {required && theme.style === "asterisk" && (
                <Span className="ml-1 font-bold text-info">*</Span>
              )}
            </FormLabel>
          )}
          {disclosure && <FieldInfoTooltip text={description} label={label} />}
          {badge && (
            <Badge variant="secondary" className="px-2 py-0.5 text-xs">
              {widgetT("widgets.formFields.common.required")}
            </Badge>
          )}
        </Div>
      )}
      {(inline || disclosure) && (
        <FormDescription className={inline ? "wrap-break-word" : "sr-only"}>
          {description}
        </FormDescription>
      )}
      {children({
        id: formItemId,
        "aria-describedby": describedBy || undefined,
        "aria-invalid": hasError,
        "aria-required": required || undefined,
      })}
      <FormMessage t={(key) => validationMessage ?? t(key)}>
        {validationMessage}
      </FormMessage>
    </>
  );
}
