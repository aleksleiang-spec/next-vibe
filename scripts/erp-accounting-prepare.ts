import { createHash } from "node:crypto";

import { and, asc, eq, gte, inArray, isNull, lte, sql } from "drizzle-orm";
import { CurrenciesArr } from "next-vibe/core/i18n/core/config";
import { db } from "next-vibe/database";
import { z } from "zod";

import { accountNodes, exchangeRates } from "@/chart-of-accounts/db";
import { AccountSubtype, AccountType } from "@/chart-of-accounts/enum";
import {
  ECB_HISTORY_XML_URL,
  parseEcbHistoryXml,
  roundExchangeRate,
} from "@/chart-of-accounts/exchange-rates/ecb";
import { lockLedgerCompany } from "@/chart-of-accounts/shared/ledger-write";
import { companies } from "@/companies/db";
import { germanSmallBusinessRevenueCode } from "@/payment/accounting/constants";
import { paymentAccountingOffers } from "@/payment/accounting/db";
import {
  type AccountingEvidence,
  merchantCredentialId,
} from "@/payment/accounting/evidence";
import { matchAccountingTransaction } from "@/payment/accounting/match-transaction";
import { paymentTransactions } from "@/payment/db";
import { PaymentProvider } from "@/payment/enum";
import { paymentEnv } from "@/payment/env";
import { StripeProvider } from "@/payment/providers/stripe/repository";
import {
  allWhopVariantSpecs,
  listWhopAccountingVariants,
} from "@/payment/providers/whop/catalog";
import { getWhopCredentials } from "@/payment/providers/whop/config";
import { catalogProducts } from "@/products/db";
import { ProductIds } from "@/products/repository-client";
import { companyTaxRegimes } from "@/tax/regime/db";
import { CompanyTaxRegime } from "@/tax/regime/enum";
import { getCompanyTaxRegime } from "@/tax/regime/policy";

import { verifiedBackupPrimary } from "./erp-accounting-primary";

interface OfferSource {
  provider: typeof paymentAccountingOffers.$inferInsert.provider;
  merchantId: string;
  offerId: string;
  currency: string;
  sku: string;
}

const knownProducts = Object.values(ProductIds).filter(
  (product) => product !== ProductIds.FREE_TIER,
);
const paymentProduct = z.object({
  productId: z.string(),
  billingInterval: z.string().optional(),
});

function skuFor(productId: string, interval?: string): string | undefined {
  if (!knownProducts.some((product) => product === productId)) {
    return undefined;
  }
  return interval === "year" ||
    interval === "YEARLY" ||
    interval?.endsWith(".yearly")
    ? `${productId}-yearly`
    : productId;
}

function offerKey(source: Omit<OfferSource, "sku">): string {
  return JSON.stringify([
    source.provider,
    source.merchantId,
    source.offerId,
    source.currency,
  ]);
}

async function currentOffers(): Promise<OfferSource[] | undefined> {
  const sources: OfferSource[] = [];
  const stripe = StripeProvider.getStripe();
  const stripeSecret = paymentEnv.STRIPE_WEBHOOK_SECRET;
  if (stripe && stripeSecret) {
    const merchantId = `live:${merchantCredentialId(stripeSecret)}`;
    let scanned = 0;
    for await (const price of stripe.prices.list({
      limit: 100,
      active: true,
    })) {
      if (++scanned > 2_000) {
        return undefined;
      }
      const sku = skuFor(
        price.metadata.internalProductId ?? "",
        price.recurring?.interval ?? price.metadata.interval,
      );
      if (price.livemode && sku) {
        sources.push({
          provider: PaymentProvider.STRIPE,
          merchantId,
          offerId: price.id,
          currency: price.currency.toUpperCase(),
          sku,
        });
      }
    }
  }
  const whop = getWhopCredentials();
  if (whop.environment === "production" && whop.apiKey) {
    const catalog = await listWhopAccountingVariants();
    if (!catalog.ok) {
      return undefined;
    }
    for (const { id, spec } of catalog.data.variants) {
      const sku = skuFor(spec.productId, spec.interval);
      if (sku) {
        sources.push({
          provider: PaymentProvider.WHOP,
          merchantId: `production:${catalog.data.accountId}`,
          offerId: id,
          currency: spec.currency.toUpperCase(),
          sku,
        });
      }
    }
  }
  const nowSecret = paymentEnv.NOWPAYMENTS_IPN_SECRET;
  if (nowSecret) {
    const merchantId = merchantCredentialId(nowSecret);
    for (const spec of allWhopVariantSpecs()) {
      const sku = skuFor(spec.productId, spec.interval);
      if (sku) {
        sources.push({
          provider: PaymentProvider.NOWPAYMENTS,
          merchantId,
          offerId: sku,
          currency: spec.currency.toUpperCase(),
          sku,
        });
      }
    }
  }
  return sources;
}

function countValue(counts: Map<string, number>, key: string): void {
  counts.set(key, (counts.get(key) ?? 0) + 1);
}

export async function prepareSales(
  companyId: string,
  fromDay: string,
  throughDay: string,
  candidates: AccountingEvidence[],
  approvedDigest?: string,
): Promise<number> {
  const sources = await currentOffers();
  if (!sources) {
    process.stderr.write("The provider catalogue could not be verified.\n");
    return 2;
  }
  const firstObservation = new Date(fromDay);
  firstObservation.setUTCDate(firstObservation.getUTCDate() - 7);
  const fromRate = firstObservation.toISOString().slice(0, 10);
  // oxlint-disable-next-line restricted/no-raw-fetch -- external API (ECB historical reference rates)
  const response = await fetch(ECB_HISTORY_XML_URL, {
    headers: { Accept: "application/xml, text/xml" },
  });
  if (!response.ok) {
    process.stderr.write("The ECB historical feed could not be fetched.\n");
    return 2;
  }
  const observations = parseEcbHistoryXml(
    await response.text(),
    fromRate,
    throughDay,
  );
  return db.transaction(async (tx) => {
    if (approvedDigest) {
      await tx.execute(sql`set transaction isolation level repeatable read`);
    }
    const locked = await lockLedgerCompany(tx, companyId);
    const [company] = await tx
      .select({ country: companies.country, active: companies.isActive })
      .from(companies)
      .where(eq(companies.id, companyId));
    if (
      locked?.currency !== "EUR" ||
      !company?.active ||
      company.country !== "DE" ||
      (approvedDigest && !(await verifiedBackupPrimary(tx, companyId)))
    ) {
      return 2;
    }
    const accountCodes = [
      "1400",
      "1360",
      "1740",
      "7700",
      germanSmallBusinessRevenueCode,
    ];
    const regime = await getCompanyTaxRegime(tx, companyId, new Date(fromDay));
    const endingRegime = await getCompanyTaxRegime(
      tx,
      companyId,
      new Date(throughDay),
    );
    if (
      regime.code !== CompanyTaxRegime.DE_SMALL_BUSINESS ||
      regime.code !== endingRegime.code
    ) {
      process.stderr.write(
        "This preparation profile requires the elected German small-business regime.\n",
      );
      return 2;
    }
    const [accounts, products, existing, regimes] = await Promise.all([
      tx
        .select()
        .from(accountNodes)
        .where(
          and(
            eq(accountNodes.companyId, companyId),
            eq(accountNodes.isActive, true),
            eq(accountNodes.isPostable, true),
            inArray(accountNodes.code, accountCodes),
          ),
        )
        .orderBy(asc(accountNodes.code)),
      tx
        .select()
        .from(catalogProducts)
        .where(
          and(
            eq(catalogProducts.companyId, companyId),
            eq(catalogProducts.isActive, true),
          ),
        )
        .orderBy(asc(catalogProducts.id)),
      tx
        .select()
        .from(paymentAccountingOffers)
        .orderBy(asc(paymentAccountingOffers.id)),
      tx
        .select()
        .from(companyTaxRegimes)
        .where(
          and(
            eq(companyTaxRegimes.companyId, companyId),
            gte(companyTaxRegimes.effectiveFrom, fromDay),
          ),
        )
        .orderBy(asc(companyTaxRegimes.effectiveFrom)),
    ]);
    if (regimes.some(({ regime: code }) => code !== regime.code)) {
      process.stderr.write(
        "The accounting regime or provider catalogue could not be verified.\n",
      );
      return 2;
    }
    const accountsByCode = new Map(
      accounts.map((account) => [account.code, account]),
    );
    const receivable = accountsByCode.get("1400");
    const clearing = accountsByCode.get("1360");
    const vat = accountsByCode.get("1740");
    const expense = accountsByCode.get("7700");
    const revenue = accountsByCode.get(germanSmallBusinessRevenueCode);
    if (
      accounts.length !== accountCodes.length ||
      receivable?.subtype !== AccountSubtype.ACCOUNTS_RECEIVABLE ||
      clearing?.subtype !== AccountSubtype.CURRENT_ASSET ||
      vat?.subtype !== AccountSubtype.VAT_PAYABLE ||
      expense?.type !== AccountType.EXPENSE ||
      revenue?.type !== AccountType.REVENUE
    ) {
      process.stderr.write(
        "The required active posting accounts could not be verified.\n",
      );
      return 2;
    }

    const links: {
      transactionId: string;
      invoiceReference?: string;
      paymentIntentId?: string;
    }[] = [];
    const counts = new Map<string, number>();
    for (const evidence of candidates) {
      if (evidence.sourceKind !== "sale" || !evidence.offerId) {
        continue;
      }
      const transaction = await matchAccountingTransaction(tx, evidence);
      if (!transaction) {
        countValue(counts, `${evidence.provider}/unmatchedTransaction`);
        continue;
      }
      let sku: string | undefined;
      const metadata = paymentProduct.safeParse(transaction.metadata);
      if (metadata.success) {
        sku = skuFor(metadata.data.productId, metadata.data.billingInterval);
      }
      if (sku) {
        sources.push({
          provider: evidence.provider,
          merchantId: evidence.merchantId,
          offerId: evidence.offerId,
          currency: evidence.currency,
          sku,
        });
      }
      if (evidence.provider !== PaymentProvider.STRIPE) {
        continue;
      }
      const invoiceReference = transaction.providerInvoiceId
        ? undefined
        : (evidence.invoiceReference ?? undefined);
      const paymentIntentId = transaction.providerPaymentIntentId
        ? undefined
        : (evidence.paymentIntentId ?? undefined);
      if (invoiceReference || paymentIntentId) {
        links.push({
          transactionId: transaction.id,
          invoiceReference,
          paymentIntentId,
        });
      }
    }
    if (
      new Set(links.map((link) => link.transactionId)).size !== links.length
    ) {
      process.stderr.write(
        "Several Stripe sales would repair the same transaction.\n",
      );
      return 2;
    }

    if (
      existing.some(
        (offer) =>
          offer.companyId === companyId &&
          offer.active &&
          (offer.recognition !== "immediate" ||
            offer.considerationAccountId !== revenue.id),
      )
    ) {
      process.stderr.write(
        "An active offer uses a different recognition profile. Review the existing mappings before preparing sales.\n",
      );
      return 2;
    }
    const existingByKey = new Map(
      existing.map((offer) => [offerKey(offer), offer]),
    );
    const byKey = new Map<string, OfferSource[]>();
    for (const source of sources) {
      const key = offerKey(source);
      const group = byKey.get(key) ?? [];
      group.push(source);
      byKey.set(key, group);
    }
    const additions: (typeof paymentAccountingOffers.$inferInsert)[] = [];
    const mappings = new Map<string, number>();
    for (const [key, entries] of [...byKey].toSorted(([a], [b]) =>
      a.localeCompare(b),
    )) {
      const [source] = entries;
      const matches = products.filter(({ sku }) => sku === source.sku);
      const [product] = matches;
      if (
        entries.some((entry) => entry.sku !== source.sku) ||
        matches.length !== 1 ||
        product.defaultTaxRate !== 0 ||
        !CurrenciesArr.some((currency) => currency === source.currency)
      ) {
        countValue(counts, `${source.provider}/unmappedOffer`);
        continue;
      }
      const prior = existingByKey.get(key);
      if (prior) {
        countValue(
          counts,
          `${source.provider}/${prior.companyId === companyId && prior.active && prior.productId === product.id && prior.recognition === "immediate" && prior.considerationAccountId === revenue.id ? "existingOffer" : "conflictingOffer"}`,
        );
        continue;
      }
      additions.push({
        companyId,
        productId: product.id,
        provider: source.provider,
        merchantId: source.merchantId,
        offerId: source.offerId,
        currency: source.currency,
        recognition: "immediate",
        receivableAccountId: receivable.id,
        clearingAccountId: clearing.id,
        considerationAccountId: revenue.id,
        vatAccountId: vat.id,
        expenseAccountId: expense.id,
        allowUnstatedZeroTax: source.provider !== PaymentProvider.STRIPE,
        active: true,
      });
      countValue(
        mappings,
        `${source.provider}/${source.sku}/${source.currency}`,
      );
    }

    const currencies = [
      ...new Set([
        ...sources.map(({ currency }) => currency),
        ...candidates.map(({ currency }) => currency),
        ...CurrenciesArr,
      ]),
    ].filter((currency) => currency !== "EUR");
    const published = observations.flatMap(({ rateDate, rates }) =>
      rates
        .filter(({ currency }) => currencies.includes(currency))
        .map(({ currency, rate }) => ({
          baseCurrency: "EUR",
          quoteCurrency: currency,
          rateDate,
          rate: roundExchangeRate(rate),
        })),
    );
    const currentRates = await tx
      .select({
        quote: exchangeRates.quoteCurrency,
        day: exchangeRates.rateDate,
        rate: exchangeRates.rate,
      })
      .from(exchangeRates)
      .where(
        and(
          eq(exchangeRates.baseCurrency, "EUR"),
          eq(exchangeRates.source, "ECB"),
          inArray(exchangeRates.quoteCurrency, currencies),
          gte(exchangeRates.rateDate, fromRate),
          lte(exchangeRates.rateDate, throughDay),
        ),
      )
      .orderBy(asc(exchangeRates.quoteCurrency), asc(exchangeRates.rateDate));
    const ratesByDay = new Map(
      currentRates.map((row) => [`${row.quote}/${row.day}`, row.rate]),
    );
    if (
      !published.length ||
      published.some((row) => {
        const savedRate = ratesByDay.get(
          `${row.quoteCurrency}/${row.rateDate}`,
        );
        return savedRate !== undefined && savedRate !== row.rate;
      })
    ) {
      process.stderr.write(
        "The ECB archive is empty or disagrees with saved ECB observations.\n",
      );
      return 2;
    }
    const rates = published.filter(
      (row) => !ratesByDay.has(`${row.quoteCurrency}/${row.rateDate}`),
    );
    const digest = createHash("sha256")
      .update(
        JSON.stringify([
          companyId,
          fromDay,
          throughDay,
          accounts,
          products,
          existing,
          regimes,
          links,
          additions,
          currentRates,
          rates,
        ]),
      )
      .digest("hex");
    process.stdout.write(
      `${JSON.stringify(
        {
          companyId,
          fromDay,
          throughDay,
          digest,
          transactionLinks: links.length,
          newOfferMappings: Object.fromEntries([...mappings].toSorted()),
          gaps: Object.fromEntries([...counts].toSorted()),
          ecbObservations: published.length,
          ecbObservationsToInsert: rates.length,
        },
        null,
        2,
      )  }\n`,
    );
    if (!approvedDigest) {
      return 0;
    }
    if (
      digest !== approvedDigest ||
      process.env.ERP_BACKFILL_BACKUP_VERIFIED !== "true"
    ) {
      process.stderr.write(
        "Preparation requires its reviewed digest and verified pre-write backup.\n",
      );
      return 2;
    }

    for (const link of links) {
      const [updated] = await tx
        .update(paymentTransactions)
        .set({
          providerInvoiceId: link.invoiceReference,
          providerPaymentIntentId: link.paymentIntentId,
          updatedAt: new Date(),
        })
        .where(
          and(
            eq(paymentTransactions.id, link.transactionId),
            eq(paymentTransactions.provider, PaymentProvider.STRIPE),
            link.invoiceReference
              ? isNull(paymentTransactions.providerInvoiceId)
              : undefined,
            link.paymentIntentId
              ? isNull(paymentTransactions.providerPaymentIntentId)
              : undefined,
          ),
        )
        .returning({ id: paymentTransactions.id });
      if (!updated) {
        return tx.rollback();
      }
    }
    if (additions.length) {
      await tx.insert(paymentAccountingOffers).values(additions);
    }
    for (let offset = 0; offset < rates.length; offset += 500) {
      await tx.insert(exchangeRates).values(rates.slice(offset, offset + 500));
    }
    return 0;
  });
}
