/**
 * Public model page: /[locale]/models/[modelId]
 * One page per chat model, built from the model registry.
 *
 * Server-only helpers (redirects, SEO content, JSON-LD) live in
 * ../_shared/model-page-loaders so the client build of this file keeps none
 * of them (see that module's header).
 */

import type { Metadata } from "next";
import { getEnvAvailability } from "next-vibe/agent/env-availability";
import { scopedTranslation as agentScopedTranslation } from "next-vibe/agent/i18n";
import type { ModelStatsResponseOutput } from "next-vibe/agent/refusal-index/model/[modelId]/definition";
import { RefusalPublicRepository } from "next-vibe/agent/refusal-index/repository";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { metadataGenerator } from "next-vibe/core/i18n/core/metadata";
import { createEndpointLogger } from "next-vibe/logger/server";
import { isDegradedPublicDocument } from "next-vibe/platforms/web/middleware/public-document.server";
import { JsonLd, type JsonLdNode } from "next-vibe/ui/components/json-ld";
import { notFound } from "next-vibe/ui/lib/not-found";
import type { JSX } from "react";

import { ModelSearchTopics } from "@/_pages/story/_shared/search-topics/content";
import { searchTopicCopy } from "@/_pages/story/_shared/search-topics/copy";
import { isSearchTopicPath } from "@/_pages/story/_shared/search-topics/paths";
import { configScopedTranslation } from "@/env/i18n";

import type { ModelHistoryView } from "../_shared/model-changelog";
import { ModelHistorySection } from "../_shared/model-changelog-ui";
import { ModelCompareLinks } from "../_shared/model-compare-links";
import {
  buildPickerModels,
  type ModelFacts,
  type PickerModel,
} from "../_shared/model-facts";
import { tierName } from "../_shared/model-format";
import type { MediaModelFacts } from "../_shared/model-media-facts";
import {
  buildChatModelPageSeo,
  buildMediaModelPageSeo,
  isMediaApiCallable,
  resolveMediaModelFacts,
  resolveModelFacts,
} from "../_shared/model-page-loaders";
import { chatModelMeta, mediaModelMeta } from "../_shared/model-seo";
import {
  type ModelSeoContent,
  ModelSeoSections,
} from "../_shared/model-seo-sections";
import { scopedTranslation } from "../i18n";
import { ModelPageClient } from "./page-client";

export const revalidate = 3600;

interface Props {
  params: Promise<{ locale: CountryLanguage; modelId: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, modelId } = await params;
  const availability = await getEnvAvailability();
  const facts = resolveModelFacts(locale, modelId, availability);
  const { t } = scopedTranslation.scopedT(locale);
  const { t: configT } = configScopedTranslation.scopedT(locale);
  if (facts === null) {
    const media = resolveMediaModelFacts(locale, modelId, availability);
    if (media === null) {
      notFound();
    }
    const mediaVars = {
      appName: configT("appName"),
      model: media.name,
      lab: media.labName,
      tier: tierName(media.content, locale),
      type: t(`catalog.types.${media.type}`),
    };
    const path = `/models/${media.slug}`;
    const mediaMeta = isSearchTopicPath(path)
      ? searchTopicCopy(path, locale)
      : mediaModelMeta(media, locale);
    return metadataGenerator(locale, {
      path: path.slice(1),
      title: mediaMeta.title,
      category: t("meta.category"),
      description: mediaMeta.description,
      imageAlt: t("meta.media.imageAlt", mediaVars),
      keywords: [t("meta.media.keywords", mediaVars)],
    });
  }
  const vars = {
    appName: configT("appName"),
    model: facts.name,
    lab: facts.labName,
  };
  const path = `/models/${facts.slug}`;
  const meta = isSearchTopicPath(path)
    ? searchTopicCopy(path, locale)
    : chatModelMeta(facts, locale);
  return metadataGenerator(locale, {
    path: path.slice(1),
    title: meta.title,
    category: t("meta.category"),
    description: meta.description,
    imageAlt: t("meta.model.imageAlt", vars),
    keywords: [t("meta.model.keywords", vars)],
  });
}

export interface ChatModelPageData {
  kind: "chat";
  locale: CountryLanguage;
  facts: ModelFacts;
  description: string;
  pickerModels: PickerModel[];
  refusal: ModelStatsResponseOutput | null;
  seo: ModelSeoContent;
  history: ModelHistoryView;
  /** Service + BreadcrumbList JSON-LD. */
  structuredData: JsonLdNode;
}

export interface MediaModelPageData {
  kind: "media";
  locale: CountryLanguage;
  facts: MediaModelFacts;
  hasApiAccess: boolean;
  description: string;
  seo: ModelSeoContent;
  history: ModelHistoryView;
  structuredData: JsonLdNode;
}

export type ModelPageData = ChatModelPageData | MediaModelPageData;

export async function tanstackLoader({
  params,
}: Props): Promise<ModelPageData> {
  const { locale, modelId } = await params;
  const { t: agentT } = agentScopedTranslation.scopedT(locale);
  const availability = await getEnvAvailability();
  const facts = resolveModelFacts(locale, modelId, availability);
  if (facts === null) {
    const media = resolveMediaModelFacts(locale, modelId, availability);
    if (media === null) {
      notFound();
    }
    return {
      kind: "media",
      locale,
      facts: media,
      hasApiAccess: isMediaApiCallable(media, availability),
      description: agentT(media.description),
      ...buildMediaModelPageSeo(media, locale, availability),
    };
  }
  const logger = createEndpointLogger(false, locale);
  const stats = (await isDegradedPublicDocument())
    ? null
    : await RefusalPublicRepository.modelStats(
        { modelId: facts.id },
        logger,
        locale,
      );
  return {
    kind: "chat",
    locale,
    facts,
    description: agentT(facts.description),
    pickerModels: buildPickerModels(facts, availability),
    refusal: stats?.success ? stats.data : null,
    ...buildChatModelPageSeo(facts, locale, availability),
  };
}

export function TanstackPage(data: ModelPageData): JSX.Element {
  const { structuredData, seo, history, ...clientData } = data;
  return (
    <>
      <JsonLd id="model-structured-data" data={structuredData} />
      <ModelPageClient
        {...clientData}
        hasPlanPricing={seo.plans !== null}
        sections={
          <>
            <ModelSearchTopics
              path={`/models/${data.facts.slug}`}
              locale={data.locale}
            />
            <ModelSeoSections
              locale={data.locale}
              model={data.facts.name}
              content={seo}
            />
            {data.kind === "chat" && (
              <ModelCompareLinks locale={data.locale} facts={data.facts} />
            )}
            <ModelHistorySection
              locale={data.locale}
              model={data.facts.name}
              history={history}
            />
          </>
        }
      />
    </>
  );
}

export default async function ModelPage({
  params,
}: Props): Promise<JSX.Element> {
  const data = await tanstackLoader({ params });
  return <TanstackPage {...data} />;
}
