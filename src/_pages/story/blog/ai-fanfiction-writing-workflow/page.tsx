/**
 * Blog post: an AI fanfiction workflow. Story bible, one scene per request,
 * continuity check and revision pass, shown on an original non-explicit
 * example world invented for this guide.
 * /[locale]/story/blog/ai-fanfiction-writing-workflow
 *
 * Model picks (longest context, cheapest drafter), pages and prices come from
 * the registry via loadUncensoredRows. Free credits come from loadUsFacts.
 * Archive and copyright facts are dated in SOURCES.
 */

import type { Metadata } from "next";
import { ModelUtility } from "next-vibe/agent/models/enum";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { metadataGenerator } from "next-vibe/core/i18n/core/metadata";
import { Div } from "next-vibe/ui/components/div";
import { BookOpen } from "next-vibe/ui/components/icons/BookOpen";
import { GitBranch } from "next-vibe/ui/components/icons/GitBranch";
import { MessageSquare } from "next-vibe/ui/components/icons/MessageSquare";
import { ShieldOff } from "next-vibe/ui/components/icons/ShieldOff";
import { JsonLd } from "next-vibe/ui/components/json-ld";
import { ExternalLink } from "next-vibe/ui/components/link";
import { Span } from "next-vibe/ui/components/span";
import type { JSX } from "react";

import { buildFaqStructuredData } from "@/_pages/_components/faq-structured-data";
import { formatNumber } from "@/_pages/models/_shared/model-format";
import { configScopedTranslation } from "@/env/i18n";

import {
  ArticleBody,
  ArticleEnd,
  ArticleH3,
  ArticleHeader,
  ArticleLead,
  ArticleList,
  ArticleP,
  ArticleSection,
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
import type { UsParams } from "../../compare/_shared/us-facts";
import { requireBlogPostLocale } from "../post-locale";
import { blogPostSeoLocales } from "../posts-meta";
import type { RelatedModelLink } from "../related-models-data";
import type { UncensoredRow } from "../uncensored-rows";
import { loadUncensoredRows } from "../uncensored-rows-data";
import { scopedTranslation } from "./i18n";

export const revalidate = 3600;

const SLUG = "ai-fanfiction-writing-workflow";

/** Day every external source below was read. */
const SOURCES_CHECKED = "2026-12-03";

/** Built-in fiction skills (src/vibe/agent/skills/default-skills). */
const WRITER_SKILL_ID = "uncensored-writer";
const STORYTELLER_SKILL_ID = "storyteller";

interface Props {
  params: Promise<{ locale: CountryLanguage }>;
}

const PROBLEM_KEYS: readonly ("canon" | "voice" | "timeline" | "soften")[] = [
  "canon",
  "voice",
  "timeline",
  "soften",
];

const FAQ_KEYS: readonly (
  | "best"
  | "canon"
  | "length"
  | "ao3"
  | "rights"
  | "adult"
)[] = ["best", "canon", "length", "ao3", "rights", "adult"];

const SOURCES: readonly {
  key: "ao3Policy" | "ao3Content" | "copyright";
  url: string;
}[] = [
  { key: "ao3Policy", url: "https://archiveofourown.org/admin_posts/25888" },
  { key: "ao3Content", url: "https://archiveofourown.org/content" },
  {
    key: "copyright",
    url: "https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf",
  },
];

/** Tagged for fiction in the registry. */
function isFictionRow(row: UncensoredRow): boolean {
  return (
    row.strengths.includes(ModelUtility.CREATIVE) ||
    row.strengths.includes(ModelUtility.ROLEPLAY) ||
    row.strengths.includes(ModelUtility.ROLEPLAY_DARK)
  );
}

export interface FanfictionPick {
  name: string;
  pages: string;
  price: string;
  chatHref: string;
}

export interface FanfictionWorkflowPageData {
  locale: CountryLanguage;
  us: UsParams;
  fictionCount: number;
  longest: FanfictionPick | null;
  cheapest: FanfictionPick | null;
  relatedModels: RelatedModelLink[];
}

function toPick(
  row: UncensoredRow | undefined,
  locale: CountryLanguage,
): FanfictionPick | null {
  if (row === undefined) {
    return null;
  }
  return {
    name: row.name,
    pages: formatNumber(row.contextPages, locale),
    price: row.messagePrice,
    chatHref: row.chatHref,
  };
}

export async function tanstackLoader({
  params,
}: Props): Promise<FanfictionWorkflowPageData> {
  const locale = requireBlogPostLocale(SLUG, (await params).locale);
  const { loadUsFacts, usParams } =
    await import("../../compare/_shared/us-facts");
  const { loadRelatedModels } = await import("../related-models-data");
  const [facts, rows, relatedModels] = await Promise.all([
    loadUsFacts(locale),
    loadUncensoredRows(locale),
    loadRelatedModels(SLUG),
  ]);
  // Rows arrive cheapest first.
  const fiction = rows.filter(isFictionRow);
  const longest = fiction.toSorted(
    (a, b) =>
      b.contextWindow - a.contextWindow ||
      a.creditsPerMessage - b.creditsPerMessage,
  )[0];
  const cheapest = fiction.find((row) => row.id !== longest?.id);
  return {
    locale,
    us: usParams(facts),
    fictionCount: fiction.length,
    longest: toPick(longest, locale),
    cheapest: toPick(cheapest, locale),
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

function sourceHost(url: string): string {
  return new URL(url).hostname.replace(/^www\./, "");
}

export function TanstackPage({
  locale,
  us,
  fictionCount,
  longest,
  cheapest,
  relatedModels,
}: FanfictionWorkflowPageData): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const back = { href: `/${locale}/story/blog`, label: t("hero.backToBlog") };
  const stats = {
    ...us,
    fictionCount,
    longestName: longest?.name ?? "",
    longestPages: longest?.pages ?? "",
    longestPrice: longest?.price ?? "",
    cheapestName: cheapest?.name ?? "",
    cheapestPages: cheapest?.pages ?? "",
    cheapestPrice: cheapest?.price ?? "",
    date: formatCompareDate(SOURCES_CHECKED, locale),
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
        post={{ slug: SLUG, locale }}
        title={t("hero.title")}
        subtitle={t("hero.subtitle")}
      />

      <ArticleBody>
        <Div className="flex flex-col gap-5">
          <ArticleLead>{t("intro.lead")}</ArticleLead>
          <ArticleP>{t("intro.p2", stats)}</ArticleP>
        </Div>

        <ArticleSection
          id="problems"
          title={t("problems.title")}
          intro={t("problems.intro")}
        >
          <ArticleList
            items={PROBLEM_KEYS.map((key) => t(`problems.${key}`))}
          />
        </ArticleSection>

        <ArticleSection
          id="example"
          title={t("example.title")}
          intro={t("example.intro")}
        >
          <ArticleP>{t("example.premise")}</ArticleP>
          <Callout icon={BookOpen} tone="neutral">
            {t("example.note")}
          </Callout>
        </ArticleSection>

        <ArticleSection
          id="workflow"
          title={t("workflow.title")}
          intro={t("workflow.intro")}
        >
          <StepList>
            <Step
              number={1}
              title={t("bible.title")}
              description={t("bible.body")}
            >
              <ArticleCode
                code={t("bible.template")}
                language="text"
                filename={t("bible.filename")}
              />
              <Div className="mt-4 flex flex-col gap-3">
                <ArticleP>{t("bible.where")}</ArticleP>
                <CardLink
                  href={`/${locale}/story/build-a-skill`}
                  label={t("bible.skillLink")}
                />
              </Div>
            </Step>
            <Step
              number={2}
              title={t("scene.title")}
              description={t("scene.body")}
            >
              <ArticleCode
                code={t("scene.prompt")}
                language="text"
                filename={t("scene.filename")}
              />
            </Step>
            <Step
              number={3}
              title={t("check.title")}
              description={t("check.body")}
            >
              <ArticleCode
                code={t("check.prompt")}
                language="text"
                filename={t("check.filename")}
              />
              <Div className="mt-4">
                <ArticleP>{t("check.secondModel")}</ArticleP>
              </Div>
            </Step>
            <Step
              number={4}
              title={t("revise.title")}
              description={t("revise.body")}
            >
              <ArticleList
                ordered
                items={[
                  t("revise.pass1"),
                  t("revise.pass2"),
                  t("revise.pass3"),
                ]}
              />
              <Div className="mt-4">
                <ArticleCode
                  code={t("revise.prompt")}
                  language="text"
                  filename={t("revise.filename")}
                />
              </Div>
            </Step>
          </StepList>
          <Callout icon={GitBranch} tone="primary">
            {t("workflow.branch")}
          </Callout>
          <ArticleP>{t("workflow.illustrative")}</ArticleP>
        </ArticleSection>

        <ArticleSection
          id="models"
          title={t("models.title")}
          intro={t("models.intro", stats)}
        >
          {longest !== null && (
            <Div className="flex flex-col gap-2">
              <ArticleH3>{t("models.longTitle", stats)}</ArticleH3>
              <ArticleP>{t("models.long", stats)}</ArticleP>
              <CardLink
                href={longest.chatHref}
                label={t("models.chatLink", { model: longest.name })}
              />
            </Div>
          )}
          {cheapest !== null && (
            <Div className="flex flex-col gap-2">
              <ArticleH3>{t("models.cheapTitle", stats)}</ArticleH3>
              <ArticleP>{t("models.cheap", stats)}</ArticleP>
              <CardLink
                href={cheapest.chatHref}
                label={t("models.chatLink", { model: cheapest.name })}
              />
            </Div>
          )}
          <ArticleList
            items={[
              t("models.ruleFit"),
              t("models.ruleSummary"),
              t("models.ruleDark"),
            ]}
          />
          <Div className="flex flex-col">
            <CardLink
              href={`/${locale}/skill/${WRITER_SKILL_ID}`}
              label={t("models.writerSkill")}
            />
            <CardLink
              href={`/${locale}/skill/${STORYTELLER_SKILL_ID}`}
              label={t("models.storytellerSkill")}
            />
          </Div>
        </ArticleSection>

        <ArticleSection
          id="posting"
          title={t("posting.title")}
          intro={t("posting.intro")}
        >
          <ArticleList
            items={[
              t("posting.ao3"),
              t("posting.spam"),
              t("posting.copyright"),
              t("posting.canon"),
            ]}
          />
        </ArticleSection>

        <ArticleSection
          id="limits"
          title={t("limits.title")}
          intro={t("limits.intro")}
        >
          <ArticleList
            items={[
              t("limits.invent"),
              t("limits.miss"),
              t("limits.memory"),
              t("limits.privacy"),
            ]}
          />
          <Callout icon={ShieldOff} tone="neutral">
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
              href={`/${locale}/story/blog/uncensored-ai-writer`}
              label={t("faq.writerLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/ai-roleplay-without-filter`}
              label={t("faq.roleplayLink")}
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
                href={longest?.chatHref ?? `/${locale}/threads/incognito/new`}
                label={t("cta.start")}
                icon={MessageSquare}
              />
              <Cta
                href={`/${locale}/skills`}
                label={t("cta.skills")}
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

export default async function FanfictionWorkflowPostPage({
  params,
}: Props): Promise<JSX.Element> {
  const data = await tanstackLoader({ params });
  return <TanstackPage {...data} />;
}
