/**
 * Blog post: ask uncensored AI anything.
 * /[locale]/story/blog/ask-uncensored-ai
 *
 * Answers the "ask uncensored AI" query family: which uncensored model to
 * ask for which kind of question, how to phrase it, what one question costs
 * and how to check the answer. Model names, tiers, context and prices come
 * from the live registry (loadModelRowsByIds); free credits and plans from
 * us-facts. Example prompts are illustrative user inputs; no model output is
 * quoted.
 */

import type { Metadata } from "next";
import {
  chatModelDefinitions,
  ChatModelId,
} from "next-vibe/agent/ai-stream/models";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { metadataGenerator } from "next-vibe/core/i18n/core/metadata";
import { Div } from "next-vibe/ui/components/div";
import { Layers } from "next-vibe/ui/components/icons/Layers";
import { MessageSquare } from "next-vibe/ui/components/icons/MessageSquare";
import { ShieldOff } from "next-vibe/ui/components/icons/ShieldOff";
import { JsonLd } from "next-vibe/ui/components/json-ld";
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
import {
  Callout,
  CardLink,
  Cta,
  Step,
  StepList,
} from "../../_shared/marketing";
import type { UsParams } from "../../compare/_shared/us-facts";
import { requireBlogPostLocale } from "../post-locale";
import { blogPostSeoLocales } from "../posts-meta";
import {
  pickRow,
  UncensoredModelTable,
  type UncensoredRow,
} from "../uncensored-rows";
import { loadModelRowsByIds } from "../uncensored-rows-data";
import { scopedTranslation } from "./i18n";

export const revalidate = 3600;

const SLUG = "ask-uncensored-ai";

const FAST_ID = ChatModelId.GLM_5_3_FLASH_UNCENSORED;
const DEEP_ID = ChatModelId.VENICE_DEEPSEEK_V4_1_FLASH_UNCENSORED;
const SMART_ID = ChatModelId.KIMI_K3_1_PRO_UNCENSORED;
const OWN_ID = ChatModelId.UNCENSORED_LM_V1_2;
const ROLEPLAY_ID = ChatModelId.VENICE_UNCENSORED_ROLEPLAY;

/** One pick per question type, in table order. */
const MODEL_IDS: readonly ChatModelId[] = [
  FAST_ID,
  DEEP_ID,
  SMART_ID,
  OWN_ID,
  ROLEPLAY_ID,
];

/** Question types in the "which model" table, each with a pick and a why. */
const QUESTION_KEYS = [
  "facts",
  "health",
  "security",
  "politics",
  "long",
  "fiction",
] as const;

const EXAMPLE_KEYS = ["one", "two", "three"] as const;

const FAQ_KEYS = [
  "free",
  "account",
  "anything",
  "correct",
  "private",
  "api",
] as const;

interface Props {
  params: Promise<{ locale: CountryLanguage }>;
}

export interface AskUncensoredPageData {
  locale: CountryLanguage;
  us: UsParams;
  rows: UncensoredRow[];
}

export async function tanstackLoader({
  params,
}: Props): Promise<AskUncensoredPageData> {
  const locale = requireBlogPostLocale(SLUG, (await params).locale);
  const { loadUsFacts, usParams } =
    await import("../../compare/_shared/us-facts");
  const [facts, rows] = await Promise.all([
    loadUsFacts(locale),
    loadModelRowsByIds(MODEL_IDS, locale),
  ]);
  return { locale, us: usParams(facts), rows };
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

export function TanstackPage({
  locale,
  us,
  rows,
}: AskUncensoredPageData): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const back = { href: `/${locale}/story/blog`, label: t("hero.backToBlog") };
  const name = (id: ChatModelId): string =>
    pickRow(rows, [id])?.name ?? chatModelDefinitions[id].name;
  const fast = pickRow(rows, [FAST_ID, DEEP_ID]);
  const smart = pickRow(rows, [SMART_ID, DEEP_ID, FAST_ID]);
  const own = pickRow(rows, [OWN_ID]);
  const stats = {
    ...us,
    count: rows.length,
    fastName: name(FAST_ID),
    deepName: name(DEEP_ID),
    smartName: name(SMART_ID),
    ownName: name(OWN_ID),
    roleplayName: name(ROLEPLAY_ID),
    fastPrice: fast?.messagePrice ?? "",
    smartPrice: smart?.messagePrice ?? "",
  };
  const faq = FAQ_KEYS.map((key) => ({
    key,
    question: t(`faq.${key}.q`, stats),
    answer: t(`faq.${key}.a`, stats),
  }));
  const startHref = fast?.chatHref ?? `/${locale}/threads/incognito/new`;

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
              t("answer.facts", stats),
              t("answer.politics", stats),
              t("answer.fiction", stats),
            ]}
          />
        </ArticleSection>

        <ArticleSection
          id="which"
          title={t("which.title")}
          intro={t("which.intro")}
        >
          <ArticleScroll>
            <Div className="overflow-hidden rounded-xl border border-border bg-card">
              <Table className="min-w-[36rem]">
                <TableHeader>
                  <TableRow className="bg-muted/50 hover:bg-muted/50">
                    {(["colQuestion", "colModel", "colWhy"] as const).map(
                      (col) => (
                        <TableHead
                          key={col}
                          className="text-xs font-semibold uppercase tracking-wide"
                        >
                          {t(`which.${col}`)}
                        </TableHead>
                      ),
                    )}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {QUESTION_KEYS.map((key) => (
                    <TableRow key={key} data-row={key}>
                      <TableCell className="align-top text-sm font-semibold text-foreground">
                        {t(`which.rows.${key}.question`)}
                      </TableCell>
                      <TableCell className="align-top text-sm text-foreground">
                        {t(`which.rows.${key}.model`, stats)}
                      </TableCell>
                      <TableCell className="align-top text-sm text-muted-foreground">
                        {t(`which.rows.${key}.why`, stats)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Div>
          </ArticleScroll>
        </ArticleSection>

        {rows.length > 0 && (
          <ArticleSection
            id="models"
            title={t("models.title")}
            intro={t("models.intro", stats)}
          >
            <UncensoredModelTable
              rows={rows}
              columns={["strengths", "context", "price", "chat"]}
              locale={locale}
              labels={{
                model: t("models.colModel"),
                strengths: t("models.colStrengths"),
                context: t("models.colContext"),
                price: t("models.colPrice"),
                chat: t("models.colChat"),
                chatLink: (model) => t("models.chatLink", { model }),
              }}
            />
            <ArticleP>{t("models.footnote", stats)}</ArticleP>
          </ArticleSection>
        )}

        <ArticleSection id="how" title={t("how.title")} intro={t("how.intro")}>
          <StepList>
            <Step number={1} title={t("how.oneTitle")}>
              {t("how.one", stats)}
            </Step>
            <Step number={2} title={t("how.twoTitle")}>
              {t("how.two")}
            </Step>
            <Step number={3} title={t("how.threeTitle")}>
              {t("how.three")}
            </Step>
            <Step number={4} title={t("how.fourTitle")}>
              {t("how.four", stats)}
            </Step>
            <Step number={5} title={t("how.fiveTitle")}>
              {t("how.five")}
            </Step>
          </StepList>
        </ArticleSection>

        <ArticleSection
          id="examples"
          title={t("examples.title")}
          intro={t("examples.intro")}
        >
          {EXAMPLE_KEYS.map((key) => (
            <Div key={key} className="flex flex-col gap-2">
              <ArticleH3>{t(`examples.${key}.title`)}</ArticleH3>
              <ArticleQuote cite={t("examples.inputLabel")}>
                {t(`examples.${key}.prompt`)}
              </ArticleQuote>
              <ArticleP>{t(`examples.${key}.tip`, stats)}</ArticleP>
            </Div>
          ))}
          {own !== undefined && (
            <CardLink
              href={own.chatHref}
              label={t("examples.ownLink", stats)}
            />
          )}
        </ArticleSection>

        <ArticleSection
          id="limits"
          title={t("limits.title")}
          intro={t("limits.intro")}
        >
          <ArticleList
            items={[
              t("limits.wrong"),
              t("limits.cutoff"),
              t("limits.worldview", stats),
              t("limits.law"),
            ]}
          />
          <Callout icon={ShieldOff} tone="neutral">
            {t("limits.callout")}
          </Callout>
          <CardLink
            href={`/${locale}/story/refusal-index`}
            label={t("limits.refusalLink")}
          />
        </ArticleSection>

        <ArticleSection
          id="cost"
          title={t("cost.title")}
          intro={t("cost.intro", stats)}
        >
          <ArticleList
            items={[
              t("cost.guest", stats),
              t("cost.free", stats),
              t("cost.plans", stats),
              t("cost.consent"),
            ]}
          />
          <Div className="flex flex-col">
            <CardLink
              href={`/${locale}/subscription/overview`}
              label={t("cost.pricingLink")}
            />
            {fast !== undefined && (
              <CardLink
                href={`/${locale}/models/${fast.slug}`}
                label={t("cost.modelLink", { model: fast.name })}
              />
            )}
            <CardLink
              href={`/${locale}/models`}
              label={t("cost.modelsLink", stats)}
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
              href={`/${locale}/story/uncensored-ai-faq`}
              label={t("faq.faqLink")}
            />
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
          post={{ slug: SLUG, locale }}
          back={back}
          title={t("cta.title")}
          subtitle={t("cta.subtitle", stats)}
          actions={
            <>
              <Cta
                href={startHref}
                label={t("cta.start")}
                icon={MessageSquare}
              />
              <Cta
                href={`/${locale}/models`}
                label={t("cta.models")}
                icon={Layers}
                variant="secondary"
              />
            </>
          }
        />
      </ArticleBody>
    </Div>
  );
}

export default async function AskUncensoredAiPage({
  params,
}: Props): Promise<JSX.Element> {
  const data = await tanstackLoader({ params });
  return <TanstackPage {...data} />;
}
