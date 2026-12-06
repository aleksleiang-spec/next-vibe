"use client";

import { toIntlLocale } from "next-vibe/core/i18n/core/language-utils";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { FilePlus } from "next-vibe/ui/components/icons/FilePlus";
import { Span } from "next-vibe/ui/components/span";
import { StatusPill } from "next-vibe/ui/components/status-pill";
import {
  formatDocDate,
  formatMoney,
} from "next-vibe/unified-ui/_shared/format-money";
import { usePickerCallback } from "next-vibe/unified-ui/_shared/picker-context";
import { useRelatedEntityNavigation } from "next-vibe/unified-ui/_shared/related-entities";
import {
  useWidgetEndpointMutations,
  useWidgetForm,
  useWidgetIsInteractive,
  useWidgetLocale,
  useWidgetNavigation,
  useWidgetOnSubmit,
  useWidgetResponse,
  useWidgetResponseOnly,
  useWidgetTranslation,
  useWidgetUser,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { useDirectoryHistory } from "next-vibe/unified-ui/hooks/use-directory-history";
import { useCollectionPage } from "next-vibe/unified-ui/templates/collection";
import { scopedTranslation as collectionTranslation } from "next-vibe/unified-ui/templates/collection/i18n";
import { currentCollectionExport } from "next-vibe/unified-ui/templates/collection/model";
import {
  CollectionWorkspace,
  formatCollectionAmount,
} from "next-vibe/unified-ui/templates/collection/workspace";
import type { JSX } from "react";
import { useController } from "react-hook-form";

import {
  useDocumentListCopy,
  useDocumentListHistory,
} from "@/finance/document-list-hooks";
import {
  DocumentList,
  DocumentPageSize,
  DocumentScopePicker,
  DocumentSearch,
  DocumentStatusTabs,
} from "@/finance/document-list-ui";
import { documentStatusVariant } from "@/finance/document-status";

import { BillStatusDB } from "../../enum";
import {
  billCollectionDestination,
  billCollectionRow,
  billCollectionScope,
} from "./collection";
import definition from "./definition";

type Row = (typeof definition.GET.types.ResponseOutput)["bills"][number];

export function BillListWidget(): JSX.Element {
  const data = useWidgetValue<typeof definition.GET>();
  const collectionPage = useCollectionPage();
  const response = useWidgetResponse();
  const isFetching = useWidgetEndpointMutations()?.read?.isFetching ?? false;
  const form = useWidgetForm<typeof definition.GET>();
  const onSubmit = useWidgetOnSubmit();
  const { push } = useWidgetNavigation();
  const openRelated = useRelatedEntityNavigation();
  const rememberList = useDocumentListHistory("payment-bill-list");
  const t = useWidgetTranslation<typeof definition.GET>();
  const tDocument = useDocumentListCopy();
  const locale = useWidgetLocale();
  const user = useWidgetUser();
  const canOpenMailBills =
    !user.isPublic && user.roles.includes(UserPermissionRole.ADMIN);
  const onPick = usePickerCallback<Row>();
  const responseOnly = useWidgetResponseOnly();
  const isInteractive = useWidgetIsInteractive() && !responseOnly;
  const companyId = form.watch("companyId");
  const collection = form.watch("collection");
  const dueInSevenDays = form.watch("dueInSevenDays");
  const preserveCollection = useDirectoryHistory("payment-bill-list", () => {
    const values = form.getValues();
    return {
      ...values,
      collection: {
        sort: values.collection?.sort,
        columns: values.collection?.columns,
      },
    };
  });
  const { field: searchField } = useController({
    control: form.control,
    name: "search",
  });
  const { field: statusField } = useController({
    control: form.control,
    name: "status",
  });
  const money = (amount: number | string, currency: string): string =>
    formatMoney(amount, currency, locale);

  const rememberFilters = (page: number): void => {
    const values = form.getValues();
    rememberList({
      search: values.search,
      status: values.status,
      companyId: values.companyId,
      page,
      pageSize: values.pageSize,
    });
  };

  const setPage = (page: number, exporting = false): void => {
    if (!exporting && form.getValues("collection.export")) {
      form.setValue("collection.export", undefined, { shouldDirty: true });
    }
    form.setValue("page", page, { shouldDirty: true });
    if (collectionPage) {
      preserveCollection();
    } else {
      rememberFilters(page);
    }
  };

  const clearFilters = (): void => {
    form.reset({ page: 1, pageSize: data?.pageSizeApplied ?? 20 });
    setPage(1);
  };

  const createDocument = (): void => {
    rememberFilters(data?.currentPage ?? 1);
    void (async (): Promise<void> => {
      const [createDef, getDef] = await Promise.all([
        import("../create/definition"),
        import("../[billId]/get/definition"),
      ]);
      push(createDef.default.POST, {
        renderInModal: false,
        data: data?.selectedCompanyId
          ? { companyId: data.selectedCompanyId }
          : undefined,
        replaceOnSuccess: {
          endpoint: getDef.default.GET,
          getUrlPathParams: (responseData) => ({ billId: responseData.id }),
        },
      });
    })();
  };

  const reviewIncoming = (): void => {
    rememberFilters(data?.currentPage ?? 1);
    openRelated(
      () =>
        import("@/messenger/system-mailbox/bills/definition").then(
          (module) => module.default.GET,
        ),
      { data: { companyId: data?.selectedCompanyId ?? companyId } },
    );
  };

  const openDocument = (row: Row): void => {
    if (onPick) {
      onPick(row);
      return;
    }
    if (collectionPage) {
      preserveCollection();
    } else {
      rememberFilters(data?.currentPage ?? 1);
    }
    openRelated(
      () =>
        import("../[billId]/get/definition").then(
          (module) => module.default.GET,
        ),
      {
        urlPathParams: billCollectionDestination(row),
      },
    );
  };

  const companyPicker = (
    <Div className="flex min-w-0 flex-wrap items-center gap-2">
      <DocumentScopePicker
        kind="company"
        value={companyId ?? data?.selectedCompanyId ?? undefined}
        appliedLabel={data?.selectedCompanyName}
        onSelect={(id) => {
          form.setValue("companyId", id, { shouldDirty: true });
          setPage(1);
        }}
        onClear={
          companyId
            ? (): void => {
                form.setValue("companyId", undefined, {
                  shouldDirty: true,
                });
                setPage(1);
              }
            : undefined
        }
      />
    </Div>
  );
  const createButtons =
    isInteractive && !onPick ? (
      <Div className="flex flex-wrap gap-2">
        {canOpenMailBills && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={reviewIncoming}
          >
            {t("widget.incomingBills")}
          </Button>
        )}
        <Button
          type="button"
          size="sm"
          onClick={createDocument}
          className="gap-1.5 whitespace-normal"
        >
          <FilePlus className="h-4 w-4" />
          {t("widget.newBill")}
        </Button>
      </Div>
    ) : undefined;

  const parsedInput = definition.GET.requestSchema.safeParse(form.getValues());
  if (
    collectionPage &&
    isInteractive &&
    onSubmit &&
    !onPick &&
    data &&
    parsedInput.success
  ) {
    const { t: copy } = collectionTranslation.scopedT(locale);
    const numbers = new Intl.NumberFormat(toIntlLocale(locale));
    const input = parsedInput.data;
    const sourceScope = billCollectionScope(input);
    return (
      <CollectionWorkspace
        viewId="payment-bill-list"
        companyId={data.selectedCompanyId ?? undefined}
        scopeKey={JSON.stringify([sourceScope, data.collectionCompanyIds])}
        locale={locale}
        question={copy("billsQuestion")}
        summary={copy("billsCount", { count: numbers.format(data.totalCount) })}
        scope={[
          data.selectedCompanyName
            ? copy("companyScope", { name: data.selectedCompanyName })
            : copy("authorizedCompanies"),
          dueInSevenDays ? t("collection.dueWeek") : copy("allDates"),
          "UTC",
        ]}
        totals={
          data.collectionTotals && {
            label: copy("billed"),
            values: data.collectionTotals,
          }
        }
        views={(definition.GET.ui?.savedViews ?? []).map((preset) => {
          const filter = preset.filters[0];
          const value =
            filter?.column === "status" && filter.operator === "equals"
              ? filter.value
              : undefined;
          const state = BillStatusDB.find((option) => option === value);
          const due = preset.id === "due-week";
          const active = due
            ? Boolean(dueInSevenDays)
            : !dueInSevenDays && statusField.value === state;
          return {
            id: preset.id,
            label: t(preset.title),
            active,
            count: active ? data.totalCount : undefined,
            apply: () => {
              form.setValue("dueInSevenDays", due || undefined, {
                shouldDirty: true,
              });
              statusField.onChange(state);
              form.setValue(
                "collection",
                { sort: preset.sort, columns: collection?.columns },
                { shouldDirty: true },
              );
              setPage(1);
            },
          };
        })}
        rows={data.bills.map((row) => {
          const table = billCollectionRow(row);
          const amount = {
            currency: row.currency,
            amount: row.billTotal.toFixed(4),
          };
          const shownAmount = formatCollectionAmount(amount, locale);
          const reference = row.billNumber ?? row.supplierName;
          const status = t(row.status);
          const billDate = formatDocDate(row.billDate, locale);
          const dueDate = row.dueDate && formatDocDate(row.dueDate, locale);
          const statusPill = (
            <StatusPill
              label={status}
              status={row.status}
              variant={documentStatusVariant(row.status, {
                overdue: row.isOverdue,
              })}
            />
          );
          return {
            record: { recordOf: "bill", id: row.id },
            title: reference,
            detail: `${row.supplierName} · ${shownAmount}`,
            amount,
            table: {
              ...table,
              cells: {
                ...table.cells,
                reference,
                status,
                billed: billDate,
                due: dueDate,
                amount: shownAmount,
              },
            },
            facts: [
              { label: t("get.response.id"), value: row.id },
              { label: t("companyId.label"), value: row.companyName },
              {
                label: t("get.response.status"),
                value: statusPill,
              },
              { label: t("get.response.billDate"), value: billDate },
              ...(dueDate
                ? [{ label: t("get.response.dueDate"), value: dueDate }]
                : []),
            ],
            open: () => openDocument(row),
          };
        })}
        columns={[
          { id: "reference", label: t("get.response.billNumber") },
          { id: "supplier", label: t("get.response.supplierName") },
          {
            id: "company",
            label: t("companyId.label"),
            sortable: false,
            defaultHidden: true,
          },
          { id: "billed", label: t("get.response.billDate"), nowrap: true },
          { id: "due", label: t("get.response.dueDate"), nowrap: true },
          { id: "status", label: t("get.response.status"), nowrap: true },
          { id: "amount", label: t("get.response.billTotal"), numeric: true },
          {
            id: "currency",
            label: t("get.response.currency"),
            defaultHidden: true,
          },
          { id: "id", label: t("get.response.id"), defaultHidden: true },
        ]}
        result={{
          total: data.totalCount,
          ...currentCollectionExport(
            data.collectionExport,
            collection,
            sourceScope,
          ),
        }}
        pageSize={data.pageSizeApplied}
        query={{
          ...collection,
          search: searchField.value ?? "",
          page: data.currentPage,
        }}
        onQueryChange={(next) => {
          searchField.onChange(next.search || undefined);
          form.setValue(
            "collection",
            { sort: next.sort, columns: next.columns, export: next.export },
            { shouldDirty: true },
          );
          setPage(next.page ?? 1, Boolean(next.export));
        }}
        searchField={{
          label: t("search.label"),
          placeholder: t("search.placeholder"),
          maxLength: 160,
        }}
        filters={
          <Div className="flex min-w-0 flex-col gap-2">
            {companyPicker}
            <DocumentStatusTabs
              allLabel={t("status.placeholder")}
              selected={statusField.value}
              options={BillStatusDB.map((status) => ({
                status,
                label: t(status),
              }))}
              onSelect={(value) => {
                statusField.onChange(value);
                if (dueInSevenDays) {
                  form.setValue("dueInSevenDays", undefined, {
                    shouldDirty: true,
                  });
                }
                setPage(1);
              }}
            />
            {data.hasFilters && (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                className="self-start"
                onClick={clearFilters}
              >
                {tDocument("documents.clear")}
              </Button>
            )}
          </Div>
        }
        buttons={createButtons}
        loading={
          isFetching ||
          Boolean(data.collectionScope && data.collectionScope !== sourceScope)
        }
        exportError={response?.success === false}
        selectionMode="multiple"
      />
    );
  }
  return (
    <DocumentList
      title={t("widget.title")}
      backLabel={t("widget.back")}
      loadingLabel={t("widget.loading")}
      emptyTitle={t("widget.empty.title")}
      emptyHint={onPick ? undefined : t("widget.empty.hint")}
      filterLabel={t("widget.filters")}
      filtered={Boolean(statusField.value || searchField.value?.trim())}
      activeFilters={Boolean(companyId || searchField.value?.trim())}
      scopeSummary={data?.selectedCompanyName}
      selecting={Boolean(onPick)}
      statusTabs={
        isInteractive && onSubmit ? (
          <DocumentStatusTabs
            allLabel={t("status.placeholder")}
            selected={statusField.value}
            options={BillStatusDB.map((option) => ({
              status: option,
              label: t(option),
            }))}
            onSelect={(value) => {
              statusField.onChange(value);
              setPage(1);
            }}
          />
        ) : undefined
      }
      filters={
        isInteractive && onSubmit ? (
          <>
            <DocumentSearch
              value={searchField.value}
              label={t("search.label")}
              placeholder={t("search.placeholder")}
              onChange={(value) => {
                searchField.onChange(value || undefined);
                setPage(1);
              }}
            />
            {companyPicker}
          </>
        ) : undefined
      }
      create={createButtons}
      columns={[
        { id: "billNumber", label: t("get.response.billNumber") },
        { id: "supplierName", label: t("get.response.supplierName") },
        { id: "billDate", label: t("get.response.billDate") },
        { id: "dueDate", label: t("get.response.dueDate") },
        { id: "status", label: t("get.response.status") },
        { id: "billTotal", label: t("get.response.billTotal"), numeric: true },
      ]}
      pageSize={
        isInteractive && onSubmit ? (
          <DocumentPageSize
            label={t("pageSize.label")}
            value={data?.pageSizeApplied ?? 20}
            onChange={(value) => {
              form.setValue("pageSize", value, { shouldDirty: true });
              setPage(1);
            }}
          />
        ) : undefined
      }
      items={(data?.bills ?? []).map((row) => {
        const reference = row.billNumber ?? tDocument("documents.noReference");
        const badges = (
          <StatusPill
            status={t(row.status)}
            variant={documentStatusVariant(row.status, {
              overdue: row.isOverdue,
            })}
          />
        );
        const meta = (
          <>
            <Span className="font-semibold">
              {money(row.billTotal, row.currency)}
            </Span>
            {row.companyName && <Span>{row.companyName}</Span>}
            {row.dueDate && (
              <Span>
                {t("widget.due")} {formatDocDate(row.dueDate, locale)}
              </Span>
            )}
            {row.isOverdue && (
              <Span className="text-destructive">{t("widget.overdue")}</Span>
            )}
          </>
        );

        const referenceCell = (
          <Span className="font-semibold whitespace-nowrap">{reference}</Span>
        );
        const dueDateCell = row.dueDate ? (
          <Span
            className={
              row.isOverdue
                ? "text-destructive whitespace-nowrap"
                : "whitespace-nowrap"
            }
          >
            {formatDocDate(row.dueDate, locale)}
          </Span>
        ) : (
          "-"
        );
        return {
          id: row.id,
          title: reference,
          subtitle: row.supplierName,
          badges,
          meta,
          cells: {
            billNumber: referenceCell,
            supplierName: row.supplierName,
            billDate: formatDocDate(row.billDate, locale),
            dueDate: dueDateCell,
            status: badges,
            billTotal: money(row.billTotal, row.currency),
          },
          action: isInteractive
            ? {
                label: tDocument(
                  onPick ? "documents.select" : "documents.open",
                  { reference },
                ),
                onClick: () => openDocument(row),
              }
            : undefined,
        };
      })}
      pageAmounts={[
        {
          column: "billTotal",
          label: t("get.response.billTotal"),
          values: (data?.bills ?? []).map((row) => ({
            currency: row.currency,
            amount: row.billTotal,
          })),
        },
      ]}
      pagination={
        data
          ? {
              total: data.totalCount,
              currentPage: data.currentPage,
              pageCount: data.pageCount,
            }
          : undefined
      }
      onClear={clearFilters}
      onPage={setPage}
    />
  );
}
