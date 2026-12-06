"use client";

import { Alert } from "next-vibe/ui/components/alert";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { Loader2 } from "next-vibe/ui/components/icons/Loader2";
import { LoadingBlock } from "next-vibe/ui/components/loading-block";
import { Section } from "next-vibe/ui/components/section";
import { SectionGroup } from "next-vibe/ui/components/section-group";
import { Span } from "next-vibe/ui/components/span";
import { getElementById } from "next-vibe/ui/lib/dom";
import type { JSX, ReactNode } from "react";
import { useContext, useEffect, useId, useRef, useState } from "react";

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
}): JSX.Element | null {
  if (source === "entered") {
    return null;
  }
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
  const stageId = useId();
  const focusOnTransition = useRef(false);
  const [submittedReview, setSubmittedReview] = useState<{
    label?: string;
    details?: ReactNode;
  }>();
  const confirming = state.kind === "confirming";
  const checking = state.kind === "checking";
  const editingError = state.kind === "editing" ? state.error : undefined;
  const stageProps = { id: stageId, tabIndex: -1 };

  useEffect(() => {
    if (!focusOnTransition.current || checking || confirming) {
      return;
    }
    focusOnTransition.current = false;
    const stage = getElementById(stageId);
    const firstInput =
      state.kind === "editing"
        ? stage?.querySelector<HTMLElement>(
            editingError
              ? '[aria-invalid="true"]:not([disabled])'
              : 'input:not([type="hidden"]):enabled, textarea:enabled, select:enabled, [role="combobox"]:not([aria-disabled="true"]):not([disabled])',
          )
        : undefined;
    (firstInput ?? stage)?.focus();
  }, [checking, confirming, editingError, stageId, state.kind]);

  const advance = (run: () => void): void => {
    focusOnTransition.current = true;
    run();
  };

  if (state.kind === "result") {
    const operationTitle = metadataTitle ?? reviewTitle;
    const receiptTitle = operationTitle
      ? t("resultWithTitle", { title: operationTitle })
      : t("result");
    return (
      <Section {...stageProps} ariaLabel={receiptTitle}>
        <SectionGroup title={receiptTitle}>
          <Div className="flex min-w-0 flex-col gap-3">
            {resultContent}
            <Div className="flex flex-wrap gap-x-2 text-xs text-muted-foreground">
              <Span>{t("reference")}</Span>
              <Span className="break-all">{state.result.receipt.id}</Span>
            </Div>
          </Div>
        </SectionGroup>
      </Section>
    );
  }
  if (state.kind === "checking" && state.recovering) {
    return <LoadingBlock announce message={t("checking")} />;
  }
  if (state.kind === "uncertain") {
    return (
      <Section
        {...stageProps}
        ariaLabel={t("checkStatus")}
        className="flex flex-col items-start gap-3"
      >
        <Alert variant="destructive">{t("uncertain")}</Alert>
        <Button type="button" onClick={() => advance(onRecover)}>
          {t("checkStatus")}
        </Button>
      </Section>
    );
  }
  if (state.kind === "review" || confirming) {
    const title = metadataTitle ?? reviewTitle ?? t("review");
    const currentReview = confirming ? submittedReview : undefined;
    const effectLabel = currentReview?.label ?? confirmLabel;
    return (
      <Section {...stageProps} ariaLabel={title}>
        <SectionGroup title={title}>
          <Div className="flex min-w-0 flex-col gap-3">
            {currentReview?.details ?? reviewDetails}
            {confirming && (
              <Span className="sr-only" aria-live="polite">
                {t("confirming")}
              </Span>
            )}
            <Div className="flex min-w-0 flex-col gap-2 @md:flex-row @md:flex-wrap @md:justify-end">
              {onEdit && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => advance(onEdit)}
                  disabled={confirming}
                >
                  {t("edit")}
                </Button>
              )}
              <Button
                type="button"
                variant={destructive ? "destructive" : "default"}
                className="h-auto min-h-11 gap-2 whitespace-normal break-words py-2 text-center"
                aria-busy={confirming || undefined}
                disabled={confirming || confirmDisabled || !effectLabel}
                onClick={() => {
                  setSubmittedReview({
                    label: confirmLabel,
                    details: reviewDetails,
                  });
                  advance(onConfirm);
                }}
              >
                {confirming ? (
                  <>
                    <Loader2
                      className="size-4 shrink-0 animate-spin"
                      aria-hidden="true"
                    />
                    <Span>{t("confirming")}</Span>
                    <Span className="sr-only">{effectLabel}</Span>
                  </>
                ) : (
                  effectLabel
                )}
              </Button>
            </Div>
          </Div>
        </SectionGroup>
      </Section>
    );
  }
  return (
    <Section
      {...stageProps}
      ariaLabel={reviewLabel ?? t("review")}
      className="flex min-w-0 flex-col gap-3"
    >
      <Section
        inert={checking || undefined}
        className="flex min-w-0 flex-col gap-3"
      >
        {editFields}
      </Section>
      {editingError && (
        <Alert variant="destructive">{errorLabel(editingError)}</Alert>
      )}
      {checking && (
        <Span className="sr-only" aria-live="polite">
          {t("checking")}
        </Span>
      )}
      <Button
        type="button"
        className="min-h-11 gap-2 @md:self-start"
        aria-busy={checking || undefined}
        disabled={checking || editValid === false}
        onClick={() => advance(onReview)}
      >
        {checking && (
          <Loader2
            className="size-4 shrink-0 animate-spin"
            aria-hidden="true"
          />
        )}
        {checking ? t("checking") : (reviewLabel ?? t("review"))}
      </Button>
    </Section>
  );
}
