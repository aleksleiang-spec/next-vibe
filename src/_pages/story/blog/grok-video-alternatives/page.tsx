/**
 * Blog post: Grok Imagine alternatives for video. What Grok Imagine video
 * offers on xAI, what runs here, and which video models give which control
 * (bookend frames, long takes, reference input, editing, sound).
 * /[locale]/story/blog/grok-video-alternatives
 *
 * Frame support, footage input, native audio, clip lengths and prices come
 * from src/vibe/agent/video-generation/models.ts with the same route and
 * billing math as the video generator. Lab facts (xAI, Alibaba, MiniMax,
 * ByteDance, OpenRouter) are dated in SOURCES.
 */

import type { Metadata } from "next";
import {
  type AgentEnvAvailability,
  getEnvAvailability,
} from "next-vibe/agent/env-availability";
import {
  ApiProvider,
  type ModelProviderConfig,
  type ModelProviderConfigVideoBased,
} from "next-vibe/agent/models/models";
import { DEFAULT_VIDEO_DURATION_SECONDS } from "next-vibe/agent/video-generation/constants";
import {
  getVideoGenModelById,
  resolveVideoClipSeconds,
  videoClipCredits,
  videoGenModelDefinitions,
  VideoGenModelId,
} from "next-vibe/agent/video-generation/models";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { formatCurrency } from "next-vibe/core/i18n/core/localization-utils";
import { metadataGenerator } from "next-vibe/core/i18n/core/metadata";
import { Div } from "next-vibe/ui/components/div";
import { AlertTriangle } from "next-vibe/ui/components/icons/AlertTriangle";
import { Film } from "next-vibe/ui/components/icons/Film";
import { Scale } from "next-vibe/ui/components/icons/Scale";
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
import { listMediaFacts } from "@/_pages/models/_shared/model-media-facts";
import { configScopedTranslation } from "@/env/i18n";
import { getCreditUnitPrice } from "@/products/credit-money";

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
import { ArticleCode } from "../../_shared/article-code";
import { Callout, CardLink, Cta } from "../../_shared/marketing";
import {
  formatCompareDate,
  LINK_CLASS,
} from "../../compare/_shared/compare-data";
import { requireBlogPostLocale } from "../post-locale";
import { blogPostSeoLocales } from "../posts-meta";
import { scopedTranslation } from "./i18n";

export const revalidate = 3600;

const SLUG = "grok-video-alternatives";

/** Day every external source below was read. */
const SOURCES_CHECKED = "2026-12-03";

interface Props {
  params: Promise<{ locale: CountryLanguage }>;
}

/** Grok Imagine first, then the alternatives this guide compares. */
const GROK_IDS: readonly VideoGenModelId[] = [
  VideoGenModelId.GROK_IMAGINE_VIDEO_1_5,
  VideoGenModelId.GROK_IMAGINE_VIDEO_1_5_LITE,
];

const ALTERNATIVE_IDS: readonly VideoGenModelId[] = [
  VideoGenModelId.WAN_3_0,
  VideoGenModelId.SEEDANCE_2_5,
  VideoGenModelId.SEEDANCE_2,
  VideoGenModelId.HAILUO_3,
  VideoGenModelId.VEO_3_1,
  VideoGenModelId.GEMINI_OMNI_1_2_FLASH,
  VideoGenModelId.RUNWAY_GEN_4_5,
  VideoGenModelId.GEN4_ALEPH,
  VideoGenModelId.LIPSYNC_2,
];

/** Seconds at or above which a model counts as a long-take pick. */
const LONG_TAKE_SECONDS = 20;

const FAQ_KEYS: readonly (
  | "best"
  | "bookends"
  | "here"
  | "wan"
  | "local"
  | "reference"
)[] = ["best", "bookends", "here", "wan", "local", "reference"];

const SOURCES: readonly {
  key:
    | "xaiGeneration"
    | "xaiReference"
    | "wanDocs"
    | "wanGithub"
    | "minimax"
    | "seedance"
    | "openrouter";
  url: string;
}[] = [
  {
    key: "xaiGeneration",
    url: "https://docs.grok.com/developers/model-capabilities/video/generation",
  },
  {
    key: "xaiReference",
    url: "https://docs.grok.com/developers/model-capabilities/video/reference-to-video",
  },
  {
    key: "wanDocs",
    url: "https://www.alibabacloud.com/help/en/model-studio/video-generation",
  },
  { key: "wanGithub", url: "https://github.com/Wan-Video" },
  {
    key: "minimax",
    url: "https://platform.minimax.io/docs/api-reference/video-generation-v2-create",
  },
  { key: "seedance", url: "https://seed.bytedance.com/en/seedance2_0" },
  {
    key: "openrouter",
    url: "https://openrouter.ai/docs/features/video-generation",
  },
];

/** One video model, as the generator would run it here. */
export interface GrokAltRow {
  id: VideoGenModelId;
  slug: string;
  name: string;
  lab: string;
  firstFrame: boolean;
  lastFrame: boolean;
  /** Any route edits existing footage (video-to-video, lip sync). */
  videoInput: boolean;
  audio: boolean;
  maxSeconds: number;
  clipSeconds: number;
  clipPrice: string;
  createHref: string;
}

export interface GrokVideoAlternativesPageData {
  locale: CountryLanguage;
  grok: GrokAltRow[];
  alternatives: GrokAltRow[];
}

function isVideoRoute(
  provider: ModelProviderConfig,
): provider is ModelProviderConfigVideoBased {
  return (
    "creditCostPerSecond" in provider &&
    provider.creditCostPerSecond !== undefined &&
    "defaultDurationSeconds" in provider &&
    provider.defaultDurationSeconds !== undefined
  );
}

function buildRow(
  id: VideoGenModelId,
  locale: CountryLanguage,
  unitPrice: ReturnType<typeof getCreditUnitPrice>,
  availability: AgentEnvAvailability,
): GrokAltRow | null {
  const def = videoGenModelDefinitions[id];
  const facts = listMediaFacts(availability).find(
    (f) => f.type === "video" && f.modelId === id,
  );
  const option = getVideoGenModelById(id);
  if (!facts || facts.isLegacy || !option) {
    return null;
  }
  // Capabilities come from the model's own public routes; the UNBOTTLED route
  // forwards to another instance and reports nothing of its own.
  const routes = def.providers
    .filter(isVideoRoute)
    .filter(
      (p) => p.apiProvider !== ApiProvider.UNBOTTLED && p.adminOnly !== true,
    );
  const frames = new Set(routes.flatMap((p) => p.supportedFrameImages ?? []));
  const clipSeconds = resolveVideoClipSeconds(
    option,
    DEFAULT_VIDEO_DURATION_SECONDS,
  );
  const listed = (option.supportedDurations?.length ?? 0) > 0;
  const maxSeconds =
    !listed && option.maxDurationSeconds === undefined
      ? clipSeconds
      : resolveVideoClipSeconds(option, Number.MAX_SAFE_INTEGER);
  const clipCredits = videoClipCredits(option, clipSeconds, undefined);
  return {
    id,
    slug: facts.slug,
    name: def.name,
    lab: facts.labName,
    firstFrame: frames.has("first_frame"),
    lastFrame: frames.has("last_frame"),
    videoInput: facts.inputs.includes("video"),
    audio: routes.some((p) => p.generateAudio === true),
    maxSeconds,
    clipSeconds,
    clipPrice: formatCurrency(
      clipCredits * unitPrice.amount,
      unitPrice.currency,
      locale,
    ),
    createHref: createHref(locale, "video", id),
  };
}

export async function tanstackLoader({
  params,
}: Props): Promise<GrokVideoAlternativesPageData> {
  const locale = requireBlogPostLocale(SLUG, (await params).locale);
  const availability = await getEnvAvailability();
  const unitPrice = getCreditUnitPrice(locale);
  const build = (ids: readonly VideoGenModelId[]): GrokAltRow[] =>
    ids.flatMap((id) => {
      const row = buildRow(id, locale, unitPrice, availability);
      return row ? [row] : [];
    });
  return {
    locale,
    grok: build(GROK_IDS),
    alternatives: build(ALTERNATIVE_IDS),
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

function names(rows: readonly GrokAltRow[]): string {
  return rows.map((row) => row.name).join(", ");
}

export function TanstackPage({
  locale,
  grok,
  alternatives,
}: GrokVideoAlternativesPageData): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const { t: configT } = configScopedTranslation.scopedT(locale);
  const appName = configT("appName");
  const back = { href: `/${locale}/story/blog`, label: t("hero.backToBlog") };
  const rows = [...grok, ...alternatives];
  const grokMain = grok[0];
  const bookends = alternatives.filter(
    (row) => row.firstFrame && row.lastFrame,
  );
  const longTakes = alternatives
    .filter((row) => row.maxSeconds >= LONG_TAKE_SECONDS)
    .toSorted((a, b) => b.maxSeconds - a.maxSeconds);
  const editing = alternatives.filter((row) => row.videoInput);
  const withAudio = alternatives.filter((row) => row.audio);
  const wan = alternatives.find((row) => row.id === VideoGenModelId.WAN_3_0);
  const longest = longTakes[0];
  const stats = {
    appName,
    grokName: grokMain?.name ?? "",
    grokMax: grokMain?.maxSeconds ?? 0,
    count: alternatives.length,
    bookendNames: names(bookends),
    longNames: names(longTakes),
    longestName: longest?.name ?? "",
    longestSeconds: longest?.maxSeconds ?? 0,
    editNames: names(editing),
    audioNames: names(withAudio),
    wanMax: wan?.maxSeconds ?? 0,
    date: formatCompareDate(SOURCES_CHECKED, locale),
  };
  const faq = FAQ_KEYS.map((key) => ({
    key,
    question: t(`faq.${key}.q`, stats),
    answer: t(`faq.${key}.a`, stats),
  }));
  const yes = t("table.yes");
  const no = t("table.no");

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

        <ArticleSection
          id="grok"
          title={t("grok.title")}
          intro={t("grok.intro")}
        >
          <ArticleList
            items={[
              t("grok.modes"),
              t("grok.frames"),
              t("grok.reference"),
              t("grok.edit"),
              t("grok.specs"),
            ]}
          />
          {grokMain !== undefined && (
            <Callout icon={Video} tone="neutral">
              {grokMain.lastFrame
                ? t("grok.hereBookends", stats)
                : t("grok.hereFirstOnly", stats)}
            </Callout>
          )}
        </ArticleSection>

        {rows.length > 0 && (
          <ArticleSection
            id="table"
            title={t("table.title", stats)}
            intro={t("table.intro")}
          >
            <ArticleScroll>
              <Div className="overflow-hidden rounded-xl border border-border bg-card">
                <Table className="min-w-[44rem]">
                  <TableHeader>
                    <TableRow className="bg-muted/50 hover:bg-muted/50">
                      {(
                        [
                          "colModel",
                          "colFirst",
                          "colLast",
                          "colFootage",
                          "colAudio",
                          "colMax",
                          "colPrice",
                        ] as const
                      ).map((col) => (
                        <TableHead
                          key={col}
                          className="text-xs font-semibold uppercase tracking-wide"
                        >
                          {t(`table.${col}`)}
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
                          <Span className="block text-xs text-muted-foreground">
                            {row.lab}
                          </Span>
                        </TableCell>
                        <TableCell className="align-top text-sm">
                          {row.firstFrame ? yes : no}
                        </TableCell>
                        <TableCell className="align-top text-sm">
                          {row.lastFrame ? yes : no}
                        </TableCell>
                        <TableCell className="align-top text-sm">
                          {row.videoInput ? yes : no}
                        </TableCell>
                        <TableCell className="align-top text-sm">
                          {row.audio ? yes : no}
                        </TableCell>
                        <TableCell className="align-top text-sm tabular-nums">
                          {t("table.seconds", { seconds: row.maxSeconds })}
                        </TableCell>
                        <TableCell className="align-top text-sm tabular-nums">
                          {t("table.clip", {
                            price: row.clipPrice,
                            seconds: row.clipSeconds,
                          })}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Div>
            </ArticleScroll>
            <ArticleP>{t("table.footnote")}</ArticleP>
          </ArticleSection>
        )}

        <ArticleSection
          id="controls"
          title={t("controls.title")}
          intro={t("controls.intro")}
        >
          {bookends.length > 0 && (
            <Div className="flex flex-col gap-2">
              <ArticleH3>{t("controls.bookendsTitle")}</ArticleH3>
              <ArticleP>{t("controls.bookends", stats)}</ArticleP>
            </Div>
          )}
          {longTakes.length > 0 && (
            <Div className="flex flex-col gap-2">
              <ArticleH3>{t("controls.longTitle")}</ArticleH3>
              <ArticleP>{t("controls.long", stats)}</ArticleP>
            </Div>
          )}
          <Div className="flex flex-col gap-2">
            <ArticleH3>{t("controls.referenceTitle")}</ArticleH3>
            <ArticleP>{t("controls.reference")}</ArticleP>
            <ArticleP>{t("controls.referenceHere")}</ArticleP>
          </Div>
          <Div className="flex flex-col gap-2">
            <ArticleH3>{t("controls.motionTitle")}</ArticleH3>
            <ArticleP>{t("controls.motion")}</ArticleP>
          </Div>
          {editing.length > 0 && (
            <Div className="flex flex-col gap-2">
              <ArticleH3>{t("controls.editTitle")}</ArticleH3>
              <ArticleP>{t("controls.edit", stats)}</ArticleP>
            </Div>
          )}
          {withAudio.length > 0 && (
            <Div className="flex flex-col gap-2">
              <ArticleH3>{t("controls.audioTitle")}</ArticleH3>
              <ArticleP>{t("controls.audio", stats)}</ArticleP>
            </Div>
          )}
        </ArticleSection>

        <ArticleSection
          id="example"
          title={t("example.title")}
          intro={t("example.intro")}
        >
          <ArticleCode
            code={t("example.prompt")}
            language="text"
            filename={t("example.filename")}
          />
          <ArticleList
            ordered
            items={[t("example.step1"), t("example.step2"), t("example.step3")]}
          />
          <ArticleP>{t("example.illustrative")}</ArticleP>
        </ArticleSection>

        <ArticleSection
          id="wan-uncensored"
          title={t("wan.title")}
          intro={t("wan.intro")}
        >
          <ArticleList
            items={[t("wan.weights"), t("wan.open"), t("wan.here", stats)]}
          />
          <Callout icon={AlertTriangle} tone="warning">
            {t("wan.callout")}
          </Callout>
        </ArticleSection>

        <ArticleSection
          id="limits"
          title={t("limits.title")}
          intro={t("limits.intro")}
        >
          <ArticleList
            items={[
              t("limits.filters"),
              t("limits.reference"),
              t("limits.time"),
              t("limits.changes"),
            ]}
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
              href={`/${locale}/story/blog/ai-video-generators-compared`}
              label={t("faq.compareLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/grok-alternative`}
              label={t("faq.grokChatLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/uncensored-ai-image-generator`}
              label={t("faq.imageLink")}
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
          back={back}
          title={t("cta.title")}
          subtitle={t("cta.subtitle", stats)}
          actions={
            <>
              <Cta
                href={wan?.createHref ?? createHref(locale, "video")}
                label={t("cta.create")}
                icon={Film}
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

export default async function GrokVideoAlternativesPostPage({
  params,
}: Props): Promise<JSX.Element> {
  const data = await tanstackLoader({ params });
  return <TanstackPage {...data} />;
}
