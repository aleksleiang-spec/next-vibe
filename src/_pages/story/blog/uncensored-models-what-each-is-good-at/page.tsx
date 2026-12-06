/**
 * Blog post: the uncensored models, model by model.
 * /[locale]/story/blog/uncensored-models-what-each-is-good-at
 *
 * Names and slugs come from the model registry so the post stays in sync.
 * Live content-level counts come from env availability, same as the model
 * refresh post. Neutral, factual framing: diverse options are the point.
 */

import type { Metadata } from "next";
import {
  chatModelDefinitions,
  ChatModelId,
} from "next-vibe/agent/ai-stream/models";
import { getEnvAvailability } from "next-vibe/agent/env-availability";
import {
  getCurrentChatModelCountsByContentLevel,
  type ModelCountsByContentLevel,
} from "next-vibe/agent/models/all-models";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { metadataGenerator } from "next-vibe/core/i18n/core/metadata";
import { Div } from "next-vibe/ui/components/div";
import { ArrowRight } from "next-vibe/ui/components/icons/ArrowRight";
import { MessageSquare } from "next-vibe/ui/components/icons/MessageSquare";
import { Scale } from "next-vibe/ui/components/icons/Scale";
import { Star } from "next-vibe/ui/components/icons/Star";
import { JsonLd } from "next-vibe/ui/components/json-ld";
import { Link } from "next-vibe/ui/components/link";
import { Span } from "next-vibe/ui/components/span";
import { P } from "next-vibe/ui/components/typography";
import type { JSX } from "react";

import { buildFaqStructuredData } from "@/_pages/_components/faq-structured-data";
import { UNCENSORED_USE_CASE_PAIRS } from "@/_pages/models/_shared/editorial-comparison-pairs";
import { toModelSlug } from "@/_pages/models/_shared/model-facts";
import { isAvailableComparison } from "@/_pages/models/_shared/model-facts";
import { compareHref } from "@/_pages/models/_shared/model-format";
import { configScopedTranslation } from "@/env/i18n";

import {
  ArticleBody,
  ArticleEnd,
  ArticleH3,
  ArticleHeader,
  ArticleLead,
  ArticleP,
  ArticleSection,
} from "../../_shared/article";
import { Callout, CardLink, Cta } from "../../_shared/marketing";
import { CompareInlineLinks } from "../../compare/_shared/compare-ui";
import type { UsParams } from "../../compare/_shared/us-facts";
import { scopedTranslation } from "./i18n";

export const revalidate = 3600;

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
  const availability = await getEnvAvailability();
  const uncensoredCount = getCurrentChatModelCountsByContentLevel(
    false,
    availability,
  ).uncensored;
  return metadataGenerator(locale, {
    path: "story/blog/uncensored-models-what-each-is-good-at",
    title: t("meta.title", { appName }),
    category: t("meta.category"),
    description: t("meta.description", { appName, uncensoredCount }),
    imageAlt: t("meta.imageAlt", { appName }),
    keywords: [t("meta.keywords", { appName })],
  });
};

/** Which i18n block carries each model's good/bad copy. */
type CardKey =
  | "uncensoredLm"
  | "freedomgpt"
  | "arya"
  | "venice"
  | "veniceRoleplay"
  | "gemma"
  | "qwen"
  | "deepseekFlash"
  | "mimo"
  | "glm53"
  | "glm53Flash";

/** Card id -> registry model it describes. Names/slugs read from the registry. */
const CARD_MODEL: Record<CardKey, ChatModelId> = {
  uncensoredLm: ChatModelId.UNCENSORED_LM_V1_2,
  freedomgpt: ChatModelId.FREEDOMGPT_LIBERTY,
  arya: ChatModelId.GAB_AI_ARYA,
  venice: ChatModelId.VENICE_UNCENSORED,
  veniceRoleplay: ChatModelId.VENICE_UNCENSORED_ROLEPLAY,
  gemma: ChatModelId.GEMMA_4_UNCENSORED,
  qwen: ChatModelId.QWEN_3_6_PLUS_UNCENSORED,
  deepseekFlash: ChatModelId.VENICE_DEEPSEEK_V4_1_FLASH_UNCENSORED,
  mimo: ChatModelId.MIMO_V2_6_FLASH_ABLITERATED,
  glm53: ChatModelId.GLM_5_3_UNCENSORED,
  glm53Flash: ChatModelId.GLM_5_3_FLASH_UNCENSORED,
};

/** Models that have no live public page (hidden/404) get no deep link. */
const LINKED_CARDS: ReadonlySet<CardKey> = new Set<CardKey>([
  "uncensoredLm",
  "venice",
  "veniceRoleplay",
  "gemma",
  "qwen",
  "deepseekFlash",
  "mimo",
  "glm53",
  "glm53Flash",
]);

type GroupKey =
  | "builtUncensored"
  | "creative"
  | "viewpoint"
  | "reasoning"
  | "fast";

/**
 * Use-case sections. `topPick` renders a highlighted lead recommendation
 * (with a compare link against the strongest alternative) above the
 * alternative cards. UncensoredLM leads dark roleplay/fiction and
 * politics/viewpoints: it is the one with its own worldview (trained on
 * books and documents banned from the mainstream internet), the rest only had refusals removed and keep their base worldview.
 */
/** Sections that lead with a top pick (they carry a `topPickReason`). */
type TopPickGroupKey = "creative" | "viewpoint";

interface TopPickSpec {
  group: TopPickGroupKey;
  card: CardKey;
  compareWith: CardKey;
}

const GROUPS: readonly {
  key: GroupKey;
  topPick?: TopPickSpec;
  cards: readonly CardKey[];
}[] = [
  { key: "builtUncensored", cards: ["uncensoredLm"] },
  {
    key: "creative",
    topPick: {
      group: "creative",
      card: "uncensoredLm",
      compareWith: "veniceRoleplay",
    },
    cards: ["veniceRoleplay", "venice", "deepseekFlash"],
  },
  {
    key: "viewpoint",
    topPick: {
      group: "viewpoint",
      card: "uncensoredLm",
      compareWith: "venice",
    },
    cards: ["arya", "freedomgpt"],
  },
  { key: "reasoning", cards: ["glm53", "qwen"] },
  { key: "fast", cards: ["glm53Flash", "gemma", "mimo"] },
];

/** FAQ entries, rendered and mirrored into FAQPage JSON-LD. */
const FAQ_KEYS: readonly ("what" | "best" | "difference" | "free" | "api")[] = [
  "what",
  "best",
  "difference",
  "free",
  "api",
];

function modelName(id: ChatModelId): string {
  return chatModelDefinitions[id].name;
}

export interface UncensoredGuidePageData {
  locale: CountryLanguage;
  counts: ModelCountsByContentLevel;
  comparisons: typeof UNCENSORED_USE_CASE_PAIRS;
  us: UsParams;
}

export async function tanstackLoader({
  params,
}: Props): Promise<UncensoredGuidePageData> {
  const { locale } = await params;
  const { loadUsFacts, usParams } =
    await import("../../compare/_shared/us-facts");
  const [availability, facts] = await Promise.all([
    getEnvAvailability(),
    loadUsFacts(locale),
  ]);
  return {
    locale,
    us: usParams(facts),
    counts: getCurrentChatModelCountsByContentLevel(false, availability),
    comparisons: UNCENSORED_USE_CASE_PAIRS.filter((pair) =>
      isAvailableComparison(pair, availability),
    ),
  };
}

function ModelCard({
  cardKey,
  locale,
}: {
  cardKey: CardKey;
  locale: CountryLanguage;
}): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const id = CARD_MODEL[cardKey];
  const name = modelName(id);
  const linked = LINKED_CARDS.has(cardKey);

  return (
    <Div className="flex min-w-0 flex-col rounded-xl border border-border bg-card p-5 md:p-6">
      <Div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <Span className="text-base font-semibold tracking-tight text-foreground [overflow-wrap:anywhere]">
          {name}
        </Span>
        <Span className="text-xs font-medium text-muted-foreground">
          {t(`cards.${cardKey}.maker`)}
        </Span>
      </Div>
      <P className="mt-1 text-xs text-muted-foreground">
        {t(`cards.${cardKey}.basis`)}
      </P>
      <Div className="mt-4 flex flex-col gap-3">
        <Div className="grid grid-cols-[5.75rem_minmax(0,1fr)] gap-3">
          <Span className="text-xs font-semibold uppercase tracking-wide text-success">
            {t("cards.goodLabel")}
          </Span>
          <Span className="text-sm leading-relaxed text-foreground/90">
            {t(`cards.${cardKey}.good`)}
          </Span>
        </Div>
        <Div className="grid grid-cols-[5.75rem_minmax(0,1fr)] gap-3">
          <Span className="text-xs font-semibold uppercase tracking-wide text-warning">
            {t("cards.weakLabel")}
          </Span>
          <Span className="text-sm leading-relaxed text-muted-foreground">
            {t(`cards.${cardKey}.weak`)}
          </Span>
        </Div>
      </Div>
      {linked && (
        <Link
          href={`/${locale}/models/${toModelSlug(id)}`}
          className="group mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary hover:underline underline-offset-4"
        >
          {t("cards.pageLink", { model: name })}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </Div>
  );
}

/** Highlighted lead recommendation for a use-case section. */
function TopPick({
  pick,
  locale,
  comparisons,
}: {
  pick: TopPickSpec;
  comparisons: typeof UNCENSORED_USE_CASE_PAIRS;
  locale: CountryLanguage;
}): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const id = CARD_MODEL[pick.card];
  const name = modelName(id);
  const otherId = CARD_MODEL[pick.compareWith];

  return (
    <Div className="flex min-w-0 flex-col rounded-xl border border-primary/30 bg-primary/5 p-5 md:p-6">
      <Div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <Span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-primary">
          <Star className="h-3.5 w-3.5" />
          {t("cards.topPickLabel")}
        </Span>
        <Span className="text-base font-semibold tracking-tight text-foreground [overflow-wrap:anywhere]">
          {name}
        </Span>
      </Div>
      <P className="mt-3 text-sm leading-relaxed text-foreground/90 md:text-base">
        {t(`groups.${pick.group}.topPickReason`)}
      </P>
      <Div className="mt-3 flex flex-col gap-x-6 sm:flex-row sm:flex-wrap">
        <CardLink
          href={`/${locale}/models/${toModelSlug(id)}`}
          label={t("cards.pageLink", { model: name })}
        />
        {comparisons.some(([a, b]) => a === id && b === otherId) && (
          <CardLink
            href={compareHref(locale, id, otherId)}
            label={t("howToPick.compareLink", {
              a: name,
              b: modelName(otherId),
            })}
          />
        )}
      </Div>
    </Div>
  );
}

export function TanstackPage({
  locale,
  counts,
  comparisons,
  us,
}: UncensoredGuidePageData): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const back = { href: `/${locale}/story/blog`, label: t("hero.backToBlog") };
  const stats = {
    ...us,
    uncensoredCount: counts.uncensored,
    ownModel: modelName(CARD_MODEL.uncensoredLm),
    reasoningModel: modelName(CARD_MODEL.glm53),
    coderModel: modelName(CARD_MODEL.qwen),
    flashModel: modelName(CARD_MODEL.glm53Flash),
  };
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
        post={{ slug: "uncensored-models-what-each-is-good-at", locale }}
        title={t("hero.title")}
        subtitle={t("hero.subtitle")}
      />

      <ArticleBody>
        <Div className="flex flex-col gap-5">
          <ArticleLead>{t("intro.lead", stats)}</ArticleLead>
          <ArticleP>{t("intro.p2")}</ArticleP>
        </Div>

        <ArticleSection title={t("whatItMeans.title")}>
          <ArticleP>{t("whatItMeans.p1")}</ArticleP>
          <Callout icon={Scale} tone="neutral">
            {t("whatItMeans.callout")}
          </Callout>
          <ArticleP>{t("whatItMeans.p2")}</ArticleP>
        </ArticleSection>

        {GROUPS.map((group) => (
          <ArticleSection
            key={group.key}
            title={t(`groups.${group.key}.title`)}
            intro={t(`groups.${group.key}.intro`)}
          >
            {group.topPick !== undefined && (
              <TopPick
                pick={group.topPick}
                locale={locale}
                comparisons={comparisons}
              />
            )}
            {group.topPick !== undefined && (
              <Span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {t("cards.alternativesLabel")}
              </Span>
            )}
            <Div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {group.cards.map((cardKey) => (
                <ModelCard key={cardKey} cardKey={cardKey} locale={locale} />
              ))}
            </Div>
          </ArticleSection>
        ))}

        <ArticleSection title={t("why.title")} intro={t("why.intro")}>
          <ArticleP>{t("why.p1")}</ArticleP>
          <ArticleP>{t("why.p2")}</ArticleP>
          <Callout icon={Scale} tone="primary">
            {t("why.callout")}
          </Callout>
        </ArticleSection>

        <ArticleSection title={t("howToPick.title")}>
          <ArticleP>{t("howToPick.p1")}</ArticleP>
          <ArticleP>{t("howToPick.p2")}</ArticleP>
          <Div className="flex flex-col">
            {comparisons.map(([a, b]) => (
              <CardLink
                key={`${a}-${b}`}
                href={compareHref(locale, a, b)}
                label={t("howToPick.compareLink", {
                  a: modelName(a),
                  b: modelName(b),
                })}
              />
            ))}
            <CompareInlineLinks
              locale={locale}
              versus={["venice", "nanoGpt", "uncensoredAi"]}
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
              href={`/${locale}/story/blog/abliterated-vs-uncensored-models`}
              label={t("faq.explainerLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/uncensored-llm-api`}
              label={t("faq.apiLink")}
            />
          </Div>
        </ArticleSection>

        <ArticleEnd
          post={{ slug: "uncensored-models-what-each-is-good-at", locale }}
          back={back}
          title={t("cta.title")}
          subtitle={t("cta.subtitle")}
          actions={
            <>
              <Cta
                href={`/${locale}/threads/incognito/new`}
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

export default async function UncensoredGuidePage({
  params,
}: Props): Promise<JSX.Element> {
  const data = await tanstackLoader({ params });
  return <TanstackPage {...data} />;
}
