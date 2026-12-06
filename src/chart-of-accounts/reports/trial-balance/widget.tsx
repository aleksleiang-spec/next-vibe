"use client";

import { Badge } from "next-vibe/ui/components/badge";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { EmptyBlock } from "next-vibe/ui/components/empty-block";
import { ChevronLeft } from "next-vibe/ui/components/icons/ChevronLeft";
import { Span } from "next-vibe/ui/components/span";
import { WidgetHeader } from "next-vibe/ui/components/widget-header";
import { WidgetShell } from "next-vibe/ui/components/widget-shell";
import { isValidEnumValue } from "next-vibe/unified-ui/_shared/enum";
import {
  formatDocDate,
  formatMoney,
} from "next-vibe/unified-ui/_shared/format-money";
import {
  useWidgetEndpointMutations,
  useWidgetForm,
  useWidgetIsInteractive,
  useWidgetLocale,
  useWidgetNavigation,
  useWidgetResponse,
  useWidgetResponseOnly,
  useWidgetTranslation,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { useReportTemplate } from "next-vibe/unified-ui/templates/report";
import { ReportControls } from "next-vibe/unified-ui/templates/report/controls";
import { scopedTranslation as reportTranslation } from "next-vibe/unified-ui/templates/report/i18n";
import { type ReportScope } from "next-vibe/unified-ui/templates/report/model";
import { ReportStatement } from "next-vibe/unified-ui/templates/report/statement";
import { TextFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/text-field/widget";
import { FormAlertWidget } from "next-vibe/unified-ui/widgets/interactive/form-alert/widget";
import { type JSX, useMemo } from "react";

import { DocumentTextExportButton } from "@/finance/document-text-export";
import { ReportAsOfControl } from "@/finance/report-period-control";

import { AccountType } from "../../enum";
import { formatAccountingDateInput } from "../../shared/calendar-date";
import {
  ReportCompanyPicker,
  ReportMenu,
  ReportReadState,
} from "../balance-sheet/report-controls";
import { reportAmountClass } from "../report-amount-class";
import { buildTrialBalanceCsv } from "../report-csv";
import type definition from "./definition";
import type { TrialBalanceResponseOutput } from "./definition";

interface TrialBalanceWidgetProps {
  field: (typeof definition.GET)["fields"];
}

type AccountRow = NonNullable<TrialBalanceResponseOutput["accounts"]>[number];

function AccountLine({
  formatAmount,
  account,
  onDrill,
}: {
  formatAmount: (value: number) => string;
  account: AccountRow;
  onDrill: (accountId: string) => () => void;
}): JSX.Element {
  return (
    <Div className="grid grid-cols-[2.75rem_minmax(0,1.5fr)_repeat(3,minmax(0,1fr))] @lg:grid-cols-[6rem_minmax(0,1fr)_repeat(3,8rem)] gap-2 px-3 py-1.5 border-b last:border-b-0 text-sm hover:bg-muted/20">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={onDrill(account.accountId)}
        className="text-left hover:underline cursor-pointer font-mono text-sm text-muted-foreground shrink-0 h-auto p-0"
      >
        {account.code ?? account.accountId}
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={onDrill(account.accountId)}
        className="h-auto min-w-0 justify-start p-0 text-left font-normal whitespace-normal break-words hover:underline cursor-pointer"
      >
        {account.name}
      </Button>
      <Span
        className={`break-words text-right text-xs @lg:text-sm ${reportAmountClass(account.debitTotal)}`}
      >
        {formatAmount(account.debitTotal)}
      </Span>
      <Span
        className={`break-words text-right text-xs @lg:text-sm ${reportAmountClass(account.creditTotal)}`}
      >
        {formatAmount(account.creditTotal)}
      </Span>
      <Span
        className={`break-words text-right text-xs @lg:text-sm ${reportAmountClass(account.balance)}`}
      >
        {formatAmount(account.balance)}
      </Span>
    </Div>
  );
}

export function TrialBalanceWidget(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  { field: { children } }: TrialBalanceWidgetProps,
): JSX.Element {
  const data = useWidgetValue<typeof definition.GET>();
  const t = useWidgetTranslation<typeof definition.GET>();
  const navigation = useWidgetNavigation();
  const form = useWidgetForm<typeof definition.GET>();
  const locale = useWidgetLocale();
  const response = useWidgetResponse();
  const interactive = useWidgetIsInteractive();
  const responseOnly = useWidgetResponseOnly();
  const showInputs = interactive && !responseOnly;
  const companyId = form.watch("companyId");
  const hasCompany = Boolean(companyId || data?.reportCompanyId);
  const reportTemplate = useReportTemplate();
  const reportRead = useWidgetEndpointMutations()?.read;
  const { t: reportT } = reportTranslation.scopedT(locale);
  const requestedCurrency = form.watch("currency")?.trim().toUpperCase();
  const asOf = formatAccountingDateInput(form.watch("asOfDate"));
  const ready =
    response?.success !== false &&
    (!showInputs ||
      ((!companyId || data?.reportCompanyId === companyId) &&
        (!asOf || asOf === formatAccountingDateInput(data?.asOfDateResponse)) &&
        (!requestedCurrency || data?.reportCurrency === requestedCurrency)));
  const through = formatAccountingDateInput(data?.asOfDateResponse);
  const statementMode = reportTemplate && showInputs;
  const scope: ReportScope | undefined =
    statementMode &&
    ready &&
    !reportRead?.isFetching &&
    !reportRead?.isLoadingFresh &&
    through &&
    data?.reportCompanyId &&
    data.reportCompanyName &&
    data.reportCurrency
      ? {
          kind: "trial-balance",
          companyId: data.reportCompanyId,
          companyName: data.reportCompanyName,
          currency: data.reportCurrency,
          originalCurrency: requestedCurrency || undefined,

          through,
          periodId: form.watch("periodId"),
        }
      : undefined;
  const formatAmount = (value: number): string =>
    formatMoney(value, data?.reportCurrency, locale);

  const handleAccountDrill = (accountId: string): (() => void) => {
    return (): void => {
      void (async (): Promise<void> => {
        const def =
          await import("@/chart-of-accounts/ledger/[accountId]/definition");
        const endDay =
          formatAccountingDateInput(data?.asOfDateResponse) ?? asOf;
        const startDay = endDay ? `${endDay.slice(0, 4)}-01-01` : undefined;
        navigation.push(def.default.GET, {
          urlPathParams: { accountId },
          data:
            startDay && endDay
              ? {
                  dateFrom: new Date(`${startDay}T00:00:00.000Z`),
                  dateTo: new Date(`${endDay}T00:00:00.000Z`),
                }
              : undefined,
        });
      })();
    };
  };

  const handleOpenPostingReview = (): void => {
    void import("../posting-review/definition").then((mod) =>
      navigation.push(mod.default.GET, {
        data: { companyId: companyId || data?.reportCompanyId },
      }),
    );
  };

  const handleOpenJournal = (): void => {
    void import("../../journal/list/definition").then((mod) =>
      navigation.push(mod.default.GET, {
        data: { companyId: companyId || data?.reportCompanyId },
      }),
    );
  };

  const csvExport = useMemo(() => {
    if (!ready || !data?.accounts || data.accounts.length === 0) {
      return null;
    }
    const reportDay =
      formatAccountingDateInput(data.asOfDateResponse) ?? "report";
    return buildTrialBalanceCsv({
      companyName: data.reportCompanyName,
      asOfDate: reportDay,
      currency: data.reportCurrency ?? "",
      headers: {
        company: t("trialBalance.companyId.label"),
        asOf: t("trialBalance.asOfDate.label"),
        currency: t("reports.currency"),
        code: t("trialBalance.response.code"),
        account: t("trialBalance.response.name"),
        debits: t("trialBalance.response.debitTotal"),
        credits: t("trialBalance.response.creditTotal"),
        balance: t("trialBalance.response.balance"),
        total: t("trialBalance.widget.total"),
      },
      accounts: data.accounts,
      totalDebits: data.totalDebits ?? 0,
      totalCredits: data.totalCredits ?? 0,
    });
  }, [data, ready, t]);

  const reportActions = interactive ? (
    <>
      {csvExport && (
        <DocumentTextExportButton
          variant="outline"
          filename={csvExport.filename}
          content={csvExport.content}
          mimeType="text/csv;charset=utf-8"
          downloadLabel={t("reports.widget.downloadCsv")}
          copyLabel={t("reports.widget.copyCsv")}
          copiedLabel={t("reports.widget.copiedCsv")}
          copyErrorLabel={t("reports.widget.copyFailed")}
        />
      )}
      <ReportMenu
        current="trialBalance"
        companyId={companyId || data?.reportCompanyId}
      />
    </>
  ) : undefined;
  const compactToolbar = statementMode && hasCompany;

  return (
    <WidgetShell layout="page">
      <WidgetHeader
        size="page"
        title={
          scope
            ? reportT("trialBalanceQuestion", { company: scope.companyName })
            : t("trialBalance.title")
        }
        subtitle={t("trialBalance.description")}
        backButton={
          interactive && navigation.canGoBack ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => navigation.pop()}
            >
              <ChevronLeft className="h-4 w-4" />
              {t("journalList.widget.back")}
            </Button>
          ) : undefined
        }
        actions={
          reportActions && (
            <Div
              className={
                compactToolbar
                  ? "hidden flex-wrap items-center gap-2 sm:flex"
                  : "flex flex-wrap items-center gap-2"
              }
            >
              {reportActions}
            </Div>
          )
        }
      />
      {showInputs && (
        <ReportControls
          collapsible={compactToolbar}
          actions={compactToolbar ? reportActions : undefined}
        >
          <ReportCompanyPicker
            selectedId={companyId}
            reportId={data?.reportCompanyId}
            reportName={data?.reportCompanyName}
            onChange={(id) =>
              form.setValue("companyId", id, { shouldDirty: true })
            }
          />
          <Div className="w-40">
            <TextFieldWidget
              fieldName="currency"
              field={{
                ...children.currency,
                description: undefined,
                placeholder: "reports.widget.autoCurrency",
              }}
            />
          </Div>
          <ReportAsOfControl
            label={t("trialBalance.asOfDate.label")}
            day={asOf ?? formatAccountingDateInput(data?.asOfDateResponse)}
            onChange={(date) =>
              form.setValue("asOfDate", date, { shouldDirty: true })
            }
          />
        </ReportControls>
      )}
      {hasCompany && response?.success !== false && (
        <FormAlertWidget field={{}} />
      )}
      {!statementMode && ready && data?.reportCurrency && (
        <Span className="text-sm font-medium">
          {t("reports.currency")} {data.reportCurrency}
        </Span>
      )}
      {scope && data?.accounts !== undefined ? (
        <ReportStatement
          scope={scope}
          answer={reportT(data.isBalanced ? "trialMatches" : "trialMismatch")}
          highlight={
            data.accounts.length === 0 ? (
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={handleOpenJournal}
              >
                {t("journalList.title")}
              </Button>
            ) : (
              !data.isBalanced &&
              showInputs && (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={handleOpenPostingReview}
                >
                  {t("reports.nav.postingReview")}
                </Button>
              )
            )
          }
          sections={[
            {
              title: t("trialBalance.response.name"),
              empty: t("trialBalance.widget.noActivity"),
              lines: data.accounts.map((account) => ({
                id: account.accountId,
                code: account.code,
                name: account.name,
                balance: account.balance,
                debit: account.debitTotal,
                credit: account.creditTotal,
                creditNormal:
                  account.type !== AccountType.ASSET &&
                  account.type !== AccountType.EXPENSE,
                explanation: isValidEnumValue(AccountType, account.type)
                  ? t(account.type)
                  : undefined,
              })),
              totals: [
                {
                  label: t("trialBalance.response.debitTotal"),
                  amount: data.totalDebits ?? 0,
                },
                {
                  label: t("trialBalance.response.creditTotal"),
                  amount: data.totalCredits ?? 0,
                },
              ],
            },
          ]}
        />
      ) : !statementMode && ready && data?.accounts !== undefined ? (
        <Div className="flex flex-col gap-3">
          {data.asOfDateResponse && (
            <Div className="flex items-center justify-between">
              <Span className="text-sm text-muted-foreground">
                {t("trialBalance.widget.asOf")}{" "}
                {formatDocDate(data.asOfDateResponse, locale)}
              </Span>
              {data.isBalanced !== undefined && (
                <Div className="flex flex-wrap items-center gap-2">
                  <Badge
                    variant={data.isBalanced ? "default" : "destructive"}
                    className="text-xs"
                  >
                    {data.isBalanced
                      ? t("trialBalance.widget.balanced")
                      : t("trialBalance.widget.unbalanced")}
                  </Badge>
                  {!data.isBalanced && showInputs && (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={handleOpenPostingReview}
                    >
                      {t("reports.nav.postingReview")}
                    </Button>
                  )}
                </Div>
              )}
            </Div>
          )}

          {data.accounts.length > 0 ? (
            <Div className="rounded-md border overflow-hidden">
              <Div className="grid grid-cols-[2.75rem_minmax(0,1.5fr)_repeat(3,minmax(0,1fr))] @lg:grid-cols-[6rem_minmax(0,1fr)_repeat(3,8rem)] gap-2 px-3 py-2 bg-muted/50 border-b text-xs font-medium text-muted-foreground">
                <Span>{t("trialBalance.response.code")}</Span>
                <Span>{t("trialBalance.response.name")}</Span>
                <Span className="text-right">
                  {t("trialBalance.response.debitTotal")}
                </Span>
                <Span className="text-right">
                  {t("trialBalance.response.creditTotal")}
                </Span>
                <Span className="text-right">
                  {t("trialBalance.response.balance")}
                </Span>
              </Div>
              {data.accounts.map((account) => (
                <AccountLine
                  formatAmount={formatAmount}
                  key={account.code}
                  account={account}
                  onDrill={handleAccountDrill}
                />
              ))}
              <Div className="grid grid-cols-[2.75rem_minmax(0,1.5fr)_repeat(3,minmax(0,1fr))] @lg:grid-cols-[6rem_minmax(0,1fr)_repeat(3,8rem)] gap-2 px-3 py-2 bg-muted/50 border-t text-sm font-semibold">
                <Span className="col-span-2">
                  {t("trialBalance.widget.total")}
                </Span>
                <Span
                  className={`break-words text-right text-xs @lg:text-sm ${reportAmountClass(data.totalDebits ?? 0)}`}
                >
                  {formatAmount(data.totalDebits ?? 0)}
                </Span>
                <Span
                  className={`break-words text-right text-xs @lg:text-sm ${reportAmountClass(data.totalCredits ?? 0)}`}
                >
                  {formatAmount(data.totalCredits ?? 0)}
                </Span>
                <Span
                  className={`break-words text-right text-xs @lg:text-sm ${reportAmountClass((data.totalDebits ?? 0) - (data.totalCredits ?? 0))}`}
                >
                  {formatAmount(
                    (data.totalDebits ?? 0) - (data.totalCredits ?? 0),
                  )}
                </Span>
              </Div>
            </Div>
          ) : (
            <EmptyBlock
              size="compact"
              className="rounded-md border border-dashed"
              title={t("trialBalance.widget.noActivity")}
              action={
                showInputs
                  ? {
                      label: t("journalList.title"),
                      onClick: handleOpenJournal,
                      variant: "outline",
                    }
                  : undefined
              }
            />
          )}
        </Div>
      ) : (
        <ReportReadState
          hasCompany={hasCompany}
          companyPrompt={t("trialBalance.widget.selectCompany")}
        />
      )}
    </WidgetShell>
  );
}
