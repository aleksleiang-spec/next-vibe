"use client";

import apiKeys from "@/api-keys/definition";
import bills from "@/payment/bill/list/definition";
import { BillStatus, PaymentStatus } from "@/payment/enum";
import invoices from "@/payment/invoice/list/definition";
import payments from "@/payment/processor/definition";
import { ProcessorView } from "@/payment/processor/enum";
import { scopedTranslation as processorTranslation } from "@/payment/processor/i18n";
import { PosOrderStatus } from "@/pos/enum";
import sales from "@/pos/order/list/definition";
import { formatDay, subscriptionPlanLabel } from "@/users/format";
import users from "@/users/list/definition";
import { scopedTranslation as usersTranslation } from "@/users/list/i18n";
import type { CreateApiEndpointAny } from "next-vibe/core/definition/endpoint-base";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { toIntlLocale } from "next-vibe/core/i18n/core/language-utils";
import { permissionsRegistry } from "next-vibe/core/permissions/registry";
import type { JwtPrivatePayloadType } from "next-vibe/identity/auth/types";
import { Platform } from "next-vibe/platforms/platforms";
import { useLogger } from "next-vibe/ui/hooks/use-logger";
import { useEndpoint } from "next-vibe/unified-ui/hooks/use-endpoint";
import { useMemo } from "react";

import { customerMatchRank, textRank } from "./model";
import { paletteRoutes, type RecordKind, type RecordMatch, routeKey } from "./record-targets";

const limit = 8;

export const refundedPaymentsArgs = {
  view: ProcessorView.TRANSACTIONS,
  status: PaymentStatus.REFUNDED,
};

function money(amount: number, currency: string, locale: CountryLanguage): string {
  return /^[A-Z]{3}$/u.test(currency)
    ? new Intl.NumberFormat(toIntlLocale(locale), { style: "currency", currency }).format(amount)
    : `${amount} ${currency}`;
}

function canRead(endpoint: CreateApiEndpointAny, user: JwtPrivatePayloadType): boolean {
  return permissionsRegistry.validateEndpointAccess(endpoint, user, Platform.NEXT_API).allowed;
}

function hasSettledData(
  read: { isLoadingFresh: boolean; response?: { success: boolean } } | undefined,
): boolean {
  return Boolean(!read?.isLoadingFresh && read?.response?.success);
}

export function useRecordMatches({
  kinds,
  query,
  companyId,
  user,
  locale,
  showRefunds,
  onlyEligible,
}: {
  kinds: readonly RecordKind[];
  query: string;
  companyId?: string;
  user: JwtPrivatePayloadType;
  locale: CountryLanguage;
  showRefunds: boolean;
  onlyEligible?: RecordKind;
}): { matches: RecordMatch[]; pending: boolean; failed: boolean; refundCount?: number } {
  const logger = useLogger();
  const wantCustomers = Boolean(query && kinds.includes("customer") && canRead(users.GET, user));
  const wantPayments =
    (showRefunds || Boolean(query && kinds.includes("payment"))) && canRead(payments.GET, user);
  const wantSales = Boolean(
    query && companyId && kinds.includes("sale") && canRead(sales.GET, user),
  );
  const wantBills = Boolean(
    query && companyId && kinds.includes("bill") && canRead(bills.GET, user),
  );
  const wantInvoices = Boolean(
    query && companyId && kinds.includes("invoice") && canRead(invoices.GET, user),
  );
  const wantKeys = Boolean(query && kinds.includes("apiKey") && canRead(apiKeys.GET, user));
  const actor = JSON.stringify([user.id, user.roles, locale]);
  const customerOptions = useMemo(
    () => ({
      read: {
        formOptions: {
          autoSubmit: false,
          persistenceKey: JSON.stringify(["palette-customer-form", actor]),
        },
        initialState: { search: query, limit: 25, payer: undefined },
        queryOptions: {
          enabled: wantCustomers,
          queryKey: JSON.stringify(["palette-customers", actor, query]),
        },
      },
    }),
    [actor, query, wantCustomers],
  );
  const paymentOptions = useMemo(
    () => ({
      read: {
        formOptions: {
          autoSubmit: false,
          persistenceKey: JSON.stringify(["palette-payment-form", actor]),
        },
        initialState: {
          view: ProcessorView.TRANSACTIONS,
          status: showRefunds ? PaymentStatus.REFUNDED : undefined,
          query: showRefunds ? undefined : query,
          page: 1,
          limit,
          transactionId: undefined,
          userId: undefined,
          provider: undefined,
          kind: undefined,
          currency: undefined,
          from: undefined,
          to: undefined,
          processing: undefined,
        },
        queryOptions: {
          enabled: wantPayments,
          queryKey: JSON.stringify([
            "palette-payments",
            actor,
            showRefunds,
            showRefunds ? undefined : query,
          ]),
        },
      },
    }),
    [actor, query, showRefunds, wantPayments],
  );
  const saleOptions = useMemo(
    () => ({
      read: {
        formOptions: {
          autoSubmit: false,
          persistenceKey: JSON.stringify(["palette-sale-form", actor]),
        },
        initialState: {
          companyId,
          receiptNumber: query.slice(0, 100),
          pageSize: limit,
          input:
            onlyEligible === "sale"
              ? { sessionId: undefined, status: PosOrderStatus.COMPLETED }
              : undefined,
        },
        queryOptions: {
          enabled: wantSales,
          queryKey: JSON.stringify(["palette-sales", actor, companyId, query, onlyEligible]),
        },
      },
    }),
    [actor, companyId, onlyEligible, query, wantSales],
  );
  const billOptions = useMemo(
    () => ({
      read: {
        formOptions: {
          autoSubmit: false,
          persistenceKey: JSON.stringify(["palette-bill-form", actor]),
        },
        initialState: {
          companyId,
          search: query.slice(0, 160),
          pageSize: limit,
          status: onlyEligible === "bill" ? BillStatus.RECEIVED : undefined,
        },
        queryOptions: {
          enabled: wantBills,
          queryKey: JSON.stringify(["palette-bills", actor, companyId, query, onlyEligible]),
        },
      },
    }),
    [actor, companyId, onlyEligible, query, wantBills],
  );
  const invoiceOptions = useMemo(
    () => ({
      read: {
        formOptions: {
          autoSubmit: false,
          persistenceKey: JSON.stringify(["palette-invoice-form", actor]),
        },
        initialState: {
          companyId,
          search: query.slice(0, 160),
          pageSize: limit,
          selection: undefined,
        },
        queryOptions: {
          enabled: wantInvoices,
          queryKey: JSON.stringify(["palette-invoices", actor, companyId, query]),
        },
      },
    }),
    [actor, companyId, query, wantInvoices],
  );
  const keyOptions = useMemo(
    () => ({
      read: {
        formOptions: {
          autoSubmit: false,
          persistenceKey: JSON.stringify(["palette-key-form", actor]),
        },
        queryOptions: { enabled: wantKeys, queryKey: JSON.stringify(["palette-own-keys", actor]) },
      },
    }),
    [actor, wantKeys],
  );

  const customers = useEndpoint(users, customerOptions, logger, user).read;
  const transactions = useEndpoint(payments, paymentOptions, logger, user).read;
  const orders = useEndpoint(sales, saleOptions, logger, user).read;
  const vendorBills = useEndpoint(bills, billOptions, logger, user).read;
  const customerInvoices = useEndpoint(invoices, invoiceOptions, logger, user).read;
  const ownKeys = useEndpoint(apiKeys, keyOptions, logger, user).read;

  const matches: RecordMatch[] = [];
  const directoryT = usersTranslation.scopedT(locale).t;
  if (wantCustomers && hasSettledData(customers) && customers.data) {
    matches.push(
      ...customers.data.users
        .toSorted(
          (a, b) =>
            customerMatchRank(b.privateName, b.publicName, b.email, query) -
              customerMatchRank(a.privateName, a.publicName, a.email, query) ||
            (b.lastActiveAt ? new Date(b.lastActiveAt).getTime() : 0) -
              (a.lastActiveAt ? new Date(a.lastActiveAt).getTime() : 0),
        )
        .slice(0, limit)
        .map((row): RecordMatch => ({
          kind: "customer",
          id: row.id,
          title: row.privateName || row.publicName || row.email,
          description: row.email,
          details: [
            row.plan
              ? subscriptionPlanLabel(row.plan, locale)
              : directoryT(row.paymentsCount ? "widget.oneOff" : "widget.planFree"),
            row.lastActiveAt
              ? directoryT("widget.compact.active", { when: formatDay(row.lastActiveAt, locale) })
              : undefined,
            directoryT("widget.compact.joined", { date: formatDay(row.createdAt, locale) }),
          ]
            .filter(Boolean)
            .join(" · "),
        })),
    );
  }
  if (wantPayments && hasSettledData(transactions) && transactions.data) {
    const { t } = processorTranslation.scopedT(locale);
    for (const row of transactions.data.transactions) {
      if (onlyEligible === "payment" && !row.refundEligible) {
        continue;
      }
      matches.push({
        kind: "payment",
        id: row.id,
        title: `${row.userEmail} · ${money(row.amount, row.currency, locale)}`,
        description: row.providerInvoiceId || row.id,
        details: [t(row.status), t(row.provider), formatDay(row.createdAt, locale)].join(" · "),
        availableActions: row.refundEligible ? [routeKey(paletteRoutes.refund)] : [],
      });
    }
  }
  if (wantSales && hasSettledData(orders) && orders.data) {
    for (const row of orders.data.orders) {
      matches.push({
        kind: "sale",
        id: row.id,
        companyId,
        title: row.orderNumber,
        description: [
          row.terminalName,
          money(row.total, row.currency, locale),
          formatDay(row.completedAt ?? row.createdAt, locale),
        ]
          .filter(Boolean)
          .join(" · "),
        // The refund tool loads current refundable lines and validates on submit.
        availableActions:
          row.status === PosOrderStatus.COMPLETED ? [routeKey(paletteRoutes.saleRefund)] : [],
      });
    }
  }
  if (wantBills && hasSettledData(vendorBills) && vendorBills.data) {
    for (const row of vendorBills.data.bills) {
      if (row.companyId !== companyId) {
        continue;
      }
      matches.push({
        kind: "bill",
        id: row.id,
        companyId,
        title: row.supplierName,
        description: [
          row.billNumber,
          money(row.billTotal, row.currency, locale),
          formatDay(row.billDate, locale),
        ]
          .filter(Boolean)
          .join(" · "),
        availableActions:
          row.status === BillStatus.RECEIVED ? [routeKey(paletteRoutes.billApproval)] : [],
      });
    }
  }
  if (wantInvoices && hasSettledData(customerInvoices) && customerInvoices.data) {
    for (const row of customerInvoices.data.invoices) {
      if (row.companyId !== companyId) {
        continue;
      }
      matches.push({
        kind: "invoice",
        id: row.id,
        companyId,
        title: row.invoiceNumber || row.customerName || row.id,
        description: [
          row.invoiceNumber && row.customerName,
          money(Number(row.amount), row.currency, locale),
        ]
          .filter(Boolean)
          .join(" · "),
      });
    }
  }
  if (wantKeys && hasSettledData(ownKeys) && ownKeys.data) {
    for (const row of ownKeys.data.keys) {
      if (row.revokedAt || !textRank(`${row.name} ${row.keyPrefix}`, query)) {
        continue;
      }
      matches.push({
        kind: "apiKey",
        id: row.id,
        title: row.name,
        description: row.keyPrefix,
        availableActions: [
          routeKey(paletteRoutes.apiKeyLimit),
          routeKey(paletteRoutes.apiKeyRevoke),
        ],
      });
    }
  }

  const enabledReads = [
    wantCustomers ? customers : undefined,
    wantPayments ? transactions : undefined,
    wantSales ? orders : undefined,
    wantBills ? vendorBills : undefined,
    wantInvoices ? customerInvoices : undefined,
    wantKeys ? ownKeys : undefined,
  ];
  return {
    matches,
    pending: enabledReads.some((read) => read?.isLoadingFresh),
    failed: enabledReads.some((read) => read?.response?.success === false),
    refundCount: showRefunds && hasSettledData(transactions) ? transactions.data?.total : undefined,
  };
}
