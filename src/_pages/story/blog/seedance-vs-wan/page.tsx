/**
 * Blog post: Seedance 2.5 vs Seedance 2.5 Flash vs Wan 3.0, a decision guide
 * for artists. Specs side by side, the same jobs priced on every model, picks
 * computed from the specs, and the provider rules behind "uncensored".
 * /[locale]/story/blog/seedance-vs-wan
 *
 * Every number and every pick comes from the video model registry through
 * ../wan-video-model-guide/video-facts.ts (same snapping and billing math as
 * the generator). Vendor and policy facts were checked on 2026-12-03 against
 * the sources listed in SOURCES.
 */

import type { Metadata } from "next";
import { getEnvAvailability } from "next-vibe/agent/env-availability";
import { DEFAULT_VIDEO_DURATION_SECONDS } from "next-vibe/agent/video-generation/constants";
import { VideoGenModelId } from "next-vibe/agent/video-generation/models";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { formatCurrency } from "next-vibe/core/i18n/core/localization-utils";
import { metadataGenerator } from "next-vibe/core/i18n/core/metadata";
import { Div } from "next-vibe/ui/components/div";
import { AlertTriangle } from "next-vibe/ui/components/icons/AlertTriangle";
import { Film } from "next-vibe/ui/components/icons/Film";
import { Scale } from "next-vibe/ui/components/icons/Scale";
import { ShieldOff } from "next-vibe/ui/components/icons/ShieldOff";
import { Video } from "next-vibe/ui/components/icons/Video";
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
import { formatNumber, tierName } from "@/_pages/models/_shared/model-format";
import { configScopedTranslation } from "@/env/i18n";
import { STANDARD_MARKUP_PERCENTAGE } from "@/products/constants";
import {
  formatCreditUnitPrice,
  getCreditUnitPrice,
} from "@/products/credit-money";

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
import { requireBlogPostLocale } from "../post-locale";
import { blogPostSeoLocales } from "../posts-meta";
import {
  loadVideoFacts,
  pickResolution,
  priceVideoClip,
  type VideoClipCost,
  type VideoFacts,
} from "../wan-video-model-guide/video-facts";
import { scopedTranslation } from "./i18n";

export const revalidate = 3600;

const SLUG = "seedance-vs-wan";

/** Compared models, in column order. */
const MODEL_IDS: readonly VideoGenModelId[] = [
  VideoGenModelId.SEEDANCE_2_5,
  VideoGenModelId.SEEDANCE_2_5_FLASH,
  VideoGenModelId.WAN_3_0,
];

type JobKey = "sketch" | "social" | "long" | "top";

/** Jobs priced on every model. `top` uses each model's own maximum. */
const JOBS: readonly {
  key: JobKey;
  seconds: number;
  resolution: string;
}[] = [
  { key: "sketch", seconds: 5, resolution: "480p" },
  { key: "social", seconds: 10, resolution: "720p" },
  { key: "long", seconds: 30, resolution: "720p" },
  { key: "top", seconds: Number.MAX_SAFE_INTEGER, resolution: "" },
];

/** Resolution order used to find the highest one any model reaches. */
const RESOLUTION_RANK: readonly string[] = [
  "360p",
  "480p",
  "540p",
  "720p",
  "768p",
  "1080p",
  "2K",
  "4K",
];

type SpecKey =
  | "provider"
  | "tier"
  | "input"
  | "frames"
  | "length"
  | "resolution"
  | "aspect"
  | "audio"
  | "negative"
  | "rateLow"
  | "rateHigh";

const SPEC_KEYS: readonly SpecKey[] = [
  "provider",
  "tier",
  "input",
  "frames",
  "length",
  "resolution",
  "aspect",
  "audio",
  "negative",
  "rateLow",
  "rateHigh",
];

type PickKey =
  | "hiRes"
  | "endFrame"
  | "wide"
  | "sketch"
  | "longCheap"
  | "negative";

const PICK_KEYS: readonly PickKey[] = [
  "hiRes",
  "endFrame",
  "wide",
  "sketch",
  "longCheap",
  "negative",
];

const FAQ_KEYS: readonly (
  | "which"
  | "uncensored"
  | "flash"
  | "length"
  | "artist"
)[] = ["which", "uncensored", "flash", "length", "artist"];

const SOURCES: readonly {
  key:
    | "seed"
    | "openrouterSeedance"
    | "openrouterWan"
    | "openrouterTerms"
    | "veniceModels"
    | "registry";
  url: string;
}[] = [
  { key: "seed", url: "https://seed.bytedance.com/en/seedance2_5" },
  {
    key: "openrouterSeedance",
    url: "https://openrouter.ai/bytedance/seedance-2.5",
  },
  { key: "openrouterWan", url: "https://openrouter.ai/alibaba/wan-3.0" },
  { key: "openrouterTerms", url: "https://openrouter.ai/terms" },
  {
    key: "veniceModels",
    url: "https://api.venice.ai/api/v1/models?type=video",
  },
  {
    key: "registry",
    url: "https://github.com/techfreaque/next-vibe/blob/main/src/vibe/agent/video-generation/models.ts",
  },
];

interface Props {
  params: Promise<{ locale: CountryLanguage }>;
}

/** One compared model with every job priced. */
export interface CompareModel {
  facts: VideoFacts;
  jobs: Record<JobKey, VideoClipCost>;
}

export interface SeedanceVsWanPageData {
  locale: CountryLanguage;
  models: CompareModel[];
}

export async function tanstackLoader({
  params,
}: Props): Promise<SeedanceVsWanPageData> {
  const locale = requireBlogPostLocale(SLUG, (await params).locale);
  const availability = await getEnvAvailability();
  const models = MODEL_IDS.flatMap((id) => {
    const facts = loadVideoFacts(
      id,
      availability,
      DEFAULT_VIDEO_DURATION_SECONDS,
    );
    if (facts === null) {
      return [];
    }
    const price = (job: (typeof JOBS)[number]): VideoClipCost =>
      priceVideoClip(
        facts,
        job.seconds,
        job.resolution === ""
          ? facts.highRes
          : pickResolution(facts, job.resolution),
        locale,
      );
    const [sketch, social, long, top] = JOBS.map(price);
    if (!sketch || !social || !long || !top) {
      return [];
    }
    return [{ facts, jobs: { sketch, social, long, top } }];
  });
  return { locale, models };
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

function resolutionRank(resolution: string): number {
  const rank = RESOLUTION_RANK.indexOf(resolution);
  return rank === -1 ? 0 : rank;
}

/** Names of the models with the lowest value of `cost`. */
function cheapestNames(
  models: readonly CompareModel[],
  cost: (model: CompareModel) => number,
): string[] {
  const min = Math.min(...models.map(cost));
  return models.filter((m) => cost(m) === min).map((m) => m.facts.name);
}

function pickNames(key: PickKey, models: readonly CompareModel[]): string[] {
  switch (key) {
    case "hiRes": {
      const top = Math.max(
        ...models.map((m) => resolutionRank(m.facts.highRes)),
      );
      return models
        .filter((m) => resolutionRank(m.facts.highRes) === top)
        .map((m) => m.facts.name);
    }
    case "endFrame":
      return models.filter((m) => m.facts.lastFrame).map((m) => m.facts.name);
    case "wide":
      return models
        .filter((m) => m.facts.aspectRatios.includes("21:9"))
        .map((m) => m.facts.name);
    case "sketch":
      return cheapestNames(models, (m) => m.jobs.sketch.credits);
    case "longCheap":
      return cheapestNames(models, (m) => m.jobs.long.credits);
    case "negative":
      return models
        .filter((m) => m.facts.negativePrompt)
        .map((m) => m.facts.name);
  }
}

export function TanstackPage({
  locale,
  models,
}: SeedanceVsWanPageData): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const { t: configT } = configScopedTranslation.scopedT(locale);
  const appName = configT("appName");
  const back = { href: `/${locale}/story/blog`, label: t("hero.backToBlog") };
  const num = (value: number): string => formatNumber(value, locale);
  const { amount, currency } = getCreditUnitPrice(locale);
  const list = (names: readonly string[]): string =>
    new Intl.ListFormat(locale, { type: "conjunction" }).format(names);

  const testTotal = models.reduce((sum, m) => sum + m.jobs.sketch.credits, 0);
  const seedance = models.find(
    (m) => m.facts.id === VideoGenModelId.SEEDANCE_2_5,
  );
  const picks = new Map(
    PICK_KEYS.map((key) => [key, pickNames(key, models)] as const),
  );
  const pickText = (key: PickKey): string => {
    const names = picks.get(key) ?? [];
    return names.length > 0 ? list(names) : t("picks.none");
  };
  const stats = {
    appName,
    count: models.length,
    markup: Math.round(STANDARD_MARKUP_PERCENTAGE * 100),
    creditValue: formatCreditUnitPrice(locale),
    cheapSketch: pickText("sketch"),
    hiResPick: pickText("hiRes"),
    endFramePick: pickText("endFrame"),
    testTotal: num(testTotal),
    testTotalPrice: formatCurrency(testTotal * amount, currency, locale),
    chatSeconds: DEFAULT_VIDEO_DURATION_SECONDS,
    longest: Math.max(0, ...models.map((m) => m.facts.maxSeconds)),
  };
  const allUnclear =
    models.length > 0 && models.every((m) => m.facts.commercialUnclear);
  const faq = FAQ_KEYS.filter((key) => key !== "artist" || allUnclear).map(
    (key) => ({
      key,
      question: t(`faq.${key}.q`, stats),
      answer: t(`faq.${key}.a`, stats),
    }),
  );

  const framesText = (f: VideoFacts): string =>
    f.firstFrame && f.lastFrame
      ? t("specs.framesBoth")
      : f.firstFrame
        ? t("specs.framesFirst")
        : t("specs.framesNone");
  const specCell = (key: SpecKey, f: VideoFacts): string => {
    switch (key) {
      case "provider":
        return f.provider;
      case "tier":
        return tierName(f.content, locale);
      case "input":
        return f.imageInput ? t("specs.inputImage") : t("specs.inputText");
      case "frames":
        return framesText(f);
      case "length":
        return t("specs.seconds", { min: f.minSeconds, max: f.maxSeconds });
      case "resolution":
        return f.resolutions.join(", ");
      case "aspect":
        return f.aspectRatios.join(", ");
      case "audio":
        return f.audio ? t("specs.audioYes") : t("specs.audioNo");
      case "negative":
        return f.negativePrompt
          ? t("specs.negativeYes")
          : t("specs.negativeNo");
      case "rateLow":
        return num(f.rates[0]?.creditsPerSecond ?? 0);
      case "rateHigh":
        return num(f.rates.at(-1)?.creditsPerSecond ?? 0);
    }
  };
  const jobLabel = (job: (typeof JOBS)[number]): string =>
    job.key === "top"
      ? t("jobs.top")
      : t(`jobs.${job.key}`, {
          seconds: job.seconds,
          resolution: job.resolution,
        });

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
          {models.length > 0 && (
            <ArticleLead>{t("intro.lead", stats)}</ArticleLead>
          )}
          <ArticleP>{t("intro.p2")}</ArticleP>
          {models.length < MODEL_IDS.length && (
            <Callout icon={AlertTriangle} tone="warning">
              {t("intro.unavailable")}
            </Callout>
          )}
        </Div>

        {models.length > 0 && (
          <ArticleSection
            id="specs"
            title={t("specs.title")}
            intro={t("specs.intro", stats)}
          >
            <ArticleScroll>
              <Div className="overflow-hidden rounded-xl border border-border bg-card">
                <Table className="min-w-[40rem]">
                  <TableHeader>
                    <TableRow className="bg-muted/50 hover:bg-muted/50">
                      <TableHead className="text-xs font-semibold uppercase tracking-wide">
                        {t("specs.colSpec")}
                      </TableHead>
                      {models.map((m) => (
                        <TableHead key={m.facts.id} className="text-sm">
                          <Link
                            href={`/${locale}/models/${m.facts.slug}`}
                            className={LINK_CLASS}
                          >
                            {m.facts.name}
                          </Link>
                        </TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {SPEC_KEYS.map((key) => (
                      <TableRow key={key}>
                        <TableCell className="align-top font-medium text-foreground">
                          {t(`specs.rows.${key}`)}
                        </TableCell>
                        {models.map((m) => (
                          <TableCell
                            key={m.facts.id}
                            className="align-top text-sm tabular-nums text-muted-foreground"
                          >
                            {specCell(key, m.facts)}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Div>
            </ArticleScroll>
            {seedance !== undefined &&
              !seedance.facts.resolutions.includes("1080p") && (
                <ArticleP>{t("specs.higherTiers")}</ArticleP>
              )}
          </ArticleSection>
        )}

        {models.length > 0 && (
          <ArticleSection
            id="jobs"
            title={t("jobs.title")}
            intro={t("jobs.intro")}
          >
            <ArticleScroll>
              <Div className="overflow-hidden rounded-xl border border-border bg-card">
                <Table className="min-w-[40rem]">
                  <TableHeader>
                    <TableRow className="bg-muted/50 hover:bg-muted/50">
                      <TableHead className="text-xs font-semibold uppercase tracking-wide">
                        {t("jobs.colJob")}
                      </TableHead>
                      {models.map((m) => (
                        <TableHead key={m.facts.id} className="text-sm">
                          {m.facts.name}
                        </TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {JOBS.map((job) => (
                      <TableRow key={job.key}>
                        <TableCell className="align-top font-medium text-foreground">
                          {jobLabel(job)}
                        </TableCell>
                        {models.map((m) => {
                          const cost = m.jobs[job.key];
                          return (
                            <TableCell
                              key={m.facts.id}
                              className="align-top text-sm tabular-nums text-foreground"
                            >
                              {cost.price}
                              <Span className="block text-xs text-muted-foreground">
                                {job.key === "top"
                                  ? t("jobs.topCell", {
                                      seconds: cost.seconds,
                                      resolution: cost.resolution,
                                    })
                                  : num(cost.credits)}
                              </Span>
                            </TableCell>
                          );
                        })}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Div>
            </ArticleScroll>
            <ArticleP>{t("jobs.note")}</ArticleP>
          </ArticleSection>
        )}

        <ArticleSection
          id="test"
          title={t("test.title")}
          intro={t("test.intro")}
        >
          <Callout icon={Film} tone="neutral">
            <Span className="block text-sm font-semibold">
              {t("test.label")}
            </Span>
            <Span className="mt-1 block font-mono text-sm">
              {t("test.prompt")}
            </Span>
          </Callout>
          {models.length > 0 && <ArticleP>{t("test.cost", stats)}</ArticleP>}
          <CardLink
            href={createHref(locale, "video")}
            label={t("test.generatorLink")}
          />
        </ArticleSection>

        {models.length > 0 && (
          <ArticleSection
            id="picks"
            title={t("picks.title")}
            intro={t("picks.intro")}
          >
            {PICK_KEYS.map((key) => (
              <Div key={key} className="flex flex-col gap-2">
                <ArticleH3>{t(`picks.${key}.title`)}</ArticleH3>
                <ArticleP>{t(`picks.${key}.body`)}</ArticleP>
                <ArticleP className="font-medium">
                  {t("picks.pickLine", { names: pickText(key) })}
                </ArticleP>
              </Div>
            ))}
          </ArticleSection>
        )}

        <ArticleSection
          id="claims"
          title={t("claims.title")}
          intro={t("claims.intro")}
        >
          <ArticleList
            items={[
              t("claims.seedance"),
              t("claims.wan"),
              t("claims.ours", stats),
            ]}
          />
        </ArticleSection>

        <ArticleSection
          id="policy"
          title={t("policy.title")}
          intro={t("policy.intro")}
        >
          <ArticleList
            items={[
              t("policy.ours", stats),
              t("policy.openrouter"),
              t("policy.venice", stats),
            ]}
          />
          <Callout icon={ShieldOff} tone="warning">
            {t("policy.takeaway", stats)}
          </Callout>
          <CardLink
            href={`/${locale}/story/blog/lustify-v8-image-guide`}
            label={t("policy.lustifyLink")}
          />
        </ArticleSection>

        <ArticleSection
          id="limits"
          title={t("limits.title")}
          intro={t("limits.intro")}
        >
          <ArticleList
            items={[
              t("limits.chat", stats),
              t("limits.time"),
              t("limits.stitch"),
              t("limits.taste"),
            ]}
          />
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
              href={`/${locale}/story/blog/wan-video-model-guide`}
              label={t("faq.wanLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/uncensored-ai-image-generator`}
              label={t("faq.imageLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/ai-video-generators-compared`}
              label={t("faq.allLink")}
            />
            <CardLink
              href={`/${locale}/story/uncensored-ai-faq`}
              label={t("faq.faqLink")}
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
          subtitle={t("cta.subtitle")}
          actions={
            <>
              <Cta
                href={createHref(locale, "video")}
                label={t("cta.generate")}
                icon={Video}
              />
              <Cta
                href={`/${locale}/story/blog/wan-video-model-guide`}
                label={t("cta.wan")}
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

export default async function SeedanceVsWanPostPage({
  params,
}: Props): Promise<JSX.Element> {
  const data = await tanstackLoader({ params });
  return <TanstackPage {...data} />;
}
