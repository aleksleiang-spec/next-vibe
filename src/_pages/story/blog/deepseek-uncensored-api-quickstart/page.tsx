/**
 * Blog post: DeepSeek uncensored API quickstart. One working request against
 * the uncensored DeepSeek builds: unlock, 18+ step, key, exact model id, the
 * billing rules and the errors people hit first.
 * /[locale]/story/blog/deepseek-uncensored-api-quickstart
 *
 * Model ids, context, tool support and prices come from the registry via
 * loadModelRowsByIds (API-callable rows only). Base URL, unlock price, key
 * prefix and output cap come from the API config. External facts (DeepSeek's
 * own API, the build's model card) are dated in SOURCES.
 */

import type { Metadata } from "next";
import { ChatModelId } from "next-vibe/agent/ai-stream/models";
import { coreClientEnv as envClient } from "next-vibe/core/env-client";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { metadataGenerator } from "next-vibe/core/i18n/core/metadata";
import { Div } from "next-vibe/ui/components/div";
import { AlertTriangle } from "next-vibe/ui/components/icons/AlertTriangle";
import { BookOpen } from "next-vibe/ui/components/icons/BookOpen";
import { Key } from "next-vibe/ui/components/icons/Key";
import { MessageSquare } from "next-vibe/ui/components/icons/MessageSquare";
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
import type { JSX } from "react";

import { buildFaqStructuredData } from "@/_pages/_components/faq-structured-data";
import { API_UNLOCK_PATH, getApiAccessPrices } from "@/api-keys/access";
import {
  API_KEY_ENV,
  API_KEY_PLACEHOLDER,
  buildPublicApiBaseUrl,
  toAnthropicBaseUrl,
} from "@/api-keys/coding-tools";
import {
  API_DOCS_PATH,
  API_KEY_PREFIX,
  API_KEYS_PAGE_PATH,
} from "@/api-keys/constants";
import { configScopedTranslation } from "@/env/i18n";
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
  InlineCode,
} from "../../_shared/article";
import { ArticleCode } from "../../_shared/article-code";
import {
  Callout,
  CardLink,
  Cta,
  Step,
  StepList,
} from "../../_shared/marketing";
import {
  formatCompareDate,
  LINK_CLASS,
} from "../../compare/_shared/compare-data";
import { requireBlogPostLocale } from "../post-locale";
import { blogPostSeoLocales } from "../posts-meta";
import type { RelatedModelLink } from "../related-models-data";
import {
  pickRow,
  UncensoredModelTable,
  type UncensoredRow,
} from "../uncensored-rows";
import { loadModelRowsByIds } from "../uncensored-rows-data";
import { scopedTranslation } from "./i18n";

export const revalidate = 3600;

const SLUG = "deepseek-uncensored-api-quickstart";

/** Shell file the key snippet is shown as. */
const ENV_FILENAME = ".env";

/** Day every external source below was read. */
const SOURCES_CHECKED = "2026-12-03";

interface Props {
  params: Promise<{ locale: CountryLanguage }>;
}

/** Uncensored DeepSeek builds, default first. */
const BUILD_IDS: readonly ChatModelId[] = [
  ChatModelId.VENICE_DEEPSEEK_V4_1_FLASH_UNCENSORED,
  ChatModelId.DEEPSEEK_V4_1_FLASH_CSF,
];

/** Stock DeepSeek on the same API, for the "wrong model" mistake. */
const STOCK_ID = ChatModelId.DEEPSEEK_V4_1_FLASH;

const MISTAKE_KEYS: readonly (
  | "modelName"
  | "baseUrl"
  | "auth"
  | "paid"
  | "consent"
  | "credits"
  | "history"
  | "cutoff"
  | "stock"
)[] = [
  "modelName",
  "baseUrl",
  "auth",
  "paid",
  "consent",
  "credits",
  "history",
  "cutoff",
  "stock",
];

const FAQ_KEYS: readonly (
  | "official"
  | "id"
  | "free"
  | "anthropic"
  | "which"
  | "refuse"
)[] = ["official", "id", "free", "anthropic", "which", "refuse"];

const SOURCES: readonly {
  key: "deepseekPricing" | "openaiSdk" | "csfCard" | "veniceModels";
  url: string;
}[] = [
  {
    key: "deepseekPricing",
    url: "https://api-docs.deepseek.com/quick_start/pricing",
  },
  { key: "openaiSdk", url: "https://github.com/openai/openai-python" },
  {
    key: "csfCard",
    url: "https://huggingface.co/jcartu/DeepSeek-V4.1-Flash-1017-abliterated-lossless-CSF",
  },
  { key: "veniceModels", url: "https://docs.venice.ai/models/text" },
];

export interface DeepseekApiQuickstartPageData {
  locale: CountryLanguage;
  baseUrl: string;
  subPrice: string;
  rows: UncensoredRow[];
  stockId: string;
  relatedModels: RelatedModelLink[];
}

export async function tanstackLoader({
  params,
}: Props): Promise<DeepseekApiQuickstartPageData> {
  const locale = requireBlogPostLocale(SLUG, (await params).locale);
  const { loadRelatedModels } = await import("../related-models-data");
  const [rows, relatedModels] = await Promise.all([
    loadModelRowsByIds([...BUILD_IDS, STOCK_ID], locale),
    loadRelatedModels(SLUG),
  ]);
  return {
    locale,
    baseUrl: buildPublicApiBaseUrl(envClient.NEXT_PUBLIC_APP_URL, locale),
    subPrice: getApiAccessPrices(locale).subPrice,
    rows,
    stockId: pickRow(rows, [STOCK_ID])?.id ?? STOCK_ID,
    relatedModels,
  };
}

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const locale = requireBlogPostLocale(SLUG, (await params).locale);
  const { t } = scopedTranslation.scopedT(locale);
  const { t: configT } = configScopedTranslation.scopedT(locale);
  const appName = configT("appName");
  return metadataGenerator(locale, {
    path: `story/blog/${SLUG}`,
    seoLocales: blogPostSeoLocales(SLUG),
    title: t("meta.title", { appName }),
    category: t("meta.category"),
    description: t("meta.description", { appName }),
    imageAlt: t("meta.imageAlt", { appName }),
    keywords: [t("meta.keywords", { appName })],
  });
};

function curlSample(baseUrl: string, model: string, prompt: string): string {
  return `curl ${baseUrl}/chat/completions \\
  -H "Authorization: Bearer $${API_KEY_ENV}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "${model}",
    "max_tokens": 800,
    "messages": [
      { "role": "user", "content": ${JSON.stringify(prompt)} }
    ]
  }'`;
}

function pythonSample(baseUrl: string, model: string, prompt: string): string {
  return `import os
from openai import OpenAI

client = OpenAI(
    base_url="${baseUrl}",
    api_key=os.environ["${API_KEY_ENV}"],
)

reply = client.chat.completions.create(
    model="${model}",
    max_tokens=800,
    messages=[{"role": "user", "content": ${JSON.stringify(prompt)}}],
)
print(reply.choices[0].message.content)
print(reply.usage)`;
}

function envSample(): string {
  return `export ${API_KEY_ENV}="${API_KEY_PLACEHOLDER}"`;
}

function modelsSample(baseUrl: string): string {
  return `curl ${baseUrl}/models \\
  -H "Authorization: Bearer $${API_KEY_ENV}"`;
}

function sourceHost(url: string): string {
  return new URL(url).hostname.replace(/^www\./, "");
}

export function TanstackPage({
  locale,
  baseUrl,
  subPrice,
  rows,
  stockId,
  relatedModels,
}: DeepseekApiQuickstartPageData): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const { t: configT } = configScopedTranslation.scopedT(locale);
  const appName = configT("appName");
  const back = { href: `/${locale}/story/blog`, label: t("hero.backToBlog") };
  const builds = rows.filter(
    (row) => row.apiCallable && BUILD_IDS.some((id) => id === row.id),
  );
  const first = builds[0];
  const csf = pickRow(builds, [ChatModelId.DEEPSEEK_V4_1_FLASH_CSF]);
  const venice = pickRow(builds, [
    ChatModelId.VENICE_DEEPSEEK_V4_1_FLASH_UNCENSORED,
  ]);
  const stats = {
    appName,
    count: builds.length,
    subPrice,
    modelId: first?.id ?? "",
    modelName: first?.name ?? "",
    stockId,
    maxTokens: V1_MAX_OUTPUT_TOKENS,
    keyPrefix: API_KEY_PREFIX,
    envName: API_KEY_ENV,
    baseUrl,
    anthropicBaseUrl: toAnthropicBaseUrl(baseUrl),
    date: formatCompareDate(SOURCES_CHECKED, locale),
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
        title={t("hero.title")}
        subtitle={t("hero.subtitle", stats)}
      />

      <ArticleBody>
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
          id="setup"
          title={t("setup.title")}
          intro={t("setup.intro")}
        >
          <StepList>
            <Step
              number={1}
              title={t("setup.unlockTitle")}
              description={t("setup.unlock", stats)}
            />
            <Step
              number={2}
              title={t("setup.consentTitle")}
              description={t("setup.consent")}
            >
              <CardLink
                href={`/${locale}/${API_KEYS_PAGE_PATH}`}
                label={t("setup.keysLink")}
              />
            </Step>
            <Step
              number={3}
              title={t("setup.keyTitle")}
              description={t("setup.key", stats)}
            >
              <ArticleCode
                code={envSample()}
                language="bash"
                filename={ENV_FILENAME}
              />
            </Step>
          </StepList>
        </ArticleSection>

        {builds.length > 0 && (
          <ArticleSection
            id="model-ids"
            title={t("ids.title", stats)}
            intro={t("ids.intro")}
          >
            <UncensoredModelTable
              rows={builds}
              columns={["apiId", "context", "tools", "price"]}
              locale={locale}
              labels={{
                model: t("ids.colModel"),
                apiId: t("ids.colId"),
                context: t("ids.colContext"),
                tools: t("ids.colTools"),
                price: t("ids.colPrice"),
                yes: t("ids.yes"),
                no: t("ids.no"),
              }}
            />
            <ArticleP>{t("ids.footnote", stats)}</ArticleP>
          </ArticleSection>
        )}

        {first !== undefined && (
          <ArticleSection
            id="request"
            title={t("code.title")}
            intro={t("code.intro", stats)}
          >
            <Div className="flex min-w-0 flex-col gap-2">
              <Span className="text-sm font-semibold text-foreground">
                {t("code.curl")}
              </Span>
              <ArticleCode
                code={curlSample(baseUrl, first.id, prompt)}
                language="bash"
                filename="deepseek-uncensored.sh"
              />
            </Div>
            <Div className="flex min-w-0 flex-col gap-2">
              <Span className="text-sm font-semibold text-foreground">
                {t("code.python")}
              </Span>
              <ArticleCode
                code={pythonSample(baseUrl, first.id, prompt)}
                language="python"
                filename="deepseek_uncensored.py"
              />
            </Div>
            <ArticleP>{t("code.illustrative")}</ArticleP>
            <ArticleP>{t("code.anthropic", stats)}</ArticleP>
            <Div className="flex min-w-0 flex-col gap-2">
              <Span className="text-sm font-semibold text-foreground">
                {t("code.list")}
              </Span>
              <ArticleCode
                code={modelsSample(baseUrl)}
                language="bash"
                filename="models.sh"
              />
            </Div>
          </ArticleSection>
        )}

        {builds.length > 0 && (
          <ArticleSection
            id="which"
            title={t("which.title")}
            intro={t("which.intro")}
          >
            {venice !== undefined && (
              <Div className="flex flex-col gap-2">
                <ArticleH3>{venice.name}</ArticleH3>
                <ArticleP>
                  {t("which.venice", {
                    id: venice.id,
                    price: venice.messagePrice,
                  })}
                </ArticleP>
              </Div>
            )}
            {csf !== undefined && (
              <Div className="flex flex-col gap-2">
                <ArticleH3>{csf.name}</ArticleH3>
                <ArticleP>
                  {t("which.csf", { id: csf.id, price: csf.messagePrice })}
                </ArticleP>
              </Div>
            )}
            <ArticleList
              items={[
                t("which.ruleDefault"),
                t("which.ruleText"),
                t("which.ruleTest"),
              ]}
            />
          </ArticleSection>
        )}

        <ArticleSection
          id="billing"
          title={t("billing.title")}
          intro={t("billing.intro")}
        >
          <ArticleList
            items={[
              t("billing.tokens"),
              <Span key="usage">
                {t("billing.usage")}{" "}
                <InlineCode>usage.credits_charged</InlineCode>
              </Span>,
              t("billing.cap"),
              t("billing.free", stats),
              t("billing.output", stats),
            ]}
          />
        </ArticleSection>

        <ArticleSection
          id="mistakes"
          title={t("mistakes.title")}
          intro={t("mistakes.intro")}
        >
          <ArticleScroll>
            <Div className="overflow-hidden rounded-xl border border-border bg-card">
              <Table className="min-w-[40rem]">
                <TableHeader>
                  <TableRow className="bg-muted/50 hover:bg-muted/50">
                    {(["colSymptom", "colCause", "colFix"] as const).map(
                      (col) => (
                        <TableHead
                          key={col}
                          className="text-xs font-semibold uppercase tracking-wide"
                        >
                          {t(`mistakes.${col}`)}
                        </TableHead>
                      ),
                    )}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {MISTAKE_KEYS.map((key) => (
                    <TableRow key={key}>
                      <TableCell className="align-top font-mono text-xs text-foreground">
                        {t(`mistakes.${key}.symptom`, stats)}
                      </TableCell>
                      <TableCell className="align-top text-sm text-muted-foreground">
                        {t(`mistakes.${key}.cause`, stats)}
                      </TableCell>
                      <TableCell className="align-top text-sm text-foreground">
                        {t(`mistakes.${key}.fix`, stats)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Div>
          </ArticleScroll>
        </ArticleSection>

        <ArticleSection
          id="limits"
          title={t("limits.title")}
          intro={t("limits.intro")}
        >
          <ArticleList
            items={[
              t("limits.refusals"),
              t("limits.upstream"),
              t("limits.knowledge"),
              t("limits.consent"),
            ]}
          />
          <Callout icon={AlertTriangle} tone="neutral">
            {t("limits.callout")}
          </Callout>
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
              href={`/${locale}/story/blog/uncensored-llm-api`}
              label={t("faq.apiLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/deepseek-uncensored`}
              label={t("faq.deepseekLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/abliterated-vs-uncensored-models`}
              label={t("faq.abliteratedLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/unbottled-api-in-coding-tools`}
              label={t("faq.codingToolsLink")}
            />
          </Div>
        </ArticleSection>

        <ArticleSection
          id="sources"
          title={t("sources.title")}
          intro={t("sources.intro", stats)}
        >
          <ArticleList
            items={SOURCES.map(({ key, url }) => (
              <Span key={key}>
                {t(`sources.${key}`)}{" "}
                <ExternalLink
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className={LINK_CLASS}
                >
                  {sourceHost(url)}
                </ExternalLink>
              </Span>
            ))}
          />
          <ArticleP>{t("sources.own")}</ArticleP>
        </ArticleSection>

        <ArticleEnd
          post={{ slug: SLUG, locale }}
          relatedModels={relatedModels}
          back={back}
          title={t("cta.title")}
          subtitle={t("cta.subtitle", stats)}
          actions={
            <>
              <Cta
                href={first?.chatHref ?? `/${locale}/threads/incognito/new`}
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

export default async function DeepseekApiQuickstartPostPage({
  params,
}: Props): Promise<JSX.Element> {
  const data = await tanstackLoader({ params });
  return <TanstackPage {...data} />;
}
