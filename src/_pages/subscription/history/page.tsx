export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { createEndpointLogger } from "next-vibe/logger/server";
import type { Platform } from "next-vibe/platforms/platforms";
import type { JSX } from "react";

import { scopedTranslation as creditsScopedTranslation } from "@/credits/i18n";
import { resolveBillingLowCreditPackNudge } from "@/credits/low-credit-pack-nudge";
import type { LowCreditPackNudgeData } from "@/credits/low-credit-pack-nudge-threshold";
import { CreditRepository } from "@/credits/repository";

import { generateSubscriptionMetadata } from "../metadata";
import { subscriptionLoader } from "../shared-loader";
import { HistoryPageClient } from "./page-client";

interface PageProps {
  params: Promise<{ locale: CountryLanguage }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return generateSubscriptionMetadata(locale, "history");
}

export interface HistoryPageData {
  locale: CountryLanguage;
  user: JwtPayloadType;
  packNudge: LowCreditPackNudgeData | null;
  platform: Platform;
}

export async function tanstackLoader({
  params,
  searchParams,
}: PageProps): Promise<HistoryPageData> {
  const { locale } = await params;
  const query = await searchParams;
  const {
    locale: l,
    user,
    platform,
  } = await subscriptionLoader({
    locale,
    searchParams: query,
  });
  const { t } = creditsScopedTranslation.scopedT(locale);
  const logger = createEndpointLogger(false, locale);
  const balance = await CreditRepository.getCreditBalanceForUser(
    user,
    locale,
    logger,
    t,
  );
  const packNudge = await resolveBillingLowCreditPackNudge({
    user,
    locale,
    surface: "billing_history",
    balanceTotal: balance.success ? balance.data.total : null,
    logger,
  });
  return { locale: l, user, packNudge, platform };
}

export function TanstackPage({
  locale,
  user,
  packNudge,
  platform,
}: HistoryPageData): JSX.Element {
  return (
    <HistoryPageClient
      locale={locale}
      user={user}
      packNudge={packNudge}
      platform={platform}
    />
  );
}

export default async function HistoryPage({
  params,
  searchParams,
}: PageProps): Promise<JSX.Element> {
  const data = await tanstackLoader({ params, searchParams });
  return <TanstackPage {...data} />;
}
