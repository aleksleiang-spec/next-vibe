/**
 * Blog post: a ChatGPT alternative without filters, honestly explained.
 * /[locale]/story/blog/chatgpt-alternative-without-filters
 *
 * Model names, ids and slugs come from the registry. Model counts come from
 * env availability (site-wide source of truth), prices and free credits from
 * the products catalog. Nothing numeric is hardcoded in copy.
 */

import type { Metadata } from "next";
import { ChatModelId } from "next-vibe/agent/ai-stream/models";
import { getEnvAvailability } from "next-vibe/agent/env-availability";
import {
  getAvailableChatModelCount,
  getCurrentChatModelCountsByContentLevel,
  type ModelCountsByContentLevel,
} from "next-vibe/agent/models/all-models";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { formatCurrency } from "next-vibe/core/i18n/core/localization-utils";
import { metadataGenerator } from "next-vibe/core/i18n/core/metadata";
import { Div } from "next-vibe/ui/components/div";
import { AlertTriangle } from "next-vibe/ui/components/icons/AlertTriangle";
import { EyeOff } from "next-vibe/ui/components/icons/EyeOff";
import { MessageSquare } from "next-vibe/ui/components/icons/MessageSquare";
import { Scale } from "next-vibe/ui/components/icons/Scale";
import { Wallet } from "next-vibe/ui/components/icons/Wallet";
import { JsonLd } from "next-vibe/ui/components/json-ld";
import { Link } from "next-vibe/ui/components/link";
import { Span } from "next-vibe/ui/components/span";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "next-vibe/ui/components/table";
import type { JSX } from "react";

import { buildFaqStructuredData } from "@/_pages/_components/faq-structured-data";
import { CHATGPT_ALTERNATIVE_PAIRS } from "@/_pages/models/_shared/editorial-comparison-pairs";
import {
  canonicalComparisonPath,
  listModelFacts,
  type ModelRef,
} from "@/_pages/models/_shared/model-facts";
import { modelHref } from "@/_pages/models/_shared/model-format";
import { configScopedTranslation } from "@/env/i18n";
import {
  FREE_CREDIT_ALLOWANCE,
  FREE_CREDIT_MAX_TOTAL,
  FREE_CREDIT_SIGNED_IN_TOTAL,
} from "@/products/constants";
import { ProductIds, productsRepository } from "@/products/platform-products";

import {
  ArticleBody,
  ArticleEnd,
  ArticleH3,
  ArticleHeader,
  ArticleLead,
  ArticleList,
  ArticleP,
  ArticleScroll,
  ArticleSection,
  InlineCode,
} from "../../_shared/article";
import { Callout, CardLink, Cta } from "../../_shared/marketing";
import { CompareInlineLinks } from "../../compare/_shared/compare-ui";
import {
  AlternativesComparison,
  alternativesFaq,
  AlternativesLinks,
} from "../_alternatives/comparison";
import { scopedTranslation } from "./i18n";

export const revalidate = 3600;

const SLUG = "chatgpt-alternative-without-filters";
const UNCENSORED_CHAT_PATH = "/story/uncensored-ai";

interface Props {
  params: Promise<{ locale: CountryLanguage }>;
}

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { locale } = await params;
  const { t } = scopedTranslation.scopedT(locale);
  const { t: configT } = configScopedTranslation.scopedT(locale);
  const appName = configT("appName");
  return metadataGenerator(locale, {
    path: `story/blog/${SLUG}`,
    title: t("meta.title", { appName }),
    category: t("meta.category"),
    description: t("meta.description", { appName }),
    imageAlt: t("meta.imageAlt", { appName }),
    keywords: [t("meta.keywords", { appName })],
  });
};

type PickGroup =
  | "builtUncensored"
  | "everyday"
  | "open"
  | "unfiltered"
  | "fiction"
  | "cheap";

/**
 * Model picks per job. All public, enabled, non-admin models.
 * Ids, names and page slugs are read from the registry.
 */
const PICKS: readonly { key: PickGroup; models: readonly ChatModelId[] }[] = [
  {
    key: "builtUncensored",
    models: [ChatModelId.UNCENSORED_LM_V1_2],
  },
  {
    key: "everyday",
    models: [
      ChatModelId.CLAUDE_SONNET_5_5,
      ChatModelId.GPT_6_2_SOL,
      ChatModelId.GEMINI_4_ARGON,
    ],
  },
  {
    key: "open",
    models: [
      ChatModelId.KIMI_K3_1_PRO,
      ChatModelId.DEEPSEEK_V4_PRO,
      ChatModelId.GROK_4_7,
      ChatModelId.GLM_5_3,
    ],
  },
  {
    key: "unfiltered",
    models: [
      ChatModelId.GLM_5_3_UNCENSORED,
      ChatModelId.QWEN_3_6_PLUS_UNCENSORED,
    ],
  },
  {
    key: "fiction",
    models: [
      ChatModelId.UNCENSORED_LM_V1_2,
      ChatModelId.VENICE_UNCENSORED_ROLEPLAY,
      ChatModelId.VENICE_UNCENSORED,
    ],
  },
  {
    key: "cheap",
    models: [
      ChatModelId.GLM_5_3_FLASH_UNCENSORED,
      ChatModelId.VENICE_DEEPSEEK_V4_1_FLASH_UNCENSORED,
      ChatModelId.GEMMA_4_UNCENSORED,
      ChatModelId.CLAUDE_HAIKU_5_5,
    ],
  },
];

/** Rows of the "ChatGPT vs an uncensored alternative" table. */
const VERSUS_KEYS = ["rules", "models", "viewpoint", "switch", "api"] as const;

const FAQ_KEYS: readonly (
  | "filters"
  | "free"
  | "account"
  | "api"
  | "openSource"
)[] = ["filters", "free", "account", "api", "openSource"];

export interface ChatgptAlternativePostPageData {
  locale: CountryLanguage;
  modelCount: number;
  tierCounts: ModelCountsByContentLevel;
  subPrice: string;
  subCredits: number;
  packPrice: string;
  payment: string;
  packCredits: number;
  picks: { key: PickGroup; models: ModelRef[] }[];
  comparisons: { path: string; a: string; b: string }[];
}

export async function tanstackLoader({
  params,
}: Props): Promise<ChatgptAlternativePostPageData> {
  const { locale } = await params;
  const availability = await getEnvAvailability();
  const products = productsRepository.getProducts(locale);
  const subscription = products[ProductIds.SUBSCRIPTION];
  const pack = products[ProductIds.CREDIT_PACK];
  const availableModels = new Map(
    listModelFacts(availability)
      .filter((model) => !model.isLegacy)
      .map(({ id, slug, name }) => [id, { id, slug, name: name.trim() }]),
  );
  return {
    locale,
    modelCount: getAvailableChatModelCount(false, availability),
    tierCounts: getCurrentChatModelCountsByContentLevel(false, availability),
    subPrice: formatCurrency(subscription.price, subscription.currency, locale),
    subCredits: subscription.credits,
    packPrice: formatCurrency(pack.price, pack.currency, locale),
    payment: (
      await import("../../_shared/key-facts/payment-methods")
    ).paymentMethodsLabel(locale),
    packCredits: pack.credits,
    picks: PICKS.map(({ key, models }) => ({
      key,
      models: models
        .map((id) => availableModels.get(id))
        .filter((model) => model !== undefined),
    })).filter(({ models }) => models.length > 0),
    comparisons: CHATGPT_ALTERNATIVE_PAIRS.flatMap(([a, b]) => {
      const left = availableModels.get(a);
      const right = availableModels.get(b);
      return left === undefined || right === undefined
        ? []
        : [
            {
              path: canonicalComparisonPath(left, right),
              a: left.name,
              b: right.name,
            },
          ];
    }),
  };
}

function ModelPick({
  model,
  locale,
}: {
  model: ModelRef;
  locale: CountryLanguage;
}): JSX.Element {
  return (
    <Span className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      <Link
        href={modelHref(locale, model.slug)}
        className="font-medium text-primary underline-offset-4 hover:underline"
      >
        {model.name}
      </Link>
      <InlineCode>{model.id}</InlineCode>
    </Span>
  );
}

export function TanstackPage({
  locale,
  modelCount,
  tierCounts,
  subPrice,
  subCredits,
  packPrice,
  payment,
  packCredits,
  picks,
  comparisons,
}: ChatgptAlternativePostPageData): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const { t: configT } = configScopedTranslation.scopedT(locale);
  const appName = configT("appName");
  const back = { href: `/${locale}/story/blog`, label: t("hero.backToBlog") };
  const prices = {
    guestCredits: FREE_CREDIT_ALLOWANCE.guest,
    freeCredits: FREE_CREDIT_SIGNED_IN_TOTAL,
    maxCredits: FREE_CREDIT_MAX_TOTAL,
    subPrice,
    subCredits,
    packPrice,
    payment,
    packCredits,
  };
  const uncensoredChatHref = `/${locale}${UNCENSORED_CHAT_PATH}`;
  const faq = [
    ...FAQ_KEYS.map((key) => ({
      question: t(`faq.${key}.q`, { appName }),
      answer: t(`faq.${key}.a`, { ...prices, appName }),
    })),
    alternativesFaq(SLUG, locale, appName),
  ];

  return (
    <Div className="min-h-screen bg-background">
      <ArticleHeader
        back={back}
        category={t("hero.category")}
        readTime={t("hero.readTime")}
        post={{ slug: SLUG, locale }}
        title={t("hero.title")}
        subtitle={t("hero.subtitle", { appName })}
      />

      <ArticleBody>
        <Div className="flex flex-col gap-5">
          <ArticleLead>
            {t("intro.lead", { appName, uncensored: tierCounts.uncensored })}
          </ArticleLead>
          <ArticleP>{t("intro.p2", { appName, modelCount })}</ArticleP>
        </Div>

        <AlternativesComparison
          locale={locale}
          slug={SLUG}
          us={{ ...prices, appName }}
        />

        <ArticleSection title={t("exists.title")}>
          <ArticleP>{t("exists.p1", { appName })}</ArticleP>
          <ArticleP>{t("exists.p2", { appName })}</ArticleP>
          <CardLink href={uncensoredChatHref} label={t("cta.chat")} />
        </ArticleSection>

        <ArticleSection
          id="versus"
          title={t("versus.title")}
          intro={t("versus.intro")}
        >
          <ArticleScroll>
            <Div className="overflow-hidden rounded-xl border border-border bg-card">
              <Table className="min-w-[36rem]">
                <TableHeader>
                  <TableRow className="bg-muted/50 hover:bg-muted/50">
                    {(["colTopic", "colChatgpt", "colUs"] as const).map(
                      (col) => (
                        <TableHead
                          key={col}
                          className="text-xs font-semibold uppercase tracking-wide"
                        >
                          {t(`versus.${col}`, { appName })}
                        </TableHead>
                      ),
                    )}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {VERSUS_KEYS.map((key) => (
                    <TableRow key={key} data-row={key}>
                      <TableCell className="align-top text-sm font-semibold text-foreground">
                        {t(`versus.rows.${key}.topic`)}
                      </TableCell>
                      <TableCell className="align-top text-sm text-muted-foreground">
                        {t(`versus.rows.${key}.chatgpt`)}
                      </TableCell>
                      <TableCell className="align-top text-sm text-foreground">
                        {t(`versus.rows.${key}.us`, {
                          modelCount,
                          uncensored: tierCounts.uncensored,
                        })}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Div>
          </ArticleScroll>
          <CardLink
            href={`/${locale}/story/blog/ai-with-no-restrictions`}
            label={t("versus.restrictionsLink")}
          />
        </ArticleSection>

        <ArticleSection title={t("tiers.title")} intro={t("tiers.intro")}>
          <ArticleList
            items={[
              t("tiers.mainstream", { count: tierCounts.mainstream }),
              t("tiers.open", { count: tierCounts.open }),
              t("tiers.uncensored", { count: tierCounts.uncensored }),
            ]}
          />
          <Callout icon={AlertTriangle} tone="warning">
            {t("tiers.vendorRefusals", { appName })}
          </Callout>
          <ArticleP>{t("tiers.twoKinds")}</ArticleP>
          <CardLink href={`/${locale}/models`} label={t("tiers.modelsLink")} />
        </ArticleSection>

        <ArticleSection title={t("switch.title")} intro={t("switch.intro")}>
          <ArticleP>{t("switch.p1")}</ArticleP>
          <ArticleP>{t("switch.p2")}</ArticleP>
          <Callout icon={Scale} tone="neutral">
            {t("switch.caveat")}
          </Callout>
        </ArticleSection>

        <ArticleSection
          title={t("picks.title")}
          intro={picks.length > 0 ? t("picks.intro") : undefined}
        >
          {picks.map((group) => (
            <Div key={group.key} className="flex flex-col gap-3">
              <ArticleH3>{t(`picks.${group.key}.title`)}</ArticleH3>
              <ArticleP>{t(`picks.${group.key}.body`)}</ArticleP>
              <ArticleList
                items={group.models.map((model) => (
                  <ModelPick key={model.id} model={model} locale={locale} />
                ))}
              />
            </Div>
          ))}
          {comparisons.length > 0 && <ArticleP>{t("picks.compare")}</ArticleP>}
          <Div className="flex flex-col">
            {comparisons.map(({ path, a, b }) => (
              <CardLink
                key={path}
                href={`/${locale}${path}`}
                label={t("picks.compareLink", { a, b })}
              />
            ))}
            <CardLink
              href={`/${locale}/story/blog/uncensored-models-what-each-is-good-at`}
              label={t("picks.guideLink")}
            />
          </Div>
        </ArticleSection>

        <ArticleSection title={t("privacy.title")} intro={t("privacy.intro")}>
          <ArticleList
            items={[
              t("privacy.incognito"),
              t("privacy.transit"),
              t("privacy.memory"),
              t("privacy.private"),
            ]}
          />
          <Callout icon={EyeOff} tone="neutral">
            {t("privacy.callout")}
          </Callout>
        </ArticleSection>

        <ArticleSection title={t("pricing.title")} intro={t("pricing.intro")}>
          <ArticleList
            items={[
              t("pricing.free", prices),
              t("pricing.sub", prices),
              t("pricing.pack", prices),
              t("pricing.oneBalance"),
              t("pricing.metered"),
            ]}
          />
          <CardLink
            href={`/${locale}/subscription/overview`}
            label={t("pricing.link")}
          />
        </ArticleSection>

        <ArticleSection
          title={t("chatgptBetter.title")}
          intro={t("chatgptBetter.intro")}
        >
          <ArticleList
            items={[
              t("chatgptBetter.oneVendor"),
              t("chatgptBetter.flatRate"),
              t("chatgptBetter.firstFeatures"),
              t("chatgptBetter.wantFilter"),
            ]}
          />
        </ArticleSection>

        <ArticleSection title={t("limits.title")} intro={t("limits.intro")}>
          <ArticleList
            items={[
              t("limits.smaller"),
              t("limits.tools"),
              t("limits.vendor"),
              t("limits.responsibility"),
            ]}
          />
        </ArticleSection>

        <ArticleSection id="faq" title={t("faq.title")}>
          <JsonLd id="faq-structured-data" data={buildFaqStructuredData(faq)} />
          {faq.map(({ question, answer }) => (
            <Div key={question} className="flex flex-col gap-2">
              <ArticleH3>{question}</ArticleH3>
              <ArticleP>{answer}</ArticleP>
            </Div>
          ))}
          <Div className="flex flex-col">
            <CardLink
              href={`/${locale}/story/blog/unbottled-api-in-coding-tools`}
              label={t("faq.apiLink")}
            />
            <CardLink
              href={`/${locale}/story/self-host`}
              label={t("faq.selfHostLink")}
            />
            <CompareInlineLinks
              locale={locale}
              includeHub={false}
              versus={["venice", "freedomGpt", "uncensoredAi"]}
            />
          </Div>
        </ArticleSection>

        <Callout icon={Wallet} tone="primary">
          <Span>{t("partners.body", { appName })}</Span>{" "}
          <Link
            href={`/${locale}/story/partners`}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            {t("partners.link")}
          </Link>
        </Callout>

        <AlternativesLinks locale={locale} exclude={SLUG} />

        <ArticleEnd
          post={{ slug: SLUG, locale }}
          back={back}
          title={t("cta.title")}
          subtitle={t("cta.subtitle", prices)}
          actions={
            <>
              <Cta
                href={uncensoredChatHref}
                label={t("cta.chat")}
                icon={MessageSquare}
              />
              <Cta
                href={`/${locale}/models`}
                label={t("cta.models")}
                icon={Scale}
                variant="secondary"
              />
            </>
          }
        />
      </ArticleBody>
    </Div>
  );
}

export default async function ChatgptAlternativePostPage({
  params,
}: Props): Promise<JSX.Element> {
  const data = await tanstackLoader({ params });
  return <TanstackPage {...data} />;
}
