/**
 * Server-rendered quick facts and top FAQ block for /[locale]/story.
 * Reuses the canonical key-facts and uncensored-ai-faq dictionaries (zero new
 * i18n keys) and emits matching FAQPage JSON-LD from the exact visible strings.
 */

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { Div } from "next-vibe/ui/components/div";
import { JsonLd } from "next-vibe/ui/components/json-ld";
import { Link } from "next-vibe/ui/components/link";
import { H3, P } from "next-vibe/ui/components/typography";
import type { JSX } from "react";

import { buildFaqStructuredData } from "@/_pages/_components/faq-structured-data";
import { API_DOCS_PATH } from "@/api-keys/constants";
import { configScopedTranslation } from "@/env/i18n";

import { ArticleList } from "../_shared/article";
import { scopedTranslation as keyFactsTranslation } from "../_shared/key-facts/i18n";
import { KEY_FACTS_ANCHOR, type KeyFact } from "../_shared/key-facts/key-facts";
import { CardLink, PageSection } from "../_shared/marketing";
import {
  SearchTopicAnswer,
  SearchTopicLinks,
} from "../_shared/search-topics/content";
import { TOPIC_HUB_PATHS, UNCENSORED_AI_FAQ_PATH } from "../blog/topics";
import { scopedTranslation as uncensoredChatTranslation } from "../uncensored-ai/i18n";
import {
  listFaqAnswers,
  type QuestionId,
  type UncensoredFaqData,
} from "../uncensored-ai-faq/faq-data";
import { scopedTranslation as faqScopedTranslation } from "../uncensored-ai-faq/i18n";

const TOP_FAQ_IDS: readonly QuestionId[] = [
  "best",
  "chatgpt",
  "abliterated",
  "free",
  "price",
  "api",
];

export interface HomeAnswerSummaryProps {
  locale: CountryLanguage;
  keyFacts: readonly KeyFact[];
  faqData: UncensoredFaqData;
}

export function HomeAnswerSummary({
  locale,
  keyFacts,
  faqData,
}: HomeAnswerSummaryProps): JSX.Element {
  const { t: configT } = configScopedTranslation.scopedT(locale);
  const { t: keyFactsT } = keyFactsTranslation.scopedT(locale);
  const { t: faqT } = faqScopedTranslation.scopedT(locale);
  const { t: uncensoredChatT } = uncensoredChatTranslation.scopedT(locale);

  const answersById = new Map(
    listFaqAnswers(faqData).map((item) => [item.id, item]),
  );
  const topFaq = TOP_FAQ_IDS.flatMap((id) => {
    const item = answersById.get(id);
    return item === undefined ? [] : [item];
  });

  const faqJsonLd = buildFaqStructuredData(
    topFaq.map(({ question, answer }) => ({ question, answer })),
  );

  return (
    <>
      <PageSection
        id={KEY_FACTS_ANCHOR}
        title={keyFactsT("heading", {
          appName: configT("appName"),
          count: keyFacts.length,
        })}
        intro={keyFactsT("intro")}
        narrow
      >
        <Div className="flex flex-col gap-6">
          <SearchTopicAnswer path="/story" locale={locale} />
          <ArticleList ordered items={keyFacts.map((fact) => fact.text)} />
          <SearchTopicLinks path="/story" locale={locale} />
        </Div>
      </PageSection>

      <PageSection
        id="quick-faq"
        title={faqT("hero.title")}
        intro={faqT("hero.subtitle")}
        tone="muted"
        narrow
      >
        <JsonLd id="story-home-faq" data={faqJsonLd} />
        <Div className="flex flex-col gap-6">
          {topFaq.map(({ id, anchor, question, answer }) => (
            <Div key={id} className="flex flex-col gap-2">
              <H3 className="text-lg font-semibold text-foreground">
                {question}
              </H3>
              <P className="text-sm leading-relaxed text-muted-foreground">
                {answer}
              </P>
              <Link
                href={`/${locale}${UNCENSORED_AI_FAQ_PATH}#${anchor}`}
                className="text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                {faqT("readMore")}
              </Link>
            </Div>
          ))}
        </Div>
        <Div className="mt-8 flex flex-col items-start gap-1 border-t border-border pt-6">
          <CardLink
            href={`/${locale}${TOPIC_HUB_PATHS.uncensored}`}
            label={uncensoredChatT("title")}
          />
          <CardLink
            href={`/${locale}${UNCENSORED_AI_FAQ_PATH}`}
            label={faqT("linkLabel")}
          />
          <CardLink
            href={`/${locale}${TOPIC_HUB_PATHS.abliterated}`}
            label={faqT("abliterated.hubLink")}
          />
          <CardLink href={`/${locale}/models`} label={faqT("cta.models")} />
          <CardLink
            href={`/${locale}/${API_DOCS_PATH}`}
            label={faqT("api.docsLink")}
          />
        </Div>
      </PageSection>
    </>
  );
}
