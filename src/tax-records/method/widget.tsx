"use client";

import { Button } from "next-vibe/ui/components/button";
import { ResultBanner } from "next-vibe/ui/components/result-banner";
import { P } from "next-vibe/ui/components/typography";
import { WidgetShell } from "next-vibe/ui/components/widget-shell";
import {
  useWidgetForm,
  useWidgetIsInteractive,
  useWidgetLogger,
  useWidgetNavigation,
  useWidgetTranslation,
  useWidgetUser,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { useApiQuery } from "next-vibe/unified-ui/hooks/use-api-query";
import {
  AdminForm,
  AdminFormSection,
} from "next-vibe/unified-ui/widgets/containers/admin-form/widget";
import { BooleanFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/boolean-field/widget";
import { EntityPickerFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/entity-picker-field/widget";
import { NumberFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/number-field/widget";
import { SelectFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/select-field/widget";
import { TextFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/text-field/widget";
import { FormAlertWidget } from "next-vibe/unified-ui/widgets/interactive/form-alert/widget";
import { SubmitButtonWidget } from "next-vibe/unified-ui/widgets/interactive/submit-button/widget";
import { type JSX, useState } from "react";

import taxRecords from "../definition";
import { RecordMethod } from "../enum";
import { exampleCompany } from "../fields";
import { recordYearSchema } from "../period";
import type definition from "./definition";

export default function TaxRecordMethodForm({
  field,
}: {
  field: typeof definition.POST.fields;
}): JSX.Element {
  const t = useWidgetTranslation<typeof definition.POST>();
  const result = useWidgetValue<typeof definition.POST>();
  const form = useWidgetForm<typeof definition.POST>();
  const navigation = useWidgetNavigation();
  const logger = useWidgetLogger();
  const user = useWidgetUser();
  const interactive = useWidgetIsInteractive();
  const [currentYear] = useState(() => new Date().getUTCFullYear());
  const [companyId, rawYear, method] = form.watch([
    "companyId",
    "year",
    "method",
  ]);
  const parsedYear = recordYearSchema.safeParse(rawYear ?? currentYear);
  const year = parsedYear.data;
  const { data: lookup } = useApiQuery({
    endpoint: taxRecords.GET,
    requestData: {
      companyId: companyId ?? exampleCompany,
      year: year ?? currentYear,
      page: 1,
    },
    options: {
      enabled:
        interactive && Boolean(companyId && year) && !result?.workspaceMethod,
    },
    logger,
    user,
  });
  const available =
    lookup && lookup.company.id === companyId && lookup.period.year === year
      ? lookup.flatRateSources.length > 0
      : undefined;

  if (result?.workspaceMethod) {
    return (
      <WidgetShell layout="page">
        <ResultBanner
          variant="success"
          title={t("method.saved")}
          message={t(result.workspaceMethod)}
        />
        {navigation.canGoBack && (
          <Button onClick={() => navigation.pop()}>{t("back")}</Button>
        )}
      </WidgetShell>
    );
  }
  return (
    <AdminForm
      title={t("method.title")}
      description={t("method.description")}
      backButton={
        navigation.canGoBack && (
          <Button variant="ghost" onClick={() => navigation.pop()}>
            {t("back")}
          </Button>
        )
      }
      primaryAction={
        <SubmitButtonWidget<typeof definition.POST> field={{ text: "save" }} />
      }
    >
      <AdminFormSection title={t("fields.method")} columns={2}>
        <EntityPickerFieldWidget
          fieldName="companyId"
          field={field.children.companyId}
        />
        <NumberFieldWidget fieldName="year" field={field.children.year} />
        <SelectFieldWidget
          fieldName="method"
          field={{
            ...field.children.method,
            options: field.children.method.options.map((option) => ({
              ...option,
              disabled:
                option.value === RecordMethod.FLAT_RATE && available === false,
            })),
          }}
        />
      </AdminFormSection>
      {method === RecordMethod.FLAT_RATE && (
        <AdminFormSection title={t("method.confirmEligibility")}>
          <P className="text-sm">{t("method.eligibilityDetails")}</P>
          <BooleanFieldWidget
            fieldName="eligibilityConfirmed"
            field={field.children.eligibilityConfirmed}
          />
          <TextFieldWidget
            fieldName="eligibilityReference"
            field={field.children.eligibilityReference}
          />
        </AdminFormSection>
      )}
      {available === false && (
        <P className="text-sm">{t("list.flatRateUnverified")}</P>
      )}
      <P className="text-sm">{t("list.ledger")}</P>
      <FormAlertWidget field={{}} />
    </AdminForm>
  );
}
