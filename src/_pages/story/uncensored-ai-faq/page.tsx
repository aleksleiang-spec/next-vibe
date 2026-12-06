/**
 * Uncensored AI FAQ: the questions people (and AI assistants) ask about
 * uncensored AI chat, each answered in its first sentence, with a table where
 * a comparison helps. /[locale]/story/uncensored-ai-faq
 *
 * Every number is read at render time (model registry + env availability,
 * products, free-credit constants, API rule) through the same loaders the
 * comparison pages use, so the answers never drift from the product. The
 * visible answers and the FAQPage JSON-LD are built from the same strings.
 */

import type { Metadata } from "next";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { metadataGenerator } from "next-vibe/core/i18n/core/metadata";
import { Div } from "next-vibe/ui/components/div";
import { Info } from "next-vibe/ui/components/icons/Info";
import { Layers } from "next-vibe/ui/components/icons/Layers";
import { MessageSquare } from "next-vibe/ui/components/icons/MessageSquare";
import { JsonLd, type JsonLdNode } from "next-vibe/ui/components/json-ld";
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
import type { JSX, ReactNode } from "react";

import { buildFaqStructuredData } from "@/_pages/_components/faq-structured-data";
import { buildBreadcrumbList } from "@/_pages/_components/structured-data";
import { formatTokenCount } from "@/_pages/models/_shared/model-facts";
import { formatNumber, modelHref } from "@/_pages/models/_shared/model-format";
import { scopedTranslation as modelsScopedTranslation } from "@/_pages/models/i18n";
import { GITHUB_REPO_URL } from "@/env/constants";
import { configScopedTranslation } from "@/env/i18n";

import {
  ArticleBody,
  ArticleEnd,
  ArticleHeader,
  ArticleLead,
  ArticleList,
  ArticleP,
  ArticleScroll,
  ArticleSection,
} from "../_shared/article";
import { scopedTranslation as keyFactsTranslation } from "../_shared/key-facts/i18n";
import { KEY_FACTS_ANCHOR, type KeyFact } from "../_shared/key-facts/key-facts";
import { loadKeyFacts } from "../_shared/key-facts/key-facts-loader";
import { Callout, CardLink, Cta } from "../_shared/marketing";
import { getBlogPostCard } from "../blog/posts-cards";
import type { BlogPostSlug } from "../blog/posts-meta";
import { TOPIC_HUB_PATHS, UNCENSORED_AI_FAQ_PATH } from "../blog/topics";
import {
  buildCompareArticle,
  LINK_CLASS,
  platformRow,
  usRow,
} from "../compare/_shared/compare-data";
import { CompareTable } from "../compare/_shared/compare-ui";
import {
  COMPARE_HUB_PATH,
  type PlatformKey,
  PLATFORMS,
} from "../compare/_shared/platforms";
import { scopedTranslation as compareScopedTranslation } from "../compare/i18n";
import { scopedTranslation as uncensoredChatTranslation } from "../uncensored-ai/i18n";
import {
  FAQ_PUBLISHED_DATE,
  FAQ_UPDATED_DATE,
  faqVars,
  listFaqAnswers,
  type QuestionId,
  type UncensoredFaqData,
} from "./faq-data";
import { loadUncensoredFaqData } from "./faq-loader";
import { scopedTranslation } from "./i18n";

export const revalidate = 3600;

/** Platforms in the short "best" table: the ones people compare most. */
const BEST_TABLE_KEYS = [
  "venice",
  "nanoGpt",
  "uncensoredAi",
  "freedomGpt",
  "janitorAi",
  "ollama",
] as const satisfies readonly PlatformKey[];

type MethodKind = "abliterated" | "fineTuned" | "ownWorldview";
const METHOD_KINDS: readonly MethodKind[] = [
  "abliterated",
  "fineTuned",
  "ownWorldview",
];

interface Props {
  params: Promise<{ locale: CountryLanguage }>;
}

export interface UncensoredFaqPageData extends UncensoredFaqData {
  /** The shared "{{appName}} in N facts" block, same text as /llms.txt. */
  keyFacts: KeyFact[];
}

export async function tanstackLoader({
  params,
}: Props): Promise<UncensoredFaqPageData> {
  const { locale } = await params;
  const [data, keyFacts] = await Promise.all([
    loadUncensoredFaqData(locale),
    loadKeyFacts(locale),
  ]);
  return { ...data, keyFacts };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { t } = scopedTranslation.scopedT(locale);
  const { t: configT } = configScopedTranslation.scopedT(locale);
  const appName = configT("appName");
  return metadataGenerator(locale, {
    path: UNCENSORED_AI_FAQ_PATH.slice(1),
    title: t("meta.title", { appName }),
    description: t("meta.description", { appName }),
    category: t("meta.category"),
    imageAlt: t("meta.imageAlt"),
    keywords: [t("meta.keywords", { appName })],
  });
}

function SimpleTable({
  head,
  rows,
  minWidth = "min-w-[34rem]",
}: {
  head: readonly string[];
  /** First cell links to `href` when set. */
  rows: readonly { key: string; cells: readonly string[]; href?: string }[];
  /** Wider tables scroll sideways on phones; small ones fit the column. */
  minWidth?: string;
}): JSX.Element {
  return (
    <ArticleScroll>
      <Div className="overflow-hidden rounded-xl border border-border bg-card">
        <Table className={minWidth}>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              {head.map((label) => (
                <TableHead
                  key={label}
                  className="text-xs font-semibold uppercase tracking-wide"
                >
                  {label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.key}>
                {row.cells.map((cell, index) => (
                  <TableCell
                    key={head[index] ?? row.key}
                    className={
                      index === 0
                        ? "align-top font-semibold text-foreground"
                        : "align-top text-sm text-muted-foreground"
                    }
                  >
                    {index === 0 && row.href !== undefined ? (
                      <Link href={row.href} className={LINK_CLASS}>
                        {cell}
                      </Link>
                    ) : (
                      cell
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Div>
    </ArticleScroll>
  );
}

function ReadMore({
  links,
}: {
  links: readonly { href: string; label: string }[];
}): JSX.Element {
  return (
    <Div className="flex flex-col items-start">
      {links.map((link) => (
        <CardLink key={link.href} href={link.href} label={link.label} />
      ))}
    </Div>
  );
}

export function TanstackPage(data: UncensoredFaqPageData): JSX.Element {
  const { locale, params, models, plans, keyFacts } = data;
  const { t } = scopedTranslation.scopedT(locale);
  const { t: keyFactsT } = keyFactsTranslation.scopedT(locale);
  const { t: compareT } = compareScopedTranslation.scopedT(locale);
  const { t: modelsT } = modelsScopedTranslation.scopedT(locale);
  const { t: chatT } = uncensoredChatTranslation.scopedT(locale);
  const appName = String(params.appName);

  const namesOf = (kind: MethodKind): string =>
    models
      .filter((model) => model.kind === kind)
      .slice(0, 3)
      .map((model) => model.name)
      .join(", ") || t("abliterated.none");
  const vars = faqVars(data);
  const answers = listFaqAnswers(data);
  const post = (
    slug: BlogPostSlug,
    label: string,
  ): { href: string; label: string }[] => {
    const card = getBlogPostCard(slug, locale);
    return card === undefined
      ? []
      : [{ href: `/${locale}${card.path}`, label }];
  };

  const title = t("hero.title");
  const description = t("meta.description", { appName });
  const crumbs = [
    { name: chatT("breadcrumb"), path: TOPIC_HUB_PATHS.uncensored },
    { name: t("breadcrumb"), path: UNCENSORED_AI_FAQ_PATH },
  ];
  const structuredData: JsonLdNode = {
    "@context": "https://schema.org",
    "@graph": [
      buildCompareArticle({
        locale,
        path: UNCENSORED_AI_FAQ_PATH,
        headline: title,
        description,
        datePublished: FAQ_PUBLISHED_DATE,
        dateModified: FAQ_UPDATED_DATE,
      }),
      buildBreadcrumbList(locale, crumbs),
    ],
  };
  const faqData = buildFaqStructuredData(answers);

  const bestRows = [
    usRow(locale, compareT, params),
    ...BEST_TABLE_KEYS.map((key) =>
      platformRow(PLATFORMS[key], locale, compareT),
    ),
  ];

  const section = (id: QuestionId): ReactNode => {
    switch (id) {
      case "best":
        return (
          <>
            <ArticleP>{t("best.tableIntro", vars)}</ArticleP>
            <CompareTable rows={bestRows} locale={locale} />
            <ReadMore
              links={[
                {
                  href: `/${locale}${COMPARE_HUB_PATH}`,
                  label: t("best.link", vars),
                },
              ]}
            />
          </>
        );
      case "different":
        return (
          <ReadMore
            links={[
              {
                href: `/${locale}${COMPARE_HUB_PATH}`,
                label: t("different.link", vars),
              },
              {
                href: `/${locale}/story/self-host`,
                label: t("selfHost.link"),
              },
            ]}
          />
        );
      case "chatgpt":
        return (
          <>
            <ArticleP>{t("chatgpt.tableIntro")}</ArticleP>
            <SimpleTable
              head={[
                t("chatgpt.colOption"),
                t("chatgpt.colRefusals"),
                t("chatgpt.colWorldview"),
                t("chatgpt.colExamples", { appName }),
              ]}
              rows={[
                {
                  key: "gpt",
                  cells: [
                    t("chatgpt.gpt.name"),
                    t("chatgpt.gpt.refusals"),
                    t("chatgpt.gpt.worldview"),
                    t("chatgpt.gptExamples"),
                  ],
                },
                {
                  key: "abliterated",
                  cells: [
                    t("chatgpt.abliterated.name"),
                    t("chatgpt.abliterated.refusals"),
                    t("chatgpt.abliterated.worldview"),
                    namesOf("abliterated"),
                  ],
                },
                {
                  key: "ownWorldview",
                  cells: [
                    t("chatgpt.ownWorldview.name"),
                    t("chatgpt.ownWorldview.refusals"),
                    t("chatgpt.ownWorldview.worldview"),
                    namesOf("ownWorldview"),
                  ],
                },
              ]}
            />
            <ReadMore
              links={[
                ...post(
                  "chatgpt-alternative-without-filters",
                  t("chatgpt.link"),
                ),
                ...post(
                  "chatgpt-jailbreak-alternative",
                  t("chatgpt.jailbreakLink"),
                ),
              ]}
            />
          </>
        );
      case "abliterated":
        return (
          <>
            <ArticleP>{t("abliterated.tableIntro")}</ArticleP>
            <SimpleTable
              head={[
                t("abliterated.colMethod"),
                t("abliterated.colChanges"),
                t("abliterated.colStays"),
                t("abliterated.colExamples", { appName }),
              ]}
              rows={METHOD_KINDS.map((kind) => ({
                key: kind,
                cells: [
                  t(`abliterated.rows.${kind}.method`),
                  t(`abliterated.rows.${kind}.changes`),
                  t(`abliterated.rows.${kind}.stays`),
                  namesOf(kind),
                ],
              }))}
            />
            <ReadMore
              links={[
                ...post(
                  "abliterated-vs-uncensored-models",
                  t("abliterated.link"),
                ),
                {
                  href: `/${locale}${TOPIC_HUB_PATHS.abliterated}`,
                  label: t("abliterated.hubLink"),
                },
              ]}
            />
          </>
        );
      case "models":
        return (
          <>
            <SimpleTable
              head={[
                t("models.colModel"),
                t("models.colKind"),
                t("models.colContext"),
                t("models.colCredits"),
              ]}
              minWidth="min-w-0"
              rows={models.map((model) => ({
                key: model.id,
                href: modelHref(locale, model.slug),
                cells: [
                  model.name,
                  modelsT(`uncensoredKind.${model.kind}.name`),
                  formatTokenCount(model.contextWindow),
                  formatNumber(model.creditsPerMessage, locale),
                ],
              }))}
            />
            <ArticleP>{t("models.footnote", vars)}</ArticleP>
            <ReadMore
              links={[
                {
                  href: `/${locale}${TOPIC_HUB_PATHS.uncensored}`,
                  label: t("models.link"),
                },
              ]}
            />
          </>
        );
      case "free":
        return (
          <ReadMore
            links={[
              ...post("ai-chat-no-sign-up", t("free.noSignUpLink")),
              ...post("free-uncensored-ai", t("free.link")),
            ]}
          />
        );
      case "noSignUp":
        return (
          <ReadMore
            links={[
              ...post("ai-chat-no-sign-up", t("free.noSignUpLink")),
              {
                href: `/${locale}${TOPIC_HUB_PATHS.uncensored}`,
                label: chatT("title"),
              },
            ]}
          />
        );
      case "price":
        return (
          <>
            <SimpleTable
              head={[
                t("price.colPlan"),
                t("price.colPrice"),
                t("price.colCredits"),
              ]}
              minWidth="min-w-0"
              rows={plans.map((plan) => ({
                key: plan.name,
                cells: [plan.name, plan.price, plan.credits],
              }))}
            />
            <ReadMore
              links={[
                {
                  href: `/${locale}/subscription/overview`,
                  label: t("price.link"),
                },
              ]}
            />
          </>
        );
      case "payment":
        return (
          <ReadMore
            links={[
              {
                href: `/${locale}/subscription/overview`,
                label: t("payment.link"),
              },
            ]}
          />
        );
      case "api":
        return (
          <ReadMore
            links={[
              ...post("uncensored-llm-api", t("api.link")),
              { href: `/${locale}/docs/api`, label: t("api.docsLink") },
            ]}
          />
        );
      case "selfHost":
        return (
          <Div className="flex flex-col items-start">
            <CardLink
              href={`/${locale}/story/self-host`}
              label={t("selfHost.link")}
            />
            <ExternalLink
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${LINK_CLASS} inline-flex min-h-11 items-center text-sm`}
            >
              {t("selfHost.repoLink")}
            </ExternalLink>
          </Div>
        );
      case "privacy":
        return (
          <ReadMore
            links={[
              {
                href: `/${locale}/story/privacy-policy`,
                label: t("privacy.link"),
              },
            ]}
          />
        );
      case "legal":
        return null;
      case "nsfw":
        return (
          <ReadMore
            links={[
              ...post("uncensored-ai-writer", t("nsfw.link")),
              ...post("ai-roleplay-without-filter", t("nsfw.roleplayLink")),
              ...post("uncensored-ai-image-generator", t("nsfw.imageLink")),
              ...post("ai-video-generators-compared", t("nsfw.videoLink")),
            ]}
          />
        );
      case "gpu":
        return (
          <ReadMore links={post("uncensored-llm-without-gpu", t("gpu.link"))} />
        );
    }
  };

  const back = {
    href: `/${locale}${TOPIC_HUB_PATHS.uncensored}`,
    label: t("back"),
  };

  return (
    <Div className="min-h-screen bg-background">
      <JsonLd id="uncensored-faq-structured-data" data={structuredData} />
      <JsonLd id="faq-structured-data" data={faqData} />
      <ArticleHeader
        back={back}
        category={t("hero.category")}
        readTime={t("hero.readTime")}
        date={t("hero.updated", vars)}
        title={title}
        subtitle={t("hero.subtitle")}
      />

      <ArticleBody>
        <Div className="flex flex-col gap-5">
          <ArticleLead>{t("lead", vars)}</ArticleLead>
          <Callout icon={Info} tone="neutral">
            {t("disclosure")}
          </Callout>
          <Div className="flex flex-col gap-2 rounded-xl border border-border bg-card p-5">
            <Span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {t("toc")}
            </Span>
            <Div className="flex flex-col gap-1">
              {answers.map(({ id, anchor, question }) => (
                <ExternalLink
                  key={id}
                  href={`#${anchor}`}
                  className={`${LINK_CLASS} inline-flex min-h-9 items-center text-sm`}
                >
                  {question}
                </ExternalLink>
              ))}
            </Div>
          </Div>
        </Div>

        <ArticleSection
          id={KEY_FACTS_ANCHOR}
          title={keyFactsT("heading", { appName, count: keyFacts.length })}
          intro={keyFactsT("intro")}
        >
          <ArticleList ordered items={keyFacts.map((fact) => fact.text)} />
        </ArticleSection>

        {answers.map(({ id, anchor, question, answer }) => (
          <ArticleSection key={id} id={anchor} title={question}>
            <ArticleP>{answer}</ArticleP>
            {section(id)}
          </ArticleSection>
        ))}

        <ArticleEnd
          back={back}
          title={t("cta.title")}
          subtitle={t("cta.subtitle", vars)}
          actions={
            <>
              <Cta
                href={`/${locale}/threads/incognito/new`}
                label={t("cta.try")}
                icon={MessageSquare}
              />
              <Cta
                href={`/${locale}${TOPIC_HUB_PATHS.uncensored}`}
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

export default async function UncensoredAiFaqPage(
  props: Props,
): Promise<JSX.Element> {
  return <TanstackPage {...await tanstackLoader(props)} />;
}
