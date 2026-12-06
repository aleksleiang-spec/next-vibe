/**
 * Admin Revoke Credits - Widget
 * Web: account, pack or amount, reason, note; then the result per pack.
 * CLI/MCP: the summary line plus one line per drained pack.
 */

"use client";

import { isAgentPlatform, isCliPlatform } from "next-vibe/platforms/platforms";
import { DetailField, DetailGrid } from "next-vibe/ui/components/detail-grid";
import { Div } from "next-vibe/ui/components/div";
import { Pre } from "next-vibe/ui/components/pre";
import { ResultBanner } from "next-vibe/ui/components/result-banner";
import { withValue } from "next-vibe/unified-ui/_shared/field-helpers";
import {
  useWidgetLocale,
  useWidgetPlatform,
  useWidgetResponseOnly,
  useWidgetTranslation,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { AdminForm } from "next-vibe/unified-ui/widgets/containers/admin-form/widget";
import { NumberFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/number-field/widget";
import { SelectFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/select-field/widget";
import { TextareaFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/textarea-field/widget";
import { UuidFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/uuid-field/widget";
import { NavigateButtonWidget } from "next-vibe/unified-ui/widgets/interactive/navigate-button/widget";
import { SubmitButtonWidget } from "next-vibe/unified-ui/widgets/interactive/submit-button/widget";
import type { JSX } from "react";

import type definition from "./definition";

export function AdminRevokeCreditsWidget({
  field: { children },
}: {
  field: (typeof definition.POST)["fields"];
}): JSX.Element {
  const t = useWidgetTranslation<typeof definition.POST>();
  const locale = useWidgetLocale();
  const result = useWidgetValue<typeof definition.POST>();
  const platform = useWidgetPlatform();
  const responseOnly = useWidgetResponseOnly();
  const format = new Intl.NumberFormat(locale);

  if (responseOnly && (isCliPlatform(platform) || isAgentPlatform(platform))) {
    return (
      <Pre>
        {result
          ? [
              result.message,
              ...result.packs.map(
                (pack) =>
                  `${t("post.response.packId")} ${pack.packId}: -${format.format(pack.revoked)} (${t("post.response.remaining")} ${format.format(pack.remaining)})`,
              ),
            ].join("\n")
          : ""}
      </Pre>
    );
  }

  return (
    <AdminForm
      title={t("post.title")}
      description={t("post.widget.hint")}
      backButton={<NavigateButtonWidget field={children.backButton} />}
      primaryAction={<SubmitButtonWidget field={children.submitButton} />}
      result={
        result ? (
          <ResultBanner
            variant={
              result.revokedCredits === 0
                ? "info"
                : result.unrecoveredCredits > 0
                  ? "warning"
                  : "success"
            }
            title={result.message}
          >
            <DetailGrid>
              <DetailField
                label={t("post.response.revokedCredits")}
                value={format.format(result.revokedCredits)}
              />
              <DetailField
                label={t("post.response.unrecoveredCredits")}
                value={format.format(result.unrecoveredCredits)}
              />
              <DetailField
                label={t("post.response.balanceAfter")}
                value={format.format(result.balanceAfter)}
              />
              {result.packs.map((pack) => (
                <DetailField
                  key={pack.packId}
                  label={`${t("post.response.packId")} ${pack.packId}`}
                  value={`-${format.format(pack.revoked)} (${t("post.response.remaining")} ${format.format(pack.remaining)})`}
                  mono
                />
              ))}
            </DetailGrid>
          </ResultBanner>
        ) : undefined
      }
    >
      <UuidFieldWidget
        fieldName="userId"
        field={withValue(children.userId, undefined, null)}
      />
      <Div className="grid gap-3 @sm:grid-cols-2">
        <UuidFieldWidget
          fieldName="packId"
          field={withValue(children.packId, undefined, null)}
        />
        <NumberFieldWidget
          fieldName="amount"
          field={withValue(children.amount, undefined, null)}
        />
      </Div>
      <SelectFieldWidget
        fieldName="reason"
        field={withValue(children.reason, undefined, null)}
      />
      <TextareaFieldWidget
        fieldName="note"
        field={withValue(children.note, undefined, null)}
      />
    </AdminForm>
  );
}
