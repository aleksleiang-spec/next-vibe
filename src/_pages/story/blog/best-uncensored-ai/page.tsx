/**
 * Blog post: the best uncensored AI, picked by what you make.
 * /[locale]/story/blog/best-uncensored-ai
 *
 * Answers "best uncensored AI": one pick per job across chat, coding,
 * roleplay, contrary views, images, image edits and video. Chat picks come
 * from the live registry (loadModelRowsByIds), media picks from the media
 * catalog (listMediaFacts) with their per-image or per-clip price. When no
 * video model sits in the uncensored tier, the page says so and names the
 * least filtered one instead. Free credits and plans come from us-facts. No
 * model output is quoted.
 */

import type { Metadata } from "next";
import {
  chatModelDefinitions,
  ChatModelId,
} from "next-vibe/agent/ai-stream/models";
import { getEnvAvailability } from "next-vibe/agent/env-availability";
import { ContentLevel } from "next-vibe/agent/skills/enum";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { metadataGenerator } from "next-vibe/core/i18n/core/metadata";
import { Div } from "next-vibe/ui/components/div";
import { Image as ImageIcon } from "next-vibe/ui/components/icons/Image";
import { MessageSquare } from "next-vibe/ui/components/icons/MessageSquare";
import { Trophy } from "next-vibe/ui/components/icons/Trophy";
import { JsonLd } from "next-vibe/ui/components/json-ld";
import { Link } from "next-vibe/ui/components/link";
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
import { formatMoney, modelHref } from "@/_pages/models/_shared/model-format";
import {
  createPageHref,
  listMediaFacts,
  type MediaModelFacts,
} from "@/_pages/models/_shared/model-media-facts";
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
import { LINK_CLASS } from "../../compare/_shared/compare-data";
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

const SLUG = "best-uncensored-ai";

type ChatJob = "reasoning" | "everyday" | "coding" | "fiction" | "viewpoint";
type MediaJob = "image" | "edit" | "video";

/** Preferred chat model per job, in order; a job with no live model is skipped. */
const CHAT_JOBS: readonly { key: ChatJob; prefer: readonly ChatModelId[] }[] = [
  {
    key: "reasoning",
    prefer: [
      ChatModelId.GLM_5_3_UNCENSORED,
      ChatModelId.KIMI_K3_1_PRO_UNCENSORED,
    ],
  },
  {
    key: "everyday",
    prefer: [
      ChatModelId.GLM_5_3_FLASH_UNCENSORED,
      ChatModelId.GEMMA_4_UNCENSORED,
    ],
  },
  {
    key: "coding",
    prefer: [
      ChatModelId.VENICE_DEEPSEEK_V4_1_FLASH_UNCENSORED,
      ChatModelId.DEEPSEEK_V4_1_FLASH_CSF,
      ChatModelId.QWEN_3_6_PLUS_UNCENSORED,
    ],
  },
  {
    key: "fiction",
    prefer: [
      ChatModelId.VENICE_UNCENSORED_ROLEPLAY,
      ChatModelId.VENICE_UNCENSORED,
    ],
  },
  { key: "viewpoint", prefer: [ChatModelId.UNCENSORED_LM_V1_2] },
];

const CHAT_IDS: readonly ChatModelId[] = [
  ...new Set(CHAT_JOBS.flatMap((job) => job.prefer)),
];

/** Media catalog ids preferred per job, before the cheapest fallback. */
const IMAGE_PREFER: readonly string[] = ["lustify-v8", "chroma"];
const EDIT_PREFER: readonly string[] = ["qwen-edit", "firered-image-edit"];
const VIDEO_PREFER: readonly string[] = ["wan-3-0"];

const FAQ_KEYS = ["best", "free", "images", "video", "api", "private"] as const;

interface Props {
  params: Promise<{ locale: CountryLanguage }>;
}

/** A media model reduced to what the page renders (serializable). */
export interface MediaPick {
  name: string;
  modelHref: string;
  createHref: string;
  price: string;
  /** Seconds per priced clip (video); null for images. */
  seconds: number | null;
  /** Whether the image input is accepted (edit models). */
  editsImages: boolean;
  /** In the uncensored tier; false only for the video fallback. */
  uncensored: boolean;
}

export interface BestUncensoredAiPageData {
  locale: CountryLanguage;
  us: UsParams;
  rows: UncensoredRow[];
  images: MediaPick[];
  video: MediaPick | null;
}

function toPick(facts: MediaModelFacts, locale: CountryLanguage): MediaPick {
  return {
    name: facts.name.trim(),
    modelHref: modelHref(locale, facts.slug),
    createHref: createPageHref(locale, facts),
    price: facts.price === null ? "" : formatMoney(facts.price.credits, locale),
    seconds: facts.price?.amount ?? null,
    editsImages: facts.inputs.includes("image"),
    uncensored: facts.content === ContentLevel.UNCENSORED,
  };
}

/** Preferred ids first, then the rest by price (cheapest first). */
function preferredOrder(
  list: readonly MediaModelFacts[],
  prefer: readonly string[],
): MediaModelFacts[] {
  const rank = (facts: MediaModelFacts): number => {
    const index = prefer.indexOf(String(facts.modelId));
    return index === -1 ? prefer.length : index;
  };
  return list.toSorted(
    (a, b) =>
      rank(a) - rank(b) ||
      (a.price?.credits ?? 0) - (b.price?.credits ?? 0) ||
      a.name.localeCompare(b.name),
  );
}

export async function tanstackLoader({
  params,
}: Props): Promise<BestUncensoredAiPageData> {
  const locale = requireBlogPostLocale(SLUG, (await params).locale);
  const { loadUsFacts, usParams } =
    await import("../../compare/_shared/us-facts");
  const [facts, rows, availability] = await Promise.all([
    loadUsFacts(locale),
    loadModelRowsByIds(CHAT_IDS, locale),
    getEnvAvailability(),
  ]);
  const media = listMediaFacts(availability).filter(
    (entry) => !entry.isLegacy && entry.price !== null,
  );
  const uncensoredImages = media.filter(
    (entry) =>
      entry.type === "image" && entry.content === ContentLevel.UNCENSORED,
  );
  const creators = preferredOrder(
    uncensoredImages.filter((entry) => !entry.inputs.includes("image")),
    IMAGE_PREFER,
  );
  const editors = preferredOrder(
    uncensoredImages.filter((entry) => entry.inputs.includes("image")),
    EDIT_PREFER,
  );
  const videos = media.filter((entry) => entry.type === "video");
  const uncensoredVideo = preferredOrder(
    videos.filter((entry) => entry.content === ContentLevel.UNCENSORED),
    VIDEO_PREFER,
  )[0];
  const openVideo = preferredOrder(
    videos.filter((entry) => entry.content === ContentLevel.OPEN),
    VIDEO_PREFER,
  )[0];
  const video = uncensoredVideo ?? openVideo;
  return {
    locale,
    us: usParams(facts),
    rows,
    images: [...creators, ...editors].map((entry) => toPick(entry, locale)),
    video: video === undefined ? null : toPick(video, locale),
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

interface PickRowView {
  key: ChatJob | MediaJob;
  name: string;
  href: string;
  openHref: string;
  price: string;
}

export function TanstackPage({
  locale,
  us,
  rows,
  images,
  video,
}: BestUncensoredAiPageData): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const back = { href: `/${locale}/story/blog`, label: t("hero.backToBlog") };

  const used = new Set<string>();
  const chatPicks = CHAT_JOBS.flatMap((job) => {
    const row = pickRow(
      rows.filter((candidate) => !used.has(candidate.id)),
      job.prefer,
    );
    if (row === undefined) {
      return [];
    }
    used.add(row.id);
    return [{ key: job.key, row }];
  });
  const chatName = (key: ChatJob): string => {
    const pick = chatPicks.find((entry) => entry.key === key);
    const fallback = CHAT_JOBS.find((job) => job.key === key)?.prefer[0];
    return (
      pick?.row.name ??
      (fallback === undefined ? "" : chatModelDefinitions[fallback].name)
    );
  };
  const imagePick = images.find((entry) => !entry.editsImages);
  const editPick = images.find((entry) => entry.editsImages);
  const top =
    chatPicks.find((entry) => entry.key === "reasoning")?.row ??
    chatPicks[0]?.row;

  const stats = {
    ...us,
    reasoningModel: chatName("reasoning"),
    everydayModel: chatName("everyday"),
    codingModel: chatName("coding"),
    fictionModel: chatName("fiction"),
    viewpointModel: chatName("viewpoint"),
    imageModel: imagePick?.name ?? "",
    imagePrice: imagePick?.price ?? "",
    editModel: editPick?.name ?? "",
    videoModel: video?.name ?? "",
    videoPrice: video?.price ?? "",
    videoSeconds: video?.seconds ?? 0,
    uncensoredImageCount: images.length,
  };

  const pickRows: PickRowView[] = [
    ...chatPicks.map(({ key, row }): PickRowView => ({
      key,
      name: row.name,
      href: modelHref(locale, row.slug),
      openHref: row.chatHref,
      price: t("quick.perMessage", { price: row.messagePrice }),
    })),
    ...(imagePick === undefined
      ? []
      : [
          {
            key: "image" as const,
            name: imagePick.name,
            href: imagePick.modelHref,
            openHref: imagePick.createHref,
            price: t("quick.perImage", { price: imagePick.price }),
          },
        ]),
    ...(editPick === undefined
      ? []
      : [
          {
            key: "edit" as const,
            name: editPick.name,
            href: editPick.modelHref,
            openHref: editPick.createHref,
            price: t("quick.perImage", { price: editPick.price }),
          },
        ]),
    ...(video === null
      ? []
      : [
          {
            key: "video" as const,
            name: video.name,
            href: video.modelHref,
            openHref: video.createHref,
            price: t("quick.perClip", {
              price: video.price,
              seconds: video.seconds ?? 0,
            }),
          },
        ]),
  ];

  const faq = FAQ_KEYS.map((key) => ({
    key,
    question: t(`faq.${key}.q`, stats),
    answer:
      key === "video" && video !== null && !video.uncensored
        ? t("faq.video.aOpen", stats)
        : t(`faq.${key}.a`, stats),
  }));

  const tableLabels = {
    model: t("chat.colModel"),
    strengths: t("chat.colStrengths"),
    context: t("chat.colContext"),
    price: t("chat.colPrice"),
    chat: t("chat.colChat"),
    chatLink: (model: string): string => t("chat.chatLink", { model }),
  };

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

        {pickRows.length > 0 && (
          <ArticleSection id="quick-picks" title={t("quick.title")}>
            <ArticleScroll>
              <Div className="overflow-hidden rounded-xl border border-border bg-card">
                <Table className="min-w-[36rem]">
                  <TableHeader>
                    <TableRow className="bg-muted/50 hover:bg-muted/50">
                      {(
                        ["colJob", "colPick", "colPrice", "colOpen"] as const
                      ).map((col) => (
                        <TableHead
                          key={col}
                          className="text-xs font-semibold uppercase tracking-wide"
                        >
                          {t(`quick.${col}`)}
                        </TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pickRows.map((pick) => (
                      <TableRow key={pick.key} data-quick-pick={pick.key}>
                        <TableCell className="align-top text-sm font-medium text-foreground">
                          {t(`quick.jobs.${pick.key}`)}
                        </TableCell>
                        <TableCell className="align-top text-sm">
                          <Link href={pick.href} className={LINK_CLASS}>
                            {pick.name}
                          </Link>
                        </TableCell>
                        <TableCell className="align-top text-sm tabular-nums text-muted-foreground">
                          {pick.price}
                        </TableCell>
                        <TableCell className="align-top text-sm">
                          <Link href={pick.openHref} className={LINK_CLASS}>
                            {t("quick.open", { model: pick.name })}
                          </Link>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Div>
            </ArticleScroll>
          </ArticleSection>
        )}

        <ArticleSection
          id="method"
          title={t("method.title")}
          intro={t("method.intro")}
        >
          <ArticleList
            items={[t("method.tier"), t("method.base"), t("method.price")]}
          />
          <Callout icon={Trophy} tone="neutral">
            {t("method.callout")}
          </Callout>
          <CardLink
            href={`/${locale}/story/refusal-index`}
            label={t("method.refusalLink")}
          />
        </ArticleSection>

        {chatPicks.length > 0 && (
          <ArticleSection
            id="chat"
            title={t("chat.title")}
            intro={t("chat.intro", stats)}
          >
            <UncensoredModelTable
              rows={chatPicks.map(({ row }) => row)}
              columns={["strengths", "context", "price", "chat"]}
              locale={locale}
              labels={tableLabels}
            />
            <ArticleP>{t("chat.viewpoint", stats)}</ArticleP>
            <Div className="flex flex-col">
              <CardLink
                href={`/${locale}/story/blog/best-uncensored-llm`}
                label={t("chat.llmLink")}
              />
              <CardLink
                href={`/${locale}/story/blog/abliterated-vs-uncensored-models`}
                label={t("chat.kindsLink")}
              />
            </Div>
          </ArticleSection>
        )}

        {images.length > 0 && (
          <ArticleSection
            id="images"
            title={t("images.title")}
            intro={t("images.intro", stats)}
          >
            <ArticleScroll>
              <Div className="overflow-hidden rounded-xl border border-border bg-card">
                <Table className="min-w-[32rem]">
                  <TableHeader>
                    <TableRow className="bg-muted/50 hover:bg-muted/50">
                      {(
                        ["colModel", "colDoes", "colPrice", "colOpen"] as const
                      ).map((col) => (
                        <TableHead
                          key={col}
                          className="text-xs font-semibold uppercase tracking-wide"
                        >
                          {t(`images.${col}`)}
                        </TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {images.map((image) => (
                      <TableRow key={image.modelHref}>
                        <TableCell className="align-top text-sm">
                          <Link href={image.modelHref} className={LINK_CLASS}>
                            {image.name}
                          </Link>
                        </TableCell>
                        <TableCell className="align-top text-sm text-muted-foreground">
                          {image.editsImages
                            ? t("images.edits")
                            : t("images.creates")}
                        </TableCell>
                        <TableCell className="align-top text-sm tabular-nums text-muted-foreground">
                          {image.price}
                        </TableCell>
                        <TableCell className="align-top text-sm">
                          <Link href={image.createHref} className={LINK_CLASS}>
                            {t("quick.open", { model: image.name })}
                          </Link>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Div>
            </ArticleScroll>
            {video !== null && (
              <ArticleP>
                {video.uncensored
                  ? t("images.videoUncensored", stats)
                  : t("images.videoOpen", stats)}
              </ArticleP>
            )}
            <Div className="flex flex-col">
              <CardLink
                href={`/${locale}/story/blog/uncensored-ai-image-generator`}
                label={t("images.generatorLink")}
              />
              <CardLink
                href={`/${locale}/story/blog/lustify-v8-image-guide`}
                label={t("images.lustifyLink")}
              />
              <CardLink
                href={`/${locale}/story/blog/ai-video-generators-compared`}
                label={t("images.videoLink")}
              />
            </Div>
          </ArticleSection>
        )}

        <ArticleSection
          id="platform"
          title={t("platform.title")}
          intro={t("platform.intro")}
        >
          <ArticleList
            items={[
              t("platform.one", stats),
              t("platform.single"),
              t("platform.local"),
            ]}
          />
          <Div className="flex flex-col">
            <CardLink
              href={`/${locale}/story/compare/uncensored-ai-platforms`}
              label={t("platform.compareLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/uncensored-ai-alternatives`}
              label={t("platform.alternativesLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/ai-with-no-restrictions`}
              label={t("platform.restrictionsLink")}
            />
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
              href={`/${locale}/story/uncensored-ai`}
              label={t("faq.hubLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/free-uncensored-ai`}
              label={t("faq.freeLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/uncensored-llm-api`}
              label={t("faq.apiLink")}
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
                href={top?.chatHref ?? `/${locale}/threads/incognito/new`}
                label={t("cta.start")}
                icon={MessageSquare}
              />
              <Cta
                href={imagePick?.createHref ?? `/${locale}/create/image`}
                label={t("cta.image")}
                icon={ImageIcon}
                variant="secondary"
              />
            </>
          }
        />
      </ArticleBody>
    </Div>
  );
}

export default async function BestUncensoredAiPage({
  params,
}: Props): Promise<JSX.Element> {
  const data = await tanstackLoader({ params });
  return <TanstackPage {...data} />;
}
