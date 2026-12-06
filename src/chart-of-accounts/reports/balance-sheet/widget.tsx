"use client";

import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { ChevronLeft } from "next-vibe/ui/components/icons/ChevronLeft";
import { Span } from "next-vibe/ui/components/span";
import { StatusPill } from "next-vibe/ui/components/status-pill";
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

import { AccountSubtype } from "../../enum";
import { formatAccountingDateInput } from "../../shared/calendar-date";
import { reportAmountClass } from "../report-amount-class";
import { buildBalanceSheetCsv } from "../report-csv";
import type definition from "./definition";
import type { BalanceSheetResponseOutput } from "./definition";
import {
  ReportCompanyPicker,
  ReportMenu,
  ReportReadState,
} from "./report-controls";

interface BalanceSheetWidgetProps {
  field: (typeof definition.GET)["fields"];
}

type BalanceSheetItem = NonNullable<
  BalanceSheetResponseOutput["assets"]
>[number];

function AccountLine({
  formatAmount,
  item,
  subtypeLabel,
  onDrill,
}: {
  formatAmount: (value: number) => string;
  item: BalanceSheetItem;
  subtypeLabel?: string;
  onDrill: (accountId: string) => () => void;
}): JSX.Element {
  return (
    <Div className="flex items-center gap-2 px-3 py-1.5 border-b last:border-b-0 text-sm hover:bg-muted/20">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={onDrill(item.accountId)}
        className="h-auto min-h-10 w-16 shrink-0 p-0 text-left font-mono text-xs text-muted-foreground hover:underline @md:min-h-0"
      >
        {item.code}
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={onDrill(item.accountId)}
        className="h-auto min-w-0 flex-1 justify-start truncate p-0 text-left font-normal hover:underline cursor-pointer"
        title={item.name}
      >
        {item.name}
      </Button>
      {subtypeLabel && (
        <Span
          className="hidden max-w-32 truncate text-xs text-muted-foreground @md:block"
          title={subtypeLabel}
        >
          {subtypeLabel}
        </Span>
      )}
      <Span
        className={`shrink-0 text-right ${reportAmountClass(item.balance)}`}
      >
        {formatAmount(item.balance)}
      </Span>
    </Div>
  );
}

function Section({
  formatAmount,
  title,
  items,
  extraLine,
  total,
  totalLabel,
  noEntriesLabel,
  getSubtypeLabel,
  onDrill,
}: {
  formatAmount: (value: number) => string;
  title: string;
  items: BalanceSheetItem[];
  extraLine?: { label: string; amount: number };
  total: number;
  totalLabel: string;
  noEntriesLabel: string;
  getSubtypeLabel: (subtype: string) => string | undefined;
  onDrill: (accountId: string) => () => void;
}): JSX.Element {
  return (
    <Div className="rounded-md border overflow-hidden flex-1">
      <Div className="px-3 py-2 bg-muted/50 border-b text-xs font-semibold text-muted-foreground">
        {title}
      </Div>
      {items.length > 0 || extraLine ? (
        items.map((item) => (
          <AccountLine
            formatAmount={formatAmount}
            key={item.accountId}
            item={item}
            subtypeLabel={getSubtypeLabel(item.subtype)}
            onDrill={onDrill}
          />
        ))
      ) : (
        <Div className="px-3 py-3 text-sm text-muted-foreground italic">
          {noEntriesLabel}
        </Div>
      )}
      {extraLine && (
        <Div className="flex items-center justify-between gap-2 border-b px-3 py-2 text-sm">
          <Span>{extraLine.label}</Span>
          <Span className={reportAmountClass(extraLine.amount)}>
            {formatAmount(extraLine.amount)}
          </Span>
        </Div>
      )}
      <Div className="flex items-center justify-between px-3 py-2 border-t bg-muted/30 text-sm font-semibold">
        <Span>{totalLabel}</Span>
        <Span className={reportAmountClass(total)}>{formatAmount(total)}</Span>
      </Div>
    </Div>
  );
}

export function BalanceSheetWidget(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  { field: { children } }: BalanceSheetWidgetProps,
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
          kind: "balance-sheet",
          companyId: data.reportCompanyId,
          companyName: data.reportCompanyName,
          currency: data.reportCurrency,
          originalCurrency: requestedCurrency || undefined,

          through,
        }
      : undefined;
  const formatAmount = (value: number): string =>
    formatMoney(value, data?.reportCurrency, locale);
  const getSubtypeLabel = (subtype: string): string | undefined =>
    isValidEnumValue(AccountSubtype, subtype) ? t(subtype) : undefined;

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

  const csvExport = useMemo(() => {
    if (!ready || data?.assets === undefined) {
      return null;
    }
    const reportDay =
      formatAccountingDateInput(data.asOfDateResponse) ?? "report";
    return buildBalanceSheetCsv({
      companyName: data.reportCompanyName,
      asOfDate: reportDay,
      currency: data.reportCurrency ?? "",
      headers: {
        company: t("balanceSheet.companyId.label"),
        asOf: t("balanceSheet.asOfDate.label"),
        currency: t("reports.currency"),
        section: t("reports.widget.section"),
        code: t("trialBalance.response.code"),
        account: t("trialBalance.response.name"),
        balance: t("trialBalance.response.balance"),
      },
      sections: [
        {
          label: t("balanceSheet.response.assets"),
          totalLabel: t("balanceSheet.response.totalAssets"),
          total: data.totalAssets ?? 0,
          items: data.assets,
        },
        {
          label: t("balanceSheet.response.liabilities"),
          totalLabel: t("balanceSheet.response.totalLiabilities"),
          total: data.totalLiabilities ?? 0,
          items: data.liabilities ?? [],
        },
        {
          label: t("balanceSheet.response.equity"),
          totalLabel: t("balanceSheet.response.totalEquity"),
          total: data.totalEquity ?? 0,
          items: data.equity ?? [],
          extraLine: data.unclosedEarnings
            ? {
                label: t("balanceSheet.response.unclosedEarnings"),
                amount: data.unclosedEarnings,
              }
            : undefined,
        },
      ],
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
        current="balanceSheet"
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
            ? reportT("balanceSheetQuestion", { company: scope.companyName })
            : t("balanceSheet.title")
        }
        subtitle={t("balanceSheet.description")}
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
            label={t("balanceSheet.asOfDate.label")}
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
      {scope && data?.assets !== undefined ? (
        <ReportStatement
          scope={scope}
          answer={reportT(
            data.isBalanced ? "balanceMatches" : "balanceMismatch",
          )}
          headline={data.totalAssets}
          highlight={
            <Div className="flex flex-wrap items-center gap-2">
              <StatusPill
                status={data.isBalanced ? "balanced" : "unbalanced"}
                variant={data.isBalanced ? "success" : "danger"}
                label={t(
                  data.isBalanced
                    ? "balanceSheet.widget.balanced"
                    : "balanceSheet.widget.unbalanced",
                )}
              />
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
          }
          sections={[
            {
              title: t("balanceSheet.response.assets"),
              empty: t("balanceSheet.widget.noEntries"),
              lines: data.assets.map((item) => ({
                id: item.accountId,
                code: item.code,
                name: item.name,
                balance: item.balance,
                creditNormal: false,
                explanation: getSubtypeLabel(item.subtype),
              })),
              totals: [
                {
                  label: t("balanceSheet.response.totalAssets"),
                  amount: data.totalAssets ?? 0,
                },
              ],
            },
            {
              title: t("balanceSheet.response.liabilities"),
              empty: t("balanceSheet.widget.noEntries"),
              lines: (data.liabilities ?? []).map((item) => ({
                id: item.accountId,
                code: item.code,
                name: item.name,
                balance: item.balance,
                creditNormal: true,
                explanation: getSubtypeLabel(item.subtype),
              })),
              totals: [
                {
                  label: t("balanceSheet.response.totalLiabilities"),
                  amount: data.totalLiabilities ?? 0,
                },
              ],
            },
            {
              title: t("balanceSheet.response.equity"),
              empty: t("balanceSheet.widget.noEntries"),
              lines: (data.equity ?? []).map((item) => ({
                id: item.accountId,
                code: item.code,
                name: item.name,
                balance: item.balance,
                creditNormal: true,
                explanation: getSubtypeLabel(item.subtype),
              })),
              totals: [
                ...(data.unclosedEarnings
                  ? [
                      {
                        label: t("balanceSheet.response.unclosedEarnings"),
                        amount: data.unclosedEarnings,
                      },
                    ]
                  : []),
                {
                  label: t("balanceSheet.response.totalEquity"),
                  amount: data.totalEquity ?? 0,
                },
                {
                  label: t("balanceSheet.widget.liabilitiesAndEquity"),
                  amount:
                    (data.totalLiabilities ?? 0) + (data.totalEquity ?? 0),
                },
              ],
            },
          ]}
        />
      ) : !statementMode && ready && data?.assets !== undefined ? (
        <Div className="flex flex-col gap-4">
          {data.asOfDateResponse && (
            <Div className="flex items-center justify-between">
              <Span className="text-sm text-muted-foreground">
                {t("balanceSheet.widget.asOf")}{" "}
                {formatDocDate(data.asOfDateResponse, locale)}
              </Span>
              {data.isBalanced !== undefined && (
                <Div className="flex flex-wrap items-center gap-2">
                  <StatusPill
                    status={data.isBalanced ? "balanced" : "unbalanced"}
                    variant={data.isBalanced ? "success" : "danger"}
                    label={t(
                      data.isBalanced
                        ? "balanceSheet.widget.balanced"
                        : "balanceSheet.widget.unbalanced",
                    )}
                  />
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

          <Div className="grid grid-cols-1 items-start gap-4 @3xl:grid-cols-2">
            <Section
              formatAmount={formatAmount}
              title={t("balanceSheet.response.assets")}
              items={data.assets}
              total={data.totalAssets ?? 0}
              totalLabel={t("balanceSheet.response.totalAssets")}
              noEntriesLabel={t("balanceSheet.widget.noEntries")}
              getSubtypeLabel={getSubtypeLabel}
              onDrill={handleAccountDrill}
            />

            <Div className="flex flex-col gap-4">
              <Section
                formatAmount={formatAmount}
                title={t("balanceSheet.response.liabilities")}
                items={data.liabilities}
                total={data.totalLiabilities ?? 0}
                totalLabel={t("balanceSheet.response.totalLiabilities")}
                noEntriesLabel={t("balanceSheet.widget.noEntries")}
                getSubtypeLabel={getSubtypeLabel}
                onDrill={handleAccountDrill}
              />
              <Section
                formatAmount={formatAmount}
                title={t("balanceSheet.response.equity")}
                items={data.equity}
                extraLine={
                  data.unclosedEarnings
                    ? {
                        label: t("balanceSheet.response.unclosedEarnings"),
                        amount: data.unclosedEarnings,
                      }
                    : undefined
                }
                total={data.totalEquity ?? 0}
                totalLabel={t("balanceSheet.response.totalEquity")}
                noEntriesLabel={t("balanceSheet.widget.noEntries")}
                getSubtypeLabel={getSubtypeLabel}
                onDrill={handleAccountDrill}
              />
              <Div className="rounded-md border px-3 py-2 flex items-center justify-between text-sm font-semibold bg-muted/30">
                <Span>{t("balanceSheet.widget.liabilitiesAndEquity")}</Span>
                <Span
                  className={reportAmountClass(
                    (data.totalLiabilities ?? 0) + (data.totalEquity ?? 0),
                  )}
                >
                  {formatAmount(
                    (data.totalLiabilities ?? 0) + (data.totalEquity ?? 0),
                  )}
                </Span>
              </Div>
            </Div>
          </Div>
        </Div>
      ) : (
        <ReportReadState
          hasCompany={hasCompany}
          companyPrompt={t("balanceSheet.widget.selectCompany")}
        />
      )}
    </WidgetShell>
  );
}
