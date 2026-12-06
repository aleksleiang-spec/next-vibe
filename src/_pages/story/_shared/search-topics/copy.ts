import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import type { TranslatedKeyType } from "next-vibe/core/i18n/core/scoped-translation";

import { configScopedTranslation } from "@/env/i18n";

import { scopedTranslation } from "./i18n";
import { SEARCH_TOPIC_PATHS, type SearchTopicPath } from "./paths";

interface SearchTopicCopy {
  title: TranslatedKeyType;
  description: TranslatedKeyType;
  heading: TranslatedKeyType;
  answer: TranslatedKeyType;
}

export function searchTopicCopy(
  path: SearchTopicPath,
  locale: CountryLanguage,
): SearchTopicCopy {
  const { t } = scopedTranslation.scopedT(locale);
  const { t: configT } = configScopedTranslation.scopedT(locale);
  const app = { appName: configT("appName") };
  const topic = SEARCH_TOPIC_PATHS[path];
  return {
    title: t(`topics.${topic}.title`, app),
    description: t(`topics.${topic}.description`, app),
    heading: t(`topics.${topic}.heading`),
    answer: t(`topics.${topic}.answer`, app),
  };
}
