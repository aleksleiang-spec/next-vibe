/**
 * Credits Purchase Widget
 * Complete credit pack pricing card with purchase form
 */

"use client";

import { useTranslation } from "next-vibe/core/i18n/core/client";
import { Button } from "next-vibe/ui/components/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "next-vibe/ui/components/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "next-vibe/ui/components/dialog";
import { Div } from "next-vibe/ui/components/div";
import { AlertCircle } from "next-vibe/ui/components/icons/AlertCircle";
import { CreditCard } from "next-vibe/ui/components/icons/CreditCard";
import { ExternalLink as ExternalLinkIcon } from "next-vibe/ui/components/icons/ExternalLink";
import { Info } from "next-vibe/ui/components/icons/Info";
import { Lock } from "next-vibe/ui/components/icons/Lock";
import { Minus } from "next-vibe/ui/components/icons/Minus";
import { Plus } from "next-vibe/ui/components/icons/Plus";
import { Sparkles } from "next-vibe/ui/components/icons/Sparkles";
import { TrendingUp } from "next-vibe/ui/components/icons/TrendingUp";
import { ExternalLink, Link } from "next-vibe/ui/components/link";
import { Span } from "next-vibe/ui/components/span";
import { assignUrl } from "next-vibe/ui/lib/location";
import { cn } from "next-vibe/unified-ui/_shared/cn";
import {
  useWidgetForm,
  useWidgetLogger,
  useWidgetOnSubmit,
  useWidgetTranslation,
  useWidgetUser,
  useWidgetValue,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import { FormAlertWidget } from "next-vibe/unified-ui/widgets/interactive/form-alert/widget";
import { NavigateButtonWidget } from "next-vibe/unified-ui/widgets/interactive/navigate-button/widget";
import type { JSX } from "react";
import { useEffect, useState } from "react";

import { CryptoCheckoutOption } from "@/payment/checkout/crypto-checkout-option";
import {
  CRYPTO_FALLBACK_MIN_USD,
  cryptoAmountUsd,
} from "@/payment/checkout/crypto-coins";
import { scopedTranslation as checkoutScopedTranslation } from "@/payment/checkout/i18n";
import { PaymentProvider, type PaymentProviderValue } from "@/payment/enum";
import { resolveCardCheckoutProvider } from "@/payment/providers/card-provider";
import {
  getPricingParams,
  ProductIds,
  productsRepository,
} from "@/products/repository-client";
import { useSubscription } from "@/subscription/hooks";
import { getPlanOfferState } from "@/subscription/plan-offers";

import type definition from "./definition";

const MIN_QTY = 1;

/**
 * Props for custom widget
 */
interface CustomWidgetProps {
  field: (typeof definition.POST)["fields"];
}

/**
 * Format price with currency
 */
function formatPrice(price: number, locale: string, currency: string): string {
  const formatter = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currency,
  });
  return formatter.format(price);
}

/**
 * Credits Purchase Container Widget
 */
export function CreditsPurchaseContainer({
  field,
}: CustomWidgetProps): JSX.Element {
  const t = useWidgetTranslation<typeof definition.POST>();
  const value = useWidgetValue<typeof definition.POST>();
  const { locale } = useTranslation();
  const user = useWidgetUser();
  const form = useWidgetForm();
  const onSubmit = useWidgetOnSubmit();
  const children = field.children;

  const logger = useWidgetLogger();
  const subscriptionRead = useSubscription(logger, user).read;
  const subscription = subscriptionRead?.data;
  const subscriptionLoading = subscriptionRead?.isLoading === true;
  const offerState = getPlanOfferState({
    isPublic: user.isPublic,
    subscription,
  });
  const pricing = getPricingParams(locale);
  const products = productsRepository.getProducts(locale);
  const packProduct = products[ProductIds.CREDIT_PACK];
  const packPrice = packProduct.price;
  const packCredits = packProduct.credits;
  const isAuthenticated = !user.isPublic;

  const quantity = form.watch("quantity") ?? 1;
  const totalPrice = packPrice * quantity;
  const totalCredits = packCredits * quantity;

  const [isProviderModalOpen, setIsProviderModalOpen] = useState(false);
  const { t: tCheckout } = checkoutScopedTranslation.scopedT(locale);
  // Unknown (older server, read still loading) keeps card offered; the
  // server refuses a paused provider anyway.
  // Whop takes over card checkout while Stripe is paused.
  const cardProvider = resolveCardCheckoutProvider(
    subscription?.checkoutProviders,
  );
  const isCardCheckoutPaused = cardProvider === null;
  const whopAvailable =
    subscription?.checkoutProviders?.includes(PaymentProvider.WHOP) === true;
  const showStripeOption =
    cardProvider === PaymentProvider.STRIPE || !whopAvailable;
  const nowPaymentsAcceptsCards =
    subscription?.nowPaymentsAcceptsCards === true;

  function setQuantity(next: number): void {
    const clamped = Math.max(MIN_QTY, next);
    form.setValue("quantity", clamped, { shouldValidate: true });
  }

  function handleBuy(): void {
    setIsProviderModalOpen(true);
  }

  // Crypto floor from the live NOWPayments minimums: below it no coin takes
  // the amount. The coin itself is picked on the NOWPayments page.
  const cryptoMinUsd = subscription?.cryptoMinUsd ?? CRYPTO_FALLBACK_MIN_USD;
  const packUsd = cryptoAmountUsd(ProductIds.CREDIT_PACK, "one_time");
  const minCryptoPacks = Math.max(MIN_QTY, Math.ceil(cryptoMinUsd / packUsd));

  function handleProviderSelect(provider: typeof PaymentProviderValue): void {
    setIsProviderModalOpen(false);
    form.setValue("provider", provider);
    onSubmit?.();
  }

  // Redirect to checkout URL on successful response
  useEffect(() => {
    if (value?.checkoutUrl) {
      assignUrl(value.checkoutUrl);
    }
  }, [value?.checkoutUrl]);

  return (
    <>
      {/* Payment Provider Selection Modal */}
      <Dialog open={isProviderModalOpen} onOpenChange={setIsProviderModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{t("post.provider.label")}</DialogTitle>
            <DialogDescription>
              {t("post.provider.description")} {tCheckout("guardianConsent")}
            </DialogDescription>
          </DialogHeader>
          <Div className="grid gap-4 py-4">
            {isCardCheckoutPaused && (
              <Div
                data-testid="card-checkout-paused"
                className="flex items-start gap-2 rounded-lg border border-warning/50 bg-warning/15 p-3 text-sm text-warning"
              >
                <Info className="h-4 w-4 mt-0.5 shrink-0" />
                {tCheckout("availability.cardPaused")}
              </Div>
            )}
            {whopAvailable && (
              <Button
                type="button"
                variant="outline"
                data-testid="whop-card-option"
                className="h-auto p-4 justify-start whitespace-normal"
                onClick={() => handleProviderSelect(PaymentProvider.WHOP)}
              >
                <CreditCard className="h-6 w-6 text-primary mr-3" />
                <Div className="min-w-0 text-left">
                  <Div className="font-semibold">
                    {tCheckout("availability.whopCardLabel")}
                  </Div>
                  <Div className="text-sm text-muted-foreground">
                    {tCheckout("availability.whopCardDescription")}
                  </Div>
                </Div>
              </Button>
            )}
            {showStripeOption && (
              <Button
                type="button"
                variant="outline"
                className={cn(
                  "h-auto p-4 justify-start whitespace-normal",
                  isCardCheckoutPaused && "order-last",
                )}
                onClick={() => handleProviderSelect(PaymentProvider.STRIPE)}
                disabled={isCardCheckoutPaused}
              >
                <CreditCard className="h-6 w-6 text-primary mr-3" />
                <Div className="min-w-0 text-left">
                  <Div className="font-semibold">
                    {t("post.provider.stripe")}
                  </Div>
                  <Div className="text-sm text-muted-foreground">
                    {t("post.provider.stripeDescription")}
                  </Div>
                </Div>
              </Button>
            )}
            <CryptoCheckoutOption
              amountUsd={packUsd * quantity}
              minimumUsd={cryptoMinUsd}
              acceptsCards={nowPaymentsAcceptsCards}
              title={
                nowPaymentsAcceptsCards
                  ? tCheckout("availability.nowpaymentsCardLabel")
                  : t("post.provider.nowpayments")
              }
              description={
                nowPaymentsAcceptsCards
                  ? tCheckout("availability.nowpaymentsCardDescription")
                  : t("post.provider.nowpaymentsDescription")
              }
              belowMinimumNotice={t("post.provider.cryptoMinimumDisabled", {
                min: minCryptoPacks,
              })}
              onSelect={() => handleProviderSelect(PaymentProvider.NOWPAYMENTS)}
            />
          </Div>
        </DialogContent>
      </Dialog>

      <Card className="relative overflow-hidden">
        <CardHeader>
          <CardTitle className="text-2xl">{t("post.pack.title")}</CardTitle>
          <CardDescription>
            {t("post.pack.description")} {tCheckout("guardianConsent")}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          {/* Pricing Display */}
          <Div className="flex items-baseline gap-1">
            <Div className="text-4xl font-bold">
              {formatPrice(packPrice, locale, packProduct.currency)}
            </Div>
            <Div className="text-sm text-muted-foreground">
              {t("post.pack.perPack")}
            </Div>
          </Div>

          {/* Features */}
          <Div className="flex flex-col gap-3 text-sm">
            <Div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-success" />
              <Span>
                {t("post.pack.features.credits", {
                  count: packCredits,
                })}
              </Span>
            </Div>
            <Div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-success" />
              <Span>{t("post.pack.features.expiry")}</Span>
            </Div>
            <Div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-info" />
              <Span>{t("post.pack.features.bestFor")}</Span>
            </Div>
          </Div>

          {/* Packs top up a live plan; without one, point to the plans. */}
          {offerState.mode === "plans" && !subscriptionLoading ? (
            <Div
              data-testid="pack-plan-required"
              className="flex flex-col gap-3 rounded-lg border border-dashed border-border px-4 py-3.5"
            >
              <Div className="flex items-start gap-2.5">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                <Div className="flex flex-col gap-0.5">
                  <Span className="text-sm font-semibold">
                    {t("post.pack.planRequired.title")}
                  </Span>
                  <Span className="text-sm text-muted-foreground">
                    {t("post.pack.planRequired.body", {
                      price: pricing.planPriceMin,
                    })}
                  </Span>
                </Div>
              </Div>
              <Button asChild className="h-11 w-full sm:w-auto sm:self-start">
                <Link href={`/${locale}/subscription/buy`}>
                  {t("post.pack.planRequired.cta")}
                </Link>
              </Button>
            </Div>
          ) : isAuthenticated ? (
            <Div className="flex flex-col gap-4">
              <FormAlertWidget field={{}} />

              {/* Quantity Stepper */}
              <Div className="flex flex-col gap-2">
                <Span className="text-sm font-medium text-muted-foreground">
                  {t("post.quantity.label")}
                </Span>
                <Div className="flex items-center gap-0 rounded-lg border border-border overflow-hidden">
                  <Button
                    type="button"
                    variant="ghost"
                    size="lg"
                    aria-label={t("post.pack.removePack")}
                    className="h-14 w-14 rounded-none border-r border-border text-xl font-light flex-shrink-0"
                    onClick={() => setQuantity(quantity - 1)}
                    disabled={quantity <= MIN_QTY}
                  >
                    <Minus className="h-5 w-5" />
                  </Button>
                  <Div className="flex-1 flex flex-col items-center justify-center h-14 select-none">
                    <Span className="text-2xl font-bold tabular-nums">
                      {quantity}
                    </Span>
                    <Span className="text-xs text-muted-foreground">
                      {t("post.pack.qtyCredits", {
                        count: totalCredits.toLocaleString(locale),
                      })}
                    </Span>
                  </Div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="lg"
                    aria-label={t("post.pack.addPack")}
                    className="h-14 w-14 rounded-none border-l border-border text-xl font-light flex-shrink-0"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="h-5 w-5" />
                  </Button>
                </Div>

                {/* Total summary */}
                {quantity > 1 && (
                  <Div className="text-sm text-muted-foreground px-1">
                    {t("post.pack.totalSummary", {
                      totalCredits: totalCredits.toLocaleString(locale),
                      totalPrice: formatPrice(
                        totalPrice,
                        locale,
                        packProduct.currency,
                      ),
                    })}
                  </Div>
                )}
              </Div>

              {/* Navigation + Buy Button */}
              <Div className="flex gap-2">
                <NavigateButtonWidget field={children.backButton} />
                <Button
                  type="button"
                  className="flex-1"
                  size="lg"
                  onClick={handleBuy}
                >
                  {t("post.submit.text")}
                </Button>
              </Div>

              {/* Response - Checkout Link (fallback if redirect doesn't work) */}
              {value?.checkoutUrl && (
                <Div className="mt-4 p-4 rounded-lg bg-primary/10 border border-primary/20">
                  <Div className="text-sm font-medium mb-2">
                    {t("post.redirecting")}
                  </Div>
                  <Button variant="outline" className="w-full" asChild>
                    <ExternalLink
                      href={value.checkoutUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <ExternalLinkIcon className="h-4 w-4" />
                      {t("post.openCheckout")}
                    </ExternalLink>
                  </Button>
                </Div>
              )}
            </Div>
          ) : (
            <Div className="flex flex-col gap-3">
              <Div className="text-sm text-muted-foreground">
                <Info className="h-4 w-4 inline mr-2" />
                {t("post.pack.signInToBuy")}
              </Div>
              <Div className="flex flex-col gap-2 sm:flex-row">
                <Button variant="outline" asChild className="flex-1">
                  <Link href={`/${locale}/user/login`}>
                    {t("post.pack.logIn")}
                  </Link>
                </Button>
                <Button asChild className="flex-1">
                  <Link href={`/${locale}/user/signup`}>
                    {t("post.pack.signUp")}
                  </Link>
                </Button>
              </Div>
            </Div>
          )}
        </CardContent>
      </Card>
    </>
  );
}
