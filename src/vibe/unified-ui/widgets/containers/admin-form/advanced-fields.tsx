"use client";

import { Button } from "next-vibe/ui/components/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "next-vibe/ui/components/collapsible";
import { ChevronDown } from "next-vibe/ui/components/icons/ChevronDown";
import { type JSX, type ReactNode, useState } from "react";
import { useFormState, useWatch } from "react-hook-form";

import { cn } from "../../../_shared/cn";
import {
  useWidgetForm,
  useWidgetLocale,
} from "../../../_shared/use-widget-context";
import { scopedTranslation } from "../../../hooks/i18n";
import { shouldKeepAdvancedFieldOpen } from "./advanced-field-schema";

/** Keep advanced inputs mounted and reveal any field carrying form state. */
export function AdminAdvancedFields({
  fieldNames,
  children,
  className,
}: {
  fieldNames: string[];
  children: ReactNode;
  className?: string;
}): JSX.Element {
  const form = useWidgetForm();
  const locale = useWidgetLocale();
  const { t } = scopedTranslation.scopedT(locale);
  const [expanded, setExpanded] = useState(false);
  const formState = useFormState({
    control: form.control,
    name: fieldNames,
  });
  // Subscribe to changes, then read the current value so early prefills are included.
  useWatch({ control: form.control, name: fieldNames });
  const keepOpen = fieldNames.some((name) => {
    const { invalid } = form.getFieldState(name, formState);
    return shouldKeepAdvancedFieldOpen(form.getValues(name), invalid);
  });
  const open = expanded || keepOpen;

  return (
    <Collapsible
      open={open}
      onOpenChange={(next) => {
        if (!keepOpen) {
          setExpanded(next);
        }
      }}
      className="min-w-0 @lg:col-span-2"
    >
      <CollapsibleTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          aria-disabled={keepOpen || undefined}
          className="-ml-2 min-h-11 justify-start gap-2"
        >
          <ChevronDown className={cn("size-4", open && "rotate-180")} />
          {t("widgets.adminForm.advanced")}
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent
        forceMount
        className={cn("pt-2", className, !open && "hidden")}
      >
        {children}
      </CollapsibleContent>
    </Collapsible>
  );
}
