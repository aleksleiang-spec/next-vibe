/**
 * Public model directory: /[locale]/models
 * Every public chat model grouped by content tier, with search.
 */

import type { Metadata } from "next";
import { getEnvAvailability } from "next-vibe/agent/env-availability";
import { getAvailableChatModelCount } from "next-vibe/agent/models/all-models";
import { isUncensoredContent } from "next-vibe/agent/models/uncensored-consent/constants";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { metadataGenerator } from "next-vibe/core/i18n/core/metadata";
import { Div } from "next-vibe/ui/components/div";
import { JsonLd, type JsonLdNode } from "next-vibe/ui/components/json-ld";
import { Link } from "next-vibe/ui/components/link";
import { Section } from "next-vibe/ui/components/section";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "next-vibe/ui/components/table";
import { H2, H3, P } from "next-vibe/ui/components/typography";
import type { JSX } from "react";

import { getApiAccessPrices } from "@/api-keys/access";
import { configScopedTranslation } from "@/env/i18n";
import { FREE_CREDIT_ALLOWANCE } from "@/products/constants";

import { buildFaqStructuredData } from "../_components/faq-structured-data";
import { buildBreadcrumbList } from "../_components/structured-data";
import {
  CommercialUseOverview,
  type CommercialUseRow,
} from "../create/_shared/commercial-use-overview";
import type { CreateKind } from "../create/_shared/create-kinds";
import { ArticleScroll, InlineCode } from "../story/_shared/article";
import { CONTAINER } from "../story/_shared/marketing";
import type { UncensoredRow } from "../story/blog/uncensored-rows";
import { loadUncensoredRows } from "../story/blog/uncensored-rows-data";
import { CompareSection } from "../story/compare/_shared/compare-ui";
import {
  CATALOG_DEFINITIONS,
  type CatalogMediaModelCounts,
  type CatalogType,
  getCatalogMediaModelCounts,
  listCatalogEntries,
} from "./_shared/model-catalog-entries";
import {
  buildModelDirectory,
  type DirectoryGroup,
  ModelDirectory,
} from "./_shared/model-directory";
import { formatTokenCount } from "./_shared/model-facts";
import { formatNumber, modelHref } from "./_shared/model-format";
import { listMediaFacts } from "./_shared/model-media-facts";
import {
  ModelApiDocsLink,
  ModelPricingLink,
} from "./_shared/model-research-links";
import { scopedTranslation } from "./i18n";
import { ModelsIndexClient } from "./page-client";

export const revalidate = 3600;

/** Media catalog tabs and the Studio tool each one maps to. */
const MEDIA_KINDS: [CatalogType, CreateKind][] = [
  ["image", "image"],
  ["video", "video"],
  ["audio", "music"],
  ["tts", "speech"],
  ["stt", "transcribe"],
];

/** Every current media model with its commercial-use label. */
function commercialUseRows(
  locale: CountryLanguage,
  availability: Awaited<ReturnType<typeof getEnvAvailability>>,
): CommercialUseRow[] {
  return MEDIA_KINDS.flatMap(([type, kind]) =>
    listCatalogEntries(type, { availability }).flatMap((entry) => {
      const defKey = entry.key.slice(type.length + 1);
      const info = CATALOG_DEFINITIONS[type][defKey]?.commercialUse;
      return info && !entry.isLegacy
        ? [
            {
              id: entry.key,
              name: entry.name,
              kind,
              info,
              href: entry.slug ? `/${locale}/models/${entry.slug}` : null,
            },
          ]
        : [];
    }),
  );
}

interface Props {
  params: Promise<{ locale: CountryLanguage }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { t } = scopedTranslation.scopedT(locale);
  const { t: configT } = configScopedTranslation.scopedT(locale);
  const appName = configT("appName");
  const count = getAvailableChatModelCount(false, await getEnvAvailability());
  return metadataGenerator(locale, {
    path: "models",
    title: t("meta.index.title", { appName, count }),
    category: t("meta.category"),
    description: t("meta.index.description", { appName }),
    imageAlt: t("meta.index.imageAlt", { appName }),
    keywords: [t("meta.index.keywords", { appName })],
  });
}

export interface ModelsIndexPageData {
  locale: CountryLanguage;
  /** Public chat-model count, same figure as the rest of the site */
  chatModelCount: number;
  mediaModelCounts: CatalogMediaModelCounts;
  /** Every model page as a plain link list (crawlable, incl. legacy + media). */
  directory: DirectoryGroup[];
  /** Live uncensored chat models, cheapest first, for the answer-first table & ItemList JSON-LD. */
  uncensoredRows: UncensoredRow[];
  /** Live uncensored image model count. */
  uncensoredImageCount: number;
  /** Entry price that unlocks API keys (lowest paid plan). */
  apiSubPrice: string;
  /** BreadcrumbList JSON-LD: Home > Models. */
  structuredData: JsonLdNode;
  /** ItemList JSON-LD of live uncensored chat models. */
  uncensoredItemList: JsonLdNode | null;
  /** License status of every media model, for the commercial-use overview. */
  commercialUse: CommercialUseRow[];
}

export async function tanstackLoader({
  params,
}: Props): Promise<ModelsIndexPageData> {
  const { locale } = await params;
  const [availability, uncensoredRows] = await Promise.all([
    getEnvAvailability(),
    loadUncensoredRows(locale),
  ]);
  const { t } = scopedTranslation.scopedT(locale);
  const { t: configT } = configScopedTranslation.scopedT(locale);
  const baseUrl = configT("websiteUrl").replace(/\/+$/, "");
  const uncensoredImageCount = listMediaFacts(availability).filter(
    (model) =>
      !model.isLegacy &&
      model.type === "image" &&
      isUncensoredContent(model.content),
  ).length;
  const uncensoredItemList: JsonLdNode | null =
    uncensoredRows.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: t("uncensoredList.heading"),
          numberOfItems: uncensoredRows.length,
          itemListElement: uncensoredRows.map((row, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: row.name,
            url: `${baseUrl}/${locale}/models/${row.slug}`,
          })),
        }
      : null;
  return {
    locale,
    directory: buildModelDirectory(availability),
    uncensoredRows,
    uncensoredImageCount,
    apiSubPrice: getApiAccessPrices(locale).subPrice,
    structuredData: {
      "@context": "https://schema.org",
      ...buildBreadcrumbList(locale, [
        { name: t("breadcrumb.models"), path: "/models" },
      ]),
    },
    uncensoredItemList,
    chatModelCount: getAvailableChatModelCount(false, availability),
    mediaModelCounts: getCatalogMediaModelCounts(availability),
    commercialUse: commercialUseRows(locale, availability),
  };
}

function UncensoredModelsAnswerSection({
  locale,
  rows,
  uncensoredImageCount,
  apiSubPrice,
}: {
  locale: CountryLanguage;
  rows: readonly UncensoredRow[];
  uncensoredImageCount: number;
  apiSubPrice: string;
}): JSX.Element | null {
  if (rows.length === 0) {
    return null;
  }
  const { t } = scopedTranslation.scopedT(locale);
  const { t: configT } = configScopedTranslation.scopedT(locale);
  const appName = configT("appName");
  const cheapest = rows[0];
  const priciest = rows.at(-1);
  const apiCount = rows.filter((row) => row.apiCallable).length;
  const sample = rows
    .slice(0, 5)
    .map((row) => row.name)
    .join(", ");
  const faqVars = {
    appName,
    chatCount: rows.length,
    imageCount: uncensoredImageCount,
    sample,
    minCredits: formatNumber(cheapest?.creditsPerMessage ?? 0, locale),
    minMoney: cheapest?.messagePrice ?? "",
    maxCredits: formatNumber(priciest?.creditsPerMessage ?? 0, locale),
    maxMoney: priciest?.messagePrice ?? "",
    guestCredits: formatNumber(FREE_CREDIT_ALLOWANCE.guest, locale),
    apiCount,
    apiSubPrice,
  };
  const faqItems = [
    {
      key: "available",
      question: t("uncensoredList.faq.available.q"),
      answer: t("uncensoredList.faq.available.a", faqVars),
    },
    {
      key: "cost",
      question: t("uncensoredList.faq.cost.q"),
      answer: t("uncensoredList.faq.cost.a", faqVars),
    },
    {
      key: "api",
      question: t("uncensoredList.faq.api.q"),
      answer: t("uncensoredList.faq.api.a", faqVars),
    },
  ];

  return (
    <Section
      id="uncensored-models-list"
      className={`${CONTAINER} border-t border-border py-12 md:py-16`}
    >
      <JsonLd
        id="models-uncensored-faq"
        data={buildFaqStructuredData(
          faqItems.map(({ question, answer }) => ({ question, answer })),
        )}
      />
      <Div className="max-w-3xl">
        <H2 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          {t("uncensoredList.heading")}
        </H2>
        <P className="mt-3 text-base leading-relaxed text-muted-foreground">
          {t("uncensoredList.intro", {
            chatCount: rows.length,
            imageCount: uncensoredImageCount,
          })}
        </P>
        <P className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {t("uncensoredList.kinds")}
        </P>
      </Div>

      <Div className="mt-6">
        <ArticleScroll>
          <Div className="overflow-hidden rounded-xl border border-border bg-card">
            <Table className="min-w-[46rem]">
              <TableHeader>
                <TableRow className="bg-muted/50 hover:bg-muted/50">
                  <TableHead className="text-xs font-semibold uppercase tracking-wide">
                    {t("uncensoredList.colModel")}
                  </TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wide">
                    {t("uncensoredList.colType")}
                  </TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wide">
                    {t("uncensoredList.colContext")}
                  </TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wide">
                    {t("uncensoredList.colCredits")}
                  </TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wide">
                    {t("uncensoredList.colApiId")}
                  </TableHead>
                  <TableHead className="text-xs font-semibold uppercase tracking-wide">
                    {t("uncensoredList.colTry")}
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((row) => (
                  <TableRow key={row.id} data-uncensored-model={row.id}>
                    <TableCell className="align-top font-medium">
                      <Link
                        href={modelHref(locale, row.slug)}
                        className="text-primary underline-offset-4 hover:underline"
                      >
                        {row.name}
                      </Link>
                    </TableCell>
                    <TableCell className="align-top text-sm text-muted-foreground">
                      {row.kind === null
                        ? row.tier
                        : t(`uncensoredKind.${row.kind}.name`)}
                    </TableCell>
                    <TableCell className="align-top text-sm tabular-nums text-muted-foreground">
                      {formatTokenCount(row.contextWindow)}
                    </TableCell>
                    <TableCell className="align-top text-sm tabular-nums text-muted-foreground">
                      {t("uncensoredList.creditsValue", {
                        credits: formatNumber(row.creditsPerMessage, locale),
                        money: row.messagePrice,
                      })}
                    </TableCell>
                    <TableCell className="align-top text-sm text-muted-foreground">
                      {row.apiCallable ? (
                        <InlineCode>{row.id}</InlineCode>
                      ) : (
                        t("facts.notListed")
                      )}
                    </TableCell>
                    <TableCell className="align-top text-sm">
                      <Link
                        href={row.chatHref}
                        className="font-medium text-primary underline-offset-4 hover:underline"
                      >
                        {t("uncensoredList.tryLink", { model: row.name })}
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Div>
        </ArticleScroll>
      </Div>

      <Div className="mt-10 max-w-3xl">
        <H3 className="text-lg font-semibold text-foreground">
          {t("uncensoredList.faqHeading")}
        </H3>
        <Div className="mt-4 flex flex-col gap-5">
          {faqItems.map(({ key, question, answer }) => (
            <Div key={key}>
              <H3 className="text-base font-semibold text-foreground">
                {question}
              </H3>
              <P className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {answer}
              </P>
            </Div>
          ))}
        </Div>
      </Div>
    </Section>
  );
}

export function TanstackPage(data: ModelsIndexPageData): JSX.Element {
  const { t } = scopedTranslation.scopedT(data.locale);
  return (
    <>
      <JsonLd id="models-structured-data" data={data.structuredData} />
      {data.uncensoredItemList !== null && (
        <JsonLd
          id="models-uncensored-itemlist"
          data={data.uncensoredItemList}
        />
      )}
      <ModelsIndexClient
        locale={data.locale}
        chatModelCount={data.chatModelCount}
        mediaModelCounts={data.mediaModelCounts}
        researchLinks={
          <>
            <ModelPricingLink locale={data.locale} />
            <ModelApiDocsLink locale={data.locale} />
          </>
        }
        directorySection={
          <>
            <CommercialUseOverview
              locale={data.locale}
              rows={data.commercialUse}
              showKind
              className={`${CONTAINER} py-12 md:py-16`}
            />
            <UncensoredModelsAnswerSection
              locale={data.locale}
              rows={data.uncensoredRows}
              uncensoredImageCount={data.uncensoredImageCount}
              apiSubPrice={data.apiSubPrice}
            />
            <ModelDirectory locale={data.locale} groups={data.directory} />
            <Div className={`${CONTAINER} pb-4`}>
              <Link
                href={`/${data.locale}/models/compare`}
                className="text-primary underline"
              >
                {t("compareHub.title")}
              </Link>
            </Div>
            <CompareSection locale={data.locale} />
          </>
        }
      />
    </>
  );
}

export default async function ModelsIndexPage({
  params,
}: Props): Promise<JSX.Element> {
  const data = await tanstackLoader({ params });
  return <TanstackPage {...data} />;
}
