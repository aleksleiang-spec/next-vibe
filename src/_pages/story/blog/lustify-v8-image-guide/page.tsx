/**
 * Blog post: Lustify v8 in depth. What the model is, which controls reach it
 * on this platform, a non-explicit portrait workflow and how it compares to
 * the other uncensored image models on the same balance.
 * /[locale]/story/blog/lustify-v8-image-guide
 *
 * Price, tier and inputs come from the image model registry
 * (src/vibe/agent/image-generation/models.ts) with the billing rounding
 * (chargeForRouteCredits). The five pixel sizes mirror VENICE_SIZES in
 * src/vibe/agent/image-generation/providers/venice.ts. Third-party facts
 * (base model, prompt limit, steps, versions) were checked on 2026-12-03
 * against the sources listed in SOURCES.
 */

import type { Metadata } from "next";
import {
  type AgentEnvAvailability,
  getEnvAvailability,
} from "next-vibe/agent/env-availability";
import {
  getImageGenModelById,
  ImageGenModelId,
} from "next-vibe/agent/image-generation/models";
import { CommercialUse } from "next-vibe/agent/models/commercial-use/enum";
import {
  chargeForRouteCredits,
  isModelOptionImageBased,
} from "next-vibe/agent/models/models";
import { ContentLevel } from "next-vibe/agent/skills/enum";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { formatCurrency } from "next-vibe/core/i18n/core/localization-utils";
import { metadataGenerator } from "next-vibe/core/i18n/core/metadata";
import { Div } from "next-vibe/ui/components/div";
import { AlertTriangle } from "next-vibe/ui/components/icons/AlertTriangle";
import { Image as ImageIcon } from "next-vibe/ui/components/icons/Image";
import { Layers } from "next-vibe/ui/components/icons/Layers";
import { Pencil } from "next-vibe/ui/components/icons/Pencil";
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
import { createHref } from "@/_pages/create/_shared/create-kinds";
import { formatNumber } from "@/_pages/models/_shared/model-format";
import { listMediaFacts } from "@/_pages/models/_shared/model-media-facts";
import { configScopedTranslation } from "@/env/i18n";
import {
  FREE_CREDIT_ALLOWANCE,
  STANDARD_MARKUP_PERCENTAGE,
} from "@/products/constants";
import {
  formatCreditUnitPrice,
  getCreditUnitPrice,
} from "@/products/credit-money";
import { ProductIds, productsRepository } from "@/products/platform-products";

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
import {
  Callout,
  CardLink,
  Cta,
  Step,
  StepList,
} from "../../_shared/marketing";
import { requireBlogPostLocale } from "../post-locale";
import { blogPostSeoLocales } from "../posts-meta";
import { scopedTranslation } from "./i18n";

export const revalidate = 3600;

const SLUG = "lustify-v8-image-guide";

/** Runs in the "change one thing per run" example. */
const ITERATION_RUNS = 10;

/** Pixel sizes Venice's generation endpoint accepts (VENICE_SIZES in venice.ts). */
const VENICE_PIXEL_SIZES =
  "1024×1024, 1536×1024, 1024×1536, 1792×1024, 1024×1792";

const SOURCES: readonly {
  key: "veniceModels" | "civitai" | "registry" | "integration";
  url: string;
}[] = [
  {
    key: "veniceModels",
    url: "https://api.venice.ai/api/v1/models?type=image",
  },
  {
    key: "civitai",
    url: "https://civitai.com/models/573152/lustify-sdxl-nsfw-checkpoint",
  },
  {
    key: "registry",
    url: "https://github.com/techfreaque/next-vibe/blob/main/src/vibe/agent/image-generation/models.ts",
  },
  {
    key: "integration",
    url: "https://github.com/techfreaque/next-vibe/blob/main/src/vibe/agent/image-generation/providers/venice.ts",
  },
];

type ControlKey =
  | "prompt"
  | "aspect"
  | "quality"
  | "reference"
  | "negative"
  | "seed"
  | "upscale";

const CONTROLS: readonly {
  key: ControlKey;
  status: "works" | "noEffect" | "notAvailable";
}[] = [
  { key: "prompt", status: "works" },
  { key: "aspect", status: "works" },
  { key: "quality", status: "noEffect" },
  { key: "reference", status: "notAvailable" },
  { key: "negative", status: "notAvailable" },
  { key: "seed", status: "notAvailable" },
  { key: "upscale", status: "notAvailable" },
];

const WORKFLOW_STEPS: readonly (
  | "open"
  | "prompt"
  | "ratio"
  | "iterate"
  | "keep"
)[] = ["open", "prompt", "ratio", "iterate", "keep"];

type BestForKey = "lustify" | "chroma" | "qwenEdit" | "fireRed";

const BEST_FOR: ReadonlyMap<string, BestForKey> = new Map<string, BestForKey>([
  [ImageGenModelId.LUSTIFY_V8, "lustify"],
  [ImageGenModelId.CHROMA, "chroma"],
  [ImageGenModelId.QWEN_EDIT, "qwenEdit"],
  [ImageGenModelId.FIRERED_IMAGE_EDIT, "fireRed"],
]);

const FAQ_KEYS: readonly (
  | "what"
  | "free"
  | "chroma"
  | "reference"
  | "negative"
  | "versions"
  | "commercial"
)[] = [
  "what",
  "free",
  "chroma",
  "reference",
  "negative",
  "versions",
  "commercial",
];

interface Props {
  params: Promise<{ locale: CountryLanguage }>;
}

/** One live uncensored image model with a flat per-image price. */
export interface UncensoredImageRow {
  id: ImageGenModelId;
  slug: string;
  name: string;
  edits: boolean;
  /** Our catalog marks commercial use of outputs as restricted. */
  restricted: boolean;
  credits: number;
  price: string;
}

export interface LustifyGuidePageData {
  locale: CountryLanguage;
  /** Live uncensored image models, cheapest first. */
  rows: UncensoredImageRow[];
  subPrice: string;
}

function buildRows(
  locale: CountryLanguage,
  availability: AgentEnvAvailability,
): UncensoredImageRow[] {
  const { amount, currency } = getCreditUnitPrice(locale);
  return listMediaFacts(availability)
    .filter(
      (facts) =>
        facts.type === "image" &&
        !facts.isLegacy &&
        facts.content === ContentLevel.UNCENSORED,
    )
    .flatMap((facts) => {
      const id = Object.values(ImageGenModelId).find(
        (value) => value === facts.modelId,
      );
      if (id === undefined) {
        return [];
      }
      const option = getImageGenModelById(id);
      if (
        option === undefined ||
        option.id !== id ||
        !isModelOptionImageBased(option)
      ) {
        return [];
      }
      const credits = chargeForRouteCredits(option, option.creditCostPerImage);
      if (credits <= 0) {
        return [];
      }
      return [
        {
          id,
          slug: facts.slug,
          name: facts.name,
          edits: facts.inputs.includes("image"),
          restricted: facts.commercialUse?.status === CommercialUse.RESTRICTED,
          credits,
          price: formatCurrency(credits * amount, currency, locale),
        },
      ];
    })
    .toSorted((a, b) => a.credits - b.credits);
}

export async function tanstackLoader({
  params,
}: Props): Promise<LustifyGuidePageData> {
  const locale = requireBlogPostLocale(SLUG, (await params).locale);
  const availability = await getEnvAvailability();
  const subscription =
    productsRepository.getProducts(locale)[ProductIds.SUBSCRIPTION];
  return {
    locale,
    rows: buildRows(locale, availability),
    subPrice: formatCurrency(subscription.price, subscription.currency, locale),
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

const LINK_CLASS =
  "font-medium text-primary underline-offset-4 hover:underline";

function sourceHost(url: string): string {
  return new URL(url).hostname.replace(/^www\./, "");
}

export function TanstackPage({
  locale,
  rows,
  subPrice,
}: LustifyGuidePageData): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const { t: configT } = configScopedTranslation.scopedT(locale);
  const appName = configT("appName");
  const back = { href: `/${locale}/story/blog`, label: t("hero.backToBlog") };
  const num = (value: number): string => formatNumber(value, locale);
  const { amount, currency } = getCreditUnitPrice(locale);

  const lustify = rows.find((row) => row.id === ImageGenModelId.LUSTIFY_V8);
  const chroma = rows.find((row) => row.id === ImageGenModelId.CHROMA);
  const lustifyCredits = lustify?.credits ?? 0;
  const tenRuns = lustifyCredits * ITERATION_RUNS;
  const stats = {
    appName,
    credits: num(lustifyCredits),
    price: lustify?.price ?? "",
    markup: Math.round(STANDARD_MARKUP_PERCENTAGE * 100),
    creditValue: formatCreditUnitPrice(locale),
    runs: ITERATION_RUNS,
    tenRuns: num(tenRuns),
    tenRunsPrice: formatCurrency(tenRuns * amount, currency, locale),
    guestCredits: FREE_CREDIT_ALLOWANCE.guest,
    freeImages:
      lustifyCredits > 0
        ? Math.floor(FREE_CREDIT_ALLOWANCE.guest / lustifyCredits)
        : 0,
    chromaCredits: num(chroma?.credits ?? 0),
    sizes: VENICE_PIXEL_SIZES,
    subPrice,
    count: rows.length,
  };
  const generatorHref = createHref(locale, "image", ImageGenModelId.LUSTIFY_V8);
  const restricted = lustify?.restricted === true;
  const faq = FAQ_KEYS.filter((key) => key !== "commercial" || restricted).map(
    (key) => ({
      key,
      question: t(`faq.${key}.q`, stats),
      answer: t(`faq.${key}.a`, stats),
    }),
  );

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
          <ArticleP>{t("intro.p2")}</ArticleP>
          {lustify === undefined && (
            <Callout icon={AlertTriangle} tone="warning">
              {t("intro.unavailable")}
            </Callout>
          )}
        </Div>

        <ArticleSection
          id="identity"
          title={t("identity.title")}
          intro={t("identity.intro")}
        >
          <ArticleList
            items={[
              t("identity.base", stats),
              t("identity.provider"),
              t("identity.input"),
              t("identity.prompt"),
              t("identity.steps", stats),
              ...(lustify === undefined ? [] : [t("identity.price", stats)]),
              t("identity.tier"),
            ]}
          />
          {lustify !== undefined && (
            <CardLink
              href={`/${locale}/models/${lustify.slug}`}
              label={t("identity.modelPage")}
            />
          )}
        </ArticleSection>

        <ArticleSection
          id="controls"
          title={t("controls.title")}
          intro={t("controls.intro")}
        >
          <ArticleScroll>
            <Div className="overflow-hidden rounded-xl border border-border bg-card">
              <Table className="min-w-[36rem]">
                <TableHeader>
                  <TableRow className="bg-muted/50 hover:bg-muted/50">
                    {(["colControl", "colStatus", "colEffect"] as const).map(
                      (col) => (
                        <TableHead
                          key={col}
                          className="text-xs font-semibold uppercase tracking-wide"
                        >
                          {t(`controls.${col}`)}
                        </TableHead>
                      ),
                    )}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {CONTROLS.map((control) => (
                    <TableRow key={control.key}>
                      <TableCell className="align-top font-medium text-foreground">
                        {t(`controls.rows.${control.key}.name`)}
                      </TableCell>
                      <TableCell className="align-top text-sm text-muted-foreground">
                        {t(`controls.status.${control.status}`)}
                      </TableCell>
                      <TableCell className="align-top text-sm text-muted-foreground">
                        {t(`controls.rows.${control.key}.effect`, stats)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Div>
          </ArticleScroll>
        </ArticleSection>

        <ArticleSection
          id="workflow"
          title={t("workflow.title")}
          intro={t("workflow.intro")}
        >
          <StepList>
            {WORKFLOW_STEPS.map((step, index) => (
              <Step
                key={step}
                number={index + 1}
                title={t(`workflow.steps.${step}.title`)}
                description={t(`workflow.steps.${step}.body`, stats)}
              />
            ))}
          </StepList>
          <Callout icon={Pencil} tone="neutral">
            <Span className="block text-sm font-semibold">
              {t("workflow.exampleLabel")}
            </Span>
            <Span className="mt-1 block font-mono text-sm">
              {t("workflow.example")}
            </Span>
            <Span className="mt-2 block text-sm text-muted-foreground">
              {t("workflow.exampleNote")}
            </Span>
          </Callout>
          <CardLink href={generatorHref} label={t("workflow.generatorLink")} />
        </ArticleSection>

        <ArticleSection
          id="decide"
          title={t("decide.title")}
          intro={t("decide.intro")}
        >
          <ArticleH3>{t("decide.useTitle")}</ArticleH3>
          <ArticleList
            items={[t("decide.use.people"), t("decide.use.volume", stats)]}
          />
          <ArticleH3>{t("decide.skipTitle")}</ArticleH3>
          <ArticleList
            items={[
              t("decide.skip.styles"),
              t("decide.skip.edit"),
              t("decide.skip.text"),
              t("decide.skip.scenes"),
            ]}
          />
        </ArticleSection>

        {rows.length > 0 && (
          <ArticleSection
            id="compare"
            title={t("compare.title")}
            intro={t("compare.intro", stats)}
          >
            <ArticleScroll>
              <Div className="overflow-hidden rounded-xl border border-border bg-card">
                <Table className="min-w-[36rem]">
                  <TableHeader>
                    <TableRow className="bg-muted/50 hover:bg-muted/50">
                      {(
                        [
                          "colModel",
                          "colInput",
                          "colCredits",
                          "colBestFor",
                        ] as const
                      ).map((col) => (
                        <TableHead
                          key={col}
                          className="text-xs font-semibold uppercase tracking-wide"
                        >
                          {t(`compare.${col}`)}
                        </TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rows.map((row) => (
                      <TableRow key={row.id} data-model={row.id}>
                        <TableCell className="align-top">
                          <Link
                            href={`/${locale}/models/${row.slug}`}
                            className={LINK_CLASS}
                          >
                            {row.name}
                          </Link>
                        </TableCell>
                        <TableCell className="align-top text-sm text-muted-foreground">
                          {row.edits
                            ? t("compare.inputEdit")
                            : t("compare.inputText")}
                        </TableCell>
                        <TableCell className="align-top text-sm tabular-nums text-foreground">
                          {num(row.credits)}
                          <Span className="block text-xs text-muted-foreground">
                            {row.price}
                          </Span>
                        </TableCell>
                        <TableCell className="align-top text-sm text-muted-foreground">
                          {t(
                            `compare.bestFor.${BEST_FOR.get(row.id) ?? "other"}`,
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Div>
            </ArticleScroll>
            <CardLink
              href={`/${locale}/story/blog/uncensored-ai-image-generator`}
              label={t("compare.allLink")}
            />
          </ArticleSection>
        )}

        <ArticleSection
          id="limits"
          title={t("limits.title")}
          intro={t("limits.intro")}
        >
          <ArticleList
            items={[
              t("limits.textOnly"),
              t("limits.noSeed"),
              t("limits.prompt"),
              t("limits.weak"),
              ...(restricted ? [t("limits.commercial")] : []),
              t("limits.law"),
            ]}
          />
          <Callout icon={AlertTriangle} tone="warning">
            {t("limits.callout")}
          </Callout>
        </ArticleSection>

        <ArticleSection id="faq" title={t("faq.title")}>
          <JsonLd
            id="faq-structured-data"
            data={buildFaqStructuredData(
              faq.map(({ question, answer }) => ({ question, answer })),
            )}
          />
          {faq.map(({ key, question, answer }) => (
            <Div key={key} className="flex flex-col gap-2">
              <ArticleH3>{question}</ArticleH3>
              <ArticleP>{answer}</ArticleP>
            </Div>
          ))}
          <Div className="flex flex-col">
            <CardLink
              href={`/${locale}/story/blog/ai-roleplay-without-filter`}
              label={t("faq.roleplayLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/abliterated-vs-uncensored-models`}
              label={t("faq.abliteratedLink")}
            />
            <CardLink
              href={`/${locale}/story/uncensored-ai-faq`}
              label={t("faq.faqLink")}
            />
            <CardLink
              href={`/${locale}/subscription/overview`}
              label={t("faq.pricingLink")}
            />
          </Div>
        </ArticleSection>

        <ArticleSection
          id="sources"
          title={t("sources.title")}
          intro={t("sources.intro")}
        >
          <ArticleList
            items={SOURCES.map((source) => (
              <Span key={source.key}>
                {t(`sources.items.${source.key}`)}{" "}
                <ExternalLink
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className={LINK_CLASS}
                >
                  {sourceHost(source.url)}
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
                href={generatorHref}
                label={t("cta.generate")}
                icon={ImageIcon}
              />
              <Cta
                href={`/${locale}/story/blog/uncensored-ai-image-generator`}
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

export default async function LustifyGuidePostPage({
  params,
}: Props): Promise<JSX.Element> {
  const data = await tanstackLoader({ params });
  return <TanstackPage {...data} />;
}
