/**
 * API unlock widgets (web, native, CLI, MCP, AI share them):
 *  - status: why /v1 is limited, today's allowance, when it unlocks on its
 *    own, the newest ID check or appeal, and the button to start one (or
 *    "coming soon" while ID checks are switched off, or the appeal after a
 *    rejection);
 *  - submit: the ID check form with a plain account of what happens to the
 *    photo, then the "sent" confirmation.
 */

"use client";

import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { CheckCircle } from "next-vibe/ui/components/icons/CheckCircle";
import { Shield } from "next-vibe/ui/components/icons/Shield";
import { Li } from "next-vibe/ui/components/li";
import { Link } from "next-vibe/ui/components/link";
import { LoadingBlock } from "next-vibe/ui/components/loading-block";
import { Progress } from "next-vibe/ui/components/progress";
import { Span } from "next-vibe/ui/components/span";
import { P } from "next-vibe/ui/components/typography";
import { Ul } from "next-vibe/ui/components/ul";
import { WidgetShell } from "next-vibe/ui/components/widget-shell";
import {
  useWidgetLocale,
  useWidgetLogger,
  useWidgetNavigation,
  useWidgetTranslation,
  useWidgetUser,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { useEndpoint } from "next-vibe/unified-ui/hooks/use-endpoint";
import { BooleanFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/boolean-field/widget";
import { FileFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/file-field/widget";
import { SelectFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/select-field/widget";
import { FormAlertWidget } from "next-vibe/unified-ui/widgets/interactive/form-alert/widget";
import { NavigateButtonWidget } from "next-vibe/unified-ui/widgets/interactive/navigate-button/widget";
import { SubmitButtonWidget } from "next-vibe/unified-ui/widgets/interactive/submit-button/widget";
import type { JSX } from "react";
import { useMemo } from "react";

import { formatCreditAmount } from "@/products/credit-money";

import { API_ID_CHECK_PRIVACY_PATH } from "./consent";
import { API_UNLOCK_CODE_EXAMPLE } from "./constants";
import definition from "./definition";
import {
  ApiUnlockHold,
  ApiUnlockSource,
  ApiVerificationKind,
  ApiVerificationStatus,
} from "./enum";
import type { ApiUnlockStatus } from "./schema";

function formatDate(value: string | Date, locale: string): string {
  return new Date(value).toLocaleString(locale, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

/**
 * The one-time code for the selfie, with how to show it. Used on the status
 * card, the ID check form and the appeal form.
 */
export function SelfieCodeHint({
  code,
  expiresAt,
}: {
  code: string;
  expiresAt: string | Date | null;
}): JSX.Element {
  const t = useWidgetTranslation<typeof definition.GET>();
  const locale = useWidgetLocale();
  return (
    <Div
      data-testid="api-unlock-selfie-code"
      className="flex flex-col gap-1.5 rounded-lg border bg-card p-3"
    >
      <Span className="text-sm">
        {t("status.widget.code")}{" "}
        <Span className="font-mono text-base font-semibold tracking-wider">
          {code}
        </Span>
      </Span>
      <P className="m-0 text-xs text-muted-foreground">
        {t("status.widget.codeHow", { example: API_UNLOCK_CODE_EXAMPLE })}
      </P>
      {expiresAt && (
        <P className="m-0 text-xs text-muted-foreground">
          {t("status.widget.codeExpires", {
            date: formatDate(expiresAt, locale),
          })}
        </P>
      )}
    </Div>
  );
}

function UnlockedStatus({ status }: { status: ApiUnlockStatus }): JSX.Element {
  const t = useWidgetTranslation<typeof definition.GET>();
  const line =
    status.source === ApiUnlockSource.WAITING_PERIOD
      ? t("status.widget.source.waitingPeriod", { days: status.waitDays })
      : status.source === ApiUnlockSource.VERIFIED
        ? status.verification?.kind === ApiVerificationKind.APPEAL
          ? t("status.widget.source.appeal")
          : t("status.widget.source.verified")
        : status.source === ApiUnlockSource.ADMIN
          ? t("status.widget.source.admin")
          : t("status.widget.source.noCardPayment");
  return (
    <Div
      data-testid="api-unlock-unlocked"
      className="flex items-start gap-3 rounded-xl border bg-card p-4"
    >
      <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-success" />
      <Div className="flex flex-col gap-1">
        <Span className="text-sm font-semibold">
          {t("status.widget.unlockedTitle")}
        </Span>
        <P className="m-0 text-sm text-muted-foreground">{line}</P>
      </Div>
    </Div>
  );
}

function LockedStatus({ status }: { status: ApiUnlockStatus }): JSX.Element {
  const t = useWidgetTranslation<typeof definition.GET>();
  const locale = useWidgetLocale();
  const navigation = useWidgetNavigation();
  const verification = status.verification;
  const appeal = verification?.kind === ApiVerificationKind.APPEAL;
  const pending = verification?.status === ApiVerificationStatus.PENDING;
  const rejected = verification?.status === ApiVerificationStatus.REJECTED;
  const rejectedHold = status.hold === ApiUnlockHold.REJECTED_CHECK;
  const cap = formatCreditAmount(status.dailyCap, locale);
  const spent = Math.min(status.spentToday, status.dailyCap);

  // Countdown to the automatic unlock: whole days, hours on the last day.
  const remainingLabel = (hours: number): string =>
    hours > 24
      ? t("status.widget.remainingDays", { count: Math.ceil(hours / 24) })
      : t("status.widget.remainingHours", { count: hours });

  const openSubmit = (): void => {
    void (async (): Promise<void> => {
      const unlockDefinition = await import("./definition");
      navigation.push(unlockDefinition.default.POST);
    })();
  };

  const openAppeal = (): void => {
    void (async (): Promise<void> => {
      const appealDefinition = await import("./appeal/definition");
      navigation.push(appealDefinition.default.POST, {
        popNavigationOnSuccess: 1,
      });
    })();
  };

  const unlockLine = status.unlocksAt
    ? t("status.widget.unlocksAt", {
        remaining: remainingLabel(status.unlocksInHours ?? 1),
        date: formatDate(status.unlocksAt, locale),
      })
    : rejectedHold
      ? t("status.widget.rejectedHold")
      : t("status.widget.afterRefund", { days: status.waitDays });

  return (
    <Div
      data-testid="api-unlock-locked"
      className="flex flex-col gap-3 rounded-xl border border-warning/40 bg-warning/5 p-4"
    >
      <Div className="flex items-center gap-2">
        <Shield className="h-5 w-5 shrink-0 text-warning" />
        <Span className="text-sm font-semibold">
          {t("status.widget.lockedTitle")}
        </Span>
      </Div>
      <P className="m-0 text-sm text-muted-foreground">
        {status.idCheckEnabled
          ? t("status.widget.why", { days: status.waitDays })
          : t("status.widget.whyNoId", { days: status.waitDays })}
      </P>
      <P className="m-0 text-sm">{t("status.widget.meanwhile", { cap })}</P>
      <Div className="flex flex-col gap-1">
        <Span className="text-xs text-muted-foreground">
          {t("status.widget.usedToday", {
            spent: formatCreditAmount(spent, locale),
            cap,
          })}
        </Span>
        <Progress
          value={status.dailyCap > 0 ? (spent / status.dailyCap) * 100 : 100}
          className="h-1.5 max-w-xs"
          aria-label={t("status.widget.usedToday", {
            spent: formatCreditAmount(spent, locale),
            cap,
          })}
        />
        <Span className="text-xs text-muted-foreground">
          {t("status.widget.resets")}
        </Span>
      </Div>
      {status.trustedCreditsLeft > 0 && (
        <P className="m-0 text-sm text-muted-foreground">
          {t("status.widget.trusted", {
            credits: formatCreditAmount(status.trustedCreditsLeft, locale),
          })}
        </P>
      )}
      <P className="m-0 text-sm font-medium">{unlockLine}</P>
      {pending && verification && (
        <P
          data-testid="api-unlock-pending"
          className="m-0 text-sm text-muted-foreground"
        >
          {appeal
            ? t("status.widget.appealPending", {
                date: formatDate(verification.submittedAt, locale),
              })
            : t("status.widget.pending", {
                date: formatDate(verification.submittedAt, locale),
              })}
        </P>
      )}
      {rejected && verification && (
        <P
          data-testid="api-unlock-rejected"
          className="m-0 text-sm text-destructive"
        >
          {appeal
            ? verification.rejectReason
              ? t("status.widget.appealRejectedReason", {
                  reason: t(verification.rejectReason),
                })
              : t("status.widget.appealRejected")
            : t("status.widget.rejected", {
                reason: verification.rejectReason
                  ? t(verification.rejectReason)
                  : t("enums.rejectReason.other"),
              })}
        </P>
      )}
      {status.selfieCode && (
        <SelfieCodeHint
          code={status.selfieCode}
          expiresAt={status.selfieCodeExpiresAt}
        />
      )}
      {rejectedHold && status.appealAllowed && (
        <Div className="flex flex-col gap-2">
          <P className="m-0 text-sm">{t("status.widget.appealHint")}</P>
          <Button
            type="button"
            className="h-11 self-start"
            data-testid="api-unlock-appeal"
            onClick={openAppeal}
          >
            {t("status.widget.appealCta")}
          </Button>
        </Div>
      )}
      {rejectedHold && !pending && status.appealAvailableAt && (
        <P
          data-testid="api-unlock-appeal-later"
          className="m-0 text-sm text-muted-foreground"
        >
          {t("status.widget.appealLater", {
            date: formatDate(status.appealAvailableAt, locale),
          })}
        </P>
      )}
      {!rejectedHold &&
        !pending &&
        (status.idCheckEnabled ? (
          <Button
            type="button"
            className="h-11 self-start"
            data-testid="api-unlock-verify"
            onClick={openSubmit}
          >
            {t("status.widget.verifyCta")}
          </Button>
        ) : (
          <P
            data-testid="api-unlock-id-soon"
            className="m-0 text-sm text-muted-foreground"
          >
            {t("status.widget.idCheckSoon")}
          </P>
        ))}
    </Div>
  );
}

export function ApiUnlockStatusWidget(): JSX.Element {
  const data = useWidgetValue<typeof definition.GET>();
  const t = useWidgetTranslation<typeof definition.GET>();
  if (!data) {
    return <LoadingBlock message={t("status.widget.loading")} />;
  }
  return (
    <WidgetShell className="gap-3">
      {data.status.unlocked ? (
        <UnlockedStatus status={data.status} />
      ) : (
        <LockedStatus status={data.status} />
      )}
    </WidgetShell>
  );
}

interface SubmitWidgetProps {
  field: (typeof definition.POST)["fields"];
}

export function ApiUnlockSubmitWidget({
  field,
}: SubmitWidgetProps): JSX.Element {
  const children = field.children;
  const data = useWidgetValue<typeof definition.POST>();
  const t = useWidgetTranslation<typeof definition.POST>();
  const logger = useWidgetLogger();
  const user = useWidgetUser();
  const locale = useWidgetLocale();
  const emptyField = useMemo(() => ({}), []);
  // The selfie must show the current one-time code from the status.
  const status = useEndpoint(
    { GET: definition.GET },
    { read: { queryOptions: { enabled: !data?.verificationId } } },
    logger,
    user,
  ).read.data?.status;

  if (data?.verificationId) {
    return (
      <WidgetShell className="gap-3">
        <Div
          data-testid="api-unlock-sent"
          className="flex items-start gap-3 rounded-xl border bg-card p-4"
        >
          <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-success" />
          <P className="m-0 text-sm">{t("submit.done")}</P>
        </Div>
        <NavigateButtonWidget field={children.backButton} />
      </WidgetShell>
    );
  }

  return (
    <WidgetShell className="gap-4">
      <Div className="flex flex-row gap-2">
        <NavigateButtonWidget field={children.backButton} />
        <SubmitButtonWidget<typeof definition.POST>
          field={children.submitButton}
        />
      </Div>

      <P className="m-0 text-sm">{t("submit.intro")}</P>

      <Div className="flex flex-col gap-1.5 rounded-lg border bg-muted/30 p-3">
        <Span className="text-sm font-medium">{t("submit.privacy.title")}</Span>
        <Ul className="list-disc space-y-0.5 pl-4 text-xs text-muted-foreground">
          <Li>{t("submit.privacy.aiReview")}</Li>
          <Li>{t("submit.privacy.provider")}</Li>
          <Li>{t("submit.privacy.human")}</Li>
          <Li>{t("submit.privacy.noStorage")}</Li>
          <Li>{t("submit.privacy.deletion")}</Li>
          <Li>{t("submit.privacy.redact")}</Li>
        </Ul>
      </Div>

      <FormAlertWidget field={emptyField} />

      <SelectFieldWidget
        fieldName="documentType"
        field={children.documentType}
      />
      <FileFieldWidget fieldName="document" field={children.document} />
      {status?.selfieCode && (
        <SelfieCodeHint
          code={status.selfieCode}
          expiresAt={status.selfieCodeExpiresAt}
        />
      )}
      <FileFieldWidget fieldName="selfie" field={children.selfie} />
      <BooleanFieldWidget fieldName="consent" field={children.consent} />
      <BooleanFieldWidget
        fieldName="biometricConsent"
        field={children.biometricConsent}
      />
      <P className="m-0 text-xs text-muted-foreground">
        {t("submit.privacy.linkPrefix")}{" "}
        <Link
          href={`/${locale}/${API_ID_CHECK_PRIVACY_PATH}`}
          className="underline hover:text-foreground"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("submit.privacy.link")}
        </Link>
      </P>
    </WidgetShell>
  );
}
