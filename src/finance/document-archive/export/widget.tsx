"use client";

import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { P } from "next-vibe/ui/components/typography";
import { WidgetHeader } from "next-vibe/ui/components/widget-header";
import { WidgetShell } from "next-vibe/ui/components/widget-shell";
import {
  useWidgetIsInteractive,
  useWidgetNavigation,
  useWidgetResponseOnly,
  useWidgetTranslation,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { EntityPickerFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/entity-picker-field/widget";
import { NumberFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/number-field/widget";
import { FormAlertWidget } from "next-vibe/unified-ui/widgets/interactive/form-alert/widget";
import { SubmitButtonWidget } from "next-vibe/unified-ui/widgets/interactive/submit-button/widget";
import type { JSX } from "react";

import { ArchiveBackButton, ArchiveDownload } from "../widget-parts";
import definition from "./definition";

export function ArchiveExportWidget({
  field,
}: {
  field: typeof definition.POST.fields;
}): JSX.Element {
  const t = useWidgetTranslation<typeof definition.POST>();
  const responseOnly = useWidgetResponseOnly();
  const interactive = useWidgetIsInteractive() && !responseOnly;
  const data = useWidgetValue<typeof definition.POST>();
  const next = data?.next;
  const navigation = useWidgetNavigation();
  return (
    <WidgetShell layout="page">
      <WidgetHeader
        size="page"
        title={t("export.title")}
        subtitle={t("export.description")}
        backButton={<ArchiveBackButton />}
      />
      <FormAlertWidget field={{}} />
      {interactive && !data?.filename && (
        <>
          <EntityPickerFieldWidget
            fieldName="companyId"
            field={field.children.companyId}
          />
          <NumberFieldWidget fieldName="year" field={field.children.year} />
          <SubmitButtonWidget<typeof definition.POST>
            field={{ text: "export.title" }}
          />
        </>
      )}
      {data?.filename && (
        <>
          <P>{data.filename}</P>
          <P>{`${t("fields.count")} · ${data.count}`}</P>
          <P>{t(next === null ? "export.complete" : "export.more")}</P>
          {interactive && (
            <Div className="flex flex-row flex-wrap gap-2">
              <ArchiveDownload
                filename={data.filename}
                contents={data.contents}
                mimeType="application/zip"
              />
              {typeof next === "number" && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    navigation.replace(definition.POST, {
                      data: {
                        companyId: data.selectedCompanyId,
                        year: data.selectedYear,
                        after: next,
                        until: data.snapshot,
                      },
                    })
                  }
                >
                  {t("actions.next")}
                </Button>
              )}
            </Div>
          )}
        </>
      )}
    </WidgetShell>
  );
}
