/**
 * Blog post: run an uncensored model in Ollama, picked by tag size.
 * /[locale]/story/blog/uncensored-models-in-ollama
 *
 * Every command comes from the official Ollama docs or the Hugging Face
 * Ollama guide (see SOURCES). Tag sizes, digests and dates were read from
 * ollama.com on SOURCES_CHECKED; they are static on purpose, with the date
 * shown on the page, because ollama.com has no stable public API for them.
 */

import type { Metadata } from "next";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { getLanguageFromLocale } from "next-vibe/core/i18n/core/language-utils";
import { metadataGenerator } from "next-vibe/core/i18n/core/metadata";
import { Div } from "next-vibe/ui/components/div";
import { Cpu } from "next-vibe/ui/components/icons/Cpu";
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
import {
  Callout,
  CardLink,
  Cta,
  Step,
  StepList,
} from "../../_shared/marketing";
import { LINK_CLASS } from "../../compare/_shared/compare-data";
import { requireBlogPostLocale } from "../post-locale";
import { blogPostSeoLocales } from "../posts-meta";
import type { RelatedModelLink } from "../related-models-data";
import { scopedTranslation } from "./i18n";

export const revalidate = 3600;

const SLUG = "uncensored-models-in-ollama";

/** Day every source below was opened and every number was read. */
const SOURCES_CHECKED = "2026-12-03";

const EXAMPLE_TAG = "dolphin-mistral:7b-v2.8-q4_K_M";

/** Code block file labels: tool names, not prose, so never translated. */
const MODELFILE_NAME = "Modelfile";
const POWERSHELL_NAME = "PowerShell";
const OLLAMA_RUN_NAME = "ollama run";

const SOURCE_KEYS = [
  "readme",
  "cli",
  "faq",
  "modelfile",
  "importDoc",
  "hfOllama",
  "library",
  "tags",
  "search",
] as const;

type SourceKey = (typeof SOURCE_KEYS)[number];

const SOURCES: Record<SourceKey, string> = {
  readme: "https://github.com/ollama/ollama/blob/main/README.md",
  cli: "https://docs.ollama.com/cli",
  faq: "https://docs.ollama.com/faq",
  modelfile: "https://docs.ollama.com/modelfile",
  importDoc: "https://docs.ollama.com/import",
  hfOllama: "https://huggingface.co/docs/hub/ollama",
  library: "https://ollama.com/library/dolphin-mistral",
  tags: "https://ollama.com/library/dolphin-mistral/tags",
  search: "https://ollama.com/search?q=abliterated",
};

/** dolphin-mistral v2.8 tags as listed on ollama.com (SOURCES_CHECKED). */
const TAG_ROWS: readonly {
  tag: string;
  size: string;
  digest: string;
  note: "latest" | "smaller" | "balanced" | "larger" | "full" | null;
}[] = [
  {
    tag: "dolphin-mistral:latest",
    size: "4.1 GB",
    digest: "5dc8c5a2be65",
    note: "latest",
  },
  {
    tag: "dolphin-mistral:7b-v2.8-q3_K_M",
    size: "3.5 GB",
    digest: "368c8b580b2c",
    note: "smaller",
  },
  {
    tag: "dolphin-mistral:7b-v2.8-q4_0",
    size: "4.1 GB",
    digest: "5dc8c5a2be65",
    note: null,
  },
  {
    tag: "dolphin-mistral:7b-v2.8-q4_K_M",
    size: "4.4 GB",
    digest: "9664319c8300",
    note: "balanced",
  },
  {
    tag: "dolphin-mistral:7b-v2.8-q6_K",
    size: "5.9 GB",
    digest: "abbbabedf4f5",
    note: "larger",
  },
  {
    tag: "dolphin-mistral:7b-v2.8-q8_0",
    size: "7.7 GB",
    digest: "c42fc14057d2",
    note: "larger",
  },
  {
    tag: "dolphin-mistral:7b-v2.8-fp16",
    size: "14 GB",
    digest: "1e979cf70c05",
    note: "full",
  },
];

const INSTALL_UNIX = "curl -fsSL https://ollama.com/install.sh | sh";
const INSTALL_WINDOWS = "irm https://ollama.com/install.ps1 | iex";
const PULL = `ollama pull ${EXAMPLE_TAG}\nollama ls`;
const RUN = `ollama run ${EXAMPLE_TAG}`;
const PS = "ollama ps";
const SHOW = `ollama show --modelfile ${EXAMPLE_TAG}`;
const CONTEXT_SERVER = "OLLAMA_CONTEXT_LENGTH=8192 ollama serve";
const CONTEXT_SESSION = "/set parameter num_ctx 8192";
const MODELFILE = `FROM ${EXAMPLE_TAG}
PARAMETER num_ctx 8192
SYSTEM """You are a research assistant. Answer the question that was asked, plainly and in full."""`;
const CREATE =
  "ollama create history-helper -f ./Modelfile\nollama run history-helper";
const HF_RUN = "ollama run hf.co/{username}/{repository}:{quantization}";
const CLEANUP = "ollama stop history-helper\nollama rm history-helper";

const STEPS: readonly ("install" | "pull" | "run" | "check")[] = [
  "install",
  "pull",
  "run",
  "check",
];

const CRITERIA: readonly ("fit" | "publisher" | "fresh" | "method" | "task")[] =
  ["fit", "publisher", "fresh", "method", "task"];

const LIMITS: readonly ("label" | "small" | "old" | "quant" | "us")[] = [
  "label",
  "small",
  "old",
  "quant",
  "us",
];

const FAQ_KEYS: readonly (
  | "best"
  | "vram"
  | "latest"
  | "hf"
  | "context"
  | "online"
)[] = ["best", "vram", "latest", "hf", "context", "online"];

interface Props {
  params: Promise<{ locale: CountryLanguage }>;
}

export interface OllamaPostPageData {
  locale: CountryLanguage;
  relatedModels: RelatedModelLink[];
}

export async function tanstackLoader({
  params,
}: Props): Promise<OllamaPostPageData> {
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

function CodeStep({
  label,
  code,
  language,
  filename,
}: {
  label: string;
  code: string;
  language: string;
  filename?: string;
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
}: OllamaPostPageData): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const { t: configT } = configScopedTranslation.scopedT(locale);
  const appName = configT("appName");
  const checked = formatCheckedDate(locale);
  const back = { href: `/${locale}/story/blog`, label: t("hero.backToBlog") };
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
          id="criteria"
          title={t("criteria.title")}
          intro={t("criteria.intro")}
        >
          <ArticleList items={CRITERIA.map((key) => t(`criteria.${key}`))} />
        </ArticleSection>

        <ArticleSection
          id="where"
          title={t("where.title")}
          intro={t("where.intro")}
        >
          <ArticleH3>{t("where.libraryTitle")}</ArticleH3>
          <ArticleP>{t("where.library")}</ArticleP>
          <ArticleH3>{t("where.communityTitle")}</ArticleH3>
          <ArticleP>{t("where.community")}</ArticleP>
          <ArticleH3>{t("where.hfTitle")}</ArticleH3>
          <ArticleP>{t("where.hf")}</ArticleP>
          <ArticleCode code={HF_RUN} language="bash" filename="terminal" />
          <ArticleP>{t("where.hfNote")}</ArticleP>
        </ArticleSection>

        <ArticleSection
          id="tags"
          title={t("tags.title")}
          intro={t("tags.intro", { checked })}
        >
          <ArticleScroll>
            <Table className="min-w-[36rem]">
              <TableHeader>
                <TableRow>
                  <TableHead>{t("tags.colTag")}</TableHead>
                  <TableHead>{t("tags.colSize")}</TableHead>
                  <TableHead>{t("tags.colDigest")}</TableHead>
                  <TableHead>{t("tags.colNote")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {TAG_ROWS.map((row) => (
                  <TableRow key={row.tag}>
                    <TableCell className="font-mono text-xs">
                      {row.tag}
                    </TableCell>
                    <TableCell>{row.size}</TableCell>
                    <TableCell className="font-mono text-xs">
                      {row.digest}
                    </TableCell>
                    <TableCell>
                      {row.note === null ? "" : t(`tags.notes.${row.note}`)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ArticleScroll>
          <ArticleP>{t("tags.latest")}</ArticleP>
          <ArticleP>{t("tags.rule")}</ArticleP>
          <Callout icon={Cpu} tone="neutral">
            {t("tags.callout")}
          </Callout>
        </ArticleSection>

        <ArticleSection
          id="setup"
          title={t("setup.title")}
          intro={t("setup.intro")}
        >
          <StepList>
            {STEPS.map((step, index) => (
              <Step
                key={step}
                number={index + 1}
                title={t(`setup.${step}.title`)}
                description={t(`setup.${step}.body`)}
              />
            ))}
          </StepList>
          <CodeStep
            label={t("setup.codeInstallUnix")}
            code={INSTALL_UNIX}
            language="bash"
            filename="terminal"
          />
          <CodeStep
            label={t("setup.codeInstallWindows")}
            code={INSTALL_WINDOWS}
            language="powershell"
            filename={POWERSHELL_NAME}
          />
          <CodeStep
            label={t("setup.codePull")}
            code={PULL}
            language="bash"
            filename="terminal"
          />
          <CodeStep
            label={t("setup.codeRun")}
            code={RUN}
            language="bash"
            filename="terminal"
          />
          <CodeStep
            label={t("setup.codePs")}
            code={PS}
            language="bash"
            filename="terminal"
          />
          <ArticleP>{t("setup.psNote")}</ArticleP>
        </ArticleSection>

        <ArticleSection
          id="example"
          title={t("example.title")}
          intro={t("example.intro")}
        >
          <CodeStep
            label={t("example.codeModelfile")}
            code={MODELFILE}
            language="dockerfile"
            filename={MODELFILE_NAME}
          />
          <CodeStep
            label={t("example.codeCreate")}
            code={CREATE}
            language="bash"
            filename="terminal"
          />
          <ArticleP>{t("example.input")}</ArticleP>
          <ArticleP>{t("example.why")}</ArticleP>
          <CodeStep
            label={t("example.codeContext")}
            code={CONTEXT_SERVER}
            language="bash"
            filename="terminal"
          />
          <CodeStep
            label={t("example.codeSession")}
            code={CONTEXT_SESSION}
            language="text"
            filename={OLLAMA_RUN_NAME}
          />
          <ArticleP>{t("example.contextNote")}</ArticleP>
          <CodeStep
            label={t("example.codeShow")}
            code={SHOW}
            language="bash"
            filename="terminal"
          />
          <CodeStep
            label={t("example.codeCleanup")}
            code={CLEANUP}
            language="bash"
            filename="terminal"
          />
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
              href={`/${locale}/story/blog/abliterated-model-gguf-guide`}
              label={t("next.gguf")}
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
              href={`/${locale}/story/blog/uncensored-llm-without-gpu`}
              label={t("next.noGpu")}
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

export default async function UncensoredModelsInOllamaPostPage({
  params,
}: Props): Promise<JSX.Element> {
  const data = await tanstackLoader({ params });
  return <TanstackPage {...data} />;
}
