"use client";

import { Alert } from "next-vibe/ui/components/alert";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { LoadingBlock } from "next-vibe/ui/components/loading-block";
import { SectionGroup } from "next-vibe/ui/components/section-group";
import { Span } from "next-vibe/ui/components/span";
import type { JSX, ReactNode } from "react";
import { useContext } from "react";

import type { UiActionRequest } from "../../../../core/definition/ui-action-result";
import type { CountryLanguage } from "../../../../core/i18n/core/config";
import { scopedTranslation } from "../../../templates/action/i18n";
import { ActionPreviewContext } from "../../../templates/action/preview-context";
import type { ActionState } from "../../../templates/action/use-reviewed-action";

export function ActionFieldSource({
  locale,
  source,
}: {
  locale: CountryLanguage;
  source: "entered" | "fromRecord";
}): JSX.Element {
  return (
    <Span className="self-start rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
      {scopedTranslation.scopedT(locale).t(source)}
    </Span>
  );
}

export function ActionPanel<T>({
  action,
  locale,
  state,
  editFields,
  reviewLabel,
  reviewTitle,
  editValid,
  onReview,
  onConfirm,
  confirmDisabled,
  onRecover,
  onEdit,
  confirmLabel,
  destructive,
  reviewDetails,
  resultContent,
  errorLabel,
}: {
  action: UiActionRequest["action"];
  locale: CountryLanguage;
  state: ActionState<T>;
  editFields?: ReactNode;
  reviewLabel?: string;
  reviewTitle?: string;
  editValid?: boolean;
  onReview: () => void;
  onConfirm: () => void;
  confirmDisabled?: boolean;
  onRecover: () => void;
  onEdit?: () => void;
  confirmLabel?: string;
  destructive?: boolean;
  reviewDetails?: ReactNode;
  resultContent?: ReactNode;
  errorLabel: (reason: string) => string;
}): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const preview = useContext(ActionPreviewContext);
  const metadataTitle =
    preview?.action.method === action.method &&
    preview.action.path.join("/") === action.path.join("/")
      ? preview.title
      : undefined;

  if (state.kind === "result") {
    return (
      <SectionGroup title={t("result")}>
        <Div className="flex min-w-0 flex-col gap-3">
          {resultContent}
          <Div className="flex flex-wrap gap-x-2 text-xs text-muted-foreground">
            <Span>{t("reference")}</Span>
            <Span className="break-all">{state.result.receipt.id}</Span>
          </Div>
        </Div>
      </SectionGroup>
    );
  }
  if (state.kind === "checking" || state.kind === "confirming") {
    return <LoadingBlock message={t(state.kind === "checking" ? "checking" : "confirming")} />;
  }
  if (state.kind === "uncertain") {
    return (
      <Div className="flex flex-col items-start gap-3">
        <Alert variant="destructive">{t("uncertain")}</Alert>
        <Button type="button" onClick={onRecover}>{t("checkStatus")}</Button>
      </Div>
    );
  }
  if (state.kind === "review") {
    return (
      <SectionGroup title={metadataTitle ?? reviewTitle ?? t("review")}>
        <Div className="flex min-w-0 flex-col gap-3">
          {reviewDetails}
          <Div className="flex min-w-0 flex-col gap-2 @md:flex-row @md:flex-wrap @md:justify-end">
            {onEdit && <Button type="button" variant="outline" onClick={onEdit}>{t("edit")}</Button>}
            <Button
              type="button"
              variant={destructive ? "destructive" : "default"}
              className="h-auto min-h-11 whitespace-normal break-words py-2 text-center"
              disabled={confirmDisabled || !confirmLabel}
              onClick={onConfirm}
            >
              {confirmLabel}
            </Button>
          </Div>
        </Div>
      </SectionGroup>
    );
  }
  return (
    <Div className="flex min-w-0 flex-col gap-3">
      {editFields}
      {state.error && <Alert variant="destructive">{errorLabel(state.error)}</Alert>}
      <Button
        type="button"
        className="min-h-11 @md:self-start"
        disabled={editValid === false}
        onClick={onReview}
      >
        {reviewLabel ?? t("review")}
      </Button>
    </Div>
  );
}
