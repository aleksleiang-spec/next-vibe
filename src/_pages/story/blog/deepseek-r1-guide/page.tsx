/**
 * Blog post: DeepSeek R1 in December 2026.
 * /[locale]/story/blog/deepseek-r1-guide
 *
 * Answers the "deepseek r1" query family: what R1 is, its status in our
 * catalog (legacy, Open tier), what the V4 line changed, and which current
 * model to use instead, including the uncensored builds. Every model value
 * (tier, legacy flag, successor, parameters, context, inputs, prices) is read
 * live from the registry via getModelFacts, legacy rows included. R1's
 * release facts come from DeepSeek's model cards, cited in SOURCES.
 */

import type { Metadata } from "next";
import {
  chatModelDefinitions,
  ChatModelId,
} from "next-vibe/agent/ai-stream/models";
import { getEnvAvailability } from "next-vibe/agent/env-availability";
import { ModelUtility } from "next-vibe/agent/models/enum";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { metadataGenerator } from "next-vibe/core/i18n/core/metadata";
import { Div } from "next-vibe/ui/components/div";
import { Brain } from "next-vibe/ui/components/icons/Brain";
import { MessageSquare } from "next-vibe/ui/components/icons/MessageSquare";
import { Scale } from "next-vibe/ui/components/icons/Scale";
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
import {
  chatHref,
  formatMoney,
  tierName,
} from "@/_pages/models/_shared/model-format";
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
import { scopedTranslation } from "./i18n";

export const revalidate = 3600;

const SLUG = "deepseek-r1-guide";

/** Day the model cards below were last read. */
const SOURCES_CHECKED = "2026-12-04";

const R1 = ChatModelId.DEEPSEEK_R1;
const PRO = ChatModelId.DEEPSEEK_V4_PRO;
const FLASH = ChatModelId.DEEPSEEK_V4_1_FLASH;
const FLASH_UNCENSORED = ChatModelId.VENICE_DEEPSEEK_V4_1_FLASH_UNCENSORED;
const CSF = ChatModelId.DEEPSEEK_V4_1_FLASH_CSF;

/** R1 first, then the current DeepSeek line, then the uncensored builds. */
const MODEL_IDS: readonly ChatModelId[] = [
  R1,
  PRO,
  FLASH,
  FLASH_UNCENSORED,
  CSF,
];

const SWITCH_KEYS = ["reasoning", "cheap", "uncensored", "keep"] as const;

const FAQ_KEYS = [
  "still",
  "replaced",
  "uncensored",
  "free",
  "local",
  "api",
] as const;

const SOURCES = [
  { key: "r1Card", url: "https://huggingface.co/deepseek-ai/DeepSeek-R1" },
  {
    key: "r10528Card",
    url: "https://huggingface.co/deepseek-ai/DeepSeek-R1-0528",
  },
  {
    key: "deepseekDocs",
    url: "https://api-docs.deepseek.com/quick_start/pricing",
  },
  {
    key: "registry",
    url: "https://github.com/techfreaque/next-vibe/blob/main/src/vibe/agent/ai-stream/models-definitions.ts",
  },
] as const;

interface Props {
  params: Promise<{ locale: CountryLanguage }>;
}

/** One DeepSeek model from the live registry, legacy included. */
export interface DeepseekRow {
  id: ChatModelId;
  slug: string;
  name: string;
  tier: string;
  legacy: boolean;
  reasoning: boolean;
  images: boolean;
  params: number | null;
  context: string;
  messagePrice: string;
  chatHref: string;
}

export interface DeepseekR1PageData {
  locale: CountryLanguage;
  us: UsParams;
  rows: DeepseekRow[];
  /** Current successor of R1 per the registry, if any. */
  successorName: string | null;
}

export async function tanstackLoader({
  params,
}: Props): Promise<DeepseekR1PageData> {
  const locale = requireBlogPostLocale(SLUG, (await params).locale);
  const { loadUsFacts, usParams } =
    await import("../../compare/_shared/us-facts");
  const [facts, availability] = await Promise.all([
    loadUsFacts(locale),
    getEnvAvailability(),
  ]);
  const rows = MODEL_IDS.flatMap((id): DeepseekRow[] => {
    const model = getModelFacts(id, availability);
    if (model === null) {
      return [];
    }
    return [
      {
        id,
        slug: model.slug,
        name: model.name.trim(),
        tier: tierName(model.content, locale),
        legacy: model.isLegacy,
        reasoning: model.strengths.includes(ModelUtility.REASONING),
        images: model.inputs.includes("image"),
        params: model.parameterCount,
        context: formatTokenCount(model.contextWindow),
        messagePrice: formatMoney(model.creditsPerMessage, locale),
        chatHref: chatHref(locale, model),
      },
    ];
  });
  return {
    locale,
    us: usParams(facts),
    rows,
    successorName: getModelFacts(R1, availability)?.successor?.name ?? null,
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
  rows,
  successorName,
}: DeepseekR1PageData): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const back = { href: `/${locale}/story/blog`, label: t("hero.backToBlog") };
  const row = (id: ChatModelId): DeepseekRow | undefined =>
    rows.find((candidate) => candidate.id === id);
  const name = (id: ChatModelId): string =>
    row(id)?.name ?? chatModelDefinitions[id].name;
  const r1 = row(R1);
  const uncensored = row(FLASH_UNCENSORED) ?? row(CSF);
  const stats = {
    ...us,
    r1Name: name(R1),
    proName: name(PRO),
    flashName: name(FLASH),
    uncensoredName: name(FLASH_UNCENSORED),
    csfName: name(CSF),
    successor: successorName ?? name(PRO),
    r1Price: r1?.messagePrice ?? "",
    proPrice: row(PRO)?.messagePrice ?? "",
    flashPrice: row(FLASH)?.messagePrice ?? "",
    uncensoredPrice: row(FLASH_UNCENSORED)?.messagePrice ?? "",
    r1Context: r1?.context ?? "",
    proContext: row(PRO)?.context ?? "",
    checked: formatCompareDate(SOURCES_CHECKED, locale),
    ownModel:
      us.ownModel ||
      chatModelDefinitions[ChatModelId.UNCENSORED_LM_V1_2].name.trim(),
  };
  const faq = FAQ_KEYS.map((key) => ({
    key,
    question: t(`faq.${key}.q`, stats),
    answer: t(`faq.${key}.a`, stats),
  }));
  const startHref = uncensored?.chatHref ?? `/${locale}/threads/incognito/new`;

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
              t("answer.status", stats),
              t("answer.instead", stats),
              t("answer.uncensored", stats),
            ]}
          />
        </ArticleSection>

        <ArticleSection
          id="what"
          title={t("what.title")}
          intro={t("what.intro")}
        >
          <ArticleList
            items={[
              t("what.release"),
              t("what.size"),
              t("what.update"),
              t("what.thinking"),
            ]}
          />
        </ArticleSection>

        {rows.length > 0 && (
          <ArticleSection
            id="models"
            title={t("models.title")}
            intro={t("models.intro")}
          >
            <ArticleScroll>
              <Div className="overflow-hidden rounded-xl border border-border bg-card">
                <Table className="min-w-[42rem]">
                  <TableHeader>
                    <TableRow className="bg-muted/50 hover:bg-muted/50">
                      {(
                        [
                          "colModel",
                          "colTier",
                          "colParams",
                          "colContext",
                          "colImages",
                          "colPrice",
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
                          {entry.legacy && (
                            <Span className="block text-xs font-normal text-muted-foreground">
                              {t("models.legacy")}
                            </Span>
                          )}
                          {entry.reasoning && (
                            <Span className="block text-xs font-normal text-muted-foreground">
                              {t("models.reasoning")}
                            </Span>
                          )}
                        </TableCell>
                        <TableCell className="align-top text-sm text-muted-foreground">
                          {entry.tier}
                        </TableCell>
                        <TableCell className="align-top text-sm text-muted-foreground">
                          {entry.params === null
                            ? t("models.unknown")
                            : t("models.paramsValue", { count: entry.params })}
                        </TableCell>
                        <TableCell className="align-top text-sm text-muted-foreground">
                          {entry.context}
                        </TableCell>
                        <TableCell className="align-top text-sm text-muted-foreground">
                          {entry.images ? t("models.yes") : t("models.no")}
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
          </ArticleSection>
        )}

        <ArticleSection
          id="switch"
          title={t("switch.title")}
          intro={t("switch.intro")}
        >
          {SWITCH_KEYS.map((key) => (
            <Div key={key} className="flex flex-col gap-2">
              <ArticleH3>{t(`switch.${key}.title`, stats)}</ArticleH3>
              <ArticleP>{t(`switch.${key}.body`, stats)}</ArticleP>
            </Div>
          ))}
          <Callout icon={Brain} tone="neutral">
            {t("switch.callout")}
          </Callout>
        </ArticleSection>

        <ArticleSection
          id="censorship"
          title={t("censorship.title")}
          intro={t("censorship.intro")}
        >
          <ArticleList
            items={[
              t("censorship.app"),
              t("censorship.model", stats),
              t("censorship.abliterated", stats),
              t("censorship.worldview", stats),
            ]}
          />
          <CardLink
            href={`/${locale}/story/blog/deepseek-uncensored`}
            label={t("censorship.deepLink")}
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
            {r1 !== undefined && (
              <CardLink
                href={`/${locale}/models/${r1.slug}`}
                label={t("price.modelLink", { model: r1.name })}
              />
            )}
            {uncensored !== undefined && (
              <CardLink
                href={`/${locale}/models/${uncensored.slug}`}
                label={t("price.modelLink", { model: uncensored.name })}
              />
            )}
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
              href={`/${locale}/story/blog/deepseek-uncensored-api-quickstart`}
              label={t("faq.apiLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/glm-flash-vs-deepseek-flash`}
              label={t("faq.flashLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/abliterated-model-gguf-guide`}
              label={t("faq.ggufLink")}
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
                label={t("cta.start")}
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

export default async function DeepseekR1GuidePage({
  params,
}: Props): Promise<JSX.Element> {
  const data = await tanstackLoader({ params });
  return <TanstackPage {...data} />;
}
