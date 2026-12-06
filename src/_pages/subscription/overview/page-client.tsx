"use client";

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "next-vibe/ui/components/alert";
import { Container } from "next-vibe/ui/components/container";
import { CheckCircle } from "next-vibe/ui/components/icons/CheckCircle";
import { H1 } from "next-vibe/ui/components/typography";
import { useLogger } from "next-vibe/ui/hooks/use-logger";
import { useRouter, useSearchParams } from "next-vibe/ui/hooks/use-navigation";
import type { JSX } from "react";
import { useEffect } from "react";

import { CreditsTabHeaderContent } from "@/credits/credits-tab-header";
import type { CreditsGetResponseOutput } from "@/credits/definition";
import type { LowCreditPackNudgeData } from "@/credits/low-credit-pack-nudge-threshold";
import { CreditsOverview } from "@/credits/widget";
import { CheckoutRetry } from "@/subscription/checkout-retry";

import { scopedTranslation } from "../i18n";

interface Props {
  locale: CountryLanguage;
  user: JwtPayloadType;
  initialCredits: CreditsGetResponseOutput | null;
  packNudge: LowCreditPackNudgeData | null;
}

function PaymentResultBanner({
  locale,
  user,
}: {
  locale: CountryLanguage;
  user: JwtPayloadType;
}): JSX.Element | null {
  const searchParams = useSearchParams();
  const { t } = scopedTranslation.scopedT(locale);

  // Whop appends its own `payment` (pay_ id) and `status` to the return
  // URL; a failed or canceled Whop checkout must not show "success".
  const whopStatus = searchParams.get("status");
  const paymentParam = searchParams.get("payment");
  const providerReturnStatus =
    whopStatus === "failed" || whopStatus === "canceled" ? whopStatus : null;
  const hasProviderPaymentReference = paymentParam?.startsWith("pay_") ?? false;
  const checkoutProvider =
    providerReturnStatus || hasProviderPaymentReference ? "whop" : null;
  const paymentStatus =
    providerReturnStatus === null ? paymentParam : "canceled";
  const paymentType =
    searchParams.get("type") === "credits" ? "credits" : "subscription";
  const logger = useLogger();

  // A canceled checkout is a user-visible dead end in the purchase funnel -
  // report it so abandoned/failed checkouts show up in the error log.
  useEffect(() => {
    if (paymentStatus === "canceled") {
      logger.warn("Checkout returned canceled", {
        component: "PaymentResultBanner",
        operation: "checkoutReturn",
        paymentStatus,
        paymentType,
        checkoutProvider,
        providerReturnStatus,
        hasProviderPaymentReference,
      });
    }
  }, [
    logger,
    paymentStatus,
    paymentType,
    checkoutProvider,
    providerReturnStatus,
    hasProviderPaymentReference,
  ]);

  if (paymentStatus !== "success") {
    if (user.isPublic) {
      return null;
    }
    // Declined, canceled, or back without paying: our own retry screen
    // (it also shows for an unfinished checkout without any URL status).
    return (
      <CheckoutRetry
        locale={locale}
        user={user}
        logger={logger}
        returnStatus={
          paymentStatus === "canceled"
            ? providerReturnStatus === "failed"
              ? "failed"
              : "canceled"
            : null
        }
        returnKind={paymentType}
      />
    );
  }

  return (
    <Alert variant="success" icon={CheckCircle} className="mx-4 mb-2">
      <AlertTitle>{t("subscription.payment.success.title")}</AlertTitle>
      <AlertDescription>
        {t(`subscription.payment.success.${paymentType}`)}
      </AlertDescription>
    </Alert>
  );
}

export function OverviewPageClient({
  locale,
  user,
  initialCredits,
  packNudge,
}: Props): JSX.Element {
  const logger = useLogger();
  const router = useRouter();
  const { t } = scopedTranslation.scopedT(locale);

  return (
    <Container className="max-w-6xl px-0 py-4 sm:px-2 sm:py-8 lg:px-2">
      <H1 className="mx-4 mb-4 text-2xl font-semibold">{t("meta.category")}</H1>
      <PaymentResultBanner locale={locale} user={user} />
      <CreditsOverview
        user={user}
        locale={locale}
        header={
          <CreditsTabHeaderContent
            activeTab="overview"
            initialBalance={initialCredits ?? undefined}
            packNudge={packNudge}
            user={user}
            locale={locale}
            logger={logger}
            onTabChange={(tab) => router.push(`/${locale}/subscription/${tab}`)}
          />
        }
      />
    </Container>
  );
}
