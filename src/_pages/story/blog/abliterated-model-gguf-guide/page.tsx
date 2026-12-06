/**
 * Blog post: choose a GGUF quantization for an abliterated model, estimate
 * its memory and check the model card before downloading.
 * /[locale]/story/blog/abliterated-model-gguf-guide
 *
 * Bits per weight come from the llama.cpp quantize README (measured there on
 * Llama 3.1 8B). The worked example's parameter count and file sizes come
 * from the Hugging Face API for Olafangensan/GLM-4.7-Flash-heretic-GGUF,
 * read on SOURCES_CHECKED. Estimates are computed here from those inputs.
 */

import type { Metadata } from "next";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { getLanguageFromLocale } from "next-vibe/core/i18n/core/language-utils";
import { metadataGenerator } from "next-vibe/core/i18n/core/metadata";
import { Div } from "next-vibe/ui/components/div";
import { Database } from "next-vibe/ui/components/icons/Database";
import { FileText } from "next-vibe/ui/components/icons/FileText";
import { MessageSquare } from "next-vibe/ui/components/icons/MessageSquare";
import { Scale } from "next-vibe/ui/components/icons/Scale";
import { JsonLd } from "next-vibe/ui/components/json-ld";
import { ExternalLink } from "next-vibe/ui/components/link";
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
  ArticleScroll,
  ArticleSection,
} from "../../_shared/article";
import { ArticleCode } from "../../_shared/article-code";
import { Callout, CardLink, Cta } from "../../_shared/marketing";
import { LINK_CLASS } from "../../compare/_shared/compare-data";
import { requireBlogPostLocale } from "../post-locale";
import { blogPostSeoLocales } from "../posts-meta";
import type { RelatedModelLink } from "../related-models-data";
import { scopedTranslation } from "./i18n";

export const revalidate = 3600;

const SLUG = "abliterated-model-gguf-guide";

/** Day every source below was opened and every number was read. */
const SOURCES_CHECKED = "2026-12-03";

/** Code block file labels: tool names, not prose, so never translated. */
const MODELFILE_NAME = "Modelfile";

const SOURCE_KEYS = [
  "hfGguf",
  "quantize",
  "hfCli",
  "ollamaImport",
  "ollamaFaq",
  "ggufRepo",
  "baseModel",
  "heretic",
  "fix",
  "search",
] as const;

type SourceKey = (typeof SOURCE_KEYS)[number];

const SOURCES: Record<SourceKey, string> = {
  hfGguf: "https://huggingface.co/docs/hub/gguf",
  quantize:
    "https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md",
  hfCli: "https://huggingface.co/docs/huggingface_hub/guides/cli",
  ollamaImport: "https://docs.ollama.com/import",
  ollamaFaq: "https://docs.ollama.com/faq",
  ggufRepo: "https://huggingface.co/Olafangensan/GLM-4.7-Flash-heretic-GGUF",
  baseModel: "https://huggingface.co/zai-org/GLM-4.7-Flash",
  heretic: "https://github.com/p-e-w/heretic",
  fix: "https://github.com/ggml-org/llama.cpp/pull/18980",
  search: "https://huggingface.co/models?search=GLM-4.7-Flash-heretic",
};

/** Total parameters in the example GGUF (Hugging Face GGUF metadata). */
const EXAMPLE_PARAMS = 29_943_393_920;

/**
 * Bits per weight per quant type (llama.cpp quantize README, Llama 3.1 8B
 * table; BF16 is 16 by definition) and the example repo's real file size in
 * bytes (Hugging Face API).
 */
const QUANTS: readonly {
  type: string;
  bpw: number;
  actualBytes: number;
  file: string;
}[] = [
  {
    type: "Q4_K_M",
    bpw: 4.8944,
    actualBytes: 18_132_721_344,
    file: "glm-4.7-flash-heretic.Q4_K_M.gguf",
  },
  {
    type: "Q5_K_M",
    bpw: 5.7036,
    actualBytes: 21_264_514_752,
    file: "glm-4.7-flash-heretic.Q5_K_M.gguf",
  },
  {
    type: "Q6_K",
    bpw: 6.5633,
    actualBytes: 24_614_785_728,
    file: "glm-4.7-flash-heretic.Q6_K.gguf",
  },
  {
    type: "Q8_0",
    bpw: 8.5008,
    actualBytes: 31_842_799_296,
    file: "glm-4.7-flash-heretic.Q8_0.gguf",
  },
  {
    type: "BF16",
    bpw: 16,
    actualBytes: 59_908_837_056,
    file: "glm-4.7-flash-heretic.bf16.gguf",
  },
];

const DOWNLOAD = `hf download Olafangensan/GLM-4.7-Flash-heretic-GGUF glm-4.7-flash-heretic.Q4_K_M.gguf --local-dir models`;
const MODELFILE = "FROM ./models/glm-4.7-flash-heretic.Q4_K_M.gguf";
const CREATE = "ollama create glm-heretic-q4 -f ./Modelfile";

const CARD_CHECKS: readonly (
  | "base"
  | "method"
  | "evals"
  | "license"
  | "template"
  | "quantizer"
  | "fixes"
  | "name"
)[] = [
  "base",
  "method",
  "evals",
  "license",
  "template",
  "quantizer",
  "fixes",
  "name",
];

const LIMITS: readonly (
  | "estimate"
  | "quality"
  | "runner"
  | "untested"
  | "us"
)[] = ["estimate", "quality", "runner", "untested", "us"];

const FAQ_KEYS: readonly (
  | "which"
  | "size"
  | "moe"
  | "context"
  | "card"
  | "online"
)[] = ["which", "size", "moe", "context", "card", "online"];

interface Props {
  params: Promise<{ locale: CountryLanguage }>;
}

export interface GgufPostPageData {
  locale: CountryLanguage;
  relatedModels: RelatedModelLink[];
}

export async function tanstackLoader({
  params,
}: Props): Promise<GgufPostPageData> {
  const locale = requireBlogPostLocale(SLUG, (await params).locale);
  const { loadRelatedModels } = await import("../related-models-data");
  return { locale, relatedModels: await loadRelatedModels(SLUG) };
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

function formatCheckedDate(locale: CountryLanguage): string {
  return new Intl.DateTimeFormat(getLanguageFromLocale(locale), {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${SOURCES_CHECKED}T00:00:00Z`));
}

/** Decimal gigabytes, one decimal place. */
function gigabytes(bytes: number): number {
  return Math.round(bytes / 1e8) / 10;
}

/** File size estimate: parameters x bits per weight / 8, in bytes. */
function estimateBytes(params: number, bpw: number): number {
  return (params * bpw) / 8;
}

function CodeStep({
  label,
  code,
  language,
  filename,
}: {
  label: string;
  code: string;
  language: string;
  filename: string;
}): JSX.Element {
  return (
    <Div className="flex min-w-0 flex-col gap-2">
      <Span className="text-sm font-semibold text-foreground">{label}</Span>
      <ArticleCode code={code} language={language} filename={filename} />
    </Div>
  );
}

export function TanstackPage({
  locale,
  relatedModels,
}: GgufPostPageData): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const { t: configT } = configScopedTranslation.scopedT(locale);
  const appName = configT("appName");
  const checked = formatCheckedDate(locale);
  const back = { href: `/${locale}/story/blog`, label: t("hero.backToBlog") };
  const params = formatNumber(Math.round(EXAMPLE_PARAMS / 1e7) / 100, locale);
  const gb = (bytes: number): string =>
    t("estimate.gb", { value: formatNumber(gigabytes(bytes), locale) });
  const faq = FAQ_KEYS.map((key) => ({
    key,
    question: t(`faq.${key}.q`),
    answer: t(`faq.${key}.a`, { appName }),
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
          <ArticleP>{t("intro.p2")}</ArticleP>
        </Div>

        <ArticleSection
          id="gguf"
          title={t("gguf.title")}
          intro={t("gguf.intro")}
        >
          <ArticleList
            items={[t("gguf.file"), t("gguf.viewer"), t("gguf.names")]}
          />
        </ArticleSection>

        <ArticleSection
          id="estimate"
          title={t("estimate.title")}
          intro={t("estimate.intro")}
        >
          <ArticleCode
            code={t("estimate.formula")}
            language="text"
            filename={t("estimate.formulaLabel")}
          />
          <ArticleP>{t("estimate.example", { params, checked })}</ArticleP>
          <ArticleScroll>
            <Table className="min-w-[34rem]">
              <TableHeader>
                <TableRow>
                  <TableHead>{t("estimate.colType")}</TableHead>
                  <TableHead>{t("estimate.colBpw")}</TableHead>
                  <TableHead>{t("estimate.colEstimate")}</TableHead>
                  <TableHead>{t("estimate.colActual")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {QUANTS.map((quant) => (
                  <TableRow key={quant.type}>
                    <TableCell className="font-mono text-xs">
                      {quant.type}
                    </TableCell>
                    <TableCell>{formatNumber(quant.bpw, locale)}</TableCell>
                    <TableCell>
                      {gb(estimateBytes(EXAMPLE_PARAMS, quant.bpw))}
                    </TableCell>
                    <TableCell>{gb(quant.actualBytes)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ArticleScroll>
          <ArticleP>{t("estimate.footnote")}</ArticleP>
          <Callout icon={Database} tone="neutral">
            {t("estimate.moe")}
          </Callout>
        </ArticleSection>

        <ArticleSection
          id="memory"
          title={t("memory.title")}
          intro={t("memory.intro")}
        >
          <ArticleList
            items={[
              t("memory.weights"),
              t("memory.context"),
              t("memory.runtime"),
            ]}
          />
          <ArticleH3>{t("memory.pickTitle")}</ArticleH3>
          <ArticleList
            items={[t("memory.pick24"), t("memory.pick32"), t("memory.pick16")]}
          />
        </ArticleSection>

        <ArticleSection
          id="card"
          title={t("card.title")}
          intro={t("card.intro")}
        >
          <ArticleList
            items={CARD_CHECKS.map((key) => (
              <Span key={key}>
                <Span className="font-semibold text-foreground">
                  {t(`card.${key}.label`)}
                </Span>{" "}
                {t(`card.${key}.body`)}
              </Span>
            ))}
          />
          <Callout icon={FileText} tone="neutral">
            {t("card.callout")}
          </Callout>
        </ArticleSection>

        <ArticleSection
          id="download"
          title={t("download.title")}
          intro={t("download.intro")}
        >
          <CodeStep
            label={t("download.codeDownload")}
            code={DOWNLOAD}
            language="bash"
            filename="terminal"
          />
          <ArticleP>{t("download.importIntro")}</ArticleP>
          <CodeStep
            label={t("download.codeModelfile")}
            code={MODELFILE}
            language="dockerfile"
            filename={MODELFILE_NAME}
          />
          <CodeStep
            label={t("download.codeCreate")}
            code={CREATE}
            language="bash"
            filename="terminal"
          />
          <ArticleP>{t("download.caveat")}</ArticleP>
          <ArticleP>{t("download.input")}</ArticleP>
        </ArticleSection>

        <ArticleSection
          id="limits"
          title={t("limits.title")}
          intro={t("limits.intro")}
        >
          <ArticleList
            items={LIMITS.map((key) => t(`limits.${key}`, { appName }))}
          />
        </ArticleSection>

        <ArticleSection
          id="next"
          title={t("next.title")}
          intro={t("next.intro")}
        >
          <Div className="flex flex-col">
            <CardLink
              href={`/${locale}/story/blog/uncensored-models-in-ollama`}
              label={t("next.ollama")}
            />
            <CardLink
              href={`/${locale}/story/blog/glm-flash-heretic-guide`}
              label={t("next.heretic")}
            />
            <CardLink
              href={`/${locale}/story/blog/abliterated-vs-uncensored-models`}
              label={t("next.methods")}
            />
            <CardLink
              href={`/${locale}/story/abliterated-ai-chat`}
              label={t("next.hosted")}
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
        </ArticleSection>

        <ArticleSection
          id="sources"
          title={t("sources.title")}
          intro={t("sources.intro", { checked })}
        >
          <ArticleList
            items={SOURCE_KEYS.map((key) => (
              <ExternalLink
                key={key}
                href={SOURCES[key]}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className={LINK_CLASS}
              >
                {t(`sources.${key}`)}
              </ExternalLink>
            ))}
          />
        </ArticleSection>

        <ArticleEnd
          post={{ slug: SLUG, locale }}
          relatedModels={relatedModels}
          back={back}
          title={t("cta.title")}
          subtitle={t("cta.subtitle", { appName })}
          actions={
            <>
              <Cta
                href={`/${locale}/story/abliterated-ai-chat`}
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

export default async function AbliteratedModelGgufGuidePostPage({
  params,
}: Props): Promise<JSX.Element> {
  const data = await tanstackLoader({ params });
  return <TanstackPage {...data} />;
}
