"use client";

import {
  ErrorResponseTypes,
  fail,
  success,
} from "next-vibe/core/route/response.schema";
import { Alert } from "next-vibe/ui/components/alert";
import { Button } from "next-vibe/ui/components/button";
import { Checkbox } from "next-vibe/ui/components/checkbox";
import { DetailField, DetailGrid } from "next-vibe/ui/components/detail-grid";
import { Div } from "next-vibe/ui/components/div";
import { Input } from "next-vibe/ui/components/input";
import { Label } from "next-vibe/ui/components/label";
import { Link } from "next-vibe/ui/components/link";
import { Span } from "next-vibe/ui/components/span";
import { copyToClipboard } from "next-vibe/ui/lib/clipboard";
import {
  useWidgetDisabled,
  useWidgetLocale,
  useWidgetLogger,
  useWidgetUser,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { apiClient } from "next-vibe/unified-ui/hooks/store";
import { scopedTranslation as actionTranslation } from "next-vibe/unified-ui/templates/action/i18n";
import { formatActionAmount } from "next-vibe/unified-ui/templates/action/model";
import { useReviewedAction } from "next-vibe/unified-ui/templates/action/use-reviewed-action";
import {
  ActionFieldSource,
  ActionPanel,
} from "next-vibe/unified-ui/widgets/containers/admin-form/action-panel";
import { type JSX, useId, useState } from "react";
import { z } from "zod";

import revokeEndpoints from "./[id]/definition";
import {
  accountRecords,
  apiKeyCreateAction,
  apiKeyCreateDraftSchema,
  apiKeyNameSchema,
  apiKeyRevokeAction,
  keyRecords,
  type revokeKeyInputSchema,
} from "./action";
import { API_KEY_PROVIDER_POLICIES_PATH } from "./constants";
import definitions from "./definition";
import { scopedTranslation } from "./i18n";
import reviewDefinitions from "./review/definition";

type KeyTarget = z.infer<typeof revokeKeyInputSchema>;
const keySelection = z.strictObject({ id: z.uuid() });

function useKeyActionContext(): {
  locale: ReturnType<typeof useWidgetLocale>;
  logger: ReturnType<typeof useWidgetLogger>;
  user: ReturnType<typeof useWidgetUser>;
  disabled: boolean;
  t: ReturnType<typeof scopedTranslation.scopedT>["t"];
  actionT: ReturnType<typeof actionTranslation.scopedT>["t"];
} {
  const locale = useWidgetLocale();
  return {
    locale,
    logger: useWidgetLogger(),
    user: useWidgetUser(),
    disabled: useWidgetDisabled(),
    t: scopedTranslation.scopedT(locale).t,
    actionT: actionTranslation.scopedT(locale).t,
  };
}

export function ApiKeyCreationAction({
  canReview = true,
  onChanged,
}: {
  canReview?: boolean;
  onChanged: () => void;
}): JSX.Element | null {
  const user = useWidgetUser();
  return user.isPublic ? null : (
    <BoundKeyCreation
      key={user.id}
      ownerId={user.id}
      canReview={canReview}
      onChanged={onChanged}
    />
  );
}

function BoundKeyCreation({
  ownerId,
  canReview,
  onChanged,
}: {
  ownerId: string;
  canReview: boolean;
  onChanged: () => void;
}): JSX.Element {
  const { locale, logger, user, disabled, t, actionT } = useKeyActionContext();
  const nameId = useId();
  const capId = useId();
  const policiesId = useId();
  const [draftName, setName] = useState<string>();
  const [draftCap, setCap] = useState<string>();
  const [draftAccepted, setAccepted] = useState<boolean>();
  const action = useReviewedAction({
    logger,
    action: apiKeyCreateAction,
    records: accountRecords(ownerId),
    scope: { kind: "self", userId: ownerId },
    storageKey: `reviewed-action:api-key-create:${ownerId}`,
    inputSchema: apiKeyCreateDraftSchema,
    evaluate: async (input, review) => {
      const result = await apiClient.fetch(
        reviewDefinitions.GET,
        logger,
        user,
        {
          review: {
            ...review,
            kind: "create",
            name: input.name.trim(),
            monthlySpendLimit: input.cap === "" ? undefined : Number(input.cap),
          },
        },
        undefined,
        locale,
      );
      return result.success ? success(result.data.evaluation) : result;
    },
    execute: async (input, review) => {
      const result = await apiClient.mutate(
        definitions.POST,
        logger,
        user,
        {
          name: input.name.trim(),
          monthlySpendLimit: input.cap === "" ? undefined : Number(input.cap),
<<<<<<< Updated upstream
          acceptProviderPolicies: input.acceptProviderPolicies,
=======
>>>>>>> Stashed changes
          review,
        },
        undefined,
        locale,
      );
      return result.success
        ? success({
            result: result.data.actionResult,
            secret: result.data.key || undefined,
          })
        : result;
    },
    onResult: onChanged,
  });
  const { state, secret } = action;
  const restored = state.kind === "editing" ? state.input : undefined;
  const name = draftName ?? restored?.name ?? "";
  const cap = draftCap ?? restored?.cap ?? "";
<<<<<<< Updated upstream
  const accepted = draftAccepted ?? restored?.acceptProviderPolicies ?? false;
  const parsed = apiKeyCreateDraftSchema.safeParse({
    name,
    cap,
    acceptProviderPolicies: accepted,
  });
  const capValid = apiKeyCreateDraftSchema.safeParse({
    name: "valid",
    cap,
    acceptProviderPolicies: true,
=======
  const parsed = apiKeyCreateDraftSchema.safeParse({ name, cap });
  const capValid = apiKeyCreateDraftSchema.safeParse({
    name: "valid",
    cap,
>>>>>>> Stashed changes
  }).success;
  const reviewName =
    state.kind === "review" ? state.input.name.trim() : undefined;
  const effect =
    state.kind === "review"
      ? state.review.effects.find(
          ({ account }) => account === "monthlyCreditCap",
        )
      : undefined;
  const confirmLabel =
    reviewName === undefined
      ? undefined
      : effect
        ? actionT("keyCreateCapped", {
            name: reviewName,
            amount: formatActionAmount(effect.delta, effect.unit, locale),
          })
        : actionT("keyCreateUncapped", { name: reviewName });

  const check = (): void => {
    if (parsed.success && canReview && !disabled) {
      action.check(parsed.data);
    }
  };

  return (
    <ActionPanel
      action={apiKeyCreateAction}
      locale={locale}
      state={state}
      reviewLabel={actionT("keyCreateReview")}
      editValid={parsed.success && canReview && !disabled}
      onReview={check}
      onConfirm={action.confirm}
      confirmDisabled={disabled}
      onRecover={action.recover}
      onEdit={action.edit}
      errorLabel={(reason) =>
        actionT(
          reason === "keyIneligible" ||
            reason === "keyActiveLimit" ||
            reason === "invalidSelection"
            ? reason
            : "unavailable",
        )
      }
      confirmLabel={confirmLabel}
      reviewDetails={
        reviewName !== undefined && (
          <DetailField label={t("create.form.name")} value={reviewName} />
        )
      }
      resultContent={
        state.kind === "result" && (
          <>
            <Alert variant="success">
              {actionT("keyCreated", { name: state.input.name.trim() })}
            </Alert>
            {secret ? (
              <Div className="flex min-w-0 flex-col gap-2 rounded-lg border border-primary/40 bg-primary/5 p-3">
                <Span className="text-sm font-semibold">
                  {t("widget.newKeyTitle")}
                </Span>
                <Span className="text-sm text-muted-foreground">
                  {t("widget.newKeyHint")}
                </Span>
                <Span className="break-all font-mono text-xs">{secret}</Span>
                <Button
                  type="button"
                  className="self-start"
                  onClick={async () => {
                    if (await copyToClipboard(secret, logger)) {
                      action.clearSecret();
                    }
                  }}
                >
                  {t("widget.copy")}
                </Button>
              </Div>
            ) : (
              <Span className="text-sm text-muted-foreground">
                {actionT("keySecretUnavailable")}
              </Span>
            )}
            {secret ? (
              <Button
                type="button"
                variant="outline"
                className="self-start"
                onClick={action.clearSecret}
              >
                {t("widget.dismiss")}
              </Button>
            ) : (
              <Button
                type="button"
                variant="outline"
                className="self-start"
                onClick={() => {
                  action.edit();
                  setName("");
                  setCap("");
<<<<<<< Updated upstream
                  setAccepted(false);
=======
>>>>>>> Stashed changes
                }}
              >
                {t("widget.create")}
              </Button>
            )}
          </>
        )
      }
      editFields={
        <>
          <Div className="flex flex-col gap-1">
            <Label htmlFor={nameId}>{t("widget.nameLabel")}</Label>
            <ActionFieldSource locale={locale} source="entered" />
            <Input
              id={nameId}
              name="apiKeyName"
              value={name}
              onChange={(event) => setName(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  check();
                }
              }}
              placeholder={t("widget.namePlaceholder")}
              aria-invalid={
                name !== "" && !apiKeyNameSchema.safeParse(name).success
              }
              disabled={!canReview || disabled}
            />
            {name !== "" && !apiKeyNameSchema.safeParse(name).success && (
              <Span className="text-sm text-destructive">
                {actionT("keyNameInvalid")}
              </Span>
            )}
          </Div>
          <Div className="flex flex-col gap-1">
            <Label htmlFor={capId}>{t("widget.createLimitLabel")}</Label>
            <ActionFieldSource locale={locale} source="entered" />
            <Input
              id={capId}
              name="apiKeyMonthlySpendLimit"
              value={cap}
              keyboardType="numeric"
              onChange={(event) => setCap(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  check();
                }
              }}
              placeholder={t("widget.limitPlaceholder")}
              aria-invalid={!capValid}
              disabled={!canReview || disabled}
            />
            <Span
              className={
                capValid
                  ? "text-sm text-muted-foreground"
                  : "text-sm text-destructive"
              }
            >
              {actionT("keyCapInvalid")}
            </Span>
          </Div>
          <Div className="flex items-start gap-3 rounded-lg border border-border p-3">
            <Checkbox
              id={policiesId}
              className="mt-0.5"
              checked={accepted}
              onCheckedChange={setAccepted}
              disabled={!canReview || disabled}
            />
            <Div className="flex min-w-0 flex-col gap-1">
              <Label
                htmlFor={policiesId}
                className="cursor-pointer text-sm leading-snug"
              >
                {t("create.form.acceptProviderPolicies")}
              </Label>
              <Link
                href={`/${locale}/${API_KEY_PROVIDER_POLICIES_PATH}`}
                target="_blank"
                className="self-start text-xs font-medium text-primary hover:underline"
              >
                {t("create.form.providerPoliciesLink")}
              </Link>
            </Div>
          </Div>
        </>
      }
    />
  );
}

export function ApiKeyRevocationAction({
  id,
  onChanged,
  onClose,
}: {
  id: string;
  onChanged: () => void;
  onClose?: () => void;
}): JSX.Element | null {
  const user = useWidgetUser();
  return user.isPublic ? null : (
    <BoundKeyRevocation
      key={`${user.id}:${id}`}
      id={id}
      ownerId={user.id}
      onChanged={onChanged}
      onClose={onClose}
    />
  );
}

function BoundKeyRevocation({
  id,
  ownerId,
  onChanged,
  onClose,
}: {
  id: string;
  ownerId: string;
  onChanged: () => void;
  onClose?: () => void;
}): JSX.Element {
  const { locale, logger, user, disabled, t, actionT } = useKeyActionContext();
  const [target, setTarget] = useState<KeyTarget>();
  const action = useReviewedAction({
    logger,
    action: apiKeyRevokeAction,
    records: keyRecords(id),
    scope: { kind: "self", userId: ownerId },
    storageKey: `reviewed-action:api-key-revoke:${ownerId}:${id}`,
    inputSchema: keySelection,
    initialInput: { id },
    evaluate: async (input, review) => {
      const result = await apiClient.fetch(
        reviewDefinitions.GET,
        logger,
        user,
        { review: { ...review, kind: "revoke", id: input.id } },
        undefined,
        locale,
      );
      if (!result.success) {
        return result;
      }
      if (result.data.key && result.data.key.id !== id) {
        return fail({
          message: actionT("invalidSelection"),
          errorType: ErrorResponseTypes.CONFLICT,
        });
      }
      setTarget(result.data.key);
      return success(result.data.evaluation);
    },
    execute: async (input, review) => {
      const result = await apiClient.mutate(
        revokeEndpoints.DELETE,
        logger,
        user,
        { review },
        { id: input.id },
        locale,
      );
      return result.success
        ? success({ result: result.data.actionResult })
        : result;
    },
    onResult: onChanged,
  });
  const label = target
    ? actionT("keyTarget", { name: target.name, prefix: target.keyPrefix })
    : id;

  return (
    <Div className="flex min-w-0 flex-col gap-3">
      <ActionPanel
        action={apiKeyRevokeAction}
        locale={locale}
        state={action.state}
        reviewLabel={actionT("keyRevokeReview")}
        reviewTitle={actionT("keyRevokeReview")}
        destructive
        onReview={() => action.check({ id })}
        onConfirm={action.confirm}
        confirmDisabled={!target || disabled}
        onRecover={action.recover}
        errorLabel={(reason) =>
          actionT(
            reason === "invalidSelection" || reason === "keyUnavailable"
              ? reason
              : "unavailable",
          )
        }
        confirmLabel={actionT("keyRevokeConfirm", { name: label })}
        reviewDetails={
          <>
            <ActionFieldSource locale={locale} source="fromRecord" />
            <DetailGrid columns={2}>
              <DetailField
                label={t("create.form.name")}
                value={target?.name ?? id}
              />
              {target && (
                <DetailField
                  label={t("create.response.keyPrefix")}
                  value={target.keyPrefix}
                />
              )}
            </DetailGrid>
            <Span className="text-sm text-muted-foreground">
              {t("widget.revokeConfirm")}
            </Span>
          </>
        }
        resultContent={
          <Alert variant="success">
            {actionT("keyRevoked", { name: label })}
          </Alert>
        }
      />
      {onClose &&
        action.state.kind !== "checking" &&
        action.state.kind !== "confirming" && (
          <Button
            type="button"
            variant="outline"
            className="self-start"
            onClick={onClose}
          >
            {action.state.kind === "result"
              ? t("widget.dismiss")
              : t("widget.cancel")}
          </Button>
        )}
    </Div>
  );
}
