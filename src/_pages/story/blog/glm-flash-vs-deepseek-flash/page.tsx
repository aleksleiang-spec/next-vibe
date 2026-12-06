/**
 * Blog post: GLM 5.3 Flash Uncensored vs DeepSeek V4.1 Flash Uncensored.
 * /[locale]/story/blog/glm-flash-vs-deepseek-flash
 *
 * The two cheap abliterated "Flash" models side by side: price per message
 * and per million tokens, context, inputs, tools and registry strengths, all
 * read live from the model registry. Base-model facts (Z.ai and DeepSeek
 * docs, the hosts' model pages) are cited in SOURCES, checked SOURCES_CHECKED.
 * The worked example is an illustrative prompt; no model output is quoted.
 */

import type { Metadata } from "next";
import {
  chatModelDefinitions,
  ChatModelId,
} from "next-vibe/agent/ai-stream/models";
import { getEnvAvailability } from "next-vibe/agent/env-availability";
import { coreClientEnv as envClient } from "next-vibe/core/env-client";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { metadataGenerator } from "next-vibe/core/i18n/core/metadata";
import { Div } from "next-vibe/ui/components/div";
import { Cpu } from "next-vibe/ui/components/icons/Cpu";
import { MessageSquare } from "next-vibe/ui/components/icons/MessageSquare";
import { Scale } from "next-vibe/ui/components/icons/Scale";
import { JsonLd } from "next-vibe/ui/components/json-ld";
import { ExternalLink } from "next-vibe/ui/components/link";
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
import {
  formatTokenCount,
  getModelFacts,
} from "@/_pages/models/_shared/model-facts";
import {
  formatMoney,
  formatNumber,
} from "@/_pages/models/_shared/model-format";
import {
  API_KEY_PLACEHOLDER,
  buildPublicApiBaseUrl,
} from "@/api-keys/coding-tools";
import { API_DOCS_PATH } from "@/api-keys/constants";
import { configScopedTranslation } from "@/env/i18n";

import {
  ArticleBody,
  ArticleEnd,
  ArticleH3,
  ArticleHeader,
  ArticleLead,
  ArticleList,
  ArticleP,
  ArticleQuote,
  ArticleScroll,
  ArticleSection,
} from "../../_shared/article";
import { ArticleCode } from "../../_shared/article-code";
import { Callout, CardLink, Cta } from "../../_shared/marketing";
import {
  formatCompareDate,
  LINK_CLASS,
} from "../../compare/_shared/compare-data";
import type { UsParams } from "../../compare/_shared/us-facts";
import { requireBlogPostLocale } from "../post-locale";
import { blogPostSeoLocales } from "../posts-meta";
import {
  type ComparePair,
  pickRow,
  type UncensoredRow,
} from "../uncensored-rows";
import { loadComparePairs, loadModelRowsByIds } from "../uncensored-rows-data";
import { scopedTranslation } from "./i18n";

export const revalidate = 3600;

const SLUG = "glm-flash-vs-deepseek-flash";

/** Day the external sources below were last read. */
const SOURCES_CHECKED = "2026-12-03";

const GLM_ID = ChatModelId.GLM_5_3_FLASH_UNCENSORED;
const DEEPSEEK_ID = ChatModelId.VENICE_DEEPSEEK_V4_1_FLASH_UNCENSORED;

const PAIRS: readonly (readonly [ChatModelId, ChatModelId])[] = [
  [GLM_ID, DEEPSEEK_ID],
  [ChatModelId.GLM_5_3_FLASH, GLM_ID],
  [ChatModelId.DEEPSEEK_V4_1_FLASH, DEEPSEEK_ID],
];

/** Rows of the side-by-side table: value cells come from live facts or copy. */
const TABLE_KEYS = [
  "base",
  "method",
  "params",
  "context",
  "inputs",
  "tools",
  "message",
  "tokens",
  "strengths",
] as const;

const DECIDE_KEYS = ["glm", "deepseek", "both"] as const;

const FAQ_KEYS = ["which", "cheaper", "images", "code", "api", "free"] as const;

const SOURCES = [
  { key: "zaiFlash", url: "https://docs.z.ai/guides/llm/glm-5.3-flash" },
  {
    key: "veniceGlm",
    url: "https://docs.venice.ai/models/glm-5-3-flash-uncensored",
  },
  {
    key: "nanoGlm",
    url: "https://nano-gpt.com/models/text/z-ai/glm-5.3-flash-uncensored",
  },
  {
    key: "deepseekDocs",
    url: "https://api-docs.deepseek.com/quick_start/pricing",
  },
  { key: "veniceModels", url: "https://docs.venice.ai/models/text" },
] as const;

interface Props {
  params: Promise<{ locale: CountryLanguage }>;
}

/** Per-million-token prices, formatted, markup included. */
interface TokenPrices {
  input: string;
  output: string;
}

export interface GlmVsDeepseekPageData {
  locale: CountryLanguage;
  us: UsParams;
  rows: UncensoredRow[];
  pairs: ComparePair[];
  tokens: Partial<Record<ChatModelId, TokenPrices>>;
  baseUrl: string;
}

async function loadTokenPrices(
  ids: readonly ChatModelId[],
  locale: CountryLanguage,
): Promise<Partial<Record<ChatModelId, TokenPrices>>> {
  const availability = await getEnvAvailability();
  const out: Partial<Record<ChatModelId, TokenPrices>> = {};
  for (const id of ids) {
    const price = getModelFacts(id, availability)?.tokenPrice;
    if (price !== null && price !== undefined) {
      out[id] = {
        input: formatMoney(price.inputCredits, locale),
        output: formatMoney(price.outputCredits, locale),
      };
    }
  }
  return out;
}

export async function tanstackLoader({
  params,
}: Props): Promise<GlmVsDeepseekPageData> {
  const locale = requireBlogPostLocale(SLUG, (await params).locale);
  const { loadUsFacts, usParams } =
    await import("../../compare/_shared/us-facts");
  const [facts, rows, pairs, tokens] = await Promise.all([
    loadUsFacts(locale),
    loadModelRowsByIds([GLM_ID, DEEPSEEK_ID], locale),
    loadComparePairs(PAIRS),
    loadTokenPrices([GLM_ID, DEEPSEEK_ID], locale),
  ]);
  return {
    locale,
    us: usParams(facts),
    rows,
    pairs,
    tokens,
    baseUrl: buildPublicApiBaseUrl(envClient.NEXT_PUBLIC_APP_URL, locale),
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

function pythonSample(
  baseUrl: string,
  models: readonly string[],
  prompt: string,
): string {
  return `from openai import OpenAI

client = OpenAI(
    base_url="${baseUrl}",
    api_key="${API_KEY_PLACEHOLDER}",
)

for model in ${JSON.stringify(models)}:
    reply = client.chat.completions.create(
        model=model,
        messages=[{"role": "user", "content": ${JSON.stringify(prompt)}}],
    )
    print(model, reply.usage)
    print(reply.choices[0].message.content)`;
}

function sourceHost(url: string): string {
  return new URL(url).hostname.replace(/^www\./, "");
}

export function TanstackPage({
  locale,
  us,
  rows,
  pairs,
  tokens,
  baseUrl,
}: GlmVsDeepseekPageData): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const back = { href: `/${locale}/story/blog`, label: t("hero.backToBlog") };
  const glm = pickRow(rows, [GLM_ID]);
  const deepseek = pickRow(rows, [DEEPSEEK_ID]);
  const glmName = glm?.name ?? chatModelDefinitions[GLM_ID].name;
  const deepseekName = deepseek?.name ?? chatModelDefinitions[DEEPSEEK_ID].name;
  const cheaper =
    glm !== undefined && deepseek !== undefined
      ? glm.creditsPerMessage <= deepseek.creditsPerMessage
        ? glm
        : deepseek
      : undefined;
  const pricier =
    cheaper === undefined ? undefined : cheaper === glm ? deepseek : glm;
  const stats = {
    ...us,
    glmName,
    deepseekName,
    glmId: glm?.id ?? GLM_ID,
    deepseekId: deepseek?.id ?? DEEPSEEK_ID,
    glmPrice: glm?.messagePrice ?? "",
    deepseekPrice: deepseek?.messagePrice ?? "",
    cheaperName: cheaper?.name ?? glmName,
    pricierName: pricier?.name ?? deepseekName,
    checked: formatCompareDate(SOURCES_CHECKED, locale),
    ownModel:
      us.ownModel ||
      chatModelDefinitions[ChatModelId.UNCENSORED_LM_V1_2].name.trim(),
  };
  const cell = (
    key: (typeof TABLE_KEYS)[number],
    id: ChatModelId,
    row: UncensoredRow | undefined,
    side: "glm" | "deepseek",
  ): string => {
    switch (key) {
      case "context":
        return row === undefined
          ? t("table.unknown")
          : t("table.contextValue", {
              tokens: formatTokenCount(row.contextWindow),
              pages: formatNumber(row.contextPages, locale),
            });
      case "tools":
        return row === undefined
          ? t("table.unknown")
          : row.supportsTools
            ? t("table.yes")
            : t("table.no");
      case "message":
        return row?.messagePrice ?? t("table.unknown");
      case "tokens": {
        const price = tokens[id];
        return price === undefined
          ? t("table.unknown")
          : t("table.tokensValue", {
              input: price.input,
              output: price.output,
            });
      }
      case "strengths":
        return row?.strengthText ?? t("table.unknown");
      case "base":
      case "method":
      case "params":
      case "inputs":
        return t(`table.rows.${key}.${side}`, stats);
    }
  };
  const faq = FAQ_KEYS.map((key) => ({
    key,
    question: t(`faq.${key}.q`, stats),
    answer: t(`faq.${key}.a`, stats),
  }));
  const examplePrompt = t("example.prompt");
  const apiModels = [glm, deepseek]
    .filter((row): row is UncensoredRow => row?.apiCallable === true)
    .map((row) => row.id);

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
        </Div>

        <ArticleSection id="answer" title={t("answer.title")}>
          <ArticleList
            items={[
              t("answer.glm", stats),
              t("answer.deepseek", stats),
              t("answer.price", stats),
            ]}
          />
        </ArticleSection>

        <ArticleSection
          id="table"
          title={t("table.title")}
          intro={t("table.intro")}
        >
          <ArticleScroll>
            <Div className="overflow-hidden rounded-xl border border-border bg-card">
              <Table className="min-w-[40rem]">
                <TableHeader>
                  <TableRow className="bg-muted/50 hover:bg-muted/50">
                    <TableHead className="text-xs font-semibold uppercase tracking-wide">
                      {t("table.colTopic")}
                    </TableHead>
                    <TableHead className="text-xs font-semibold uppercase tracking-wide">
                      {glmName}
                    </TableHead>
                    <TableHead className="text-xs font-semibold uppercase tracking-wide">
                      {deepseekName}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {TABLE_KEYS.map((key) => (
                    <TableRow key={key} data-row={key}>
                      <TableCell className="align-top text-sm font-semibold text-foreground">
                        {t(`table.rows.${key}.label`)}
                      </TableCell>
                      <TableCell className="align-top text-sm text-muted-foreground">
                        {cell(key, GLM_ID, glm, "glm")}
                      </TableCell>
                      <TableCell className="align-top text-sm text-muted-foreground">
                        {cell(key, DEEPSEEK_ID, deepseek, "deepseek")}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Div>
          </ArticleScroll>
          <ArticleP>{t("table.footnote")}</ArticleP>
        </ArticleSection>

        <ArticleSection
          id="decide"
          title={t("decide.title")}
          intro={t("decide.intro")}
        >
          {DECIDE_KEYS.map((key) => (
            <Div key={key} className="flex flex-col gap-2">
              <ArticleH3>{t(`decide.${key}.title`, stats)}</ArticleH3>
              <ArticleList
                items={[
                  t(`decide.${key}.one`, stats),
                  t(`decide.${key}.two`, stats),
                  t(`decide.${key}.three`, stats),
                ]}
              />
            </Div>
          ))}
          <Callout icon={Cpu} tone="neutral">
            {t("decide.callout")}
          </Callout>
        </ArticleSection>

        <ArticleSection
          id="example"
          title={t("example.title")}
          intro={t("example.intro")}
        >
          <ArticleQuote cite={t("example.inputLabel")}>
            {examplePrompt}
          </ArticleQuote>
          <ArticleList
            ordered
            items={[
              t("example.stepOne", stats),
              t("example.stepTwo", stats),
              t("example.stepThree"),
            ]}
          />
          <Div className="flex flex-col">
            {glm !== undefined && (
              <CardLink
                href={glm.chatHref}
                label={t("example.chatLink", { model: glm.name })}
              />
            )}
            {deepseek !== undefined && (
              <CardLink
                href={deepseek.chatHref}
                label={t("example.chatLink", { model: deepseek.name })}
              />
            )}
          </Div>
          {apiModels.length > 0 && (
            <>
              <ArticleH3>{t("example.apiTitle")}</ArticleH3>
              <ArticleP>{t("example.apiIntro")}</ArticleP>
              <ArticleCode
                code={pythonSample(baseUrl, apiModels, examplePrompt)}
                language="python"
                filename="flash_vs_flash.py"
              />
              <CardLink
                href={`/${locale}/${API_DOCS_PATH}`}
                label={t("example.docsLink")}
              />
            </>
          )}
        </ArticleSection>

        <ArticleSection
          id="limits"
          title={t("limits.title")}
          intro={t("limits.intro")}
        >
          <ArticleList
            items={[
              t("limits.routes"),
              t("limits.builds"),
              t("limits.worldview", stats),
              t("limits.facts"),
            ]}
          />
        </ArticleSection>

        <ArticleSection
          id="price"
          title={t("price.title")}
          intro={t("price.intro", stats)}
        >
          <ArticleList
            items={[
              t("price.guest", stats),
              t("price.free", stats),
              t("price.plans", stats),
              t("price.consent"),
            ]}
          />
          <Div className="flex flex-col">
            <CardLink
              href={`/${locale}/subscription/overview`}
              label={t("price.pricingLink")}
            />
            {glm !== undefined && (
              <CardLink
                href={`/${locale}/models/${glm.slug}`}
                label={t("price.modelLink", { model: glm.name })}
              />
            )}
            {deepseek !== undefined && (
              <CardLink
                href={`/${locale}/models/${deepseek.slug}`}
                label={t("price.modelLink", { model: deepseek.name })}
              />
            )}
            {pairs.map((pair) => (
              <CardLink
                key={pair.path}
                href={`/${locale}${pair.path}`}
                label={t("price.compareLink", {
                  a: pair.a.name,
                  b: pair.b.name,
                })}
              />
            ))}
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
              href={`/${locale}/story/blog/glm-uncensored-model-guide`}
              label={t("faq.glmLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/deepseek-uncensored`}
              label={t("faq.deepseekLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/deepseek-uncensored-api-quickstart`}
              label={t("faq.quickstartLink")}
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
          back={back}
          title={t("cta.title")}
          subtitle={t("cta.subtitle", stats)}
          actions={
            <>
              <Cta
                href={cheaper?.chatHref ?? `/${locale}/threads/incognito/new`}
                label={t("cta.start", stats)}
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

export default async function GlmFlashVsDeepseekFlashPage({
  params,
}: Props): Promise<JSX.Element> {
  const data = await tanstackLoader({ params });
  return <TanstackPage {...data} />;
}
