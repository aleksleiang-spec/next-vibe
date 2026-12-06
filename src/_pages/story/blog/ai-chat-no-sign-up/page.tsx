/**
 * Blog post: AI chat with no sign-up, and what "anonymous" honestly means.
 * /[locale]/story/blog/ai-chat-no-sign-up
 *
 * Credits, plans and model counts come from loadUsFacts. The starter table is
 * the cheapest current text models per content tier, read from the registry
 * via loadCheapestRowsByTier. Privacy statements stick to what the privacy
 * policy says (first-party cookie only, guest media retention) and to how
 * incognito chats are stored (in the browser, see agent/chat/incognito).
 */

import type { Metadata } from "next";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { metadataGenerator } from "next-vibe/core/i18n/core/metadata";
import { Div } from "next-vibe/ui/components/div";
import { EyeOff } from "next-vibe/ui/components/icons/EyeOff";
import { MessageSquare } from "next-vibe/ui/components/icons/MessageSquare";
import { Scale } from "next-vibe/ui/components/icons/Scale";
import { JsonLd } from "next-vibe/ui/components/json-ld";
import { Link } from "next-vibe/ui/components/link";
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
import { scopedTranslation as productsScopedTranslation } from "@/products/i18n";
import { getSubscriptionTiers } from "@/products/platform-products";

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
import { UncensoredModelTable, type UncensoredRow } from "../uncensored-rows";
import { loadCheapestRowsByTier } from "../uncensored-rows-data";
import { SearchTopicAnswer } from "../../_shared/search-topics/content";
import { searchTopicCopy } from "../../_shared/search-topics/copy";
import { scopedTranslation } from "./i18n";

export const revalidate = 3600;

const SLUG = "ai-chat-no-sign-up";
const PATH = `/story/blog/${SLUG}`;

/** Starter models shown per content tier. */
const PER_TIER = 2;

interface Props {
  params: Promise<{ locale: CountryLanguage }>;
}

const STEPS: readonly ("open" | "pick" | "confirm" | "ask")[] = [
  "open",
  "pick",
  "confirm",
  "ask",
];

const FAQ_KEYS: readonly (
  | "exists"
  | "anonymous"
  | "free"
  | "uncensored"
  | "saved"
  | "runOut"
)[] = ["exists", "anonymous", "free", "uncensored", "saved", "runOut"];

export interface NoSignUpPlanRow {
  id: string;
  name: string;
  price: string;
  credits: string;
}

export interface NoSignUpPostPageData {
  locale: CountryLanguage;
  us: UsParams;
  rows: UncensoredRow[];
  plans: NoSignUpPlanRow[];
}

export async function tanstackLoader({
  params,
}: Props): Promise<NoSignUpPostPageData> {
  const { locale } = await params;
  const { loadUsFacts, usParams } =
    await import("../../compare/_shared/us-facts");
  const [facts, rows] = await Promise.all([
    loadUsFacts(locale),
    loadCheapestRowsByTier(locale, PER_TIER),
  ]);
  const { t: productT } = productsScopedTranslation.scopedT(locale);
  const plans: NoSignUpPlanRow[] = getSubscriptionTiers(locale).map((tier) => ({
    id: tier.productId,
    name: productT(tier.name),
    price: tier.priceLabel,
    credits: tier.creditsLabel,
  }));
  return { locale, us: usParams(facts), rows, plans };
}

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { locale } = await params;
  const { t } = scopedTranslation.scopedT(locale);
  const { t: configT } = configScopedTranslation.scopedT(locale);
  const appName = configT("appName");
  const { title, description } = searchTopicCopy(PATH, locale);
  return metadataGenerator(locale, {
    path: `story/blog/${SLUG}`,
    title,
    category: t("meta.category"),
    description,
    keywords: [],
    imageAlt: t("meta.imageAlt", { appName }),
  });
};

export function TanstackPage({
  locale,
  us,
  rows,
  plans,
}: NoSignUpPostPageData): JSX.Element {
  const { t } = scopedTranslation.scopedT(locale);
  const back = { href: `/${locale}/story/blog`, label: t("hero.backToBlog") };
  const cheapest = rows.toSorted(
    (a, b) => a.creditsPerMessage - b.creditsPerMessage,
  )[0];
  const guestCredits = Number(us.guestCredits);
  const stats = {
    ...us,
    cheapestModel: cheapest?.name ?? "",
    cheapestPrice: cheapest?.messagePrice ?? "",
    guestMessages:
      cheapest === undefined || cheapest.creditsPerMessage <= 0
        ? ""
        : formatNumber(
            Math.floor(guestCredits / cheapest.creditsPerMessage),
            locale,
          ),
  };
  const faq = FAQ_KEYS.map((key) => ({
    key,
    question: t(`faq.${key}.q`, stats),
    answer: t(`faq.${key}.a`, stats),
  }));

  return (
    <Div className="min-h-screen bg-background">
      <ArticleHeader
        back={back}
        category={t("hero.category")}
        readTime={t("hero.readTime")}
        post={{ slug: SLUG, locale }}
        title={searchTopicCopy(PATH, locale).title}
        subtitle={t("hero.subtitle", stats)}
      />

      <ArticleBody>
        <SearchTopicAnswer path={PATH} locale={locale} />

        <Div className="flex flex-col gap-5">
          <ArticleLead>{t("intro.lead", stats)}</ArticleLead>
          <ArticleP>{t("intro.p2", stats)}</ArticleP>
        </Div>

        <ArticleSection
          id="tiers"
          title={t("tiers.title")}
          intro={t("tiers.intro", stats)}
        >
          <ArticleScroll>
            <Div className="overflow-hidden rounded-xl border border-border bg-card">
              <Table className="min-w-[42rem]">
                <TableHeader>
                  <TableRow className="bg-muted/50 hover:bg-muted/50">
                    {(
                      [
                        "colTier",
                        "colPrice",
                        "colCredits",
                        "colSignup",
                        "colHistory",
                        "colApi",
                      ] as const
                    ).map((col) => (
                      <TableHead
                        key={col}
                        className="text-xs font-semibold uppercase tracking-wide"
                      >
                        {t(`tiers.${col}`)}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="align-top font-semibold text-foreground">
                      {t("tiers.guestName")}
                    </TableCell>
                    <TableCell className="align-top text-sm text-muted-foreground">
                      {t("tiers.free")}
                    </TableCell>
                    <TableCell className="align-top text-sm tabular-nums text-foreground">
                      {us.guestCredits}
                    </TableCell>
                    <TableCell className="align-top text-sm text-muted-foreground">
                      {t("tiers.noSignup")}
                    </TableCell>
                    <TableCell className="align-top text-sm text-muted-foreground">
                      {t("tiers.browserOnly")}
                    </TableCell>
                    <TableCell className="align-top text-sm text-muted-foreground">
                      {t("tiers.chatOnly")}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="align-top font-semibold text-foreground">
                      {t("tiers.freeAccountName")}
                    </TableCell>
                    <TableCell className="align-top text-sm text-muted-foreground">
                      {t("tiers.free")}
                    </TableCell>
                    <TableCell className="align-top text-sm tabular-nums text-foreground">
                      {t("tiers.freeAccountCredits", stats)}
                    </TableCell>
                    <TableCell className="align-top text-sm text-muted-foreground">
                      {t("tiers.emailOnly")}
                    </TableCell>
                    <TableCell className="align-top text-sm text-muted-foreground">
                      {t("tiers.syncedOrBrowser")}
                    </TableCell>
                    <TableCell className="align-top text-sm text-muted-foreground">
                      {t("tiers.chatOnly")}
                    </TableCell>
                  </TableRow>
                  {plans.map((plan) => (
                    <TableRow key={plan.id}>
                      <TableCell className="align-top font-semibold text-foreground">
                        {plan.name}
                      </TableCell>
                      <TableCell className="align-top text-sm tabular-nums text-foreground">
                        {t("tiers.perMonth", { price: plan.price })}
                      </TableCell>
                      <TableCell className="align-top text-sm tabular-nums text-muted-foreground">
                        {plan.credits}
                      </TableCell>
                      <TableCell className="align-top text-sm text-muted-foreground">
                        {t("tiers.emailOnly")}
                      </TableCell>
                      <TableCell className="align-top text-sm text-muted-foreground">
                        {t("tiers.syncedOrBrowser")}
                      </TableCell>
                      <TableCell className="align-top text-sm text-foreground">
                        {t("tiers.apiIncluded")}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Div>
          </ArticleScroll>
        </ArticleSection>

        <ArticleSection
          id="without-account"
          title={t("guest.title")}
          intro={t("guest.intro")}
        >
          <ArticleList
            items={[
              t("guest.credits", stats),
              t("guest.models", stats),
              t("guest.uncensored", stats),
              <Span key="media">
                {t("guest.media", stats)}{" "}
                <Link href={`/${locale}/create`} className={LINK_CLASS}>
                  {t("guest.mediaLink")}
                </Link>
              </Span>,
            ]}
          />
        </ArticleSection>

        {rows.length > 0 && (
          <ArticleSection
            id="starters"
            title={t("starters.title")}
            intro={t("starters.intro", stats)}
          >
            <UncensoredModelTable
              rows={rows}
              columns={["context", "price", "chat"]}
              locale={locale}
              labels={{
                model: t("table.model"),
                context: t("table.context"),
                price: t("table.price"),
                chat: t("table.chat"),
                chatLink: (name) => t("table.chatLink", { model: name }),
              }}
            />
            <ArticleP>{t("starters.footnote", stats)}</ArticleP>
          </ArticleSection>
        )}

        <ArticleSection
          id="anonymous"
          title={t("anonymous.title")}
          intro={t("anonymous.intro")}
        >
          <ArticleH3>{t("anonymous.yesTitle")}</ArticleH3>
          <ArticleList
            items={[
              t("anonymous.noEmail"),
              t("anonymous.incognito"),
              t("anonymous.trackers"),
            ]}
          />
          <ArticleH3>{t("anonymous.noTitle")}</ArticleH3>
          <ArticleList
            items={[
              t("anonymous.provider"),
              t("anonymous.media"),
              t("anonymous.network"),
            ]}
          />
          <Callout icon={EyeOff} tone="neutral">
            {t("anonymous.callout")}
          </Callout>
          <CardLink
            href={`/${locale}/story/privacy-policy`}
            label={t("anonymous.policyLink")}
          />
        </ArticleSection>

        <ArticleSection
          id="start"
          title={t("steps.title")}
          intro={t("steps.intro")}
        >
          <StepList>
            {STEPS.map((step, index) => (
              <Step
                key={step}
                number={index + 1}
                title={t(`steps.${step}.title`)}
                description={t(`steps.${step}.body`, stats)}
              />
            ))}
          </StepList>
        </ArticleSection>

        <ArticleSection
          id="account"
          title={t("account.title")}
          intro={t("account.intro")}
        >
          <ArticleList
            items={[
              t("account.credits", stats),
              t("account.newsletter", stats),
              t("account.sync"),
              t("account.control"),
              t("account.plans", stats),
            ]}
          />
        </ArticleSection>

        <ArticleSection
          id="stricter"
          title={t("stricter.title")}
          intro={t("stricter.intro")}
        >
          <Div className="flex flex-col">
            <CardLink
              href={`/${locale}/story/self-host`}
              label={t("stricter.selfHost", stats)}
            />
            <CardLink
              href={`/${locale}/story/blog/uncensored-llm-without-gpu`}
              label={t("stricter.local")}
            />
            <CardLink
              href={`/${locale}/story/blog/venice-ai-alternatives`}
              label={t("stricter.venice")}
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
              label={t("faq.chatLink")}
            />
            <CardLink
              href={`/${locale}/story/abliterated-ai-chat`}
              label={t("faq.abliteratedLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/uncensored-llm-api`}
              label={t("faq.apiLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/uncensored-ai-image-generator`}
              label={t("faq.imageLink")}
            />
            <CardLink
              href={`/${locale}/story/uncensored-ai-faq`}
              label={t("faq.faqLink")}
            />
            <CardLink
              href={`/${locale}/story/blog/chatgpt-alternative-without-filters`}
              label={t("faq.chatgptLink")}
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
                href={`/${locale}/threads/incognito/new`}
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

export default async function AiChatNoSignUpPostPage({
  params,
}: Props): Promise<JSX.Element> {
  const data = await tanstackLoader({ params });
  return <TanstackPage {...data} />;
}
