/**
 * Blog post: an uncensored LLM API. Abliterated and uncensored models over
 * OpenAI and Anthropic compatible endpoints.
 * /[locale]/story/blog/uncensored-llm-api
 *
 * Model ids, context, tool support and prices come from the registry via
 * loadUncensoredRows (API-callable rows only). Base URL, unlock prices, rate
 * limit and output cap come from the API config. Other providers' API facts
 * come from the comparison research data.
 */

import type { Metadata } from "next";
import { coreClientEnv as envClient } from "next-vibe/core/env-client";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { metadataGenerator } from "next-vibe/core/i18n/core/metadata";
import { Div } from "next-vibe/ui/components/div";
import { BookOpen } from "next-vibe/ui/components/icons/BookOpen";
import { EyeOff } from "next-vibe/ui/components/icons/EyeOff";
import { Key } from "next-vibe/ui/components/icons/Key";
import { MessageSquare } from "next-vibe/ui/components/icons/MessageSquare";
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
import { formatNumber } from "@/_pages/models/_shared/model-format";
import { API_UNLOCK_PATH, getApiAccessPrices } from "@/api-keys/access";
import {
  API_KEY_PLACEHOLDER,
  buildPublicApiBaseUrl,
} from "@/api-keys/coding-tools";
import { API_DOCS_PATH, API_KEYS_PAGE_PATH } from "@/api-keys/constants";
import { configScopedTranslation } from "@/env/i18n";
import { scopedTranslation as productsScopedTranslation } from "@/products/i18n";
import { getSubscriptionTiers } from "@/products/platform-products";
import { V1_MAX_OUTPUT_TOKENS } from "@/v1/shared/constants";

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
} from "../../_shared/article";
import { ArticleCode } from "../../_shared/article-code";
import { Callout, CardLink, Cta } from "../../_shared/marketing";
import {
  formatCompareDate,
  LINK_CLASS,
} from "../../compare/_shared/compare-data";
import { CompareInlineLinks } from "../../compare/_shared/compare-ui";
import type { UsParams } from "../../compare/_shared/us-facts";
import {
  CloudAlternatives,
  CloudRulesTable,
  PriceTable,
} from "../_cloud-alternatives/components";
import {
  CLOUD_ALTERNATIVE_KEYS,
  CLOUD_CHECKED_DATE,
  CLOUD_RULES,
} from "../_cloud-alternatives/data";
import type { OurTokenPrice } from "../_cloud-alternatives/prices";
import {
  findOwnWorldviewRow,
  UncensoredModelTable,
  type UncensoredRow,
} from "../uncensored-rows";
import { loadUncensoredRows } from "../uncensored-rows-data";
import { SearchTopicAnswer } from "../../_shared/search-topics/content";
import { searchTopicCopy } from "../../_shared/search-topics/copy";
import { scopedTranslation } from "./i18n";

export const revalidate = 3600;

const SLUG = "uncensored-llm-api";
const PATH = `/story/blog/${SLUG}`;

interface Props {
  params: Promise<{ locale: CountryLanguage }>;
}

const FAQ_KEYS: readonly (
  | "free"
  | "ids"
  | "sdk"
  | "abliterated"
  | "noFilter"
  | "vertex"
  | "refuse"
  | "logs"
  | "local"
)[] = [
  "free",
  "ids",
  "sdk",
  "abliterated",
  "noFilter",
  "vertex",
  "refuse",
  "logs",
  "local",
];

export interface ApiPlanRow {
  id: string;
  name: string;
  price: string;
  credits: string;
}

export interface UncensoredApiPostPageData {
  locale: CountryLanguage;
  baseUrl: string;
  subPrice: string;
  plans: ApiPlanRow[];
  rows: UncensoredRow[];
  us: UsParams;
  prices: OurTokenPrice[];
}

export async function tanstackLoader({
  params,
}: Props): Promise<UncensoredApiPostPageData> {
  const { locale } = await params;
  const [{ loadUsFacts, usParams }, { loadOurTokenPrices }] = await Promise.all(
    [
      import("../../compare/_shared/us-facts"),
      import("../_cloud-alternatives/prices"),
    ],
  );
  const [allRows, facts, prices] = await Promise.all([
    loadUncensoredRows(locale),
    loadUsFacts(locale),
    loadOurTokenPrices(),
  ]);
  const { t: productT } = productsScopedTranslation.scopedT(locale);
  const plans: ApiPlanRow[] = getSubscriptionTiers(locale).map((tier) => ({
    id: tier.productId,
    name: productT(tier.name),
    price: tier.priceLabel,
    credits: tier.creditsLabel,
  }));
  return {
    locale,
    baseUrl: buildPublicApiBaseUrl(envClient.NEXT_PUBLIC_APP_URL, locale),
    subPrice: getApiAccessPrices(locale).subPrice,
    plans,
    rows: allRows.filter((row) => row.apiCallable),
    us: usParams(facts),
    prices,
  };
}

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { locale } = await params;
  const { t } = scopedTranslation.scopedT(locale);
  const { t: configT } = configScopedTranslation.scopedT(locale);
  const appName = configT("appName");
  const { title, description } = searchTopicCopy(PATH, locale);
  return metadataGenerator(locale, {
    path: `story/blog/${SLUG}`,
    title,
    category: t("meta.category"),
    description,
    keywords: [],
    imageAlt: t("meta.imageAlt", { appName }),
  });
};

function curlSample(baseUrl: string, model: string, prompt: string): string {
  return `curl ${baseUrl}/chat/completions \\
  -H "Authorization: Bearer ${API_KEY_PLACEHOLDER}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "${model}",
    "messages": [
      { "role": "user", "content": ${JSON.stringify(prompt)} }
    ]
  }'`;
}

function pythonSample(baseUrl: string, model: string, prompt: string): string {
  return `from openai import OpenAI

client = OpenAI(
    base_url="${baseUrl}",
    api_key="${API_KEY_PLACEHOLDER}",
)

reply = client.chat.completions.create(
    model="${model}",
    messages=[{"role": "user", "content": ${JSON.stringify(prompt)}}],
)
print(reply.choices[0].message.content)`;
}

export function TanstackPage({
  locale,
  baseUrl,
  subPrice,
  plans,
  rows,
  us,
  prices,
}: UncensoredApiPostPageData): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const { t: configT } = configScopedTranslation.scopedT(locale);
  const appName = configT("appName");
  const back = { href: `/${locale}/story/blog`, label: t("hero.backToBlog") };
  const own = findOwnWorldviewRow(rows);
  const example = rows[0];
  const stats = {
    ...us,
    appName,
    count: rows.length,
    subPrice,
    ownModel: own?.name ?? "",
    maxTokens: V1_MAX_OUTPUT_TOKENS,
    example: example?.id ?? "",
    markup: us.markup,
    packCreditsFormatted: formatNumber(Number(us.packCredits), locale),
    date: formatCompareDate(CLOUD_CHECKED_DATE, locale),
  };
  const prompt = t("code.prompt");
  const faq = FAQ_KEYS.map((key) => ({
    key,
    question: t(`faq.${key}.q`, stats),
    answer: t(`faq.${key}.a`, stats),
  }));

  return (
    <Div className="min-h-screen bg-background">
      <ArticleHeader
        back={back}
        category={t("hero.category")}
        readTime={t("hero.readTime")}
        post={{ slug: SLUG, locale }}
        title={searchTopicCopy(PATH, locale).title}
        subtitle={t("hero.subtitle", stats)}
      />

      <ArticleBody>
        <SearchTopicAnswer path={PATH} locale={locale} />

        <Div className="flex flex-col gap-5">
          <ArticleLead>{t("intro.lead", stats)}</ArticleLead>
          <ArticleP>{t("intro.p2", stats)}</ArticleP>
          <Callout icon={Key} tone="warning">
            {t("intro.access", stats)}{" "}
            <Link href={`/${locale}/${API_UNLOCK_PATH}`} className={LINK_CLASS}>
              {t("intro.accessLink")}
            </Link>
          </Callout>
        </Div>

        <ArticleSection
          id="plans"
          title={t("plans.title")}
          intro={t("plans.intro", stats)}
        >
          <ArticleScroll>
            <Div className="overflow-hidden rounded-xl border border-border bg-card">
              <Table className="min-w-[36rem]">
                <TableHeader>
                  <TableRow className="bg-muted/50 hover:bg-muted/50">
                    {(
                      ["colPlan", "colPrice", "colCredits", "colApi"] as const
                    ).map((col) => (
                      <TableHead
                        key={col}
                        className="text-xs font-semibold uppercase tracking-wide"
                      >
                        {t(`plans.${col}`)}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="align-top font-semibold text-foreground">
                      {t("plans.freeTier")}
                    </TableCell>
                    <TableCell className="align-top text-sm text-muted-foreground">
                      {t("plans.freePrice")}
                    </TableCell>
                    <TableCell className="align-top text-sm tabular-nums text-muted-foreground">
                      {t("plans.freeCreditsRange", stats)}
                    </TableCell>
                    <TableCell className="align-top text-sm text-muted-foreground">
                      {t("plans.apiLocked")}
                    </TableCell>
                  </TableRow>
                  {plans.map((plan) => (
                    <TableRow key={plan.id}>
                      <TableCell className="align-top font-semibold text-foreground">
                        {plan.name}
                      </TableCell>
                      <TableCell className="align-top text-sm tabular-nums text-foreground">
                        {t("plans.perMonth", { price: plan.price })}
                      </TableCell>
                      <TableCell className="align-top text-sm tabular-nums text-muted-foreground">
                        {plan.credits}
                      </TableCell>
                      <TableCell className="align-top text-sm text-foreground">
                        {t("plans.apiUnlocked")}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Div>
          </ArticleScroll>
          <ArticleP>{t("plans.packNote", stats)}</ArticleP>
        </ArticleSection>

        <ArticleSection
          id="models"
          title={t("models.title", stats)}
          intro={t("models.intro", stats)}
        >
          <UncensoredModelTable
            rows={rows}
            columns={["apiId", "context", "tools", "price"]}
            locale={locale}
            labels={{
              model: t("models.colModel"),
              apiId: t("models.colId"),
              context: t("models.colContext"),
              tools: t("models.colTools"),
              price: t("models.colPrice"),
              yes: t("models.yes"),
              no: t("models.no"),
            }}
          />
          <ArticleP>{t("models.footnote")}</ArticleP>
        </ArticleSection>

        {example !== undefined && (
          <ArticleSection
            id="code"
            title={t("code.title")}
            intro={t("code.intro", stats)}
          >
            <Div className="flex min-w-0 flex-col gap-2">
              <Span className="text-sm font-semibold text-foreground">
                {t("code.curl")}
              </Span>
              <ArticleCode
                code={curlSample(baseUrl, example.id, prompt)}
                language="bash"
                filename="request.sh"
              />
            </Div>
            <Div className="flex min-w-0 flex-col gap-2">
              <Span className="text-sm font-semibold text-foreground">
                {t("code.python")}
              </Span>
              <ArticleCode
                code={pythonSample(baseUrl, example.id, prompt)}
                language="python"
                filename="uncensored.py"
              />
            </Div>
            <ArticleP>{t("code.anthropic")}</ArticleP>
          </ArticleSection>
        )}

        <ArticleSection
          id="consent"
          title={t("consent.title")}
          intro={t("consent.intro")}
        >
          <ArticleList
            items={[
              <Span key="where">
                {t("consent.where")}{" "}
                <Link
                  href={`/${locale}/${API_KEYS_PAGE_PATH}`}
                  className={LINK_CLASS}
                >
                  {t("consent.link")}
                </Link>
              </Span>,
              t("consent.error"),
              t("consent.once"),
            ]}
          />
        </ArticleSection>

        <ArticleSection
          id="kinds"
          title={t("kinds.title")}
          intro={t("kinds.intro")}
        >
          <ArticleList
            items={[
              t("kinds.abliterated"),
              t("kinds.fineTuned"),
              t("kinds.own", stats),
            ]}
          />
          <CardLink
            href={`/${locale}/story/blog/abliterated-vs-uncensored-models`}
            label={t("kinds.link")}
          />
        </ArticleSection>

        <ArticleSection
          id="limits"
          title={t("limits.title")}
          intro={t("limits.intro")}
        >
          <ArticleList
            items={[
              t("limits.stateless"),
              t("limits.maxTokens", stats),
              t("limits.rateLimit", stats),
              t("limits.tools"),
              t("limits.refusals"),
            ]}
          />
        </ArticleSection>

        <ArticleSection
          id="privacy"
          title={t("privacy.title")}
          intro={t("privacy.intro")}
        >
          <ArticleList items={[t("privacy.noStore"), t("privacy.upstream")]} />
          <Callout icon={EyeOff} tone="neutral">
            {t("privacy.callout")}
          </Callout>
        </ArticleSection>

        {prices.length > 0 && (
          <ArticleSection
            id="abliterated"
            title={t("abliterated.title")}
            intro={t("abliterated.intro")}
          >
            <PriceTable locale={locale} prices={prices} us={us} />
            <ArticleP>{t("abliterated.honest", stats)}</ArticleP>
          </ArticleSection>
        )}

        <ArticleSection
          id="no-content-filter"
          title={t("noFilter.title")}
          intro={t("noFilter.intro")}
        >
          <CloudRulesTable locale={locale} us={us} />
          <ArticleH3>{CLOUD_RULES.vertex.name}</ArticleH3>
          <ArticleP>{t("noFilter.vertex")}</ArticleP>
          <ArticleH3>{CLOUD_RULES.together.name}</ArticleH3>
          <ArticleP>{t("noFilter.together")}</ArticleP>
          <ArticleH3>{CLOUD_RULES.azure.name}</ArticleH3>
          <ArticleP>{t("noFilter.azure")}</ArticleP>
          <CardLink
            href={`/${locale}/story/blog/azure-openai-alternatives`}
            label={t("noFilter.azureLink")}
          />
          <ArticleH3>{CLOUD_RULES.bedrock.name}</ArticleH3>
          <ArticleP>{t("noFilter.bedrock")}</ArticleP>
          <CardLink
            href={`/${locale}/story/blog/bedrock-alternatives`}
            label={t("noFilter.bedrockLink")}
          />
        </ArticleSection>

        <ArticleSection
          id="others"
          title={t("others.title")}
          intro={t("others.intro", stats)}
        >
          <CloudAlternatives
            locale={locale}
            us={us}
            keys={CLOUD_ALTERNATIVE_KEYS}
          />
          <Div className="flex flex-col">
            <CardLink
              href={`/${locale}/story/blog/openai-anthropic-compatible-api`}
              label={t("others.routerLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/openrouter-alternatives`}
              label={t("others.openRouterAlternatives")}
            />
            <CardLink
              href={`/${locale}/story/blog/venice-ai-alternatives`}
              label={t("others.veniceAlternatives")}
            />
            <CardLink
              href={`/${locale}/story/blog/freedomgpt-alternatives`}
              label={t("others.freedomGptAlternatives")}
            />
            <CompareInlineLinks
              locale={locale}
              versus={[
                "venice",
                "nanoGpt",
                "openRouter",
                "uncensoredAi",
                "freedomGpt",
              ]}
            />
          </Div>
        </ArticleSection>

        <ArticleSection id="faq" title={t("faq.title")}>
          <JsonLd id="faq-structured-data" data={buildFaqStructuredData(faq)} />
          {faq.map(({ key, question, answer }) => (
            <Div key={key} className="flex flex-col gap-2">
              <ArticleH3>{question}</ArticleH3>
              <ArticleP>{answer}</ArticleP>
            </Div>
          ))}
          <Div className="flex flex-col">
            <CardLink
              href={`/${locale}/${API_DOCS_PATH}`}
              label={t("faq.docsLink")}
            />
            <CardLink
              href={`/${locale}/story/abliterated-ai-chat`}
              label={t("faq.directoryLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/ai-chat-no-sign-up`}
              label={t("faq.noSignUpLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/uncensored-ai-image-generator`}
              label={t("faq.imageLink")}
            />
            <CardLink
              href={`/${locale}/story/uncensored-ai-faq`}
              label={t("faq.faqLink")}
            />
          </Div>
        </ArticleSection>

        <ArticleEnd
          post={{ slug: SLUG, locale }}
          back={back}
          title={t("cta.title")}
          subtitle={t("cta.subtitle", stats)}
          actions={
            <>
              <Cta
                href={example?.chatHref ?? `/${locale}/threads/incognito/new`}
                label={t("cta.chat")}
                icon={MessageSquare}
              />
              <Cta
                href={`/${locale}/${API_DOCS_PATH}`}
                label={t("cta.docs")}
                icon={BookOpen}
                variant="secondary"
              />
            </>
          }
        />
      </ArticleBody>
    </Div>
  );
}

export default async function UncensoredLlmApiPostPage({
  params,
}: Props): Promise<JSX.Element> {
  const data = await tanstackLoader({ params });
  return <TanstackPage {...data} />;
}
