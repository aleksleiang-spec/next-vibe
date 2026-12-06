"use client";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { ChevronLeft } from "next-vibe/ui/components/icons/ChevronLeft";
import { ChevronRight } from "next-vibe/ui/components/icons/ChevronRight";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "next-vibe/ui/components/select";
import { Span } from "next-vibe/ui/components/span";
import type { JSX } from "react";

import type { CreateApiEndpointAny } from "../../../../core/definition/endpoint-base";
import { cn } from "../../../_shared/cn";
import type { ReactWidgetProps } from "../../../_shared/react-types";
import type { FieldUsageConfig } from "../../../_shared/types";
import {
  useWidgetForm,
  useWidgetLocale,
} from "../../../_shared/use-widget-context";
import {
  getIconSizeClassName,
  getSpacingClassName,
  getTextSizeClassName,
} from "../../../_shared/widget-helpers";
import { scopedTranslation as reactScopedTranslation } from "../../../hooks/i18n";
import { computePaginationBounds } from "./range";
import type { PaginationWidgetConfig } from "./types";

/**
 * Pagination widget with page navigation and items per page selector
 * Flexible and generic for reuse across the application
 */
export function PaginationWidget<
  TEndpoint extends CreateApiEndpointAny,
  TUsage extends FieldUsageConfig & { response: true },
>({
  field,
  fieldName,
}: ReactWidgetProps<
  TEndpoint,
  TUsage,
  PaginationWidgetConfig<TUsage>
>): JSX.Element {
  const locale = useWidgetLocale();
  const form = useWidgetForm();
  const { t } = reactScopedTranslation.scopedT(locale);
  const {
    showBorder = true,
    padding,
    margin,
    controlsGap,
    elementGap,
    textSize,
    selectWidth,
    iconSize,
  } = field;

  // Get classes from config (no hardcoding!)
  const paddingClass = getSpacingClassName("padding", padding);
  const marginClass = getSpacingClassName("margin", margin);
  const controlsGapClass = getSpacingClassName("gap", controlsGap);
  const elementGapClass = getSpacingClassName("gap", elementGap);
  const textSizeClass = getTextSizeClassName(textSize);
  const iconSizeClass = getIconSizeClassName(iconSize);

  // Select width mapping
  const selectWidthClass =
    selectWidth === "sm"
      ? "w-[60px]"
      : selectWidth === "lg"
        ? "w-[80px]"
        : "w-[70px]";

  if (!field.value) {
    return <Div className={field.className}>—</Div>;
  }

  const pagination = field.value;

  const {
    page,
    limit,
    total,
    totalPages,
    startItem,
    endItem,
    canGoPrevious,
    canGoNext,
  } = computePaginationBounds({
    page: form.watch(`${fieldName}.page`),
    limit: form.watch(`${fieldName}.limit`),
    totalCount: pagination.totalCount,
    pageCount: pagination.pageCount,
  });

  const handlePageChange = (newPage: number): void => {
    // Pagination is auto-refreshed via onChange action in field definition
    if (form) {
      form.setValue(`${fieldName}.page` as string, newPage);
    }
  };

  const handleLimitChange = (newLimit: string): void => {
    const limitValue = Number.parseInt(newLimit, 10);
    // Pagination is auto-refreshed via onChange action in field definition
    if (form) {
      form.setValue(`${fieldName}.limit` as string, limitValue);
      form.setValue(`${fieldName}.page` as string, 1); // Reset to page 1
    }
  };

  return (
    <Div
      className={cn(
        "flex items-center justify-between",
        showBorder && "border-t",
        paddingClass || "pt-4",
        marginClass || "mt-4",
        field.className,
      )}
    >
      <Div
        className={cn(
          "flex items-center text-muted-foreground",
          elementGapClass || "gap-2",
          textSizeClass || "text-sm",
        )}
      >
        <Span>
          {t("widgets.pagination.showing", {
            start: startItem,
            end: endItem,
            total,
          })}
        </Span>
      </Div>

      <Div className={cn("flex items-center", controlsGapClass || "gap-4")}>
        <Div className={cn("flex items-center", elementGapClass || "gap-2")}>
          <Span
            className={cn("text-muted-foreground", textSizeClass || "text-sm")}
          >
            {t("widgets.pagination.itemsPerPage")}
          </Span>
          <Select value={`${limit}`} onValueChange={handleLimitChange}>
            <SelectTrigger className={selectWidthClass}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="20">20</SelectItem>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
            </SelectContent>
          </Select>
        </Div>

        <Div className={cn("flex items-center", elementGapClass || "gap-2")}>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(page - 1)}
            disabled={!canGoPrevious}
          >
            <ChevronLeft className={iconSizeClass || "h-4 w-4"} />
          </Button>

          <Span className={cn("font-medium", textSizeClass || "text-sm")}>
            {t("widgets.pagination.page", {
              current: page,
              total: totalPages,
            })}
          </Span>

          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(page + 1)}
            disabled={!canGoNext}
          >
            <ChevronRight className={iconSizeClass || "h-4 w-4"} />
          </Button>
        </Div>
      </Div>
    </Div>
  );
}

PaginationWidget.displayName = "PaginationWidget";

export default PaginationWidget;
