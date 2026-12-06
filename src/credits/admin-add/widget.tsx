"use client";

import type { UiActionResult } from "next-vibe/core/definition/ui-action-result";
import { toIntlLocale } from "next-vibe/core/i18n/core/language-utils";
import { formatDate } from "next-vibe/core/i18n/core/localization-utils";
import {
  ErrorResponseTypes,
  fail,
  success,
} from "next-vibe/core/route/response.schema";
import { Alert } from "next-vibe/ui/components/alert";
import { Button } from "next-vibe/ui/components/button";
import { DetailField, DetailGrid } from "next-vibe/ui/components/detail-grid";
import { Div } from "next-vibe/ui/components/div";
import { EmptyBlock } from "next-vibe/ui/components/empty-block";
import { Input } from "next-vibe/ui/components/input";
import { Label } from "next-vibe/ui/components/label";
import { LoadingBlock } from "next-vibe/ui/components/loading-block";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "next-vibe/ui/components/select";
import { Span } from "next-vibe/ui/components/span";
import { StatusPill } from "next-vibe/ui/components/status-pill";
import { WidgetHeader } from "next-vibe/ui/components/widget-header";
import { WidgetShell } from "next-vibe/ui/components/widget-shell";
import { formatMoney } from "next-vibe/unified-ui/_shared/format-money";
import { useRelatedEntityNavigation } from "next-vibe/unified-ui/_shared/related-entities";
import {
  useWidgetDisabled,
  useWidgetForm,
  useWidgetIsInteractive,
  useWidgetLocale,
  useWidgetLogger,
  useWidgetResponseOnly,
  useWidgetTranslation,
  useWidgetUser,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { apiClient } from "next-vibe/unified-ui/hooks/store";
import { useEndpoint } from "next-vibe/unified-ui/hooks/use-endpoint";
import { scopedTranslation as actionTranslation } from "next-vibe/unified-ui/templates/action/i18n";
import { formatActionAmount } from "next-vibe/unified-ui/templates/action/model";
import { useReviewedAction } from "next-vibe/unified-ui/templates/action/use-reviewed-action";
import {
  ActionFieldSource,
  ActionPanel,
} from "next-vibe/unified-ui/widgets/containers/admin-form/action-panel";
import { EntityPickerFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/entity-picker-field/widget";
import { TextFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/text-field/widget";
import { FormAlertWidget } from "next-vibe/unified-ui/widgets/interactive/form-alert/widget";
import { NavigateButtonWidget } from "next-vibe/unified-ui/widgets/interactive/navigate-button/widget";
import { SubmitButtonWidget } from "next-vibe/unified-ui/widgets/interactive/submit-button/widget";
import { type JSX, useId, useMemo, useState } from "react";
import { z } from "zod";

import { scopedTranslation as subscriptionTranslation } from "@/subscription/i18n";

import { CreditGrantReason } from "../enum";
import { scopedTranslation } from "../i18n";
import { grantAction, grantRecords, grantReviewInputSchema } from "./action";
import definitions from "./definition";

export function GrantRecipientContainer({
  field: { children },
}: {
  field: typeof definitions.GET.fields;
}): JSX.Element {
  const t = useWidgetTranslation<typeof definitions.GET>();
  const value = useWidgetValue<typeof definitions.GET>();
  const isInteractive = useWidgetIsInteractive();
  const responseOnly = useWidgetResponseOnly();
  const navigate = useRelatedEntityNavigation();
  const locale = useWidgetLocale();
  const { t: tSubscription } = subscriptionTranslation.scopedT(locale);
  const numbers = new Intl.NumberFormat(toIntlLocale(locale), {
    maximumFractionDigits: 2,
  });
  const canAct = isInteractive && !responseOnly;
  const formatPrice = (amount: number, currency: string): string =>
    formatMoney(amount, currency, toIntlLocale(locale));

  return (
    <WidgetShell className="min-w-0 gap-4">
      <WidgetHeader title={t("adminAdd.recipient.title")} />
      <Span className="text-sm text-muted-foreground">
        {t("adminAdd.recipient.stepHint")}
      </Span>
      {canAct && (
        <Div className="flex min-w-0 flex-col gap-2 @md:flex-row @md:items-end">
          <Div className="min-w-0 flex-1">
            <TextFieldWidget
              field={children.targetUserId}
              fieldName="targetUserId"
            />
          </Div>
          <SubmitButtonWidget<typeof definitions.GET>
            field={{ text: "adminAdd.recipient.verify" }}
          />
        </Div>
      )}
      <FormAlertWidget field={{}} />
      {value && (
        <Div className="flex min-w-0 flex-col gap-4 rounded-xl border border-success/40 bg-success/5 p-4">
          <Div className="flex min-w-0 flex-wrap items-center gap-2">
            <StatusPill
              status={t("adminAdd.recipient.verified")}
              variant="success"
            />
            <Span className="text-base font-semibold [overflow-wrap:anywhere]">
              {value.email}
            </Span>
          </Div>
          <DetailGrid columns={3}>
            <DetailField
              label={t("adminAdd.recipient.name")}
              value={value.name ?? t("adminAdd.recipient.noName")}
            />
            <DetailField
              label={t("adminAdd.recipient.kind")}
              value={t("adminAdd.recipient.kindAccount", {
                count: value.linkedDevices,
              })}
            />
            <DetailField
              label={t("adminAdd.recipient.subscription")}
              value={
                value.subscription
                  ? [
                      `${tSubscription(value.subscription.planId)} · ${tSubscription(value.subscription.status)}`,
                      ...(value.subscription.lastChargeAmount !== null &&
                      value.subscription.lastChargeCurrency
                        ? [
                            formatPrice(
                              value.subscription.lastChargeAmount,
                              value.subscription.lastChargeCurrency,
                            ),
                          ]
                        : []),
                      ...(value.subscription.currentPeriodEnd
                        ? [
                            t(
                              value.subscription.cancelAtPeriodEnd
                                ? "adminAdd.recipient.endsOn"
                                : "adminAdd.recipient.renewsOn",
                              {
                                date: formatDate(
                                  value.subscription.currentPeriodEnd,
                                  locale,
                                  "PP",
                                ),
                              },
                            ),
                          ]
                        : []),
                    ].join(" · ")
                  : t("adminAdd.recipient.noSubscription")
              }
            />
            <DetailField
              label={t("adminAdd.recipient.balance")}
              value={t("adminAdd.recipient.balanceSplit", {
                total: numbers.format(value.balance + value.freeBalance),
                paid: numbers.format(value.balance),
                free: numbers.format(value.freeBalance),
              })}
            />
            <DetailField
              label={t("adminAdd.recipient.joinedAt")}
              value={formatDate(value.joinedAt, locale, "PP")}
            />
          </DetailGrid>
          <Div className="flex min-w-0 flex-col gap-1">
            <Span className="text-xs font-medium text-muted-foreground">
              {t("adminAdd.recipient.recentGrants")}
            </Span>
            {value.recentGrants.length === 0 ? (
              <Span className="text-sm text-muted-foreground">
                {t("adminAdd.recipient.noGrants")}
              </Span>
            ) : (
              value.recentGrants.map((grant) => (
                <Span
                  key={`${grant.createdAt}-${grant.amount}`}
                  className="text-sm tabular-nums"
                >
                  {t("adminAdd.recipient.grantLine", {
                    count: numbers.format(grant.amount),
                    date: formatDate(grant.createdAt, locale, "PP"),
                  })}
                  {grant.reason && ` · ${t(grant.reason)}`}
                </Span>
              ))
            )}
          </Div>
          {canAct && (
            <Div className="flex flex-col gap-2 border-t pt-3">
              <Span className="text-sm font-medium">
                {t("adminAdd.recipient.nextStep")}
              </Span>
              <Div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  size="sm"
                  onClick={() =>
                    navigate(
                      () =>
                        import("./definition").then(
                          (module) => module.default.POST,
                        ),
                      {
                        data: { targetUserId: value.id },
                      },
                    )
                  }
                >
                  {t("adminAdd.recipient.grant")}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    navigate(
                      () =>
                        import("../history/definition").then(
                          (module) => module.default.GET,
                        ),
                      {
                        data: {
                          targetUserId: value.id,
                          paginationInfo: { page: 1, limit: 50 },
                        },
                      },
                    )
                  }
                >
                  {t("adminAdd.recipient.openLedger")}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    navigate(
                      () =>
                        import("@/users/view/definition").then(
                          (module) => module.default.GET,
                        ),
                      { data: { userId: value.id } },
                    )
                  }
                >
                  {t("adminAdd.recipient.openAccount")}
                </Button>
              </Div>
            </Div>
          )}
        </Div>
      )}
    </WidgetShell>
  );
}

const grantReasonSchema = z.enum(CreditGrantReason);

export function CreditGrantAction({
  recipient,
  onGranted,
}: {
  recipient: { id: string; email: string };
  onGranted?: () => void;
}): JSX.Element | null {
  const user = useWidgetUser();
  return user.isPublic ? null : (
    <BoundCreditGrantAction
      key={`${user.id}:${recipient.id}`}
      recipient={recipient}
      viewerId={user.id}
      onGranted={onGranted}
    />
  );
}

function BoundCreditGrantAction({
  recipient,
  viewerId,
  onGranted,
}: {
  recipient: { id: string; email: string };
  viewerId: string;
  onGranted?: () => void;
}): JSX.Element {
  const locale = useWidgetLocale();
  const logger = useWidgetLogger();
  const user = useWidgetUser();
  const disabled = useWidgetDisabled();
  const { t } = scopedTranslation.scopedT(locale);
  const { t: actionT } = actionTranslation.scopedT(locale);
  const amountId = useId();
  const reasonId = useId();
  const [draftAmount, setAmount] = useState<string>();
  const [draftReason, setReason] =
    useState<z.infer<typeof grantReasonSchema>>();
  const action = useReviewedAction({
    logger,
    storageKey: `reviewed-action:grant:${viewerId}:${recipient.id}`,
    action: grantAction,
    records: grantRecords(recipient.id),
    scope: { kind: "platform" },
    inputSchema: grantReviewInputSchema,
    evaluate: async (input, review) => {
      const response = await apiClient.fetch(
        definitions.GET,
        logger,
        user,
        {
          targetUserId: recipient.id,
          review: {
            ...review,
            amount: Number(input.amount),
            reason: input.reason,
          },
        },
        undefined,
        locale,
      );
      if (!response.success) {
        return response;
      }
      const evaluation = response.data.evaluation;
      if (
        !evaluation ||
        response.data.id !== recipient.id ||
        response.data.email !== recipient.email
      ) {
        return fail({
          message: actionT("invalidSelection"),
          errorType: ErrorResponseTypes.CONFLICT,
        });
      }
      return success(evaluation);
    },
    execute: async (input, review) => {
      const response = await apiClient.mutate(
        definitions.POST,
        logger,
        user,
        {
          targetUserId: recipient.id,
          amount: Number(input.amount),
          reason: input.reason,
          review,
        },
        undefined,
        locale,
      );
      return response.success
        ? success({ result: response.data.actionResult })
        : response;
    },
    onResult: () => {
      void apiClient.refetchEndpoint(definitions.GET, logger, {
        requestData: { targetUserId: recipient.id },
      });
      void import("@/users/view/definition").then(({ GET }) =>
        apiClient.refetchEndpoint(GET, logger, {
          requestData: { userId: recipient.id },
        }),
      );
      onGranted?.();
    },
  });
  const { state } = action;
  const restored = state.kind === "editing" ? state.input : undefined;
  const amount = draftAmount ?? restored?.amount ?? "";
  const reason = draftReason ?? restored?.reason;
  const parsed = grantReviewInputSchema.safeParse({ amount, reason });

  const presets = [
    { amount: "800", reason: CreditGrantReason.FEEDBACK },
    { amount: "3000", reason: CreditGrantReason.TESTER },
  ];

  return (
    <ActionPanel
      action={grantAction}
      locale={locale}
      state={state}
      reviewLabel={actionT("grantReview")}
      reviewTitle={t("adminAdd.post.title")}
      editValid={parsed.success && !disabled}
      onReview={() => {
        if (parsed.success && !disabled) {
          action.check(parsed.data);
        }
      }}
      onConfirm={action.confirm}
      confirmDisabled={disabled}
      onRecover={action.recover}
      onEdit={action.edit}
      errorLabel={(key) =>
        actionT(
          key === "invalidSelection" || key === "grantIneligible"
            ? key
            : "unavailable",
        )
      }
      confirmLabel={
        state.kind === "review"
          ? actionT("grantConfirm", {
              amount: formatGrantCredits(
                state.review.effects,
                state.input.amount,
                locale,
              ),
              target: recipient.email,
            })
          : undefined
      }
      reviewDetails={
        state.kind === "review" && (
          <DetailGrid columns={2}>
            <DetailField
              label={t("adminAdd.recipient.email")}
              value={recipient.email}
            />
            <DetailField
              label={t("adminAdd.post.reason.label")}
              value={t(state.input.reason)}
            />
          </DetailGrid>
        )
      }
      resultContent={
        state.kind === "result" && (
          <GrantReceiptFields
            result={state.result}
            amount={state.input.amount}
            recipient={recipient}
            onNew={() => {
              setAmount("");
              setReason(undefined);
              action.edit();
            }}
          />
        )
      }
      editFields={
        <>
          <Div className="flex flex-col gap-1">
            <Label htmlFor={amountId}>{t("adminAdd.post.amount.label")}</Label>
            <ActionFieldSource locale={locale} source="entered" />
            <Input
              id={amountId}
              name="amount"
              keyboardType="numeric"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              placeholder={t("adminAdd.post.amount.placeholder")}
              aria-invalid={
                amount !== "" &&
                !grantReviewInputSchema.safeParse({
                  amount,
                  reason: CreditGrantReason.FEEDBACK,
                }).success
              }
              disabled={disabled}
            />
            <Span className="text-sm text-muted-foreground">
              {actionT("grantRange")}
            </Span>
          </Div>
          <Div className="flex flex-col gap-1">
            <Label htmlFor={reasonId}>{t("adminAdd.post.reason.label")}</Label>
            <Select
              value={reason ?? ""}
              onValueChange={(value) => {
                const selected = grantReasonSchema.safeParse(value);
                setReason(selected.data);
              }}
              disabled={disabled}
            >
              <SelectTrigger id={reasonId}>
                <SelectValue placeholder={t("adminAdd.post.reason.label")} />
              </SelectTrigger>
              <SelectContent>
                {Object.values(CreditGrantReason).map((value) => (
                  <SelectItem key={value} value={value}>
                    {t(value)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Div>
          <Div className="flex flex-wrap gap-2">
            {presets.map((preset) => (
              <Button
                key={preset.amount}
                type="button"
                variant="outline"
                size="sm"
                disabled={disabled}
                onClick={() => {
                  setAmount(preset.amount);
                  setReason(preset.reason);
                }}
              >
                <Span className="me-1">{t(preset.reason)}</Span>
                <Span>
                  {new Intl.NumberFormat(toIntlLocale(locale)).format(
                    Number(preset.amount),
                  )}
                </Span>
              </Button>
            ))}
          </Div>
        </>
      }
    />
  );
}

function formatGrantCredits(
  effects: UiActionResult["effects"],
  fallback: string,
  locale: ReturnType<typeof useWidgetLocale>,
): string {
  const effect = effects.find(({ account }) => account === "credits");
  return effect
    ? formatActionAmount(effect.delta, effect.unit, locale)
    : fallback;
}

function GrantReceiptFields({
  result,
  amount,
  recipient,
  onNew,
}: {
  result: UiActionResult;
  amount: string;
  recipient: { id: string; email: string };
  onNew: () => void;
}): JSX.Element {
  const locale = useWidgetLocale();
  const navigate = useRelatedEntityNavigation();
  const { t } = scopedTranslation.scopedT(locale);
  const { t: actionT } = actionTranslation.scopedT(locale);
  const pack = result.references.find(
    ({ recordOf }) => recordOf === "creditPack",
  );
  const effect = result.effects.find(({ account }) => account === "credits");
  return (
    <>
      <Alert variant="success">
        {actionT("grantDone", {
          target: recipient.email,
          amount: formatGrantCredits(result.effects, amount, locale),
        })}
      </Alert>
      {effect?.balanceAfter && (
        <DetailField
          label={t("adminAdd.recipient.balance")}
          value={formatActionAmount(effect.balanceAfter, effect.unit, locale)}
        />
      )}
      <Div className="flex flex-wrap gap-2">
        <Button
          type="button"
          onClick={() =>
            navigate(
              () =>
                import("../history/definition").then(
                  (module) => module.default.GET,
                ),
              {
                data: {
                  targetUserId: recipient.id,
                  packId: pack?.id,
                  paginationInfo: { page: 1, limit: 20 },
                },
              },
            )
          }
        >
          {t("adminAdd.recipient.openLedger")}
        </Button>
        <Button type="button" variant="outline" onClick={onNew}>
          {actionT("newGrant")}
        </Button>
      </Div>
    </>
  );
}

export function AdminAddCreditsContainer({
  field: { children },
}: {
  field: typeof definitions.POST.fields;
}): JSX.Element {
  const t = useWidgetTranslation<typeof definitions.POST>();
  const form = useWidgetForm<typeof definitions.POST>();
  const user = useWidgetUser();
  const logger = useWidgetLogger();
  const responseOnly = useWidgetResponseOnly();
  const disabled = useWidgetDisabled();
  const value = useWidgetValue<typeof definitions.POST>();
  const targetUserId = form?.watch("targetUserId");
  const readDefinitions = useMemo(() => ({ GET: definitions.GET }), []);
  const options = useMemo(
    () => ({
      read: {
        initialState: { targetUserId: targetUserId ?? "" },
        queryOptions: {
          enabled: Boolean(targetUserId) && !responseOnly,
          refetchOnWindowFocus: false,
        },
      },
    }),
    [targetUserId, responseOnly],
  );
  const { read } = useEndpoint(readDefinitions, options, logger, user);
  const recipient =
    read.response?.success && read.data?.id === targetUserId
      ? read.data
      : undefined;
  const locale = useWidgetLocale();

  return (
    <WidgetShell padding="sm" className="gap-3">
      <WidgetHeader
        title={t("adminAdd.post.container.title")}
        size="page"
        backButton={
          !responseOnly && <NavigateButtonWidget field={children.backButton} />
        }
      />
      {responseOnly ? (
        value?.message && <Alert variant="success">{value.message}</Alert>
      ) : (
        <>
          {!targetUserId && (
            <>
              <Span className="text-sm text-muted-foreground">
                {t("adminAdd.post.container.description")}
              </Span>
              <EntityPickerFieldWidget
                field={children.targetUserId}
                fieldName="targetUserId"
              />
            </>
          )}
          {targetUserId &&
            !recipient &&
            (read.response?.success === false && !read.isFetching ? (
              <EmptyBlock
                title={t("adminAdd.recipient.loadFailed")}
                action={
                  !disabled
                    ? {
                        label: t("adminAdd.recipient.retry"),
                        onClick: () => void read.refetch(),
                      }
                    : undefined
                }
              />
            ) : (
              <LoadingBlock message={t("adminAdd.recipient.loading")} />
            ))}
          {recipient && (
            <>
              <Div className="flex flex-col items-start gap-1">
                <ActionFieldSource locale={locale} source="fromRecord" />
                <Span className="break-all font-medium">{recipient.email}</Span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={disabled}
                  onClick={() =>
                    form.setValue("targetUserId", "", { shouldDirty: true })
                  }
                >
                  {t("adminAdd.recipient.change")}
                </Button>
              </Div>
              <CreditGrantAction
                recipient={recipient}
                onGranted={() => void read.refetch()}
              />
            </>
          )}
        </>
      )}
    </WidgetShell>
  );
}
