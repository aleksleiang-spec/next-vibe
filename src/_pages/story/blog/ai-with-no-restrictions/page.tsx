/**
 * Blog post: AI with no restrictions.
 * /[locale]/story/blog/ai-with-no-restrictions
 *
 * Answers the "AI with no restrictions / AI with no limits" query family:
 * whether such an AI exists, which restrictions an uncensored model removes
 * and which ones stay (law, cost, knowledge), and where to use one. Model
 * names, context and prices come from the live registry
 * (loadModelRowsByIds); free credits and plans from us-facts. No model output
 * is quoted.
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
  ArticleScroll,
  ArticleSection,
} from "../../_shared/article";
import { Callout, CardLink, Cta } from "../../_shared/marketing";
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

const SLUG = "ai-with-no-restrictions";

const FAST_ID = ChatModelId.GLM_5_3_FLASH_UNCENSORED;
const DEEP_ID = ChatModelId.GLM_5_3_UNCENSORED;
const CODE_ID = ChatModelId.VENICE_DEEPSEEK_V4_1_FLASH_UNCENSORED;
const ROLEPLAY_ID = ChatModelId.VENICE_UNCENSORED_ROLEPLAY;
const OWN_ID = ChatModelId.UNCENSORED_LM_V1_2;

/** One pick per job, in table order. */
const MODEL_IDS: readonly ChatModelId[] = [
  FAST_ID,
  DEEP_ID,
  CODE_ID,
  ROLEPLAY_ID,
  OWN_ID,
];

/** Rows of the "which restrictions go away" table. */
const RESTRICTION_KEYS = [
  "topics",
  "lectures",
  "platform",
  "account",
  "usage",
  "law",
] as const;

const FAQ_KEYS = [
  "exists",
  "free",
  "chatgpt",
  "account",
  "legal",
  "api",
] as const;

interface Props {
  params: Promise<{ locale: CountryLanguage }>;
}

export interface AiWithNoRestrictionsPageData {
  locale: CountryLanguage;
  us: UsParams;
  rows: UncensoredRow[];
}

export async function tanstackLoader({
  params,
}: Props): Promise<AiWithNoRestrictionsPageData> {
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
}: AiWithNoRestrictionsPageData): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const back = { href: `/${locale}/story/blog`, label: t("hero.backToBlog") };
  const name = (id: ChatModelId): string =>
    pickRow(rows, [id])?.name ?? chatModelDefinitions[id].name;
  const fast = pickRow(rows, [FAST_ID, CODE_ID]);
  const deep = pickRow(rows, [DEEP_ID, CODE_ID, FAST_ID]);
  const stats = {
    ...us,
    count: rows.length,
    fastName: name(FAST_ID),
    deepName: name(DEEP_ID),
    codeName: name(CODE_ID),
    roleplayName: name(ROLEPLAY_ID),
    ownName: name(OWN_ID),
    fastPrice: fast?.messagePrice ?? "",
    deepPrice: deep?.messagePrice ?? "",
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
              t("answer.exists", stats),
              t("answer.mainstream"),
              t("answer.where", stats),
            ]}
          />
        </ArticleSection>

        <ArticleSection
          id="restrictions"
          title={t("restrictions.title")}
          intro={t("restrictions.intro")}
        >
          <ArticleScroll>
            <Div className="overflow-hidden rounded-xl border border-border bg-card">
              <Table className="min-w-[36rem]">
                <TableHeader>
                  <TableRow className="bg-muted/50 hover:bg-muted/50">
                    {(
                      ["colLimit", "colMainstream", "colUncensored"] as const
                    ).map((col) => (
                      <TableHead
                        key={col}
                        className="text-xs font-semibold uppercase tracking-wide"
                      >
                        {t(`restrictions.${col}`, stats)}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {RESTRICTION_KEYS.map((key) => (
                    <TableRow key={key} data-row={key}>
                      <TableCell className="align-top text-sm font-semibold text-foreground">
                        {t(`restrictions.rows.${key}.limit`)}
                      </TableCell>
                      <TableCell className="align-top text-sm text-muted-foreground">
                        {t(`restrictions.rows.${key}.mainstream`)}
                      </TableCell>
                      <TableCell className="align-top text-sm text-foreground">
                        {t(`restrictions.rows.${key}.uncensored`, stats)}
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
            intro={t("models.intro")}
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
            <Div className="flex flex-col">
              <CardLink
                href={`/${locale}/story/blog/best-uncensored-ai`}
                label={t("models.bestLink")}
              />
              <CardLink
                href={`/${locale}/models`}
                label={t("models.allLink", stats)}
              />
            </Div>
          </ArticleSection>
        )}

        <ArticleSection
          id="ways"
          title={t("ways.title")}
          intro={t("ways.intro")}
        >
          <ArticleList
            items={[t("ways.hosted", stats), t("ways.local"), t("ways.api")]}
          />
          <Div className="flex flex-col">
            <CardLink
              href={`/${locale}/story/blog/uncensored-llm-without-gpu`}
              label={t("ways.noGpuLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/uncensored-models-in-ollama`}
              label={t("ways.ollamaLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/uncensored-llm-api`}
              label={t("ways.apiLink")}
            />
          </Div>
        </ArticleSection>

        <ArticleSection
          id="chatgpt"
          title={t("chatgpt.title")}
          intro={t("chatgpt.intro")}
        >
          <ArticleP>{t("chatgpt.p1", stats)}</ArticleP>
          <Div className="flex flex-col">
            <CardLink
              href={`/${locale}/story/blog/chatgpt-alternative-without-filters`}
              label={t("chatgpt.altLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/chatgpt-jailbreak-alternative`}
              label={t("chatgpt.jailbreakLink")}
            />
          </Div>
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
              t("limits.cost", stats),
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
              href={`/${locale}/story/uncensored-ai`}
              label={t("faq.hubLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/uncensored-models-what-each-is-good-at`}
              label={t("faq.modelsGuideLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/free-uncensored-ai`}
              label={t("faq.freeLink")}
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

export default async function AiWithNoRestrictionsPage({
  params,
}: Props): Promise<JSX.Element> {
  const data = await tanstackLoader({ params });
  return <TanstackPage {...data} />;
}
