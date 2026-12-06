/**
 * Blog post: Seedream uncensored / NSFW.
 * /[locale]/story/blog/seedream-uncensored-guide
 *
 * Answers "seedream 4.5 nsfw" and "seedream uncensored" honestly: what the
 * two Seedream models are, how our catalog labels them (Open tier, not
 * Uncensored), where upstream moderation sits, and which image models to use
 * instead for explicit work. Tiers, legacy status, edit support and prices
 * per image are read live from the media registry (listMediaFacts). No
 * generated images or model outputs are shown or described.
 */

import type { Metadata } from "next";
import {
  type AgentEnvAvailability,
  getEnvAvailability,
} from "next-vibe/agent/env-availability";
import { ImageGenModelId } from "next-vibe/agent/image-generation/models";
import { ContentLevel } from "next-vibe/agent/skills/enum";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { metadataGenerator } from "next-vibe/core/i18n/core/metadata";
import { Div } from "next-vibe/ui/components/div";
import { Image as ImageIcon } from "next-vibe/ui/components/icons/Image";
import { MessageSquare } from "next-vibe/ui/components/icons/MessageSquare";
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
import { createHref } from "@/_pages/create/_shared/create-kinds";
import { formatMoney, tierName } from "@/_pages/models/_shared/model-format";
import { listMediaFacts } from "@/_pages/models/_shared/model-media-facts";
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
import {
  Callout,
  CardLink,
  Cta,
  Step,
  StepList,
} from "../../_shared/marketing";
import { LINK_CLASS } from "../../compare/_shared/compare-data";
import type { UsParams } from "../../compare/_shared/us-facts";
import { requireBlogPostLocale } from "../post-locale";
import { blogPostSeoLocales } from "../posts-meta";
import { scopedTranslation } from "./i18n";

export const revalidate = 3600;

const SLUG = "seedream-uncensored-guide";

const SEEDREAM_NEW = ImageGenModelId.SEEDREAM_5_5;
const SEEDREAM_OLD = ImageGenModelId.SEEDREAM_4_5;
const LUSTIFY = ImageGenModelId.LUSTIFY_V8;
const CHROMA = ImageGenModelId.CHROMA;
const QWEN_EDIT = ImageGenModelId.QWEN_EDIT;

/** Table order: the two Seedreams, then the uncensored picks. */
const MODEL_IDS: readonly ImageGenModelId[] = [
  SEEDREAM_NEW,
  SEEDREAM_OLD,
  LUSTIFY,
  CHROMA,
  QWEN_EDIT,
];

const FAQ_KEYS = ["nsfw", "filter", "which", "legacy", "edit", "free"] as const;

const SOURCES = [
  {
    key: "registry",
    url: "https://github.com/techfreaque/next-vibe/blob/main/src/vibe/agent/image-generation/models.ts",
  },
  { key: "openrouter", url: "https://openrouter.ai/api/v1/models" },
  {
    key: "veniceModels",
    url: "https://api.venice.ai/api/v1/models?type=image",
  },
] as const;

interface Props {
  params: Promise<{ locale: CountryLanguage }>;
}

/** One image model from the live media registry. */
export interface ImageRow {
  id: ImageGenModelId;
  slug: string;
  name: string;
  tier: string;
  uncensored: boolean;
  legacy: boolean;
  edits: boolean;
  price: string;
  createHref: string;
}

export interface SeedreamGuidePageData {
  locale: CountryLanguage;
  us: UsParams;
  rows: ImageRow[];
}

function buildRows(
  locale: CountryLanguage,
  availability: AgentEnvAvailability,
): ImageRow[] {
  const facts = listMediaFacts(availability);
  return MODEL_IDS.flatMap((id): ImageRow[] => {
    const entry = facts.find(
      (candidate) => candidate.type === "image" && candidate.modelId === id,
    );
    if (entry === undefined || entry.price === null) {
      return [];
    }
    return [
      {
        id,
        slug: entry.slug,
        name: entry.name,
        tier: tierName(entry.content, locale),
        uncensored: entry.content === ContentLevel.UNCENSORED,
        legacy: entry.isLegacy,
        edits: entry.inputs.includes("image"),
        price: formatMoney(entry.price.credits, locale),
        createHref: createHref(locale, "image", id),
      },
    ];
  });
}

export async function tanstackLoader({
  params,
}: Props): Promise<SeedreamGuidePageData> {
  const locale = requireBlogPostLocale(SLUG, (await params).locale);
  const { loadUsFacts, usParams } =
    await import("../../compare/_shared/us-facts");
  const [facts, availability] = await Promise.all([
    loadUsFacts(locale),
    getEnvAvailability(),
  ]);
  return {
    locale,
    us: usParams(facts),
    rows: buildRows(locale, availability),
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
}: SeedreamGuidePageData): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const back = { href: `/${locale}/story/blog`, label: t("hero.backToBlog") };
  const row = (id: ImageGenModelId): ImageRow | undefined =>
    rows.find((candidate) => candidate.id === id);
  const seedreamNew = row(SEEDREAM_NEW);
  const seedreamOld = row(SEEDREAM_OLD);
  const lustify = row(LUSTIFY);
  const chroma = row(CHROMA);
  const qwenEdit = row(QWEN_EDIT);
  const stats = {
    ...us,
    newName: seedreamNew?.name ?? "Seedream 5.5",
    oldName: seedreamOld?.name ?? "Seedream 4.5",
    newPrice: seedreamNew?.price ?? "",
    oldPrice: seedreamOld?.price ?? "",
    newTier: seedreamNew?.tier ?? "",
    lustifyName: lustify?.name ?? "Lustify v8",
    lustifyPrice: lustify?.price ?? "",
    chromaName: chroma?.name ?? "Chroma",
    chromaPrice: chroma?.price ?? "",
    editName: qwenEdit?.name ?? "Qwen Edit Uncensored",
    editPrice: qwenEdit?.price ?? "",
  };
  const faq = FAQ_KEYS.map((key) => ({
    key,
    question: t(`faq.${key}.q`, stats),
    answer: t(`faq.${key}.a`, stats),
  }));
  const uncensoredHref =
    lustify?.createHref ?? createHref(locale, "image", LUSTIFY);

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
              t("answer.tier", stats),
              t("answer.instead", stats),
              t("answer.edit", stats),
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
                <Table className="min-w-[38rem]">
                  <TableHeader>
                    <TableRow className="bg-muted/50 hover:bg-muted/50">
                      {(
                        [
                          "colModel",
                          "colTier",
                          "colEdits",
                          "colPrice",
                          "colTry",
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
                        </TableCell>
                        <TableCell className="align-top text-sm text-muted-foreground">
                          {entry.tier}
                        </TableCell>
                        <TableCell className="align-top text-sm text-muted-foreground">
                          {entry.edits ? t("models.yes") : t("models.no")}
                        </TableCell>
                        <TableCell className="align-top text-sm text-foreground">
                          {entry.price}
                        </TableCell>
                        <TableCell className="align-top text-sm">
                          <Link href={entry.createHref} className={LINK_CLASS}>
                            {t("models.tryLink")}
                          </Link>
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
          id="seedream"
          title={t("seedream.title")}
          intro={t("seedream.intro", stats)}
        >
          <ArticleList
            items={[
              t("seedream.edit", stats),
              t("seedream.refs", stats),
              t("seedream.old", stats),
              t("seedream.weak"),
            ]}
          />
        </ArticleSection>

        <ArticleSection
          id="tiers"
          title={t("tiers.title")}
          intro={t("tiers.intro")}
        >
          <ArticleH3>{t("tiers.openTitle")}</ArticleH3>
          <ArticleP>{t("tiers.open", stats)}</ArticleP>
          <ArticleH3>{t("tiers.uncensoredTitle", stats)}</ArticleH3>
          <ArticleP>{t("tiers.uncensored", stats)}</ArticleP>
          <Callout icon={ShieldOff} tone="neutral">
            {t("tiers.callout")}
          </Callout>
        </ArticleSection>

        <ArticleSection
          id="workflow"
          title={t("workflow.title")}
          intro={t("workflow.intro")}
        >
          <StepList>
            <Step number={1} title={t("workflow.oneTitle")}>
              {t("workflow.one", stats)}
            </Step>
            <Step number={2} title={t("workflow.twoTitle")}>
              {t("workflow.two", stats)}
            </Step>
            <Step number={3} title={t("workflow.threeTitle")}>
              {t("workflow.three", stats)}
            </Step>
            <Step number={4} title={t("workflow.fourTitle")}>
              {t("workflow.four")}
            </Step>
          </StepList>
          <Div className="flex flex-col">
            <CardLink
              href={uncensoredHref}
              label={t("workflow.createLink", stats)}
            />
            <CardLink
              href={`/${locale}/threads/incognito/new`}
              label={t("workflow.chatLink")}
            />
          </Div>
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
            {seedreamNew !== undefined && (
              <CardLink
                href={`/${locale}/models/${seedreamNew.slug}`}
                label={t("price.modelLink", { model: seedreamNew.name })}
              />
            )}
            {lustify !== undefined && (
              <CardLink
                href={`/${locale}/models/${lustify.slug}`}
                label={t("price.modelLink", { model: lustify.name })}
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
              href={`/${locale}/story/blog/lustify-v8-image-guide`}
              label={t("faq.lustifyLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/uncensored-ai-image-generator`}
              label={t("faq.imageLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/seedance-vs-wan`}
              label={t("faq.videoLink")}
            />
          </Div>
        </ArticleSection>

        <ArticleSection
          id="sources"
          title={t("sources.title")}
          intro={t("sources.intro")}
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
                href={uncensoredHref}
                label={t("cta.start", stats)}
                icon={ImageIcon}
              />
              <Cta
                href={`/${locale}/threads/incognito/new`}
                label={t("cta.chat")}
                icon={MessageSquare}
                variant="secondary"
              />
            </>
          }
        />
      </ArticleBody>
    </Div>
  );
}

export default async function SeedreamUncensoredGuidePage({
  params,
}: Props): Promise<JSX.Element> {
  const data = await tanstackLoader({ params });
  return <TanstackPage {...data} />;
}
