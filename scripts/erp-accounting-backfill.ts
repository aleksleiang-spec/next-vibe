import "next-vibe/platforms/cli/runtime/cli-widget-plugin";

import { createHash } from "node:crypto";

import { and, asc, eq, gt, gte, inArray, lt, lte, sql } from "drizzle-orm";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { closeDatabase, db } from "next-vibe/database";
import { createEndpointLogger } from "next-vibe/logger/server";
import { z } from "zod";

import {
  accountingPeriods,
  accountNodes,
  exchangeRates,
} from "@/chart-of-accounts/db";
import { lookupExchangeRate } from "@/chart-of-accounts/exchange-rates/ecb";
import { companies } from "@/companies/db";
import { supplierEvidenceRecords } from "@/finance/supplier-evidence/db";
import {
  persistVerifiedAccountingEvidence,
  readWhopAccountingEvidence,
} from "@/payment/accounting/capture";
import { paymentAccountingOffers } from "@/payment/accounting/db";
import {
  type AccountingEvidence,
  merchantCredentialId,
  mergeHistoricalAccountingEvidence,
  readVerifiedAccountingEvidence,
} from "@/payment/accounting/evidence";
import { matchAccountingTransaction } from "@/payment/accounting/match-transaction";
import { SalesAccountingRepository } from "@/payment/accounting/repository";
import { readStripeProcessorFeeEvidence } from "@/payment/accounting/stripe-fee";
import {
  readStripeInvoiceLink,
  type StripeInvoiceLink,
} from "@/payment/accounting/stripe-links";
import {
  paymentBillLines,
  paymentBills,
  paymentTransactions,
  paymentWebhooks,
} from "@/payment/db";
import { PaymentProvider } from "@/payment/enum";
import { paymentEnv } from "@/payment/env";
import { getWhopAccountId } from "@/payment/providers/whop/api";
import { getWhopCredentials } from "@/payment/providers/whop/config";
import { catalogProducts } from "@/products/db";
import { companyTaxRegimes } from "@/tax/regime/db";

import { correctCashRevenue } from "./erp-accounting-cash-revenue";
import { prepareSales } from "./erp-accounting-prepare";
import {
  readPrimaryFingerprint,
  verifiedBackupPrimary,
} from "./erp-accounting-primary";

const argsSchema = z.tuple([
  z.uuid(),
  z.iso.date(),
  z.iso.date(),
  z
    .string()
    .regex(/^[a-f0-9]{64}$/u)
    .optional(),
]);
const webhookEventTypes = [
  "checkout.session.completed",
  "checkout.session.async_payment_succeeded",
  "invoice.paid",
  "invoice.payment_succeeded",
  "invoice_payment.paid",
  "charge.succeeded",
  "charge.updated",
  "charge.refunded",
  "refund.created",
  "refund.updated",
  "credit_note.created",
  "credit_note.updated",
  "charge.dispute.closed",
  "whop.ignored",
];
const envelope = z.object({
  type: z.string().optional(),
  livemode: z.boolean().optional(),
  payment_id: z.union([z.string(), z.number().int()]).optional(),
  invoice_id: z.union([z.string(), z.number().int()]).nullish(),
  order_id: z.string().nullish(),
  payment_status: z.string().optional(),
});
const metadata = z.object({
  productId: z.string().min(1),
  billingInterval: z.string().optional(),
});
const apiReference = z.object({
  account: z.string().nullish(),
  data: z.object({
    id: z.string().optional(),
    paid_at: z.iso.datetime({ offset: true }).nullish(),
    created_at: z.iso.datetime({ offset: true }).nullish(),
    object: z
      .object({
        id: z.string().optional(),
        balance_transaction: z
          .union([z.string(), z.object({ id: z.string() })])
          .optional(),
        created: z.number().int().optional(),
      })
      .optional(),
  }),
});
const counts = new Map<string, number>();
const logger = createEndpointLogger(false, defaultLocale);

function count(provider: string, kind: string, status: string): void {
  const key = `${provider}/${kind}/${status}`;
  counts.set(key, (counts.get(key) ?? 0) + 1);
}

function identity(evidence: AccountingEvidence): string {
  return JSON.stringify([
    evidence.provider,
    evidence.merchantId,
    evidence.sourceKind,
    evidence.externalId,
  ]);
}

async function recover(
  data: z.infer<ReturnType<typeof z.json>>,
  body: string,
  receivedAt: Date,
  until: Date,
  external: Map<string, AccountingEvidence[]>,
  salesOnly: boolean,
): Promise<AccountingEvidence[]> {
  const parsed = envelope.safeParse(data);
  if (!parsed.success) {
    return [];
  }
  const event = parsed.data;
  if (event.livemode === true) {
    const secret = paymentEnv.STRIPE_WEBHOOK_SECRET;
    if (!secret) {
      return [];
    }
    const credentialId = merchantCredentialId(secret);
    const evidence = readVerifiedAccountingEvidence(
      body,
      PaymentProvider.STRIPE,
      credentialId,
    );
    if (evidence) {
      return !salesOnly || evidence.sourceKind === "sale" ? [evidence] : [];
    }
    if (salesOnly) {
      return [];
    }
    const reference = apiReference.safeParse(data);
    const charge = reference.data?.data.object;
    if (
      !charge?.balance_transaction ||
      (charge.created !== undefined && charge.created * 1000 >= until.getTime())
    ) {
      return [];
    }
    const key = JSON.stringify([
      reference.data?.account,
      charge.id,
      typeof charge.balance_transaction === "string"
        ? charge.balance_transaction
        : charge.balance_transaction.id,
    ]);
    const saved = external.get(key);
    if (saved) {
      return saved;
    }
    const hydrated = await readStripeProcessorFeeEvidence(body, credentialId);
    const result = hydrated ? [hydrated] : [];
    if (result.length) {
      external.set(key, result);
    }
    return result;
  }
  if (event.livemode === false) {
    return [];
  }
  if (
    event.payment_id &&
    event.payment_status === "finished" &&
    (event.invoice_id || event.order_id)
  ) {
    const secret = paymentEnv.NOWPAYMENTS_IPN_SECRET;
    if (!secret) {
      return [];
    }
    const transactions = await db
      .select({
        metadata: paymentTransactions.metadata,
        checkoutId: paymentTransactions.providerSessionId,
      })
      .from(paymentTransactions)
      .where(
        and(
          eq(paymentTransactions.provider, PaymentProvider.NOWPAYMENTS),
          event.invoice_id
            ? eq(
                paymentTransactions.providerSessionId,
                String(event.invoice_id),
              )
            : sql`${paymentTransactions.metadata}->>'nowpaymentsOrderId' = ${event.order_id}`,
        ),
      )
      .limit(2);
    const [transaction] = transactions;
    const product = metadata.safeParse(transaction?.metadata);
    const evidence =
      product.success && transactions.length === 1
        ? readVerifiedAccountingEvidence(
            body,
            PaymentProvider.NOWPAYMENTS,
            merchantCredentialId(secret),
            product.data.billingInterval === "year" ||
              product.data.billingInterval === "YEARLY" ||
              product.data.billingInterval?.endsWith(".yearly")
              ? `${product.data.productId}-yearly`
              : product.data.productId,
            undefined,
            receivedAt,
            transaction?.checkoutId ?? undefined,
          )
        : undefined;
    if (!evidence) {
      count(PaymentProvider.NOWPAYMENTS, "sale", "unverifiedSource");
    }
    return evidence ? [evidence] : [];
  }
  if (
    event.type === "payment.succeeded" ||
    event.type === "refund.created" ||
    event.type === "refund.updated" ||
    event.type === "dispute.updated"
  ) {
    const merchant = getWhopCredentials();
    if (salesOnly && event.type !== "payment.succeeded") {
      return [];
    }
    const account = await getWhopAccountId();
    if (merchant.environment !== "production" || !account.ok) {
      count(PaymentProvider.WHOP, "webhook", "merchantUnavailable");
      return [];
    }
    const source = apiReference.safeParse(data).data?.data;
    const sourceDate = source?.paid_at ?? source?.created_at;
    if (
      !source?.id ||
      (sourceDate && Date.parse(sourceDate) >= until.getTime())
    ) {
      return [];
    }
    const result = await readWhopAccountingEvidence(
      body,
      merchant.environment,
      account.data,
    );
    if (!result.length) {
      count(
        PaymentProvider.WHOP,
        event.type.startsWith("refund.")
          ? "refund"
          : event.type === "dispute.updated"
            ? "chargeback"
            : "sale",
        "unverifiedSource",
      );
    }
    return salesOnly
      ? result.filter((entry) => entry.sourceKind === "sale")
      : result;
  }
  return [];
}

async function loadEvidence(
  from: Date,
  until: Date,
  salesOnly: boolean,
): Promise<AccountingEvidence[]> {
  const candidates = new Map<string, AccountingEvidence | null>();
  const external = new Map<string, AccountingEvidence[]>();
  const invoiceLinks = new Map<string, StripeInvoiceLink[]>();
  let after: string | undefined;
  for (;;) {
    const rows = await db
      .select({
        id: paymentWebhooks.id,
        data: paymentWebhooks.data,
        providerEventId: paymentWebhooks.providerEventId,
        createdAt: paymentWebhooks.createdAt,
      })
      .from(paymentWebhooks)
      .where(
        and(
          eq(paymentWebhooks.processed, true),
          gte(paymentWebhooks.createdAt, from),
          lt(paymentWebhooks.createdAt, until),
          inArray(paymentWebhooks.eventType, webhookEventTypes),
          after ? gt(paymentWebhooks.id, after) : undefined,
        ),
      )
      .orderBy(asc(paymentWebhooks.id))
      .limit(250);
    if (!rows.length) {
      break;
    }
    for (const row of rows) {
      after = row.id;
      const body =
        typeof row.data === "string" ? row.data : JSON.stringify(row.data);
      let payload: z.infer<ReturnType<typeof z.json>>;
      try {
        const parsed = z.json().safeParse(JSON.parse(body));
        if (!parsed.success) {
          count("source", "webhook", "unreadable");
          continue;
        }
        payload = parsed.data;
      } catch {
        count("source", "webhook", "unreadable");
        continue;
      }
      const stripeSecret = paymentEnv.STRIPE_WEBHOOK_SECRET;
      const link =
        stripeSecret &&
        readStripeInvoiceLink(
          payload,
          row.providerEventId,
          merchantCredentialId(stripeSecret),
        );
      if (link) {
        const key = JSON.stringify([link.merchantId, link.invoiceId]);
        const links = invoiceLinks.get(key) ?? [];
        links.push(link);
        invoiceLinks.set(key, links);
        count(PaymentProvider.STRIPE, "invoiceLink", "verified");
        continue;
      }
      const recovered = await recover(
        payload,
        body,
        row.createdAt,
        until,
        external,
        salesOnly,
      );
      if (!recovered.length) {
        count("source", "webhook", "unsupported");
      }
      for (const evidence of recovered) {
        if (
          evidence.grossMinor <= 0 ||
          evidence.sourceDate < from ||
          evidence.sourceDate >= until
        ) {
          continue;
        }
        const key = identity(evidence);
        const existing = candidates.get(key);
        if (existing === undefined) {
          candidates.set(key, evidence);
          continue;
        }
        const outcome =
          existing && mergeHistoricalAccountingEvidence(existing, evidence);
        candidates.set(key, outcome ?? null);
        count(
          evidence.provider,
          evidence.sourceKind,
          outcome ? "duplicateDelivery" : "conflictingDelivery",
        );
      }
    }
  }
  return [...candidates.values()]
    .flatMap((evidence) => {
      if (!evidence) {
        return [];
      }
      if (
        !salesOnly ||
        evidence.provider !== PaymentProvider.STRIPE ||
        evidence.sourceKind !== "sale" ||
        !evidence.invoiceReference
      ) {
        return [evidence];
      }
      const links =
        invoiceLinks.get(
          JSON.stringify([evidence.merchantId, evidence.invoiceReference]),
        ) ?? [];
      const disagrees = links.some(
        (link) =>
          link.currency !== evidence.currency ||
          link.grossMinor !== evidence.grossMinor,
      );
      const checkoutIds = new Set(
        links.flatMap((link) => (link.checkoutId ? [link.checkoutId] : [])),
      );
      const intentIds = new Set(
        links.flatMap((link) =>
          link.paymentIntentId ? [link.paymentIntentId] : [],
        ),
      );
      if (disagrees || checkoutIds.size > 1 || intentIds.size > 1) {
        count(
          evidence.provider,
          evidence.sourceKind,
          "conflictingInvoiceLinks",
        );
        return [];
      }
      return [
        {
          ...evidence,
          checkoutId: [...checkoutIds][0],
          paymentIntentId: [...intentIds][0],
        },
      ];
    })
    .toSorted(
      (left, right) =>
        left.sourceDate.getTime() - right.sourceDate.getTime() ||
        identity(left).localeCompare(identity(right)),
    );
}

async function primaryFingerprint(companyId: string): Promise<number> {
  if (!z.uuid().safeParse(companyId).success) {
    return 2;
  }
  const fingerprint = await readPrimaryFingerprint(db, companyId);
  if (!fingerprint) {
    return 2;
  }
  process.stdout.write(`${fingerprint  }\n`);
  return 0;
}

async function supplierPlanFingerprint(args: string[]): Promise<number> {
  const scope = argsSchema.safeParse(args);
  const approvals = z
    .array(z.object({ billId: z.uuid(), evidenceId: z.uuid() }))
    .min(1)
    .safeParse(JSON.parse(await Bun.stdin.text()));
  if (!scope.success || !approvals.success || scope.data[1] > scope.data[2]) {
    return 2;
  }
  const [companyId, fromDay, throughDay] = scope.data;
  const billIds = approvals.data.map(({ billId }) => billId);
  const evidenceIds = approvals.data.map(({ evidenceId }) => evidenceId);
  const [company] = await db
    .select({ currency: companies.currency, owner: companies.ownerUserId })
    .from(companies)
    .where(and(eq(companies.id, companyId), eq(companies.isActive, true)));
  if (!company) {
    return 2;
  }
  const [bills, lines, evidence, periods, regimes] = await Promise.all([
    db
      .select()
      .from(paymentBills)
      .where(
        and(
          eq(paymentBills.companyId, companyId),
          inArray(paymentBills.id, billIds),
        ),
      )
      .orderBy(asc(paymentBills.id)),
    db
      .select({ line: paymentBillLines })
      .from(paymentBillLines)
      .innerJoin(paymentBills, eq(paymentBills.id, paymentBillLines.billId))
      .where(
        and(
          eq(paymentBills.companyId, companyId),
          inArray(paymentBillLines.billId, billIds),
        ),
      )
      .orderBy(asc(paymentBillLines.id)),
    db
      .select()
      .from(supplierEvidenceRecords)
      .where(
        and(
          eq(supplierEvidenceRecords.companyId, companyId),
          inArray(supplierEvidenceRecords.id, evidenceIds),
        ),
      )
      .orderBy(asc(supplierEvidenceRecords.id)),
    db
      .select()
      .from(accountingPeriods)
      .where(eq(accountingPeriods.companyId, companyId))
      .orderBy(asc(accountingPeriods.id)),
    db
      .select()
      .from(companyTaxRegimes)
      .where(eq(companyTaxRegimes.companyId, companyId))
      .orderBy(asc(companyTaxRegimes.effectiveFrom)),
  ]);
  if (
    bills.length !== billIds.length ||
    evidence.length !== evidenceIds.length
  ) {
    return 2;
  }
  const currencies = [
    ...new Set([
      company.currency ?? "EUR",
      ...bills.map(({ currency }) => currency),
    ]),
  ];
  const rates = await db
    .select({ id: exchangeRates.id, rate: exchangeRates.rate })
    .from(exchangeRates)
    .where(
      and(
        inArray(exchangeRates.baseCurrency, currencies),
        inArray(exchangeRates.quoteCurrency, currencies),
        lte(exchangeRates.rateDate, throughDay),
      ),
    )
    .orderBy(asc(exchangeRates.id));
  const fingerprint = createHash("sha256")
    .update(
      JSON.stringify([
        companyId,
        company,
        fromDay,
        throughDay,
        bills,
        lines,
        evidence,
        periods,
        regimes,
        rates,
      ]),
    )
    .digest("hex");
  process.stdout.write(`${fingerprint  }\n`);
  return 0;
}

async function salesState(
  reader: Pick<typeof db, "select">,
  companyId: string,
  currencies: string[],
  until: Date,
): Promise<string> {
  const state = await Promise.all([
    reader
      .select()
      .from(paymentAccountingOffers)
      .where(eq(paymentAccountingOffers.companyId, companyId))
      .orderBy(asc(paymentAccountingOffers.id)),
    reader
      .select()
      .from(accountingPeriods)
      .where(eq(accountingPeriods.companyId, companyId))
      .orderBy(asc(accountingPeriods.id)),
    reader
      .select()
      .from(companyTaxRegimes)
      .where(eq(companyTaxRegimes.companyId, companyId))
      .orderBy(asc(companyTaxRegimes.effectiveFrom)),
    reader
      .select({ id: exchangeRates.id, rate: exchangeRates.rate })
      .from(exchangeRates)
      .where(
        and(
          inArray(exchangeRates.baseCurrency, currencies),
          inArray(exchangeRates.quoteCurrency, currencies),
          lt(exchangeRates.rateDate, until.toISOString().slice(0, 10)),
        ),
      )
      .orderBy(asc(exchangeRates.id)),
    reader
      .select()
      .from(accountNodes)
      .where(eq(accountNodes.companyId, companyId))
      .orderBy(asc(accountNodes.id)),
    reader
      .select()
      .from(catalogProducts)
      .where(eq(catalogProducts.companyId, companyId))
      .orderBy(asc(catalogProducts.id)),
    reader
      .select({
        currency: companies.currency,
        owner: companies.ownerUserId,
        active: companies.isActive,
      })
      .from(companies)
      .where(eq(companies.id, companyId)),
  ]);
  return createHash("sha256").update(JSON.stringify(state)).digest("hex");
}

async function run(): Promise<number> {
  const [mode, companyIdArg] = Bun.argv.slice(2);
  if (mode === "--database-fingerprint" && companyIdArg) {
    return primaryFingerprint(companyIdArg);
  }
  if (mode === "--supplier-plan-state") {
    return supplierPlanFingerprint(Bun.argv.slice(3));
  }
  const preparing = mode === "--prepare-sales";
  const correcting = mode === "--correct-cash-revenue";
  const args = argsSchema.safeParse(
    Bun.argv.slice(preparing || correcting ? 3 : 2),
  );
  if (!args.success || args.data[1] > args.data[2]) {
    process.stderr.write(
      "Usage: bun scripts/erp-accounting-backfill.ts [--prepare-sales | --correct-cash-revenue] COMPANY_UUID FROM_DAY THROUGH_DAY [REVIEWED_PLAN_SHA256]\n",
    );
    return 2;
  }
  const [companyId, fromDay, throughDay, approvedDigest] = args.data;
  if (correcting) {
    return correctCashRevenue(
      companyId,
      fromDay,
      throughDay,
      approvedDigest,
      logger,
    );
  }
  const [company] = await db
    .select({
      owner: companies.ownerUserId,
      currency: companies.currency,
      country: companies.country,
    })
    .from(companies)
    .where(and(eq(companies.id, companyId), eq(companies.isActive, true)));
  if (!company?.owner) {
    process.stderr.write("The active company has no owner.\n");
    return 2;
  }
  const from = new Date(fromDay);
  const until = new Date(throughDay);
  until.setUTCDate(until.getUTCDate() + 1);
  if (preparing && (company.country !== "DE" || company.currency !== "EUR")) {
    process.stderr.write(
      "The preparation profile requires a German company with EUR functional currency.\n",
    );
    return 2;
  }
  const candidates = await loadEvidence(from, until, preparing);
  if (preparing) {
    return prepareSales(
      companyId,
      fromDay,
      throughDay,
      candidates,
      approvedDigest,
    );
  }
  const ready: AccountingEvidence[] = [];
  const currencies = [
    ...new Set([
      ...candidates.map(({ currency }) => currency),
      company.currency ?? "EUR",
    ]),
  ];
  const state = await salesState(db, companyId, currencies, until);
  const plan = createHash("sha256").update(
    JSON.stringify([companyId, fromDay, throughDay, state]),
  );
  const totals = new Map<
    string,
    { count: number; nativeMinor: number; functionalUnits: number }
  >();
  const preparedSales = new Map<
    string,
    NonNullable<
      Extract<
        Awaited<ReturnType<typeof SalesAccountingRepository.previewEvidence>>,
        { status: "ready" }
      >["sale"]
    >
  >();
  const reversals = new Set<string>();
  const orderedCandidates = candidates.toSorted(
    (a, b) => Number(b.sourceKind === "sale") - Number(a.sourceKind === "sale"),
  );
  for (const evidence of orderedCandidates) {
    const linked =
      evidence.sourceKind === "sale"
        ? undefined
        : await matchAccountingTransaction(db, evidence);
    const preparedSale = linked && preparedSales.get(linked.id);
    const preview = await SalesAccountingRepository.previewEvidence(
      company.owner,
      companyId,
      evidence,
      logger,
      defaultLocale,
      preparedSale,
    );
    if (preview.status === "ready" && preview.sale) {
      preparedSales.set(preview.sale.transactionId, preview.sale);
    }
    const isReversal =
      evidence.sourceKind === "refund" || evidence.sourceKind === "chargeback";
    const transactionId = isReversal ? linked?.id : undefined;
    let status: string = preview.status;
    if (
      preview.status === "unmatchedTransaction" &&
      isReversal &&
      preparedSale
    ) {
      status = "requiresPostedSale";
    } else if (preview.status === "ready" && transactionId) {
      if (reversals.has(transactionId)) {
        status = "requiresSeparateReview";
      }
      reversals.add(transactionId);
    }
    count(evidence.provider, evidence.sourceKind, status);
    const key = `${evidence.provider}/${evidence.sourceKind}/${status}/${evidence.currency}`;
    const total = totals.get(key) ?? {
      count: 0,
      nativeMinor: 0,
      functionalUnits: 0,
    };
    const minor =
      evidence.sourceKind === "fee"
        ? (evidence.feeMinor ?? 0)
        : evidence.grossMinor;
    const rate = await lookupExchangeRate(
      db,
      evidence.currency,
      company.currency ?? "EUR",
      evidence.sourceDate,
    );
    total.count++;
    total.nativeMinor += minor;
    if (rate && (status === "ready" || status === "feeNeedsBill")) {
      total.functionalUnits += Number(
        (BigInt(minor) * BigInt(Math.round(rate.rate * 100_000_000)) +
          BigInt(500_000)) /
          BigInt(1_000_000),
      );
    }
    totals.set(key, total);
    plan.update(JSON.stringify([evidence, preview, linked?.id, rate]));
    if (status === "ready" || status === "feeNeedsBill") {
      ready.push(evidence);
    }
  }
  plan.update(JSON.stringify([...counts].toSorted()));
  const digest = plan.digest("hex");
  process.stdout.write(
    `${JSON.stringify(
      {
        companyId,
        fromDay,
        throughDay,
        digest,
        candidates: candidates.length,
        ready: ready.length,
        counts: Object.fromEntries([...counts].toSorted()),
        totals: Object.fromEntries([...totals].toSorted()),
      },
      null,
      2,
    )  }\n`,
  );
  if (!approvedDigest) {
    return 0;
  }
  if (
    approvedDigest !== digest ||
    !(await verifiedBackupPrimary(db, companyId))
  ) {
    process.stderr.write(
      "Apply requires the reviewed plan for this run and a verified pre-write backup.\n",
    );
    return 2;
  }
  counts.clear();
  let failed = false;
  for (const evidence of ready) {
    const evidenceId = await persistVerifiedAccountingEvidence(evidence, (tx) =>
      verifiedBackupPrimary(tx, companyId),
    );
    if (!evidenceId) {
      failed = true;
      count(evidence.provider, evidence.sourceKind, "evidenceConflict");
      continue;
    }
    let reviewStateChanged = false;
    const result = await SalesAccountingRepository.reconcile(
      company.owner,
      companyId,
      evidenceId,
      false,
      logger,
      defaultLocale,
      async (tx) => {
        reviewStateChanged =
          !(await verifiedBackupPrimary(tx, companyId)) ||
          state !== (await salesState(tx, companyId, currencies, until));
        return !reviewStateChanged;
      },
    );
    if (reviewStateChanged) {
      count(evidence.provider, evidence.sourceKind, "reviewStateChanged");
      failed = true;
      break;
    }
    count(evidence.provider, evidence.sourceKind, result.status);
    failed ||= ![
      "posted",
      "alreadyPosted",
      "feeNeedsBill",
      "feeBillLinked",
    ].includes(result.status);
  }
  process.stdout.write(
    `${JSON.stringify(
      { applied: Object.fromEntries([...counts].toSorted()) },
      null,
      2,
    )  }\n`,
  );
  return failed ? 1 : 0;
}

try {
  process.exitCode = await run();
} catch {
  process.stderr.write(
    "Accounting backfill failed. Review the counts and re-run the dry run.\n",
  );
  process.exitCode = 1;
} finally {
  await closeDatabase(logger);
}
