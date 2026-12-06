/**
 * /llms.txt + JSON-LD builders: numbers come from config, every blog post is
 * listed, nothing ships with an unfilled placeholder or an em dash.
 */

import { readFileSync } from "node:fs";

import { describe, expect, it } from "bun:test";
import { getEnvAvailability } from "next-vibe/agent/env-availability";
import {
  getAvailableChatModelCount,
  getCurrentChatModelCountsByContentLevel,
} from "next-vibe/agent/models/all-models";
import { isUncensoredContent } from "next-vibe/agent/models/uncensored-consent/constants";
import { formatModelCountClaim } from "next-vibe/agent/models/model-count-claim";
import { serializeJsonLd } from "next-vibe/ui/components/json-ld";

import { buildFaqStructuredData } from "@/_pages/_components/faq-structured-data";
import {
  buildBlogPostStructuredData,
  buildBusinessStructuredData,
  buildPlanOffers,
  buildPricingStructuredData,
  buildSiteStructuredData,
  VERIFIED_PROFILE_URLS,
} from "@/_pages/_components/structured-data";
import { listModelFacts } from "@/_pages/models/_shared/model-facts";
import {
  FREE_CREDIT_ALLOWANCE,
  FREE_CREDIT_MAX_TOTAL,
  FREE_CREDIT_SIGNED_IN_TOTAL,
} from "@/products/constants";
import { ProductIds, productsRepository } from "@/products/platform-products";

import {
  KEY_FACT_IDS,
  type KeyFactId,
} from "../../story/_shared/key-facts/key-facts";
import { loadKeyFacts } from "../../story/_shared/key-facts/key-facts-loader";
import { listBlogPostCards } from "../../story/blog/posts-cards";
import {
  BLOG_POST_DATES,
  type BlogPostSlug,
} from "../../story/blog/posts-meta";
import { listFaqAnswers } from "../../story/uncensored-ai-faq/faq-data";
import { loadUncensoredFaqData } from "../../story/uncensored-ai-faq/faq-loader";
import { listSitemapUrls, sitemapLocales } from "../sitemap.xml/build-sitemap";
import { buildLlmsTxt, llmsTxtResponse, resolveLlmsLocale } from "./build-llms";

const EM_DASH = "—";
function isBlogPostSlug(value: string): value is BlogPostSlug {
  return value in BLOG_POST_DATES;
}
const slugs = Object.keys(BLOG_POST_DATES).filter(isBlogPostSlug);

describe("llms.txt", () => {
  it("uses one model count: current tiers plus legacy sum to the total, key facts and llms.txt agree", async () => {
    const locale = resolveLlmsLocale(null);
    const availability = await getEnvAvailability();
    const total = getAvailableChatModelCount(false, availability);
    // Public tier counts cover current (non-legacy) models only; the total
    // keeps the whole catalog.
    const tiers = getCurrentChatModelCountsByContentLevel(false, availability);
    const current = tiers.mainstream + tiers.open + tiers.uncensored;
    const facts = listModelFacts(availability);
    // Same figure as the number of model pages in the /models directory.
    expect(facts.length).toBe(total);
    expect(facts.filter((model) => !model.isLegacy).length).toBe(current);
    const legacy = total - current;
    const keyFacts = await loadKeyFacts(locale);
    const what = keyFacts.find((fact) => fact.id === "what")?.text ?? "";
    expect(what).toContain(`${total} chat models from`);
    expect(what).toContain(
      `(${current} current: ${tiers.mainstream} mainstream, ${tiers.open} open, ${tiers.uncensored} uncensored)`,
    );
    const kinds = keyFacts.find((fact) => fact.id === "kinds")?.text ?? "";
    // Abliterated count = uncensored tier minus the own-worldview model.
    // Without UncensoredLM live the fact uses the refusals-only wording.
    if (kinds.includes(" models are ")) {
      expect(kinds).toContain(`${tiers.uncensored - 1} models are`);
    }
    const text = await buildLlmsTxt(locale, "short");
    expect(text).toContain(`${formatModelCountClaim(total)} chat models from`);
    expect(text).toContain(
      `${total} chat models (${current} current: ${tiers.mainstream} mainstream, ${tiers.open} open, ${tiers.uncensored} uncensored; plus ${legacy} legacy)`,
    );
  }, 120_000);

  it("states the same uncensored count in llms.txt as the uncensored hub and FAQ lineups", async () => {
    const locale = resolveLlmsLocale(null);
    const availability = await getEnvAvailability();
    const tiers = getCurrentChatModelCountsByContentLevel(false, availability);
    // /story/uncensored-ai lineup: live, non-legacy uncensored chat models.
    const hubLineup = listModelFacts(availability).filter(
      (model) => !model.isLegacy && isUncensoredContent(model.content),
    ).length;
    const faqData = await loadUncensoredFaqData(locale);
    expect(tiers.uncensored).toBe(hubLineup);
    expect(faqData.models.length).toBe(hubLineup);
    const text = await buildLlmsTxt(locale, "short");
    expect(text).toContain(`${hubLineup} uncensored; plus`);
    if (hubLineup > 0) {
      expect(text).toContain(
        `Uncensored models live right now (${hubLineup},`,
      );
    }
  }, 120_000);

  it("states the configured free credits and lists every blog post", async () => {
    const locale = resolveLlmsLocale(null);
    const text = await buildLlmsTxt(locale, "short");
    expect(text.startsWith("# ")).toBe(true);
    expect(text).toContain(`${FREE_CREDIT_ALLOWANCE.guest} without an account`);
    expect(text).toContain(
      `${FREE_CREDIT_SIGNED_IN_TOTAL} with a free account`,
    );
    expect(text).toContain(`${FREE_CREDIT_MAX_TOTAL} with a free account and`);
    expect(text).toContain("HTTP 402");
    expect(text).toContain("/v1/images/generations");
    expect(text).toContain("/v1/videos");
    expect(text).toContain("/llms-full.txt");
    expect(text).toContain("Founded: 2025.");
    // The fact block LLMs quote: numbered, live, same text as the FAQ page.
    const keyFacts = await loadKeyFacts(locale);
    expect(text).toContain(`in ${KEY_FACT_IDS.length} facts\n\n1. `);
    for (const fact of keyFacts) {
      expect(text).toContain(fact.text);
    }
    expect(text).toContain("servers in Germany");
    expect(text).toContain("Founded in 2025.");
    expect(text).toContain("MIT for the app, GPL-3.0");
    expect(text).toContain("never expire");
    expect(text).toContain("NOWPayments");
    expect(text).toContain(
      "UncensoredLM is trained on books and documents banned from the mainstream internet, resulting in a model with contrary political opinions.",
    );
    expect(text).toContain(`/${locale}/story/uncensored-ai-faq)`);
    expect(text).toContain(`/${locale}/story)`);
    for (const code of ["de", "fr", "es", "pl", "it", "sk", "hi", "pt", "id"]) {
      const target = resolveLlmsLocale(code);
      expect(text).toContain(`/${target}/story)`);
      expect(text).toContain(`/${target}/story/uncensored-ai)`);
      expect(text).toContain(`/llms.txt?locale=${target})`);
    }
    expect(text).toContain(`/${locale}/models/compare)`);
    expect(text).toContain(`/${locale}/models/changelog)`);
    for (const slug of slugs) {
      expect(text).toContain(`/${locale}/story/blog/${slug})`);
    }
    const faqData = await loadUncensoredFaqData(locale);
    const liveUncensored = faqData.models.length;
    // The Models line's tier counts and the live list below it both cover
    // current (non-legacy) models only.
    expect(text).toContain(`${liveUncensored} uncensored; plus`);
    if (liveUncensored > 0) {
      expect(text).toContain(
        `Uncensored models live right now (${liveUncensored},`,
      );
      expect(text).toContain(
        `${liveUncensored} uncensored chat models are live right now`,
      );
    }
  }, 60_000); // first call warms env availability (slow without provider keys)

  it("cites each fact with canonical, existing sources in both variants and every SEO locale", async () => {
    const expectedSources: Record<KeyFactId, readonly string[]> = {
      what: ["/models"],
      filter: ["/story/uncensored-ai"],
      kinds: ["/story/uncensored-ai-faq#abliterated-vs-uncensored"],
      free: ["/story/uncensored-ai-faq#free-uncensored-ai"],
      plans: ["/subscription/overview"],
      packs: ["/story/uncensored-ai-faq#price"],
      api: ["/docs/api#access"],
      payment: ["/story/uncensored-ai-faq#payment-methods"],
      privacy: ["/story/uncensored-ai-faq#privacy"],
      openSource: ["/story/about-us", "/story/uncensored-ai-faq#self-host"],
    };
    const availability = await getEnvAvailability();
    const modelCountClaim = formatModelCountClaim(
      getAvailableChatModelCount(false, availability),
    );
    const sitemap = new Set(
      listSitemapUrls(availability).map(({ url }) => url),
    );
    const apiPage = readFileSync(
      new URL("../../docs/api/page.tsx", import.meta.url),
      "utf8",
    );
    const apiAnchors = new Set(
      Array.from(
        apiPage.matchAll(/<DocSection\s+id="([^"]+)"/g),
        (match) => match[1],
      ),
    );
    for (const locale of sitemapLocales()) {
      const keyFacts = await loadKeyFacts(locale);
      const faqAnswers = listFaqAnswers(await loadUncensoredFaqData(locale));
      const faqAnchors = new Set(faqAnswers.map(({ anchor }) => anchor));
      for (const variant of ["short", "full"] as const) {
        const path = variant === "short" ? "/llms.txt" : "/llms-full.txt";
        const response = await llmsTxtResponse(
          new Request(`https://unbottled.ai${path}?locale=${locale}`),
          variant,
        );
        const text = await response.text();
        expect(text.split("\n").find((line) => line.startsWith("> "))).toContain(
          modelCountClaim,
        );
        const block = text
          .split("\n\n")
          .find((section) => section.startsWith("1. "));
        const lines = block?.split("\n") ?? [];
        expect(lines).toHaveLength(KEY_FACT_IDS.length);
        for (const [index, fact] of keyFacts.entries()) {
          const prefix = `${index + 1}. ${fact.text} `;
          const line = lines[index] ?? "";
          expect(
            line.startsWith(prefix),
            `${locale} ${variant} ${fact.id}`,
          ).toBe(true);
          const sourceLinks = Array.from(
            line.slice(prefix.length).matchAll(/\[[^\]\n]+\]\(([^)]+)\)/g),
            (match) => new URL(match[1] ?? ""),
          );
          expect(
            sourceLinks.map((url) => `${url.pathname}${url.hash}`),
          ).toEqual(expectedSources[fact.id].map((source) => `/${locale}${source}`));
          for (const url of sourceLinks) {
            expect(sitemap.has(`${url.origin}${url.pathname}`), url.href).toBe(
              true,
            );
            expect(url.search).toBe("");
            if (url.hash) {
              const anchors = url.pathname.endsWith("/docs/api")
                ? apiAnchors
                : faqAnchors;
              expect(anchors.has(url.hash.slice(1)), url.href).toBe(true);
            }
          }
        }
        expect(text).toContain(`/${locale}/story/abliterated-ai-chat)`);
        expect(text).not.toContain("{{");
        expect(text).not.toContain(EM_DASH);
        expect(text.toLowerCase()).not.toContain("unfiltered");
      }
    }
  }, 120_000);

  it("full variant adds the model list", async () => {
    const text = await buildLlmsTxt(resolveLlmsLocale(null), "full");
    expect(text).toContain("## Chat models");
    expect(text).toContain("## Media models");
    expect(text).not.toContain("/llms-full.txt");
  });

  it("publishes GBP prices for the British locale", async () => {
    const locale = resolveLlmsLocale("en-gb");
    expect(locale).toBe("en-GB");
    const text = await buildLlmsTxt(locale, "short");
    expect(text).toContain("Starter £8");
    expect(text).toContain("£200");
    expect(text).toContain("£5");
    expect(text).toContain("£0.01");
  });

  it("only accepts site locales from ?locale=", () => {
    expect(resolveLlmsLocale("de-DE")).toBe("de-DE");
    expect(resolveLlmsLocale("es-MX")).toBe("es-ES");
    expect(resolveLlmsLocale("sk")).toBe("sk-SK");
    expect(resolveLlmsLocale("sk-DE")).toBe("sk-SK");
    expect(resolveLlmsLocale("hi")).toBe("hi-IN");
    expect(resolveLlmsLocale("hi-GLOBAL")).toBe("hi-IN");
    expect(resolveLlmsLocale("pt")).toBe("pt-BR");
    expect(resolveLlmsLocale("pt-PT")).toBe("pt-BR");
    expect(resolveLlmsLocale("id")).toBe("id-ID");
    expect(resolveLlmsLocale("en-IN")).toBe("en-IN");
    expect(resolveLlmsLocale("it-CH")).toBe("it-IT");
    expect(resolveLlmsLocale("fr")).toBe("fr-FR");
    expect(resolveLlmsLocale("FR-fr")).toBe("fr-FR");
    expect(resolveLlmsLocale("en")).toBe("en-GLOBAL");
    expect(resolveLlmsLocale("xx-YY")).toBe(resolveLlmsLocale(null));
  });
});

describe("JSON-LD", () => {
  it("offers carry the real checkout prices", () => {
    for (const locale of sitemapLocales()) {
      const products = productsRepository.getProducts(locale);
      const offers = buildPlanOffers(locale, 1);
      const pricing = buildPricingStructuredData({ locale, modelCount: 1 });
      expect(pricing["@type"]).toBe("Service");
      expect(pricing.offers).toEqual(offers);
      const prices = offers.map((offer) => offer.price);
      expect(prices).toEqual([
        0,
        products[ProductIds.SUBSCRIPTION].price,
        productsRepository.getProduct(ProductIds.SUBSCRIPTION, locale, "year")
          .price,
        products[ProductIds.SUBSCRIPTION_PLUS].price,
        products[ProductIds.SUBSCRIPTION_PRO].price,
        products[ProductIds.SUBSCRIPTION_ULTRA].price,
        products[ProductIds.CREDIT_PACK].price,
      ]);
      for (const offer of offers) {
        expect(offer.priceCurrency).toBe(
          products[ProductIds.CREDIT_PACK].currency,
        );
      }
    }
  });

  it("every blog post gets BlogPosting + BreadcrumbList", () => {
    const cards = listBlogPostCards("en-US");
    expect(cards.map((card) => card.slug).toSorted()).toEqual(slugs.toSorted());
    for (const slug of slugs) {
      const data = buildBlogPostStructuredData({ locale: "en-US", slug });
      const json = JSON.stringify(data);
      expect(json).toContain('"@type":"BlogPosting"');
      expect(json).toContain('"@type":"BreadcrumbList"');
      expect(json).toContain(`"datePublished":"${BLOG_POST_DATES[slug]}"`);
      // Google Article fields: image with real size, author/publisher by name.
      expect(json).toContain('"image":{"@type":"ImageObject"');
      expect(json).toContain('"width":1200,"height":630');
      expect(json).toMatch(
        /"author":\{"@type":"Organization","@id":"[^"]+","name":"[^"]+"/,
      );
    }
  });

  it("emits consistent Organization, WebSite, SoftwareApplication and licenses without fake ratings or X profiles", () => {
    const site = buildSiteStructuredData({
      locale: "en-US",
      modelCount: 1,
      providerCount: 1,
    });
    const business = buildBusinessStructuredData({
      locale: "en-US",
      description: "Self-hosted business suite.",
    });
    const json = JSON.stringify([
      site,
      business,
      buildPricingStructuredData({ locale: "en-US", modelCount: 1 }),
    ]);
    expect(json).toContain('"@type":"Organization"');
    expect(json).toContain('"@type":"WebSite"');
    expect(json).toContain('"@type":"SoftwareApplication"');
    expect(json).toContain('"@type":"SoftwareSourceCode"');
    expect(json).toContain('"foundingDate":"2025"');
    expect(json).toContain("https://opensource.org/licenses/MIT");
    expect(json).toContain("https://www.gnu.org/licenses/gpl-3.0.html");
    expect(json).toContain("/en-GLOBAL/story");
    expect(json).toContain("/en-GLOBAL/story/business");
    for (const profileUrl of VERIFIED_PROFILE_URLS) {
      expect(json).toContain(profileUrl);
    }
    expect(json).not.toMatch(/https?:\/\/(?:www\.)?(?:x\.com|twitter\.com)/i);
    expect(json).not.toContain("aggregateRating");
    expect(json).not.toContain("review");
    expect(json).not.toContain('"@type":"Product"');
    expect(json).not.toContain("shippingDetails");
    expect(json).not.toContain("hasMerchantReturnPolicy");
    expect(json).not.toContain("{{");
  });

  it("escapes < so a string cannot close the script tag", () => {
    const out = serializeJsonLd(
      buildFaqStructuredData([{ question: "</script>", answer: "a" }]),
    );
    expect(out).not.toContain("</script>");
    expect(JSON.parse(out)).toBeTruthy();
  });
});
