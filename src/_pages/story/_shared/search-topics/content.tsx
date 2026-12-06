import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { canonicalSeoLocale } from "next-vibe/core/i18n/core/seo-locales";
import { Div } from "next-vibe/ui/components/div";
import { H2, P } from "next-vibe/ui/components/typography";
import type { JSX } from "react";

import { CardLink, PageSection } from "../marketing";
import { searchTopicCopy } from "./copy";
import { scopedTranslation } from "./i18n";
import {
  isSearchTopicPath,
  SEARCH_TOPIC_LINKS,
  SEARCH_TOPIC_PATHS,
} from "./paths";

interface Props {
  path: string;
  locale: CountryLanguage;
}

export function SearchTopicLinks({ path, locale }: Props): JSX.Element | null {
  const links = SEARCH_TOPIC_LINKS[path];
  if (links === undefined) {
    return null;
  }
  const { t } = scopedTranslation.scopedT(locale);
  const targetLocale = canonicalSeoLocale(locale);
  return (
    <Div className="flex flex-col items-start gap-1">
      <H2 className="border-none pb-0 text-lg font-semibold">{t("related")}</H2>
      {links.map((target) => (
        <CardLink
          key={target}
          href={`/${targetLocale}${target}`}
          label={t(`topics.${SEARCH_TOPIC_PATHS[target]}.link`)}
        />
      ))}
    </Div>
  );
}

export function SearchTopicAnswer({ path, locale }: Props): JSX.Element | null {
  if (!isSearchTopicPath(path)) {
    return null;
  }
  const { heading, answer } = searchTopicCopy(path, locale);
  return (
    <Div className="flex flex-col gap-3" data-testid="search-topic-answer">
      <H2 className="border-none pb-0 text-xl font-semibold">{heading}</H2>
      <P className="leading-relaxed text-muted-foreground">{answer}</P>
    </Div>
  );
}

export function ModelSearchTopics({ path, locale }: Props): JSX.Element | null {
  if (!isSearchTopicPath(path) && SEARCH_TOPIC_LINKS[path] === undefined) {
    return null;
  }
  return (
    <PageSection narrow>
      <Div className="flex flex-col gap-6">
        <SearchTopicAnswer path={path} locale={locale} />
        <SearchTopicLinks path={path} locale={locale} />
      </Div>
    </PageSection>
  );
}
