"use client";

import { Alert, AlertDescription } from "next-vibe/ui/components/alert";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "next-vibe/ui/components/alert-dialog";
import { Button, buttonVariants } from "next-vibe/ui/components/button";
import { Trash2 } from "next-vibe/ui/components/icons/Trash2";
import { WidgetHeader } from "next-vibe/ui/components/widget-header";
import { WidgetShell } from "next-vibe/ui/components/widget-shell";
import { cn } from "next-vibe/unified-ui/_shared/cn";
import {
  useWidgetDisabled,
  useWidgetIsSubmitting,
  useWidgetLocale,
  useWidgetOnSubmit,
  useWidgetResponseOnly,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { UuidFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/uuid-field/widget";
import { FormAlertWidget } from "next-vibe/unified-ui/widgets/interactive/form-alert/widget";
import type { JSX } from "react";

import { scopedTranslation } from "../i18n";
import type definition from "./definition";

/** DELETE: voice id (CLI / tool view) and a confirmed delete. */
export function VoiceDeleteWidget({
  field,
}: {
  field: (typeof definition.DELETE)["fields"];
}): JSX.Element | null {
  const { t } = scopedTranslation.scopedT(useWidgetLocale());
  const value = useWidgetValue<typeof definition.DELETE>();
  const onSubmit = useWidgetOnSubmit();
  const disabled = useWidgetDisabled();
  const submitting = useWidgetIsSubmitting();
  const responseOnly = useWidgetResponseOnly();
  if (responseOnly || disabled || !onSubmit) {
    return value ? (
      <Alert variant="success">
        <AlertDescription>{value.message}</AlertDescription>
      </Alert>
    ) : null;
  }
  return (
    <WidgetShell className="gap-3">
      <WidgetHeader title={t("remove.title")} />
      <UuidFieldWidget fieldName="id" field={field.children.id} />
      <FormAlertWidget field={{}} />
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button
            type="button"
            variant="destructive"
            className="min-h-11 gap-1.5"
            disabled={submitting === true}
          >
            <Trash2 className="size-4" aria-hidden />
            {t("widget.deleteConfirm")}
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent className="w-[calc(100%-2rem)] rounded-xl">
          <AlertDialogHeader>
            <AlertDialogTitle>{t("remove.title")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("widget.deleteDescription")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="min-h-11">
              {t("widget.cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              className={cn(
                buttonVariants({ variant: "destructive" }),
                "min-h-11",
              )}
              onClick={onSubmit}
            >
              {t("widget.deleteConfirm")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </WidgetShell>
  );
}
