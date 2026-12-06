"use client";

import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { ChevronDown } from "next-vibe/ui/components/icons/ChevronDown";
import { type JSX, type ReactNode, useId, useState } from "react";

import { cn } from "../../_shared/cn";
import { useWidgetLocale } from "../../_shared/use-widget-context";
import { scopedTranslation } from "../../analytics/i18n";

export function ReportControls({
  collapsible,
  actions,
  children,
}: {
  collapsible: boolean;
  actions?: ReactNode;
  children: ReactNode;
}): JSX.Element {
  const id = useId();
  const [open, setOpen] = useState(false);
  const { t } = scopedTranslation.scopedT(useWidgetLocale());
  return (
    <Div className="flex min-w-0 flex-col gap-2">
      {(collapsible || actions) && (
        <Div className="flex flex-wrap items-center gap-2 sm:hidden">
          {collapsible && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="min-h-11"
              aria-controls={id}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {t("analytics.chart.filters")}
              <ChevronDown
                className={cn("size-4", open && "rotate-180")}
                aria-hidden="true"
              />
            </Button>
          )}
          {actions}
        </Div>
      )}
      <Div
        id={id}
        className={cn(
          "flex min-w-0 flex-wrap items-end gap-2 rounded-md border bg-card p-3",
          collapsible && !open && "hidden sm:flex",
        )}
      >
        {children}
      </Div>
    </Div>
  );
}
