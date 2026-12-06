/**
 * Growth Attribution - pure touch extraction + first/last-touch rules.
 *
 * No DB, no IO. Used by the request middleware (via the repository) and unit
 * tested directly. Document measurement uses UTM values, referrer host,
 * landing path and referral code.
 */

import {
  sanitizeAttributionValue,
  sanitizeTelemetryUrl,
} from "next-vibe/core/utils/telemetry-url";

import { aiAssistantFor } from "./ai-assistants";
import type { ChannelTypeValue, SignupFlowValue } from "./enum";
import { ChannelType, SignupFlow } from "./enum";

/** Max stored length for any single attribution value. */
const MAX_PATH_LENGTH = 200;
const MAX_URL_LENGTH = 300;
const MAX_REF_LENGTH = 64;

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Query params that make a later visit count as a new (last) touch. */
export const ATTRIBUTION_QUERY_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "utm_id",
  "ref",
] as const;

const BOT_PATTERN =
  /bot|crawler|spider|slurp|crawling|facebookexternalhit|embedly|uptime/i;

/** Crawlers and link-preview fetchers are not visitors - never attribute them. */
export function isLikelyBot(userAgent: string | null | undefined): boolean {
  return !userAgent || BOT_PATTERN.test(userAgent);
}

/**
 * Webmail front ends (mail.google.com, outlook.live.com, wx.mail.qq.com).
 * An untagged arrival from one is a click in one of our own mails, not the
 * way a visitor found us.
 */
const WEBMAIL_HOST =
  /(?:^|\.)(?:web)?mail\.|^outlook\.(?:live|office|office365)\.com$|^(?:gmx\.[a-z.]+|web\.de|icloud\.com|proton\.me)$/;

export function isWebmailHost(host: string | null): boolean {
  return host !== null && WEBMAIL_HOST.test(host.toLowerCase());
}

/** One touch: how a visitor arrived on a given request. */
export interface Touch {
  source: string | null;
  medium: string | null;
  campaign: string | null;
  content: string | null;
  term: string | null;
  referrerHost: string | null;
  /** External referrer as origin + path, never its query string */
  referrerUrl: string | null;
  landingPath: string | null;
  refCode: string | null;
  /** Campaign link id (utm_id), only when it is a UUID */
  linkId: string | null;
}

export interface TouchWithChannel extends Touch {
  channel: string;
  channelType: typeof ChannelTypeValue;
}

/** Strip control characters, trim, cap length. Empty → null. */
function clean(value: string | null, maxLength: number): string | null {
  if (value === null) {
    return null;
  }
  // eslint-disable-next-line no-control-regex -- strip control characters from untrusted query input
  const stripped = value.replaceAll(/[\u0000-\u001f\u007f]/g, "").trim();
  if (stripped.length === 0) {
    return null;
  }
  return stripped.slice(0, maxLength);
}

/** UTM source/medium are case-insensitive by convention - normalize to lowercase. */
function cleanLower(value: string | null): string | null {
  const cleaned = sanitizeAttributionValue(value);
  return cleaned === null ? null : cleaned.toLowerCase();
}

/** utm_source of an AI assistant ("chatgpt.com", "openai") -> its canonical id ("chatgpt"). */
function canonicalSource(source: string | null): string | null {
  return aiAssistantFor(source)?.id ?? source;
}

export function hostOf(url: string | null | undefined): string | null {
  if (!url) {
    return null;
  }
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
    const host = parsed.hostname.toLowerCase();
    return host.length > 0 ? host : null;
  } catch {
    return null;
  }
}

function stripWww(host: string): string {
  return host.startsWith("www.") ? host.slice(4) : host;
}

/** Count document arrivals and explicit campaign links. Internal continuations
 * carrying the same referral code or UTM tags belong to the original arrival.
 */
export function isAcquisitionVisit(
  url: URL,
  referer: string | null,
  ownHosts: readonly string[],
  touch: Touch,
  fetchSite: string | null,
): boolean {
  const fromHost = hostOf(referer);
  const internal =
    fetchSite === "same-origin" ||
    (fromHost !== null &&
      [url.hostname, ...ownHosts].some(
        (host) => stripWww(host.toLowerCase()) === stripWww(fromHost),
      ));
  if (!internal) {
    return true;
  }
  if (!hasCampaignSignal(touch)) {
    return false;
  }
  if (!referer || fromHost === null) {
    return true;
  }
  const previous = extractTouch(new URL(referer), null, ownHosts);
  const markers = [
    "source",
    "medium",
    "campaign",
    "linkId",
    "refCode",
  ] as const;
  return markers.some(
    (key) => touch[key] !== null && touch[key] !== previous[key],
  );
}

/**
 * Resolve the effective landing URL. A `/track?url=/dest` request lands on
 * `/dest`: the tracking page only redirects. Its own query (ref, utm_*) still
 * applies, merged with the destination's query (outer wins).
 */
function resolveLanding(requestUrl: URL): {
  path: string;
  params: URLSearchParams;
} {
  const outer = requestUrl.searchParams;
  const isTrack = /^\/[a-z]{2}-[A-Z]+\/track\/?$|^\/track\/?$/.test(
    requestUrl.pathname,
  );
  const inner = outer.get("url");
  if (!isTrack || !inner) {
    return { path: requestUrl.pathname, params: outer };
  }
  let destination: URL;
  try {
    destination = new URL(inner, requestUrl.origin);
  } catch {
    return { path: requestUrl.pathname, params: outer };
  }
  const merged = new URLSearchParams(destination.searchParams);
  if (destination.origin !== requestUrl.origin) {
    return { path: requestUrl.pathname, params: outer };
  }
  for (const key of ATTRIBUTION_QUERY_PARAMS) {
    const value = outer.get(key);
    if (value !== null) {
      merged.set(key, value);
    }
  }
  return { path: destination.pathname, params: merged };
}

/**
 * Extract a touch from a page request.
 * @param requestUrl - full request URL (query included)
 * @param referer - Referer header, if any
 * @param ownHosts - hosts considered internal (referrers from these are ignored)
 */
export function extractTouch(
  requestUrl: URL,
  referer: string | null | undefined,
  ownHosts: readonly string[],
  { includeReferrerUrl = true }: { includeReferrerUrl?: boolean } = {},
): Touch {
  const { path, params } = resolveLanding(requestUrl);
  const refererHost = hostOf(referer);
  const internal = new Set(
    [requestUrl.hostname, ...ownHosts].map((h) => stripWww(h.toLowerCase())),
  );
  const referrerHost =
    refererHost && !internal.has(stripWww(refererHost))
      ? stripWww(refererHost)
      : null;
  const rawLinkId = params.get("utm_id");
  return {
    referrerUrl:
      includeReferrerUrl && referrerHost ? referrerUrlOf(referer) : null,
    source: canonicalSource(cleanLower(params.get("utm_source"))),
    medium: cleanLower(params.get("utm_medium")),
    campaign: sanitizeAttributionValue(params.get("utm_campaign")),
    content: sanitizeAttributionValue(params.get("utm_content")),
    term: sanitizeAttributionValue(params.get("utm_term")),
    referrerHost,
    landingPath: clean(sanitizeTelemetryUrl(path), MAX_PATH_LENGTH),
    refCode: clean(sanitizeAttributionValue(params.get("ref")), MAX_REF_LENGTH),
    linkId: rawLinkId && UUID_PATTERN.test(rawLinkId) ? rawLinkId : null,
  };
}

/**
 * Referrer as origin + sanitized path. Query strings and fragments are
 * dropped: they can carry search terms, tokens or email addresses.
 */
export function referrerUrlOf(
  referer: string | null | undefined,
): string | null {
  if (!referer) {
    return null;
  }
  try {
    const parsed = new URL(referer);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
    const path = sanitizeTelemetryUrl(parsed.pathname) ?? "/";
    return clean(`${parsed.origin.toLowerCase()}${path}`, MAX_URL_LENGTH);
  } catch {
    return null;
  }
}

/** Locale prefix of a page path ("/de-DE/story" -> "de-DE"), else null. */
export function localeFromPath(path: string | null): string | null {
  const match = path ? /^\/([a-z]{2}-[A-Z]{2,6})(?:\/|$)/.exec(path) : null;
  return match?.[1] ?? null;
}

/**
 * Same-site page path of an internal Referer (the page a request came
 * from), sanitized, without query string. Null for external or missing.
 */
export function internalPagePath(
  referer: string | null | undefined,
  requestUrl: URL,
  ownHosts: readonly string[],
): string | null {
  const host = hostOf(referer);
  if (!referer || host === null) {
    return null;
  }
  const internal = [requestUrl.hostname, ...ownHosts].some(
    (own) => stripWww(own.toLowerCase()) === stripWww(host),
  );
  if (!internal) {
    return null;
  }
  return clean(
    sanitizeTelemetryUrl(new URL(referer).pathname),
    MAX_PATH_LENGTH,
  );
}

const SIGNUP_PAGE = /^(?:\/[a-z]{2}-[A-Z]{2,6})?\/user\/signup\/?$/;

/** True for the signup page itself ("/en-US/user/signup"). */
export function isSignupPagePath(path: string | null): boolean {
  return path !== null && SIGNUP_PAGE.test(path);
}

/** Which flow a signup page path belongs to. */
export function classifySignupFlow(
  path: string | null,
): typeof SignupFlowValue {
  if (!path) {
    return SignupFlow.SIGNUP_PAGE;
  }
  const rest = path.replace(/^\/[a-z]{2}-[A-Z]{2,6}(?=\/|$)/, "") || "/";
  if (isSignupPagePath(rest)) {
    return SignupFlow.SIGNUP_PAGE;
  }
  if (/^\/threads(?:\/|$)/.test(rest) || /^\/chat(?:\/|$)/.test(rest)) {
    return SignupFlow.CHAT;
  }
  if (/^\/skills?(?:\/|$)/.test(rest)) {
    return SignupFlow.SKILL;
  }
  if (/^\/story\/blog(?:\/|$)/.test(rest)) {
    return SignupFlow.BLOG;
  }
  if (/^\/(?:story\/)?(?:compare|alternatives?)(?:\/|$)/.test(rest)) {
    return SignupFlow.COMPARE;
  }
  if (/^\/(?:story\/)?models(?:\/|$)/.test(rest)) {
    return SignupFlow.MODELS;
  }
  if (/^\/(?:story\/)?pricing(?:\/|$)/.test(rest)) {
    return SignupFlow.PRICING;
  }
  if (
    /^\/subscription(?:\/|$)/.test(rest) ||
    /^\/user\/(?:credits|subscription|billing)(?:\/|$)/.test(rest)
  ) {
    return SignupFlow.CHECKOUT;
  }
  if (/^\/story(?:\/|$)/.test(rest) || rest === "/") {
    return SignupFlow.STORY;
  }
  return SignupFlow.OTHER;
}

/**
 * Where a signup happened. The page the form was submitted on wins, unless
 * that is the signup page itself: then the callback (where the visitor came
 * from and returns to), then the page that linked to the signup page.
 */
export function resolveSignupPath(input: {
  formPath: string | null;
  callbackPath: string | null;
  entryPath: string | null;
}): { path: string | null; flow: typeof SignupFlowValue } {
  const formPath =
    input.formPath && !isSignupPagePath(input.formPath) ? input.formPath : null;
  const callbackPath = input.callbackPath
    ? clean(sanitizeTelemetryUrl(input.callbackPath), MAX_PATH_LENGTH)
    : null;
  const path =
    formPath ??
    callbackPath ??
    (input.entryPath && !isSignupPagePath(input.entryPath)
      ? input.entryPath
      : null) ??
    input.formPath;
  return { path, flow: classifySignupFlow(path) };
}

/**
 * A touch is a campaign signal when it carries an explicit marker we put
 * there (UTM, ref code, link id). Only these update the last touch - a plain
 * revisit or an organic referrer does not.
 */
export function hasCampaignSignal(touch: Touch): boolean {
  return (
    touch.source !== null ||
    touch.medium !== null ||
    touch.campaign !== null ||
    touch.refCode !== null ||
    touch.linkId !== null
  );
}

/**
 * Channel key + type for a touch. Precedence:
 *   utm_source → campaign, ref code → "ref:CODE", external referrer → host, else direct.
 * An AI assistant (utm_source or referrer host) is its own channel type with
 * the canonical id as channel ("chatgpt").
 */
export function deriveChannel(touch: Touch): TouchWithChannel {
  if (touch.source !== null) {
    const assistant = aiAssistantFor(touch.source);
    return {
      ...touch,
      channel: assistant?.id ?? touch.source,
      channelType: assistant ? ChannelType.AI_ASSISTANT : ChannelType.CAMPAIGN,
    };
  }
  if (touch.refCode !== null) {
    return {
      ...touch,
      channel: `ref:${touch.refCode}`,
      channelType: ChannelType.REFERRAL,
    };
  }
  if (touch.medium !== null || touch.campaign !== null) {
    // UTM-tagged without a source - still a campaign, grouped as "(none)"
    return {
      ...touch,
      channel: "(none)",
      channelType: ChannelType.CAMPAIGN,
    };
  }
  if (touch.referrerHost !== null) {
    const assistant = aiAssistantFor(touch.referrerHost);
    return {
      ...touch,
      channel: assistant?.id ?? touch.referrerHost,
      channelType: assistant ? ChannelType.AI_ASSISTANT : ChannelType.ORGANIC,
    };
  }
  return { ...touch, channel: "direct", channelType: ChannelType.DIRECT };
}

/** What to write for a touch given whether the journey already exists. */
export interface TouchPlan {
  /** Insert a new journey with first = last = this touch */
  insert: boolean;
  /** Overwrite last-touch columns on the existing journey */
  updateLast: boolean;
  /** Increment the campaign link's visit counter */
  countLinkVisit: boolean;
}

/**
 * First/last-touch rules:
 * - No journey yet → insert; this touch is both first and last.
 * - Journey exists → first touch is immutable; last touch moves only on a
 *   campaign signal (UTM / ref / link id).
 * - A link visit counts whenever the touch carries a link id.
 */
export function planTouch(journeyExists: boolean, touch: Touch): TouchPlan {
  const signal = hasCampaignSignal(touch);
  return {
    insert: !journeyExists,
    updateLast: journeyExists && signal,
    countLinkVisit: touch.linkId !== null,
  };
}

/**
 * Landing path for a campaign link: same-site path only, no query or hash.
 * Returns null for anything that could leave the site ("//host", "https:").
 */
export function normalizeDestinationPath(input: string): string | null {
  const trimmed = input.trim() || "/";
  if (
    !trimmed.startsWith("/") ||
    trimmed.startsWith("//") ||
    trimmed.includes("\\") ||
    trimmed.includes("://")
  ) {
    return null;
  }
  const path = trimmed.split(/[?#]/)[0] ?? "/";
  return path.length > 0 ? path : "/";
}

/** UTM source/medium normalization shared by links, spend and touch extraction. */
export function normalizeChannelKey(input: string): string {
  const trimmed = input.trim();
  // ref:CODE keeps the code's case - referral codes are matched verbatim
  return trimmed.startsWith("ref:") ? trimmed : trimmed.toLowerCase();
}

/**
 * Build the shareable URL for a campaign link. With a referral code the link
 * goes through /track so the code is credited; /track redirects to the
 * destination, and attribution reads the UTMs from the /track request itself.
 */
export function buildCampaignUrl(
  appUrl: string,
  link: {
    id: string;
    source: string;
    medium: string;
    campaign: string;
    content: string | null;
    term: string | null;
    destinationPath: string;
    refCode: string | null;
  },
): string {
  const origin = new URL(appUrl).origin;
  const utm = new URLSearchParams();
  utm.set("utm_source", link.source);
  utm.set("utm_medium", link.medium);
  utm.set("utm_campaign", link.campaign);
  if (link.content) {
    utm.set("utm_content", link.content);
  }
  if (link.term) {
    utm.set("utm_term", link.term);
  }
  utm.set("utm_id", link.id);

  if (link.refCode) {
    const track = new URLSearchParams();
    track.set("ref", link.refCode);
    track.set("url", link.destinationPath);
    return `${origin}/track?${track.toString()}&${utm.toString()}`;
  }
  return `${origin}${link.destinationPath}?${utm.toString()}`;
}
