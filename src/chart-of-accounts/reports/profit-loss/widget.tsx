"use client";

import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { ChevronLeft } from "next-vibe/ui/components/icons/ChevronLeft";
import { Span } from "next-vibe/ui/components/span";
import { WidgetHeader } from "next-vibe/ui/components/widget-header";
import { WidgetShell } from "next-vibe/ui/components/widget-shell";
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
import {
  reportMoney,
  type ReportScope,
} from "next-vibe/unified-ui/templates/report/model";
import { ReportStatement } from "next-vibe/unified-ui/templates/report/statement";
import { TextFieldWidget } from "next-vibe/unified-ui/widgets/form-fields/text-field/widget";
import { FormAlertWidget } from "next-vibe/unified-ui/widgets/interactive/form-alert/widget";
import { type JSX, useMemo } from "react";

import { DocumentTextExportButton } from "@/finance/document-text-export";
import { ReportRangeControl } from "@/finance/report-period-control";

import { formatAccountingDateInput } from "../../shared/calendar-date";
import {
  ReportCompanyPicker,
  ReportMenu,
  ReportReadState,
} from "../balance-sheet/report-controls";
import { reportAmountClass } from "../report-amount-class";
import { buildProfitLossCsv } from "../report-csv";
import type definition from "./definition";
import type { ProfitLossResponseOutput } from "./definition";

interface ProfitLossWidgetProps {
  field: (typeof definition.GET)["fields"];
}

type LineItem = NonNullable<ProfitLossResponseOutput["revenue"]>[number];

function SectionRow({
  formatAmount,
  item,
  onDrill,
}: {
  formatAmount: (value: number) => string;
  item: LineItem;
  onDrill: (accountId: string) => () => void;
}): JSX.Element {
  return (
    <Div className="flex items-center gap-2 px-4 py-1.5 border-b last:border-b-0 text-sm hover:bg-muted/20">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={onDrill(item.accountId)}
        className="text-left hover:underline cursor-pointer font-mono text-xs text-muted-foreground w-16 shrink-0 h-auto p-0"
      >
        {item.code ?? item.accountId}
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={onDrill(item.accountId)}
        className="h-auto min-w-0 flex-1 justify-start truncate p-0 text-left font-normal hover:underline cursor-pointer"
      >
        {item.name}
      </Button>
      <Span className={`text-right ${reportAmountClass(item.amount)}`}>
        {formatAmount(item.amount)}
      </Span>
    </Div>
  );
}

function SectionTotal({
  formatAmount,
  label,
  amount,
  highlight,
}: {
  formatAmount: (value: number) => string;
  label: string;
  amount: number;
  highlight?: boolean;
}): JSX.Element {
  return (
    <Div
      className={`flex items-center justify-between px-4 py-2 text-sm font-semibold ${
        highlight ? "bg-primary/10 rounded-md" : "border-t"
      }`}
    >
      <Span>{label}</Span>
      <Span
        className={
          highlight && Math.abs(amount) >= 0.005
            ? `tabular-nums ${amount > 0 ? "text-success" : "text-destructive"}`
            : reportAmountClass(amount)
        }
      >
        {formatAmount(amount)}
      </Span>
    </Div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function ProfitLossWidget({
  field: { children },
}: ProfitLossWidgetProps): JSX.Element {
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
  const from = formatAccountingDateInput(form.watch("from"));
  const to = formatAccountingDateInput(form.watch("to"));
  const ready =
    response?.success !== false &&
    (!showInputs ||
      ((!companyId || data?.reportCompanyId === companyId) &&
        (!from || from === formatAccountingDateInput(data?.fromResponse)) &&
        (!to || to === formatAccountingDateInput(data?.toResponse)) &&
        (!requestedCurrency || data?.reportCurrency === requestedCurrency)));
  const through = formatAccountingDateInput(data?.toResponse);
  const statementMode = reportTemplate && showInputs;
  const activeFrom = formatAccountingDateInput(data?.fromResponse);
  const scope: ReportScope | undefined =
    statementMode &&
    ready &&
    !reportRead?.isFetching &&
    !reportRead?.isLoadingFresh &&
    activeFrom &&
    through &&
    data?.reportCompanyId &&
    data.reportCompanyName &&
    data.reportCurrency
      ? {
          kind: "profit-loss",
          companyId: data.reportCompanyId,
          companyName: data.reportCompanyName,
          currency: data.reportCurrency,
          originalCurrency: requestedCurrency || undefined,
          from: activeFrom,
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
        const startDay = formatAccountingDateInput(data?.fromResponse) ?? from;
        const endDay = formatAccountingDateInput(data?.toResponse) ?? to;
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

  const csvExport = useMemo(() => {
    if (!ready || data?.revenue === undefined) {
      return null;
    }
    const fromDay = formatAccountingDateInput(data.fromResponse) ?? "start";
    const toDay = formatAccountingDateInput(data.toResponse) ?? "end";
    return buildProfitLossCsv({
      companyName: data.reportCompanyName,
      fromDate: fromDay,
      toDate: toDay,
      currency: data.reportCurrency ?? "",
      headers: {
        company: t("profitLoss.companyId.label"),
        from: t("profitLoss.from.label"),
        to: t("profitLoss.to.label"),
        currency: t("reports.currency"),
        section: t("reports.widget.section"),
        code: t("profitLoss.response.code"),
        account: t("profitLoss.response.name"),
        amount: t("profitLoss.response.amount"),
      },
      revenueLabel: t("profitLoss.response.revenue"),
      revenueTotalLabel: t("profitLoss.response.totalRevenue"),
      revenue: data.revenue,
      totalRevenue: data.totalRevenue ?? 0,
      expensesLabel: t("profitLoss.response.expenses"),
      expensesTotalLabel: t("profitLoss.response.totalExpenses"),
      expenses: data.expenses ?? [],
      totalExpenses: data.totalExpenses ?? 0,
      summarySectionLabel: t("reports.widget.summary"),
      summaryRows: [
        {
          label: t("profitLoss.response.grossProfit"),
          amount: data.grossProfit ?? 0,
        },
        {
          label: t("profitLoss.response.operatingProfit"),
          amount: data.operatingProfit ?? 0,
        },
        {
          label: t("profitLoss.response.netProfit"),
          amount: data.netProfit ?? 0,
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
        current="profitLoss"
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
            ? reportT("profitLossQuestion", { company: scope.companyName })
            : t("profitLoss.title")
        }
        subtitle={t("profitLoss.description")}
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
          <ReportRangeControl
            fromLabel={t("profitLoss.from.label")}
            toLabel={t("profitLoss.to.label")}
            from={from ?? formatAccountingDateInput(data?.fromResponse)}
            to={to ?? formatAccountingDateInput(data?.toResponse)}
            defaultPreset="yearToDate"
            onChange={({ from: start, to: end }) => {
              form.setValue("from", start, { shouldDirty: true });
              form.setValue("to", end, { shouldDirty: true });
            }}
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
      {scope && data?.revenue !== undefined ? (
        <ReportStatement
          scope={scope}
          answer={reportT(
            (data.netProfit ?? 0) > 0
              ? "profit"
              : (data.netProfit ?? 0) < 0
                ? "loss"
                : "breakEven",
            {
              amount: reportMoney(
                Math.abs(data.netProfit ?? 0),
                scope.currency,
                locale,
              ),
            },
          )}
          headline={data.netProfit}
          sections={[
            {
              title: t("profitLoss.response.revenue"),
              description: reportT("revenueExplanation"),
              empty: t("profitLoss.widget.noData"),
              lines: data.revenue.map((item) => ({
                id: item.accountId,
                code: item.code,
                name: item.name,
                balance: item.amount,
                creditNormal: true,
              })),
              totals: [
                {
                  label: t("profitLoss.response.totalRevenue"),
                  amount: data.totalRevenue ?? 0,
                },
              ],
            },
            {
              title: t("profitLoss.response.expenses"),
              description: reportT("expenseExplanation"),
              empty: t("profitLoss.widget.noData"),
              lines: (data.expenses ?? []).map((item) => ({
                id: item.accountId,
                code: item.code,
                name: item.name,
                balance: item.amount,
                creditNormal: false,
              })),
              totals: [
                {
                  label: t("profitLoss.response.totalExpenses"),
                  amount: data.totalExpenses ?? 0,
                },
              ],
            },
            {
              title: t("reports.widget.summary"),
              empty: "",
              lines: [],
              totals: [
                {
                  label: t("profitLoss.response.grossProfit"),
                  amount: data.grossProfit ?? 0,
                },
                {
                  label: t("profitLoss.response.operatingProfit"),
                  amount: data.operatingProfit ?? 0,
                },
                {
                  label: t("profitLoss.response.netProfit"),
                  amount: data.netProfit ?? 0,
                },
              ],
            },
          ]}
        />
      ) : !statementMode && ready && data?.revenue !== undefined ? (
        <Div className="flex flex-col gap-4">
          {data.fromResponse && data.toResponse && (
            <Span className="text-sm text-muted-foreground">
              {`${t("profitLoss.widget.dateRange")} · ${formatDocDate(data.fromResponse, locale)} – ${formatDocDate(data.toResponse, locale)}`}
            </Span>
          )}

          <Div className="rounded-md border overflow-hidden">
            <Div className="px-4 py-2 bg-muted/50 border-b text-xs font-semibold text-muted-foreground">
              {t("profitLoss.response.revenue")}
            </Div>
            {data.revenue.length > 0 ? (
              data.revenue.map((item) => (
                <SectionRow
                  formatAmount={formatAmount}
                  key={item.code}
                  item={item}
                  onDrill={handleAccountDrill}
                />
              ))
            ) : (
              <Div className="px-4 py-3 text-sm text-muted-foreground italic">
                {t("profitLoss.widget.noData")}
              </Div>
            )}
            <SectionTotal
              formatAmount={formatAmount}
              label={t("profitLoss.response.totalRevenue")}
              amount={data.totalRevenue ?? 0}
            />
          </Div>

          <Div className="rounded-md border overflow-hidden">
            <Div className="px-4 py-2 bg-muted/50 border-b text-xs font-semibold text-muted-foreground">
              {t("profitLoss.response.expenses")}
            </Div>
            {data.expenses.length > 0 ? (
              data.expenses.map((item) => (
                <SectionRow
                  formatAmount={formatAmount}
                  key={item.code}
                  item={item}
                  onDrill={handleAccountDrill}
                />
              ))
            ) : (
              <Div className="px-4 py-3 text-sm text-muted-foreground italic">
                {t("profitLoss.widget.noData")}
              </Div>
            )}
            <SectionTotal
              formatAmount={formatAmount}
              label={t("profitLoss.response.totalExpenses")}
              amount={data.totalExpenses ?? 0}
            />
          </Div>

          <Div className="rounded-md border overflow-hidden">
            <Div className="px-4 py-2 bg-muted/50 border-b text-xs font-semibold text-muted-foreground">
              {t("reports.widget.summary")}
            </Div>
            <Div className="p-2 flex flex-col gap-1">
              <SectionTotal
                formatAmount={formatAmount}
                label={t("profitLoss.response.grossProfit")}
                amount={data.grossProfit ?? 0}
              />
              <SectionTotal
                formatAmount={formatAmount}
                label={t("profitLoss.response.operatingProfit")}
                amount={data.operatingProfit ?? 0}
              />
              <SectionTotal
                formatAmount={formatAmount}
                label={t("profitLoss.response.netProfit")}
                amount={data.netProfit ?? 0}
                highlight
              />
            </Div>
          </Div>
        </Div>
      ) : (
        <ReportReadState
          hasCompany={hasCompany}
          companyPrompt={t("profitLoss.widget.selectCompany")}
        />
      )}
    </WidgetShell>
  );
}
