"use client";

import { toIntlLocale } from "next-vibe/core/i18n/core/language-utils";
import { Button } from "next-vibe/ui/components/button";
import { DetailField, DetailGrid } from "next-vibe/ui/components/detail-grid";
import { Div } from "next-vibe/ui/components/div";
import { ResultBanner } from "next-vibe/ui/components/result-banner";
import { SectionGroup } from "next-vibe/ui/components/section-group";
import { Span } from "next-vibe/ui/components/span";
import { WidgetHeader } from "next-vibe/ui/components/widget-header";
import { WidgetShell } from "next-vibe/ui/components/widget-shell";
import {
  useWidgetEndpointMutations,
  useWidgetForm,
  useWidgetIsInteractive,
  useWidgetLocale,
  useWidgetNavigation,
  useWidgetResponseOnly,
  useWidgetTranslation,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { FormAlertWidget } from "next-vibe/unified-ui/widgets/interactive/form-alert/widget";
import { type JSX, useState } from "react";

import { LineType } from "../../../enum";
import { journalDraftFromTemplate } from "../model";
import { JournalTemplateBackButton } from "../widget";
import definition from "./definition";

export function JournalTemplateDetailWidget(): JSX.Element {
  const data = useWidgetValue<typeof definition.GET>();
  const form = useWidgetForm<typeof definition.GET>();
  const navigation = useWidgetNavigation();
  const t = useWidgetTranslation<typeof definition.GET>();
  const locale = toIntlLocale(useWidgetLocale());
  const interactive = useWidgetIsInteractive();
  const responseOnly = useWidgetResponseOnly();
  const companyId = form.watch("companyId");
  const templateId = form.watch("templateId");
  const read = useWidgetEndpointMutations()?.read;
  const [applying, setApplying] = useState(false);
  const [applyError, setApplyError] = useState<string>();
  const showActions = interactive && !responseOnly;
  const template =
    data &&
    (!companyId || data.scopeCompanyId === companyId) &&
    (!templateId || data.id === templateId)
      ? data
      : undefined;
  const amountFormat = template
    ? new Intl.NumberFormat(locale, {
        style: "currency",
        currency: template.currency,
        maximumFractionDigits: 4,
      })
    : undefined;
  const apply = async (): Promise<void> => {
    if (!template || applying || !template.canApply) {
      return;
    }
    setApplying(true);
    setApplyError(undefined);
    try {
      const current = read?.refetchResult
        ? await read.refetchResult()
        : undefined;
      if (current?.success === false) {
        setApplyError(current.message);
        return;
      }
      const parsed = definition.GET.responseSchema.safeParse(
        current?.data ?? template,
      );
      if (!parsed.success || parsed.data.id !== template.id) {
        setApplyError(t("notFound"));
        return;
      }
      const selectedCompany =
        form.getValues("companyId") || template.scopeCompanyId;
      if (
        !parsed.data.canApply ||
        parsed.data.scopeCompanyId !== selectedCompany
      ) {
        setApplyError(t("errors.forbidden"));
        return;
      }
      const draft = journalDraftFromTemplate({
        ...parsed.data,
        companyId: selectedCompany,
      });
      const { default: endpoint } = await import("../../create/definition");
      navigation.push(endpoint.POST, { data: draft });
    } catch {
      setApplyError(t("errors.server"));
    } finally {
      setApplying(false);
    }
  };

  return (
    <WidgetShell layout="page">
      <WidgetHeader
        size="page"
        title={template?.name ?? t("detailTitle")}
        subtitle={template?.description ?? t("detailDescription")}
        backButton={showActions && <JournalTemplateBackButton />}
        actions={
          showActions &&
          template?.canApply && (
            <Button
              type="button"
              disabled={applying || read?.isFetching}
              onClick={() => void apply()}
            >
              {t("useInDraft")}
            </Button>
          )
        }
      />
      <FormAlertWidget field={{}} />
      {applyError && <ResultBanner variant="danger" title={applyError} />}
      {showActions && template?.canApply && (
        <Span className="text-sm text-muted-foreground">
          {t("reviewDraft")}
        </Span>
      )}
      {template?.memo && (
        <DetailField label={t("memo")} value={template.memo} />
      )}
      {template && (
        <SectionGroup title={t("lines")}>
          {template.lines.map((line) => (
            <Div key={line.position} className="border-b py-2">
              <DetailGrid columns={3}>
                <DetailField label={t("account")} value={line.accountLabel} />
                <DetailField
                  label={t("side")}
                  value={t(line.type === LineType.DEBIT ? "debit" : "credit")}
                />
                <DetailField
                  label={t("amount")}
                  value={amountFormat?.format(line.amount)}
                />
                {line.description && (
                  <DetailField
                    label={t("lineDescription")}
                    value={line.description}
                  />
                )}
              </DetailGrid>
            </Div>
          ))}
        </SectionGroup>
      )}
    </WidgetShell>
  );
}
