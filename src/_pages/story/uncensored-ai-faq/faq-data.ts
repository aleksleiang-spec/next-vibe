/**
 * Data behind the uncensored AI FAQ, shared by the page and /llms.txt so both
 * give the same answers. Client-safe: the server loader that fills
 * UncensoredFaqData lives in ./faq-loader.ts. Pure data, no JSX.
 */

import { CHAT_MESSAGE_PRICE_REFERENCE } from "next-vibe/agent/models/models";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";

import {
  formatNumber,
  type UncensoredKind,
} from "@/_pages/models/_shared/model-format";

import { formatCompareDate } from "../compare/_shared/compare-data";
import { PLATFORM_KEYS } from "../compare/_shared/platforms";
import type { UsParams } from "../compare/_shared/us-facts";
import { scopedTranslation } from "./i18n";

/** First publication and last content review of the FAQ page. */
export const FAQ_PUBLISHED_DATE = "2026-11-29";
export const FAQ_UPDATED_DATE = "2026-12-01";

/** Questions in page order. */
export const QUESTION_IDS = [
  "best",
  "different",
  "chatgpt",
  "abliterated",
  "models",
  "free",
  "noSignUp",
  "price",
  "payment",
  "api",
  "selfHost",
  "privacy",
  "legal",
  "nsfw",
  "gpu",
] as const;

export type QuestionId = (typeof QUESTION_IDS)[number];

/** Section anchor of each question (stable, query-shaped, never translated). */
export const FAQ_ANCHORS: Record<QuestionId, string> = {
  best: "best-uncensored-ai-chat",
  different: "what-makes-it-different",
  chatgpt: "chatgpt-without-restrictions",
  abliterated: "abliterated-vs-uncensored",
  models: "uncensored-models",
  free: "free-uncensored-ai",
  noSignUp: "uncensored-ai-no-sign-up",
  price: "price",
  payment: "payment-methods",
  api: "uncensored-ai-api",
  selfHost: "self-host",
  privacy: "privacy",
  legal: "legal",
  nsfw: "adult-fiction",
  gpu: "no-gpu",
};

export interface FaqModel {
  id: string;
  slug: string;
  name: string;
  kind: UncensoredKind;
  contextWindow: number;
  creditsPerMessage: number;
}

export interface FaqPlan {
  name: string;
  price: string;
  credits: string;
}

export interface UncensoredFaqData {
  locale: CountryLanguage;
  params: UsParams;
  /** Live uncensored chat models, cheapest first. */
  models: FaqModel[];
  plans: FaqPlan[];
  apiBaseUrl: string;
}

export interface FaqAnswer {
  id: QuestionId;
  anchor: string;
  question: string;
  answer: string;
}

/** Interpolation values for every FAQ string. */
export function faqVars(data: UncensoredFaqData): UsParams {
  const { locale, models } = data;
  return {
    ...data.params,
    // The live list below is what the page shows, so the lead counts it too.
    uncensored: models.length,
    date: formatCompareDate(FAQ_UPDATED_DATE, locale),
    count: models.length,
    platformCount: PLATFORM_KEYS.length,
    cheapestCredits: formatNumber(models[0]?.creditsPerMessage ?? 0, locale),
    apiBaseUrl: data.apiBaseUrl,
    input: formatNumber(CHAT_MESSAGE_PRICE_REFERENCE.inputTokens, locale),
    output: formatNumber(CHAT_MESSAGE_PRICE_REFERENCE.outputTokens, locale),
  };
}

/**
 * The questions that apply right now, with their answers. The models
 * question has no honest answer without live models, so it is left out then.
 */
export function listFaqAnswers(data: UncensoredFaqData): FaqAnswer[] {
  const { t } = scopedTranslation.scopedT(data.locale);
  const vars = faqVars(data);
  return QUESTION_IDS.filter(
    (id) => !(id === "models" && data.models.length === 0),
  ).map((id) => ({
    id,
    anchor: FAQ_ANCHORS[id],
    question: t(`${id}.q`, vars),
    answer: t(`${id}.a`, vars),
  }));
}
