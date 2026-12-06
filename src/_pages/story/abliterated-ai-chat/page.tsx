import { getEnvAvailability } from "next-vibe/agent/env-availability";
import { CHAT_MESSAGE_PRICE_REFERENCE } from "next-vibe/agent/models/models";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { formatCurrency } from "next-vibe/core/i18n/core/localization-utils";
import { metadataGenerator } from "next-vibe/core/i18n/core/metadata";
import { Button } from "next-vibe/ui/components/button";
import { Div } from "next-vibe/ui/components/div";
import { JsonLd } from "next-vibe/ui/components/json-ld";
import { ExternalLink, Link } from "next-vibe/ui/components/link";
import { Span } from "next-vibe/ui/components/span";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "next-vibe/ui/components/table";
import { H3, P } from "next-vibe/ui/components/typography";
import type { JSX } from "react";

import { buildFaqStructuredData } from "@/_pages/_components/faq-structured-data";
import { buildBreadcrumbList } from "@/_pages/_components/structured-data";
import {
  canonicalComparisonPath,
  findAbliteratedBase,
  formatTokenCount,
  listModelFacts,
  type ModelRef,
} from "@/_pages/models/_shared/model-facts";
import {
  chatHref,
  formatMoney,
  formatNumber,
  modelHref,
  type UncensoredKind,
} from "@/_pages/models/_shared/model-format";
import { scopedTranslation as modelsScopedTranslation } from "@/_pages/models/i18n";
import { getApiAccessPrices } from "@/api-keys/access";
import { API_DOCS_PATH } from "@/api-keys/constants";
import { configScopedTranslation } from "@/env/i18n";
import {
  FREE_CREDIT_ALLOWANCE,
  FREE_CREDIT_MAX_TOTAL,
  FREE_CREDIT_SIGNED_IN_TOTAL,
} from "@/products/constants";
import { scopedTranslation as productsScopedTranslation } from "@/products/i18n";
import {
  getSubscriptionTiers,
  ProductIds,
  productsRepository,
} from "@/products/platform-products";

import { ArticleList, ArticleScroll } from "../_shared/article";
import { buildBreadcrumbTrail } from "../_shared/breadcrumbs";
import { scopedTranslation as keyFactsTranslation } from "../_shared/key-facts/i18n";
import { KEY_FACTS_ANCHOR, type KeyFact } from "../_shared/key-facts/key-facts";
import { loadKeyFacts } from "../_shared/key-facts/key-facts-loader";
import { CardLink, Cta, PageHero, PageSection } from "../_shared/marketing";
import { GuideCardGrid } from "../blog/guide-links";
import {
  HUB_GUIDES,
  TOPIC_HUB_PATHS,
  UNCENSORED_AI_FAQ_PATH,
} from "../blog/topics";
import { CompareInlineLinks } from "../compare/_shared/compare-ui";
import { COMPARE_HUB_PATH } from "../compare/_shared/platforms";
import { scopedTranslation as uncensoredScopedTranslation } from "../uncensored-ai/i18n";
import { scopedTranslation as faqScopedTranslation } from "../uncensored-ai-faq/i18n";
import { scopedTranslation } from "./i18n";

export const revalidate = 3600;

interface Props {
  params: Promise<{ locale: CountryLanguage }>;
}

interface ChatChoice extends ModelRef {
  kind: UncensoredKind;
  contextWindow: number;
  creditsPerMessage: number;
  messagePrice: string;
  comparison: { name: string; path: string } | null;
}

interface PlanRow {
  id: string;
  name: string;
  price: string;
  credits: string;
}

interface PageData {
  locale: CountryLanguage;
  models: ChatChoice[];
  /** Live model trained on its own corpus, the "truly uncensored" contrast. */
  worldviewModel: ChatChoice | null;
  plans: PlanRow[];
  subPrice: string;
  packPrice: string;
  packCredits: number;
  /** The shared "{{appName}} in N facts" block, same text as /llms.txt. */
  keyFacts: KeyFact[];
}

export async function tanstackLoader({ params }: Props): Promise<PageData> {
  const { locale } = await params;
  const [availability, keyFacts] = await Promise.all([
    getEnvAvailability(),
    loadKeyFacts(locale),
  ]);
  const available = listModelFacts(availability).filter(
    (model) => !model.isLegacy,
  );
  const models: ChatChoice[] = available
    .filter((model) => model.uncensoredMethod === "abliterated")
    .toSorted(
      (a, b) =>
        a.creditsPerMessage - b.creditsPerMessage ||
        a.name.localeCompare(b.name),
    )
    .map((model) => {
      const base = findAbliteratedBase(model, available);
      return {
        id: model.id,
        slug: model.slug,
        name: model.name.trim(),
        kind: "abliterated",
        contextWindow: model.contextWindow,
        creditsPerMessage: model.creditsPerMessage,
        messagePrice: formatMoney(model.creditsPerMessage, locale),
        comparison: base
          ? {
              name: base.name.trim(),
              path: canonicalComparisonPath(base, model),
            }
          : null,
      };
    });
  const worldview = available.find(
    (model) => model.uncensoredMethod === "ownWorldview",
  );
  const worldviewModel: ChatChoice | null = worldview
    ? {
        id: worldview.id,
        slug: worldview.slug,
        name: worldview.name.trim(),
        kind: "ownWorldview",
        contextWindow: worldview.contextWindow,
        creditsPerMessage: worldview.creditsPerMessage,
        messagePrice: formatMoney(worldview.creditsPerMessage, locale),
        comparison: null,
      }
    : null;
  const { t: productT } = productsScopedTranslation.scopedT(locale);
  const plans: PlanRow[] = getSubscriptionTiers(locale).map((tier) => ({
    id: tier.productId,
    name: productT(tier.name),
    price: tier.priceLabel,
    credits: tier.creditsLabel,
  }));
  const pack = productsRepository.getProducts(locale)[ProductIds.CREDIT_PACK];
  return {
    locale,
    models,
    worldviewModel,
    plans,
    subPrice: getApiAccessPrices(locale).subPrice,
    packPrice: formatCurrency(pack.price, pack.currency, locale),
    packCredits: pack.credits,
    keyFacts,
  };
}

export async function generateMetadata({
  params,
}: Props): Promise<ReturnType<typeof metadataGenerator>> {
  const { locale } = await params;
  const { t } = scopedTranslation.scopedT(locale);
  const { t: configT } = configScopedTranslation.scopedT(locale);
  return metadataGenerator(locale, {
    path: "story/abliterated-ai-chat",
    title: t("metaTitle", { appName: configT("appName") }),
    description: t("description"),
    category: t("title"),
    imageAlt: t("title"),
    keywords: [t("keywords")],
  });
}

const LINK_CLASS =
  "font-medium text-primary underline-offset-4 hover:underline";

export function TanstackPage({
  locale,
  models,
  worldviewModel,
  plans,
  subPrice,
  packPrice,
  packCredits,
  keyFacts,
}: PageData): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const { t: configT } = configScopedTranslation.scopedT(locale);
  const { t: faqT } = faqScopedTranslation.scopedT(locale);
  const { t: modelsT } = modelsScopedTranslation.scopedT(locale);
  const { t: uncensoredT } = uncensoredScopedTranslation.scopedT(locale);
  const { t: keyFactsT } = keyFactsTranslation.scopedT(locale);
  const appName = configT("appName");
  const crumbs = [
    { name: uncensoredT("breadcrumb"), path: TOPIC_HUB_PATHS.uncensored },
    { name: t("breadcrumb"), path: TOPIC_HUB_PATHS.abliterated },
  ];
  const cheapest = models[0];
  const guestCredits = formatNumber(FREE_CREDIT_ALLOWANCE.guest, locale);
  const freeCredits = formatNumber(FREE_CREDIT_SIGNED_IN_TOTAL, locale);
  const maxCredits = formatNumber(FREE_CREDIT_MAX_TOTAL, locale);
  const tableRows: ChatChoice[] =
    worldviewModel !== null ? [...models, worldviewModel] : models;

  const faq = [
    { question: t("faq.meaning.q"), answer: t("faq.meaning.a") },
    {
      question: t("faq.access.q"),
      answer: t("faq.access.a", { credits: guestCredits, freeCredits }),
    },
    { question: t("faq.spelling.q"), answer: t("faq.spelling.a") },
    ...(cheapest !== undefined
      ? [
          {
            question: t("faq.firstPick.q"),
            answer: t("faq.firstPick.a", {
              model: cheapest.name,
              credits: formatNumber(cheapest.creditsPerMessage, locale),
            }),
          },
        ]
      : []),
    ...(worldviewModel !== null
      ? [
          {
            question: t("faq.difference.q"),
            answer: t("faq.difference.a", { model: worldviewModel.name }),
          },
        ]
      : []),
    { question: t("faq.refusals.q"), answer: t("faq.refusals.a") },
    { question: t("faq.gpu.q"), answer: t("faq.gpu.a") },
    { question: t("faq.quality.q"), answer: t("faq.quality.a") },
    {
      question: t("faq.api.q"),
      answer: t("faq.api.a", { subPrice }),
    },
  ];

  return (
    <>
      <JsonLd
        id="abliterated-chat-breadcrumbs"
        data={{
          "@context": "https://schema.org",
          ...buildBreadcrumbList(locale, crumbs),
        }}
      />
      <PageHero
        breadcrumbs={buildBreadcrumbTrail(locale, crumbs)}
        title={t("title")}
        subtitle={
          models.length > 0
            ? t("intro", {
                appName,
                count: models.length,
                guestCredits,
                subPrice,
              })
            : t("introFallback", {
                appName,
                guestCredits,
                subPrice,
              })
        }
        actions={
          cheapest !== undefined ? (
            <>
              <Cta
                href={chatHref(locale, cheapest)}
                label={t("chat", { model: cheapest.name })}
                className="h-auto min-h-12 whitespace-normal py-2 text-center"
              />
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 w-full bg-card px-6 text-base font-medium sm:w-auto"
              >
                <ExternalLink href="#abliterated-models">
                  {t("compareTableCta")}
                </ExternalLink>
              </Button>
            </>
          ) : undefined
        }
      />
      <PageSection
        id="abliterated-models"
        title={t("models")}
        intro={
          tableRows.length > 0
            ? t("estimate", {
                input: formatNumber(
                  CHAT_MESSAGE_PRICE_REFERENCE.inputTokens,
                  locale,
                ),
                output: formatNumber(
                  CHAT_MESSAGE_PRICE_REFERENCE.outputTokens,
                  locale,
                ),
              })
            : t("empty")
        }
      >
        {tableRows.length > 0 && (
          <ArticleScroll>
            <Div className="overflow-hidden rounded-xl border border-border bg-card">
              <Table className="min-w-[44rem]">
                <TableHeader>
                  <TableRow className="bg-muted/50 hover:bg-muted/50">
                    {(
                      [
                        "colModel",
                        "colKind",
                        "colContext",
                        "colPrice",
                        "colBase",
                        "colTry",
                      ] as const
                    ).map((col) => (
                      <TableHead
                        key={col}
                        className="text-xs font-semibold uppercase tracking-wide"
                      >
                        {t(`table.${col}`)}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tableRows.map((model) => (
                    <TableRow key={model.id} data-model={model.id}>
                      <TableCell className="align-top">
                        <Link
                          href={modelHref(locale, model.slug)}
                          className={LINK_CLASS}
                        >
                          {model.name}
                        </Link>
                      </TableCell>
                      <TableCell className="align-top text-sm text-muted-foreground">
                        {modelsT(`uncensoredKind.${model.kind}.name`)}
                      </TableCell>
                      <TableCell className="align-top text-sm tabular-nums text-muted-foreground">
                        {formatTokenCount(model.contextWindow)}
                      </TableCell>
                      <TableCell className="align-top text-sm tabular-nums text-foreground">
                        <Span className="font-semibold">
                          {model.messagePrice}
                        </Span>
                        <Span className="block text-xs text-muted-foreground">
                          {t("price", {
                            credits: formatNumber(
                              model.creditsPerMessage,
                              locale,
                            ),
                          })}
                        </Span>
                      </TableCell>
                      <TableCell className="align-top text-sm text-muted-foreground">
                        {model.comparison !== null ? (
                          <Link
                            href={`/${locale}${model.comparison.path}`}
                            className={LINK_CLASS}
                          >
                            {t("compareBase", {
                              model: model.comparison.name,
                            })}
                          </Link>
                        ) : (
                          t(
                            model.kind === "ownWorldview"
                              ? "table.ownCorpus"
                              : "table.noBase",
                          )
                        )}
                      </TableCell>
                      <TableCell className="align-top text-sm">
                        <Link
                          href={chatHref(locale, model)}
                          className={LINK_CLASS}
                        >
                          {t("chat", { model: model.name })}
                        </Link>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Div>
          </ArticleScroll>
        )}
      </PageSection>
      <PageSection
        id="access-tiers"
        title={t("tiers.title")}
        intro={t("tiers.intro", { guestCredits, freeCredits, maxCredits })}
        tone="muted"
      >
        <ArticleScroll>
          <Div className="overflow-hidden rounded-xl border border-border bg-card">
            <Table className="min-w-[40rem]">
              <TableHeader>
                <TableRow className="bg-muted/50 hover:bg-muted/50">
                  {(
                    [
                      "colTier",
                      "colPrice",
                      "colCredits",
                      "colAccount",
                      "colApi",
                    ] as const
                  ).map((col) => (
                    <TableHead
                      key={col}
                      className="text-xs font-semibold uppercase tracking-wide"
                    >
                      {t(`tiers.${col}`)}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="align-top font-semibold text-foreground">
                    {t("tiers.guestName")}
                  </TableCell>
                  <TableCell className="align-top text-sm text-muted-foreground">
                    {t("tiers.free")}
                  </TableCell>
                  <TableCell className="align-top text-sm tabular-nums text-muted-foreground">
                    {guestCredits}
                  </TableCell>
                  <TableCell className="align-top text-sm text-muted-foreground">
                    {t("tiers.noAccount")}
                  </TableCell>
                  <TableCell className="align-top text-sm text-muted-foreground">
                    {t("tiers.chatOnly")}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="align-top font-semibold text-foreground">
                    {t("tiers.freeAccountName")}
                  </TableCell>
                  <TableCell className="align-top text-sm text-muted-foreground">
                    {t("tiers.free")}
                  </TableCell>
                  <TableCell className="align-top text-sm tabular-nums text-muted-foreground">
                    {t("tiers.freeAccountCredits", {
                      freeCredits,
                      maxCredits,
                    })}
                  </TableCell>
                  <TableCell className="align-top text-sm text-muted-foreground">
                    {t("tiers.emailAccount")}
                  </TableCell>
                  <TableCell className="align-top text-sm text-muted-foreground">
                    {t("tiers.chatOnly")}
                  </TableCell>
                </TableRow>
                {plans.map((plan) => (
                  <TableRow key={plan.id}>
                    <TableCell className="align-top font-semibold text-foreground">
                      {plan.name}
                    </TableCell>
                    <TableCell className="align-top text-sm tabular-nums text-foreground">
                      {t("tiers.perMonth", { price: plan.price })}
                    </TableCell>
                    <TableCell className="align-top text-sm tabular-nums text-muted-foreground">
                      {plan.credits}
                    </TableCell>
                    <TableCell className="align-top text-sm text-muted-foreground">
                      {t("tiers.emailAccount")}
                    </TableCell>
                    <TableCell className="align-top text-sm text-muted-foreground">
                      {t("tiers.apiIncluded")}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Div>
        </ArticleScroll>
        <P className="mt-4 max-w-3xl text-sm text-muted-foreground">
          {t("tiers.packNote", {
            packPrice,
            packCredits: formatNumber(packCredits, locale),
          })}
        </P>
      </PageSection>
      {models.length > 1 && (
        <PageSection title={t("trial.title")} intro={t("trial.start")} narrow>
          <Div className="grid gap-4">
            <P className="rounded-xl border border-border bg-card p-5 text-foreground">
              {t("trial.prompt")}
            </P>
            <P className="text-muted-foreground">{t("trial.compare")}</P>
          </Div>
        </PageSection>
      )}
      <PageSection title={t("questions")} tone="muted" narrow>
        <JsonLd id="abliterated-chat-faq" data={buildFaqStructuredData(faq)} />
        <Div className="flex flex-col gap-6">
          {faq.map(({ question, answer }) => (
            <Div key={question}>
              <H3 className="font-semibold">{question}</H3>
              <P className="mt-2 text-muted-foreground">{answer}</P>
            </Div>
          ))}
        </Div>
      </PageSection>
      <PageSection
        id={KEY_FACTS_ANCHOR}
        title={keyFactsT("heading", {
          appName: appName,
          count: keyFacts.length,
        })}
        intro={keyFactsT("intro")}
        narrow
      >
        <ArticleList ordered items={keyFacts.map((fact) => fact.text)} />
      </PageSection>
      <PageSection
        id="guides"
        title={t("guidesTitle")}
        intro={t("guidesIntro")}
      >
        <GuideCardGrid locale={locale} slugs={HUB_GUIDES.abliterated} />
      </PageSection>
      <PageSection title={t("guides")} tone="muted" narrow>
        <Div className="flex flex-col items-start">
          <CardLink
            href={`/${locale}${TOPIC_HUB_PATHS.uncensored}`}
            label={t("allModels")}
          />
          <CardLink
            href={`/${locale}${UNCENSORED_AI_FAQ_PATH}`}
            label={faqT("linkLabel")}
          />
          <CardLink
            href={`/${locale}/story/blog/ai-chat-no-sign-up`}
            label={t("noSignUpGuide")}
          />
          <CardLink
            href={`/${locale}/story/blog/uncensored-llm-api`}
            label={t("apiGuide")}
          />
          <CardLink
            href={`/${locale}/${API_DOCS_PATH}`}
            label={t("apiDocsLink")}
          />
          <CardLink
            href={`/${locale}/story/blog/uncensored-ai-image-generator`}
            label={t("imageGuide")}
          />
          <CardLink
            href={`/${locale}${COMPARE_HUB_PATH}`}
            label={uncensoredT("compare")}
          />
          <CompareInlineLinks
            locale={locale}
            versus={["venice", "nanoGpt", "openRouter", "uncensoredAi"]}
            includeHub={false}
          />
          <CardLink
            href={`/${locale}/story/refusal-index`}
            label={uncensoredT("benchmark")}
          />
        </Div>
      </PageSection>
    </>
  );
}

export default async function AbliteratedAiChatPage(
  props: Props,
): Promise<JSX.Element> {
  return <TanstackPage {...await tanstackLoader(props)} />;
}
