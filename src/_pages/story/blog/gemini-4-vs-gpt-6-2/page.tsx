/**
 * Blog post: Gemini 4 vs GPT-6.2.
 * /[locale]/story/blog/gemini-4-vs-gpt-6-2
 *
 * Google's three Gemini 4 models (Hydrogen, Argon, Carbon) next to OpenAI's
 * GPT-6.2 Sol and Astra: inputs, context, price per million tokens and per
 * message, the long-prompt surcharge, and which one to pick for which job.
 * Every model value is read live from the registry (getModelFacts); the
 * upstream list prices behind them come from the OpenRouter model API cited
 * in SOURCES. When the mainstream models refuse, the post points to the
 * uncensored models with live rows too.
 */

import type { Metadata } from "next";
import {
  chatModelDefinitions,
  ChatModelId,
} from "next-vibe/agent/ai-stream/models";
import { getEnvAvailability } from "next-vibe/agent/env-availability";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { metadataGenerator } from "next-vibe/core/i18n/core/metadata";
import { Div } from "next-vibe/ui/components/div";
import { MessageSquare } from "next-vibe/ui/components/icons/MessageSquare";
import { Scale } from "next-vibe/ui/components/icons/Scale";
import { ShieldOff } from "next-vibe/ui/components/icons/ShieldOff";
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
import {
  formatTokenCount,
  getModelFacts,
} from "@/_pages/models/_shared/model-facts";
import { chatHref, formatMoney } from "@/_pages/models/_shared/model-format";
import { configScopedTranslation } from "@/env/i18n";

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
import { Callout, CardLink, Cta } from "../../_shared/marketing";
import {
  formatCompareDate,
  LINK_CLASS,
} from "../../compare/_shared/compare-data";
import type { UsParams } from "../../compare/_shared/us-facts";
import { requireBlogPostLocale } from "../post-locale";
import { blogPostSeoLocales } from "../posts-meta";
import type { ComparePair } from "../uncensored-rows";
import { loadComparePairs } from "../uncensored-rows-data";
import { scopedTranslation } from "./i18n";

export const revalidate = 3600;

const SLUG = "gemini-4-vs-gpt-6-2";

/** Day the upstream list prices were last read. */
const SOURCES_CHECKED = "2026-12-03";

const HYDROGEN = ChatModelId.GEMINI_4_HYDROGEN;
const ARGON = ChatModelId.GEMINI_4_ARGON;
const CARBON = ChatModelId.GEMINI_4_CARBON;
const SOL = ChatModelId.GPT_6_2_SOL;
const ASTRA = ChatModelId.GPT_6_2_ASTRA;
const KIMI_UNCENSORED = ChatModelId.KIMI_K3_1_PRO_UNCENSORED;
const GLM_UNCENSORED = ChatModelId.GLM_5_3_UNCENSORED;

/** Table order: Gemini 4 cheapest to strongest, then GPT-6.2. */
const MODEL_IDS: readonly ChatModelId[] = [HYDROGEN, ARGON, CARBON, SOL, ASTRA];

/** Uncensored models for prompts the mainstream ones refuse. */
const UNCENSORED_IDS: readonly ChatModelId[] = [
  KIMI_UNCENSORED,
  GLM_UNCENSORED,
];

const PAIRS: readonly (readonly [ChatModelId, ChatModelId])[] = [
  [HYDROGEN, SOL],
  [CARBON, ASTRA],
  [HYDROGEN, ARGON],
  [ARGON, CARBON],
];

const MODALITIES = ["text", "image", "video", "audio"] as const;
type ShownModality = (typeof MODALITIES)[number];

const JOB_KEYS = [
  "everyday",
  "media",
  "hardest",
  "longDocs",
  "budget",
  "refused",
] as const;

const FAQ_KEYS = [
  "better",
  "argonCarbon",
  "solAstra",
  "price",
  "video",
  "refuse",
] as const;

const SOURCES = [
  { key: "openrouter", url: "https://openrouter.ai/api/v1/models" },
  {
    key: "registry",
    url: "https://github.com/techfreaque/next-vibe/blob/main/src/vibe/agent/ai-stream/models-definitions.ts",
  },
] as const;

interface Props {
  params: Promise<{ locale: CountryLanguage }>;
}

/** One live model, flattened for the tables and copy. */
export interface FamilyRow {
  id: ChatModelId;
  slug: string;
  name: string;
  chatHref: string;
  inputs: ShownModality[];
  context: string;
  messagePrice: string;
  creditsPerMessage: number;
  inputPrice: string;
  outputPrice: string;
  /** Prompt length above which a higher token rate applies; null if none. */
  longPromptTokens: string | null;
  supportsTools: boolean;
}

export interface GeminiVsGptPageData {
  locale: CountryLanguage;
  us: UsParams;
  rows: FamilyRow[];
  uncensored: FamilyRow[];
  pairs: ComparePair[];
}

function isShownModality(value: string): value is ShownModality {
  return MODALITIES.some((modality) => modality === value);
}

async function loadFamilyRows(
  ids: readonly ChatModelId[],
  locale: CountryLanguage,
): Promise<FamilyRow[]> {
  const availability = await getEnvAvailability();
  return ids.flatMap((id): FamilyRow[] => {
    const facts = getModelFacts(id, availability);
    if (facts === null || facts.isLegacy || facts.tokenPrice === null) {
      return [];
    }
    const longTier = facts.pricingTiers.find(
      (tier) => "minPromptTokens" in tier,
    );
    return [
      {
        id,
        slug: facts.slug,
        name: facts.name.trim(),
        chatHref: chatHref(locale, facts),
        inputs: facts.inputs.filter(isShownModality),
        context: formatTokenCount(facts.contextWindow),
        messagePrice: formatMoney(facts.creditsPerMessage, locale),
        creditsPerMessage: facts.creditsPerMessage,
        inputPrice: formatMoney(facts.tokenPrice.inputCredits, locale),
        outputPrice: formatMoney(facts.tokenPrice.outputCredits, locale),
        longPromptTokens:
          longTier !== undefined && "minPromptTokens" in longTier
            ? formatTokenCount(longTier.minPromptTokens)
            : null,
        supportsTools: facts.supportsTools,
      },
    ];
  });
}

export async function tanstackLoader({
  params,
}: Props): Promise<GeminiVsGptPageData> {
  const locale = requireBlogPostLocale(SLUG, (await params).locale);
  const { loadUsFacts, usParams } =
    await import("../../compare/_shared/us-facts");
  const [facts, rows, uncensored, pairs] = await Promise.all([
    loadUsFacts(locale),
    loadFamilyRows(MODEL_IDS, locale),
    loadFamilyRows(UNCENSORED_IDS, locale),
    loadComparePairs(PAIRS),
  ]);
  return { locale, us: usParams(facts), rows, uncensored, pairs };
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

function sourceHost(url: string): string {
  return new URL(url).hostname.replace(/^www\./, "");
}

export function TanstackPage({
  locale,
  us,
  rows,
  uncensored,
  pairs,
}: GeminiVsGptPageData): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const back = { href: `/${locale}/story/blog`, label: t("hero.backToBlog") };
  const row = (id: ChatModelId): FamilyRow | undefined =>
    rows.find((candidate) => candidate.id === id) ??
    uncensored.find((candidate) => candidate.id === id);
  const name = (id: ChatModelId): string =>
    row(id)?.name ?? chatModelDefinitions[id].name;
  const price = (id: ChatModelId): string => row(id)?.messagePrice ?? "";
  const cheapest = rows.toSorted(
    (a, b) => a.creditsPerMessage - b.creditsPerMessage,
  )[0];
  const priciest = rows.toSorted(
    (a, b) => b.creditsPerMessage - a.creditsPerMessage,
  )[0];
  const solLong = row(SOL)?.longPromptTokens ?? null;
  const stats = {
    ...us,
    hydrogen: name(HYDROGEN),
    argon: name(ARGON),
    carbon: name(CARBON),
    sol: name(SOL),
    astra: name(ASTRA),
    kimi: name(KIMI_UNCENSORED),
    glm: name(GLM_UNCENSORED),
    hydrogenPrice: price(HYDROGEN),
    argonPrice: price(ARGON),
    carbonPrice: price(CARBON),
    solPrice: price(SOL),
    astraPrice: price(ASTRA),
    kimiPrice: price(KIMI_UNCENSORED),
    cheapestName: cheapest?.name ?? name(HYDROGEN),
    priciestName: priciest?.name ?? name(ASTRA),
    longPrompt: solLong ?? "",
    checked: formatCompareDate(SOURCES_CHECKED, locale),
  };
  const faq = FAQ_KEYS.map((key) => ({
    key,
    question: t(`faq.${key}.q`, stats),
    answer: t(`faq.${key}.a`, stats),
  }));
  const startHref =
    row(HYDROGEN)?.chatHref ?? `/${locale}/threads/incognito/new`;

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
              t("answer.cheap", stats),
              t("answer.media", stats),
              t("answer.hard", stats),
              t("answer.refuse", stats),
            ]}
          />
        </ArticleSection>

        {rows.length > 0 && (
          <ArticleSection
            id="models"
            title={t("models.title")}
            intro={t("models.intro", stats)}
          >
            <ArticleScroll>
              <Div className="overflow-hidden rounded-xl border border-border bg-card">
                <Table className="min-w-[44rem]">
                  <TableHeader>
                    <TableRow className="bg-muted/50 hover:bg-muted/50">
                      {(
                        [
                          "colModel",
                          "colInputs",
                          "colContext",
                          "colTokens",
                          "colMessage",
                        ] as const
                      ).map((col) => (
                        <TableHead
                          key={col}
                          className="text-xs font-semibold uppercase tracking-wide"
                        >
                          {t(`models.${col}`)}
                        </TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rows.map((entry) => (
                      <TableRow key={entry.id} data-model={entry.id}>
                        <TableCell className="align-top text-sm font-semibold">
                          <Link
                            href={`/${locale}/models/${entry.slug}`}
                            className={LINK_CLASS}
                          >
                            {entry.name}
                          </Link>
                        </TableCell>
                        <TableCell className="align-top text-sm text-muted-foreground">
                          {entry.inputs
                            .map((modality) => t(`models.modality.${modality}`))
                            .join(", ")}
                        </TableCell>
                        <TableCell className="align-top text-sm text-muted-foreground">
                          {entry.context}
                        </TableCell>
                        <TableCell className="align-top text-sm text-muted-foreground">
                          {t("models.tokensValue", {
                            input: entry.inputPrice,
                            output: entry.outputPrice,
                          })}
                        </TableCell>
                        <TableCell className="align-top text-sm text-foreground">
                          {entry.messagePrice}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Div>
            </ArticleScroll>
            <ArticleP>{t("models.footnote")}</ArticleP>
            {solLong !== null && (
              <Callout tone="neutral">{t("models.longPrompt", stats)}</Callout>
            )}
          </ArticleSection>
        )}

        <ArticleSection
          id="families"
          title={t("families.title")}
          intro={t("families.intro")}
        >
          <ArticleH3>{t("families.geminiTitle")}</ArticleH3>
          <ArticleList
            items={[
              t("families.hydrogen", stats),
              t("families.argon", stats),
              t("families.carbon", stats),
            ]}
          />
          <ArticleH3>{t("families.gptTitle")}</ArticleH3>
          <ArticleList
            items={[t("families.sol", stats), t("families.astra", stats)]}
          />
        </ArticleSection>

        <ArticleSection
          id="jobs"
          title={t("jobs.title")}
          intro={t("jobs.intro")}
        >
          <ArticleScroll>
            <Div className="overflow-hidden rounded-xl border border-border bg-card">
              <Table className="min-w-[36rem]">
                <TableHeader>
                  <TableRow className="bg-muted/50 hover:bg-muted/50">
                    {(["colJob", "colPick", "colWhy"] as const).map((col) => (
                      <TableHead
                        key={col}
                        className="text-xs font-semibold uppercase tracking-wide"
                      >
                        {t(`jobs.${col}`)}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {JOB_KEYS.map((key) => (
                    <TableRow key={key} data-row={key}>
                      <TableCell className="align-top text-sm font-semibold text-foreground">
                        {t(`jobs.rows.${key}.job`)}
                      </TableCell>
                      <TableCell className="align-top text-sm text-foreground">
                        {t(`jobs.rows.${key}.pick`, stats)}
                      </TableCell>
                      <TableCell className="align-top text-sm text-muted-foreground">
                        {t(`jobs.rows.${key}.why`, stats)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Div>
          </ArticleScroll>
        </ArticleSection>

        <ArticleSection
          id="refusals"
          title={t("refusals.title")}
          intro={t("refusals.intro")}
        >
          <ArticleP>{t("refusals.p1", stats)}</ArticleP>
          <ArticleP>{t("refusals.p2", stats)}</ArticleP>
          <Div className="flex flex-col">
            {uncensored.map((entry) => (
              <CardLink
                key={entry.id}
                href={entry.chatHref}
                label={t("refusals.chatLink", {
                  model: entry.name,
                  price: entry.messagePrice,
                })}
              />
            ))}
            <CardLink
              href={`/${locale}/story/refusal-index`}
              label={t("refusals.indexLink")}
            />
          </Div>
          <Callout icon={ShieldOff} tone="neutral">
            {t("refusals.callout")}
          </Callout>
        </ArticleSection>

        <ArticleSection
          id="price"
          title={t("price.title", stats)}
          intro={t("price.intro", stats)}
        >
          <ArticleList
            items={[
              t("price.guest", stats),
              t("price.free", stats),
              t("price.plans", stats),
              t("price.api"),
            ]}
          />
          <Div className="flex flex-col">
            <CardLink
              href={`/${locale}/subscription/overview`}
              label={t("price.pricingLink")}
            />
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
              href={`/${locale}/story/blog/chatgpt-alternative-without-filters`}
              label={t("faq.chatgptLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/claude-alternatives`}
              label={t("faq.claudeLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/best-uncensored-llm`}
              label={t("faq.bestLink")}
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
        </ArticleSection>

        <ArticleEnd
          post={{ slug: SLUG, locale }}
          back={back}
          title={t("cta.title")}
          subtitle={t("cta.subtitle", stats)}
          actions={
            <>
              <Cta
                href={startHref}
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

export default async function GeminiVsGptPage({
  params,
}: Props): Promise<JSX.Element> {
  const data = await tanstackLoader({ params });
  return <TanstackPage {...data} />;
}
