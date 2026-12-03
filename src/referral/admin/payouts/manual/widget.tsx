"use client";

import { isAgentPlatform, isCliPlatform } from "next-vibe/platforms/platforms";
import { Div } from "next-vibe/ui/components/div";
import { Pre } from "next-vibe/ui/components/pre";
import { ResultBanner } from "next-vibe/ui/components/result-banner";
import { withValue } from "next-vibe/unified-ui/_shared/field-helpers";
import {
  useWidgetPlatform,
  useWidgetResponseOnly,
  useWidgetTranslation,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { AdminForm } from "next-vibe/unified-ui/widgets/containers/admin-form/widget";
import { BooleanFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/boolean-field/widget";
import { NumberFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/number-field/widget";
import { SelectFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/select-field/widget";
import { TextFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/text-field/widget";
import { NavigateButtonWidget } from "next-vibe/unified-ui/widgets/interactive/navigate-button/widget";
import { SubmitButtonWidget } from "next-vibe/unified-ui/widgets/interactive/submit-button/widget";
import type { JSX } from "react";

import type definition from "./definition";

export function ManualPayoutWidget({
  field: { children },
}: {
  field: (typeof definition.POST)["fields"];
}): JSX.Element {
  const t = useWidgetTranslation<typeof definition.POST>();
  const result = useWidgetValue<typeof definition.POST>();
  const platform = useWidgetPlatform();
  const responseOnly = useWidgetResponseOnly();
  const title = result?.alreadyRecorded
    ? t("admin.payouts.manual.alreadyRecorded")
    : t("admin.payouts.manual.recorded");
  const payoutId = result
    ? `${t("admin.payouts.manual.payoutId")} ${result.payoutRequestId}`
    : undefined;

  if (responseOnly && (isCliPlatform(platform) || isAgentPlatform(platform))) {
    return <Pre>{result ? `${title}\n${payoutId}` : ""}</Pre>;
  }

  return (
    <AdminForm
      title={t("admin.payouts.manual.title")}
      description={t("admin.payouts.manual.description")}
      backButton={<NavigateButtonWidget field={children.backButton} />}
      primaryAction={<SubmitButtonWidget field={children.submitButton} />}
      result={
        result ? (
          <ResultBanner
            variant={result.alreadyRecorded ? "info" : "success"}
            title={title}
            message={payoutId}
          />
        ) : undefined
      }
    >
      <Div className="grid gap-3 @sm:grid-cols-2">
        <TextFieldWidget
          fieldName="userId"
          field={withValue(children.userId, undefined, null)}
        />
        <NumberFieldWidget
          fieldName="amountCents"
          field={withValue(children.amountCents, undefined, null)}
        />
        <SelectFieldWidget
          fieldName="currency"
          field={withValue(children.currency, undefined, null)}
        />
        <TextFieldWidget
          fieldName="paidOn"
          field={withValue(children.paidOn, undefined, null)}
        />
      </Div>
      <TextFieldWidget
        fieldName="externalReference"
        field={withValue(children.externalReference, undefined, null)}
      />
      <TextFieldWidget
        fieldName="adminNotes"
        field={withValue(children.adminNotes, undefined, null)}
      />
      <BooleanFieldWidget
        fieldName="allowBelowMinimum"
        field={withValue(children.allowBelowMinimum, undefined, null)}
      />
      <BooleanFieldWidget
        fieldName="sendEmail"
        field={withValue(children.sendEmail, undefined, null)}
      />
    </AdminForm>
  );
}
