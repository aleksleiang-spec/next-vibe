/**
 * /llms.txt and /llms-full.txt (llmstxt.org): a Markdown map of the public
 * site for AI crawlers and assistants. Every number is read from its source
 * at request time (model registry + env availability, products, free-credit
 * constants, referral config), so the file never drifts from the pages.
 */

import { getEnvAvailability } from "next-vibe/agent/env-availability";
import {
  getAvailableChatModelCount,
  getAvailableChatProviderCount,
  getCurrentChatModelCountsByContentLevel,
} from "next-vibe/agent/models/all-models";
import { formatModelCountClaim } from "next-vibe/agent/models/model-count-claim";
import {
  type CountryLanguage,
  defaultLocale,
} from "next-vibe/core/i18n/core/config";
import { formatCurrency } from "next-vibe/core/i18n/core/localization-utils";

import { CREATE_KINDS } from "@/_pages/create/_shared/create-kinds";
import { scopedTranslation as studioTranslation } from "@/_pages/create/i18n";
import { buildPublicApiBaseUrl } from "@/api-keys/coding-tools";
import { FOUNDED_YEAR, GITHUB_REPO_URL } from "@/env/constants";
import { configScopedTranslation } from "@/env/i18n";
import {
  FREE_CREDIT_ALLOWANCE,
  FREE_CREDIT_MAX_TOTAL,
  FREE_CREDIT_SIGNED_IN_TOTAL,
} from "@/products/constants";
import { scopedTranslation as productsScopedTranslation } from "@/products/i18n";
import {
  getSubscriptionTiers,
  ProductIds,
  productsRepository,
} from "@/products/platform-products";
import { REFERRAL_CONFIG } from "@/referral/config";
import { CHAT_MESSAGE_PRICE_REFERENCE } from "@/vibe/agent/models/models";

import {
  formatTokenCount,
  listModelFacts,
  type ModelFacts,
} from "../../models/_shared/model-facts";
import { formatNumber, tierName } from "../../models/_shared/model-format";
import { listMediaFacts } from "../../models/_shared/model-media-facts";
import { scopedTranslation as keyFactsTranslation } from "../../story/_shared/key-facts/i18n";
import type { KeyFactId } from "../../story/_shared/key-facts/key-facts";
import { loadKeyFacts } from "../../story/_shared/key-facts/key-facts-loader";
import { scopedTranslation as abliteratedChatTranslation } from "../../story/abliterated-ai-chat/i18n";
import { listBlogPostCards } from "../../story/blog/posts-cards";
import { UNCENSORED_AI_FAQ_PATH } from "../../story/blog/topics";
import {
  COMPARE_HUB_PATH,
  PLATFORMS,
  VERSUS_KEYS,
  versusPath,
} from "../../story/compare/_shared/platforms";
import { scopedTranslation as compareScopedTranslation } from "../../story/compare/i18n";
import { scopedTranslation as uncensoredChatTranslation } from "../../story/uncensored-ai/i18n";
import {
  FAQ_ANCHORS,
  listFaqAnswers,
  type QuestionId,
} from "../../story/uncensored-ai-faq/faq-data";
import { loadUncensoredFaqData } from "../../story/uncensored-ai-faq/faq-loader";
import { scopedTranslation as faqTranslation } from "../../story/uncensored-ai-faq/i18n";
import { sitemapLocales } from "../sitemap.xml/build-sitemap";
import { scopedTranslation } from "./i18n";

const SITE_LANGUAGE_CODES = [
  "en",
  "de",
  "pl",
  "fr",
  "it",
  "es",
  "sk",
  "hi",
  "pt",
  "id",
] as const;

type SiteLanguageCode = (typeof SITE_LANGUAGE_CODES)[number];

export type LlmsTxtVariant = "short" | "full";

/** Locale a bare /llms.txt is written in: the generic English site. */
export function defaultLlmsLocale(): CountryLanguage {
  return (
    sitemapLocales().find((locale) => locale.endsWith("-GLOBAL")) ??
    defaultLocale
  );
}

/**
 * `?locale=de-DE` picks another site locale, `?locale=fr` (bare language,
 * any casing) the site locale of that language; anything else is ignored.
 */
export function resolveLlmsLocale(requested: string | null): CountryLanguage {
  const wanted = (requested ?? "").trim().replaceAll("_", "-").toLowerCase();
  if (!wanted) {
    return defaultLlmsLocale();
  }
  const locales = sitemapLocales();
  const exact = locales.find((locale) => locale.toLowerCase() === wanted);
  if (exact) {
    return exact;
  }
  const language = wanted.split("-")[0];
  const sameLanguage = locales.filter(
    (locale) => locale.split("-")[0] === language,
  );
  return (
    sameLanguage.find((locale) => locale.endsWith("-GLOBAL")) ??
    sameLanguage[0] ??
    defaultLlmsLocale()
  );
}

/** "$5.00" -> "$5", "5,00 €" -> "5 €". */
function wholePrice(formatted: string): string {
  return formatted.replace(/[.,]00(?=\D*$)/, "");
}

function link(label: string, url: string, description?: string): string {
  return description === undefined
    ? `- [${label}](${url})`
    : `- [${label}](${url}): ${description}`;
}

export async function buildLlmsTxt(
  locale: CountryLanguage,
  variant: LlmsTxtVariant,
): Promise<string> {
  const { t } = scopedTranslation.scopedT(locale);
  const { t: configT } = configScopedTranslation.scopedT(locale);
  const { t: productT } = productsScopedTranslation.scopedT(locale);
  const appName = configT("appName");
  const base = configT("websiteUrl").replace(/\/+$/, "");
  const page = (path: string, pageLocale: CountryLanguage = locale): string =>
    `${base}/${pageLocale}${path}`;

  const availability = await getEnvAvailability();
  const modelCount = getAvailableChatModelCount(false, availability);
  const modelCountClaim = formatModelCountClaim(modelCount);
  const providerCount = getAvailableChatProviderCount(false, availability);
  // modelCount is the whole catalog (the /models page figure, legacy
  // included). Tier counts use current (non-legacy) models only, the same
  // rule as the uncensored hub and FAQ lineups, so they sum to currentCount.
  const tiers = getCurrentChatModelCountsByContentLevel(false, availability);
  const currentCount = tiers.mainstream + tiers.open + tiers.uncensored;
  const legacyCount = Math.max(0, modelCount - currentCount);
  const mediaModels = listMediaFacts(availability).filter(
    (model) => !model.isLegacy,
  );

  const products = productsRepository.getProducts(locale);
  const subscription = products[ProductIds.SUBSCRIPTION];
  const pack = products[ProductIds.CREDIT_PACK];
  const yearly = productsRepository.getProduct(
    ProductIds.SUBSCRIPTION,
    locale,
    "year",
  );
  const price = (amount: number, currency: typeof pack.currency): string =>
    wholePrice(formatCurrency(amount, currency, locale));
  const [faqData, keyFacts] = await Promise.all([
    loadUncensoredFaqData(locale),
    loadKeyFacts(locale),
  ]);
  const { t: keyFactsT } = keyFactsTranslation.scopedT(locale);
  const planTiers = getSubscriptionTiers(locale);

  const facts = [
    t("facts.models", {
      modelCount,
      currentCount,
      legacyCount,
      providerCount,
      mainstream: tiers.mainstream,
      open: tiers.open,
      uncensored: tiers.uncensored,
      mediaCount: mediaModels.length,
    }),
    t("facts.free", {
      guest: FREE_CREDIT_ALLOWANCE.guest,
      signedIn: FREE_CREDIT_SIGNED_IN_TOTAL,
      max: FREE_CREDIT_MAX_TOTAL,
    }),
    t("facts.paid", {
      plans: planTiers
        .map((tier) =>
          t("facts.planItem", {
            name: productT(tier.name),
            price: tier.priceLabel,
            credits: tier.creditsLabel,
          }),
        )
        .join(", "),
      subYearPrice: price(yearly.price, yearly.currency),
      yearMonths: Math.round(yearly.price / subscription.price),
      packPrice: price(pack.price, pack.currency),
      packCredits: pack.credits,
    }),
    t("facts.credit", {
      creditValue: formatCurrency(
        pack.price / pack.credits,
        pack.currency,
        locale,
      ),
    }),
    t("facts.api", {
      apiBaseUrl: buildPublicApiBaseUrl(base, locale),
      mediaCount: mediaModels.length,
      subPrice: price(subscription.price, subscription.currency),
    }),
    t("facts.uncensored"),
    t("facts.consent", { appName }),
    ...(faqData.models.length > 0
      ? [
          t("facts.uncensoredLineup", {
            count: faqData.models.length,
            models: faqData.models
              .map((model) =>
                t("facts.lineupItem", {
                  name: model.name,
                  credits: formatNumber(model.creditsPerMessage, locale),
                }),
              )
              .join(", "),
          }),
        ]
      : []),
    t("facts.openSource", { repoUrl: GITHUB_REPO_URL }),
    t("facts.founded", { foundedYear: FOUNDED_YEAR }),
    t("facts.selfHost", { url: page("/story/self-host") }),
    t("facts.referral", {
      direct: Math.round(REFERRAL_CONFIG.DIRECT_PERCENTAGE * 100),
      upline: Math.round(REFERRAL_CONFIG.UPLINE_PERCENTAGE * 100),
      levels: REFERRAL_CONFIG.MAX_UPLINE_LEVELS,
      minPayout: wholePrice(
        formatCurrency(REFERRAL_CONFIG.MIN_PAYOUT_CENTS / 100, "USD", locale),
      ),
    }),
    t("facts.languages", {
      en: page("/story", resolveLlmsLocale("en")),
      de: page("/story", resolveLlmsLocale("de")),
      pl: page("/story", resolveLlmsLocale("pl")),
      fr: page("/story", resolveLlmsLocale("fr")),
      it: page("/story", resolveLlmsLocale("it")),
      es: page("/story", resolveLlmsLocale("es")),
      sk: page("/story", resolveLlmsLocale("sk")),
      hi: page("/story", resolveLlmsLocale("hi")),
      pt: page("/story", resolveLlmsLocale("pt")),
      id: page("/story", resolveLlmsLocale("id")),
    }),
  ];

  const { t: studioT } = studioTranslation.scopedT(locale);
  const { t: chatT } = uncensoredChatTranslation.scopedT(locale);
  const { t: abliteratedT } = abliteratedChatTranslation.scopedT(locale);
  const { t: faqT } = faqTranslation.scopedT(locale);
  const faqUrl = page(UNCENSORED_AI_FAQ_PATH);
  const faqAnswerUrl = (id: QuestionId): string =>
    `${faqUrl}#${FAQ_ANCHORS[id]}`;
  const keyFactSources: Record<
    KeyFactId,
    readonly [label: string, url: string][]
  > = {
    what: [[t("pages.models"), page("/models")]],
    filter: [[chatT("title"), page("/story/uncensored-ai")]],
    kinds: [[faqT("abliterated.q"), faqAnswerUrl("abliterated")]],
    free: [[faqT("free.q"), faqAnswerUrl("free")]],
    plans: [[t("pages.pricing"), page("/subscription/overview")]],
    packs: [[faqT("price.q"), faqAnswerUrl("price")]],
    api: [[t("pages.api"), page("/docs/api#access")]],
    payment: [[faqT("payment.q"), faqAnswerUrl("payment")]],
    privacy: [[faqT("privacy.q"), faqAnswerUrl("privacy")]],
    openSource: [
      [t("optional.about"), page("/story/about-us")],
      [faqT("selfHost.q"), faqAnswerUrl("selfHost")],
    ],
  };
  const answers = listFaqAnswers(faqData).map(
    ({ anchor, question, answer }) =>
      `### ${question}\n\n${answer} [${t("answers.more")}](${faqUrl}#${anchor})`,
  );
  const pages = [
    link(faqT("linkLabel"), faqUrl, faqT("card")),
    link(chatT("title"), page("/story/uncensored-ai"), chatT("description")),
    link(
      abliteratedT("title"),
      page("/story/abliterated-ai-chat"),
      abliteratedT("description"),
    ),
    link(t("pages.home"), page("/story"), t("pages.homeDesc")),
    link(t("pages.models"), page("/models"), t("pages.modelsDesc")),
    link(
      t("pages.modelsCompare"),
      page("/models/compare"),
      t("pages.modelsCompareDesc"),
    ),
    link(
      t("pages.modelsChangelog"),
      page("/models/changelog"),
      t("pages.modelsChangelogDesc"),
    ),
    link(
      t("pages.pricing"),
      page("/subscription/overview"),
      t("pages.pricingDesc", { planCount: planTiers.length }),
    ),
    link(t("pages.api"), page("/docs/api"), t("pages.apiDesc")),
    link(studioT("studio"), page("/create"), studioT("hub.metaDescription")),
    ...CREATE_KINDS.map((kind) =>
      link(
        studioT(`kinds.${kind}.title`),
        page(`/create/${kind}`),
        studioT(`kinds.${kind}.metaDescription`),
      ),
    ),
    link(t("pages.blog"), page("/story/blog"), t("pages.blogDesc")),
    link(t("pages.partners"), page("/story/partners"), t("pages.partnersDesc")),
    link(t("pages.earn"), page("/story/earn"), t("pages.earnDesc")),
    link(
      t("pages.selfHost"),
      page("/story/self-host"),
      t("pages.selfHostDesc"),
    ),
    link(
      t("pages.framework"),
      page("/story/framework"),
      t("pages.frameworkDesc", { appName }),
    ),
    link(
      t("pages.refusalIndex"),
      page("/story/refusal-index"),
      t("pages.refusalIndexDesc"),
    ),
    link(t("pages.skills"), page("/skills"), t("pages.skillsDesc")),
    link(t("pages.help"), page("/help"), t("pages.helpDesc")),
  ];

  const posts = listBlogPostCards(locale).map((card) =>
    link(card.title, page(card.path), card.excerpt),
  );

  const { t: compareT } = compareScopedTranslation.scopedT(locale);
  const comparisons = [
    link(
      compareT("links.hub"),
      page(COMPARE_HUB_PATH),
      compareT("links.hubDesc"),
    ),
    ...VERSUS_KEYS.map((key) =>
      link(
        compareT("links.versus", { appName, name: PLATFORMS[key].name }),
        page(versusPath(key)),
      ),
    ),
  ];

  const localeQuery = locale === defaultLlmsLocale() ? "" : `?locale=${locale}`;
  const optional = [
    ...(variant === "short"
      ? [
          link(
            t("optional.full"),
            `${base}/llms-full.txt${localeQuery}`,
            t("optional.fullDesc"),
          ),
        ]
      : []),
    link(
      t("optional.sitemap"),
      `${base}/sitemap.xml`,
      t("optional.sitemapDesc"),
    ),
    link(t("optional.about"), page("/story/about-us")),
    link(t("optional.privacy"), page("/story/privacy-policy")),
    link(t("optional.terms"), page("/story/terms-of-service")),
    link(t("optional.imprint"), page("/story/imprint")),
  ];

  const localizedHubs = SITE_LANGUAGE_CODES.map((code: SiteLanguageCode) => {
    const targetLocale = resolveLlmsLocale(code);
    return t("languages.row", {
      name: t(`languages.names.${code}`),
      locale: targetLocale,
      homeLabel: t("pages.home"),
      homeUrl: page("/story", targetLocale),
      hubLabel: t("languages.uncensoredHub"),
      hubUrl: page("/story/uncensored-ai", targetLocale),
      llmsUrl: `${base}/llms.txt?locale=${targetLocale}`,
    });
  });

  const sections: string[] = [
    `# ${appName}`,
    `> ${t("summary", { appName, modelCountClaim, providerCount })}`,
    t("intro"),
    `## ${keyFactsT("heading", { appName, count: keyFacts.length })}`,
    keyFacts
      .map(({ id, text }, index) => {
        const sources = keyFactSources[id]
          .map(([label, url]) => `[${label}](${url})`)
          .join(" ");
        return `${index + 1}. ${text} ${sources}`;
      })
      .join("\n"),
    `## ${t("facts.heading")}`,
    facts.map((fact) => `- ${fact}`).join("\n"),
    `## ${t("languages.heading")}`,
    localizedHubs.map((row) => `- ${row}`).join("\n"),
    `## ${t("answers.heading")}`,
    t("answers.intro"),
    ...answers,
    `## ${t("pages.heading")}`,
    pages.join("\n"),
    `## ${t("compare.heading")}`,
    comparisons.join("\n"),
    `## ${t("blog.heading")}`,
    posts.join("\n"),
  ];

  if (variant === "full") {
    const chatLink = (model: ModelFacts): string =>
      link(
        model.name.trim(),
        page(`/models/${model.slug}`),
        t("full.chatLine", {
          lab: model.labName,
          tier: tierName(model.content, locale),
          context: formatTokenCount(model.contextWindow),
          credits: formatNumber(model.creditsPerMessage, locale),
        }),
      );
    const allChat = listModelFacts(availability);
    const currentChat = allChat.filter((model) => !model.isLegacy);
    const legacyChat = allChat.filter((model) => model.isLegacy);
    const media = mediaModels.map((model) =>
      link(
        model.name.trim(),
        page(`/models/${model.slug}`),
        t("full.mediaLine", {
          lab: model.labName,
          type: t(`full.mediaTypes.${model.type}`),
        }),
      ),
    );
    sections.push(
      `## ${t("full.chatHeading")}`,
      t("full.chatIntro", {
        inputTokens: formatTokenCount(CHAT_MESSAGE_PRICE_REFERENCE.inputTokens),
        outputTokens: formatTokenCount(
          CHAT_MESSAGE_PRICE_REFERENCE.outputTokens,
        ),
      }),
      currentChat.map(chatLink).join("\n"),
      `### ${t("full.legacyHeading")}`,
      legacyChat
        .map((model) =>
          model.successor === null
            ? chatLink(model)
            : `${chatLink(model)}; ${t("full.legacySuccessor", { successor: model.successor.name.trim() })}`,
        )
        .join("\n"),
      `## ${t("full.mediaHeading")}`,
      media.join("\n"),
    );
  }

  sections.push(`## ${t("optional.heading")}`, optional.join("\n"));
  return `${sections.join("\n\n")}\n`;
}

/** Shared GET body for both root routes. */
export async function llmsTxtResponse(
  request: Request,
  variant: LlmsTxtVariant,
): Promise<Response> {
  const locale = resolveLlmsLocale(
    new URL(request.url).searchParams.get("locale"),
  );
  return new Response(await buildLlmsTxt(locale, variant), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
