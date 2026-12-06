/**
 * Growth attribution - first/last-touch rules and touch extraction.
 * Pure: no DB, no network.
 */

import { describe, expect, it } from "vitest";

import {
  buildCampaignUrl,
  classifySignupFlow,
  deriveChannel,
  extractTouch,
  hasCampaignSignal,
  internalPagePath,
  isAcquisitionVisit,
  isLikelyBot,
  isSignupPagePath,
  isWebmailHost,
  localeFromPath,
  normalizeChannelKey,
  normalizeDestinationPath,
  planTouch,
  referrerUrlOf,
  resolveSignupPath,
} from "./attribution";
import { ChannelType, SignupFlow } from "./enum";

const APP = "https://unbottled.ai";
const OWN = ["unbottled.ai"];
const LINK_ID = "6f1c2b4e-8f0a-4c1d-9b2e-3a4f5d6e7f80";

function touchFor(url: string, referer?: string): ReturnType<typeof extractTouch> {
  return extractTouch(new URL(url, APP), referer, OWN);
}

describe("extractTouch", () => {
  it("reads UTMs, lowercases source/medium, keeps path without query", () => {
    const touch = touchFor(
      "/en-US/story?utm_source=Reddit&utm_medium=Social&utm_campaign=Launch-Nov&utm_content=top&utm_term=ai&secret=1",
    );
    expect(touch).toEqual({
      source: "reddit",
      medium: "social",
      campaign: "Launch-Nov",
      content: "top",
      term: "ai",
      referrerHost: null,
      referrerUrl: null,
      landingPath: "/en-US/story",
      refCode: null,
      linkId: null,
    });
  });

  it("stores only the external referrer host, never the URL", () => {
    expect(touchFor("/", "https://www.reddit.com/r/LocalLLaMA/comments/abc?x=1").referrerHost).toBe(
      "reddit.com",
    );
  });

  it("ignores internal referrers", () => {
    expect(touchFor("/", "https://unbottled.ai/en-US/threads").referrerHost).toBe(null);
    expect(touchFor("/", "https://www.unbottled.ai/en-US").referrerHost).toBe(null);
  });

  it("accepts utm_id only when it is a UUID", () => {
    expect(touchFor(`/?utm_id=${LINK_ID}`).linkId).toBe(LINK_ID);
    expect(touchFor("/?utm_id=abc").linkId).toBe(null);
  });

  it("resolves /track to the destination path and merges both queries", () => {
    const touch = touchFor(
      `/en-US/track?ref=FRIEND2024&url=${encodeURIComponent("/story?utm_term=x")}&utm_source=partner&utm_id=${LINK_ID}`,
    );
    expect(touch.landingPath).toBe("/story");
    expect(touch.refCode).toBe("FRIEND2024");
    expect(touch.source).toBe("partner");
    expect(touch.term).toBe("x");
    expect(touch.linkId).toBe(LINK_ID);
  });

  it("never stores an off-site /track destination path", () => {
    const touch = touchFor(`/en-US/track?url=${encodeURIComponent("https://evil.example/phish")}`);
    expect(touch.landingPath).toBe("/en-US/track");
  });

  it("strips control characters and caps lengths", () => {
    const long = "a".repeat(500);
    const touch = touchFor(`/?utm_campaign=${long}&utm_source=%00red%0Ddit`);
    expect(touch.campaign?.length).toBe(100);
    expect(touch.source).toBe("reddit");
  });

  it("templates private landing URLs, including through the email tracker", () => {
    const destination =
      "/en-US/user/reset-password/private?token=private&utm_content=person%40example.test";
    const touch = touchFor(`/en-US/track?url=${encodeURIComponent(destination)}&utm_source=mail`);
    expect(touch.landingPath).toBe("/en-US/user/reset-password/:token");
    expect(touch.source).toBe("mail");
    expect(touch.content).toBeNull();
  });
});

describe("deriveChannel", () => {
  it("prefers utm_source", () => {
    const t = deriveChannel(touchFor("/?utm_source=reddit&ref=CODE"));
    expect(t.channel).toBe("reddit");
    expect(t.channelType).toBe(ChannelType.CAMPAIGN);
  });

  it("falls back to the ref code", () => {
    const t = deriveChannel(touchFor("/?ref=CODE"));
    expect(t.channel).toBe("ref:CODE");
    expect(t.channelType).toBe(ChannelType.REFERRAL);
  });

  it("groups UTM traffic without a source under (none)", () => {
    const t = deriveChannel(touchFor("/?utm_campaign=x"));
    expect(t.channel).toBe("(none)");
    expect(t.channelType).toBe(ChannelType.CAMPAIGN);
  });

  it("uses the referrer host for organic traffic", () => {
    const t = deriveChannel(touchFor("/", "https://news.ycombinator.com/item"));
    expect(t.channel).toBe("news.ycombinator.com");
    expect(t.channelType).toBe(ChannelType.ORGANIC);
  });

  it("is direct otherwise", () => {
    const t = deriveChannel(touchFor("/"));
    expect(t.channel).toBe("direct");
    expect(t.channelType).toBe(ChannelType.DIRECT);
  });
});

describe("planTouch - first/last-touch rules", () => {
  const plain = touchFor("/", "https://google.com/");
  const tagged = touchFor("/?utm_source=youtube");
  const linked = touchFor(`/?utm_id=${LINK_ID}`);

  it("first visit inserts: the touch is both first and last", () => {
    expect(planTouch(false, plain)).toEqual({
      insert: true,
      updateLast: false,
      countLinkVisit: false,
    });
    expect(planTouch(false, tagged).insert).toBe(true);
  });

  it("later plain or organic visit changes nothing (first touch immutable)", () => {
    expect(planTouch(true, plain)).toEqual({
      insert: false,
      updateLast: false,
      countLinkVisit: false,
    });
  });

  it("later visit with UTMs moves only the last touch", () => {
    expect(planTouch(true, tagged)).toEqual({
      insert: false,
      updateLast: true,
      countLinkVisit: false,
    });
  });

  it("a link visit always counts", () => {
    expect(planTouch(true, linked).countLinkVisit).toBe(true);
    expect(planTouch(false, linked).countLinkVisit).toBe(true);
  });

  it("organic referrers are not campaign signals", () => {
    expect(hasCampaignSignal(plain)).toBe(false);
    expect(hasCampaignSignal(touchFor("/?ref=X"))).toBe(true);
  });
});

describe("link builder helpers", () => {
  const link = {
    id: LINK_ID,
    source: "reddit",
    medium: "social",
    campaign: "launch",
    content: null,
    term: null,
    destinationPath: "/story",
    refCode: null,
  };

  it("builds a direct UTM link carrying utm_id", () => {
    expect(buildCampaignUrl(`${APP}/some/path`, link)).toBe(
      `${APP}/story?utm_source=reddit&utm_medium=social&utm_campaign=launch&utm_id=${LINK_ID}`,
    );
  });

  it("routes referral-bound links through /track and round-trips", () => {
    const url = buildCampaignUrl(APP, { ...link, refCode: "FRIEND2024" });
    expect(url.startsWith(`${APP}/track?ref=FRIEND2024&url=%2Fstory&`)).toBe(true);
    const touch = extractTouch(new URL(url), undefined, OWN);
    expect(touch.landingPath).toBe("/story");
    expect(touch.refCode).toBe("FRIEND2024");
    expect(touch.source).toBe("reddit");
    expect(touch.linkId).toBe(LINK_ID);
  });

  it("only accepts same-site landing paths", () => {
    expect(normalizeDestinationPath("")).toBe("/");
    expect(normalizeDestinationPath("/en-US/story?x=1#y")).toBe("/en-US/story");
    expect(normalizeDestinationPath("//evil.com")).toBe(null);
    expect(normalizeDestinationPath("https://evil.com")).toBe(null);
    expect(normalizeDestinationPath("story")).toBe(null);
  });

  it("normalizes channel keys like touch extraction does", () => {
    expect(normalizeChannelKey(" Reddit ")).toBe("reddit");
    expect(normalizeChannelKey("ref:FRIEND2024")).toBe("ref:FRIEND2024");
  });

  it("flags crawlers and missing user agents as bots", () => {
    expect(isLikelyBot("Googlebot/2.1")).toBe(true);
    expect(isLikelyBot(undefined)).toBe(true);
    expect(
      isLikelyBot(
        "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 HeadlessChrome/131.0 Safari/537.36",
      ),
    ).toBe(false);
  });
});

describe("isAcquisitionVisit", () => {
  it("counts referral arrivals without recounting internal redirects or signup navigation", () => {
    const track = new URL("/en-US/track?ref=PARTNER&url=%2Fen-US%2Fstory", APP);
    const external = "https://example.com/watch";
    expect(
      isAcquisitionVisit(track, external, OWN, extractTouch(track, external, OWN), "cross-site"),
    ).toBe(true);

    const signup = new URL("/en-US/user/signup?ref=PARTNER", APP);
    const referer = track.toString();
    expect(
      isAcquisitionVisit(signup, referer, OWN, extractTouch(signup, referer, OWN), "same-origin"),
    ).toBe(false);

    const secondCode = new URL("/en-US/story?ref=OTHER", APP);
    expect(
      isAcquisitionVisit(
        secondCode,
        referer,
        OWN,
        extractTouch(secondCode, referer, OWN),
        "same-origin",
      ),
    ).toBe(true);

    const home = new URL("/en-US", APP);
    expect(
      isAcquisitionVisit(home, referer, OWN, extractTouch(home, referer, OWN), "same-origin"),
    ).toBe(false);
    expect(isAcquisitionVisit(home, null, OWN, extractTouch(home, null, OWN), "none")).toBe(true);
  });
});

describe("referrer URL", () => {
  it("keeps origin + path of an external referrer, never its query", () => {
    const touch = touchFor(
      "/en-US/story",
      "https://www.Google.com/search?q=uncensored+ai&client=me#frag",
    );
    expect(touch.referrerHost).toBe("google.com");
    expect(touch.referrerUrl).toBe("https://www.google.com/search");
  });

  it("is null for internal and missing referrers", () => {
    expect(touchFor("/en-US/story", `${APP}/en-US/pricing`).referrerUrl).toBe(
      null,
    );
    expect(touchFor("/en-US/story").referrerUrl).toBe(null);
  });

  it("redacts tokens and emails in the referrer path", () => {
    expect(referrerUrlOf("https://mail.example.com/u/jane@example.com/x")).toBe(
      "https://mail.example.com/u/:token/x",
    );
    expect(referrerUrlOf("javascript:alert(1)")).toBe(null);
  });
});

describe("signup path", () => {
  it("reads the locale prefix of a page path", () => {
    expect(localeFromPath("/de-DE/story")).toBe("de-DE");
    expect(localeFromPath("/en-GLOBAL")).toBe("en-GLOBAL");
    expect(localeFromPath("/story")).toBe(null);
    expect(localeFromPath(null)).toBe(null);
  });

  it("finds the internal page an API call came from", () => {
    const api = new URL(`${APP}/api/en-US/user/public/signup`);
    expect(
      internalPagePath(`${APP}/en-US/story/blog/x?utm_source=a`, api, OWN),
    ).toBe("/en-US/story/blog/x");
    expect(internalPagePath("https://evil.example/en-US", api, OWN)).toBe(
      null,
    );
    expect(internalPagePath(undefined, api, OWN)).toBe(null);
  });

  it("classifies the flow of a page", () => {
    expect(classifySignupFlow("/en-US/threads/incognito/new")).toBe(
      SignupFlow.CHAT,
    );
    expect(classifySignupFlow("/en-US/skill/4chan")).toBe(SignupFlow.SKILL);
    expect(classifySignupFlow("/en-US/story/blog/grok-alternative")).toBe(
      SignupFlow.BLOG,
    );
    expect(classifySignupFlow("/en-US/story/compare/unbottled-vs-nanogpt")).toBe(
      SignupFlow.COMPARE,
    );
    expect(classifySignupFlow("/en-US/models")).toBe(SignupFlow.MODELS);
    expect(classifySignupFlow("/en-US/pricing")).toBe(SignupFlow.PRICING);
    expect(classifySignupFlow("/en-US/subscription")).toBe(SignupFlow.CHECKOUT);
    expect(classifySignupFlow("/en-US/story")).toBe(SignupFlow.STORY);
    expect(classifySignupFlow("/en-US/user/signup")).toBe(
      SignupFlow.SIGNUP_PAGE,
    );
    expect(classifySignupFlow("/en-US/help")).toBe(SignupFlow.OTHER);
    expect(isSignupPagePath("/en-GLOBAL/user/signup")).toBe(true);
  });

  it("prefers the form page, then the callback, then the entry page", () => {
    expect(
      resolveSignupPath({
        formPath: "/en-US/threads/incognito/new",
        callbackPath: "/en-US/subscription",
        entryPath: "/en-US/story",
      }),
    ).toEqual({ path: "/en-US/threads/incognito/new", flow: SignupFlow.CHAT });
    expect(
      resolveSignupPath({
        formPath: "/en-US/user/signup",
        callbackPath: "/en-US/subscription?plan=pro",
        entryPath: "/en-US/story",
      }),
    ).toEqual({ path: "/en-US/subscription", flow: SignupFlow.CHECKOUT });
    expect(
      resolveSignupPath({
        formPath: "/en-US/user/signup",
        callbackPath: null,
        entryPath: "/en-US/story/blog/x",
      }),
    ).toEqual({ path: "/en-US/story/blog/x", flow: SignupFlow.BLOG });
    expect(
      resolveSignupPath({
        formPath: "/en-US/user/signup",
        callbackPath: null,
        entryPath: null,
      }),
    ).toEqual({ path: "/en-US/user/signup", flow: SignupFlow.SIGNUP_PAGE });
  });
});

describe("AI assistant attribution", () => {
  it("utm_source=chatgpt.com becomes source/channel chatgpt, type AI assistant, no Referer needed", () => {
    const touch = touchFor("/en-US/story?utm_source=chatgpt.com");
    expect(touch.source).toBe("chatgpt");
    const t = deriveChannel(touch);
    expect(t.channel).toBe("chatgpt");
    expect(t.channelType).toBe(ChannelType.AI_ASSISTANT);
    expect(hasCampaignSignal(touch)).toBe(true);
  });

  it("normalizes spellings and keeps other assistants apart", () => {
    expect(touchFor("/?utm_source=OpenAI").source).toBe("chatgpt");
    expect(touchFor("/?utm_source=perplexity.ai").source).toBe("perplexity");
    expect(touchFor("/?utm_source=claude.ai").source).toBe("claude");
    expect(touchFor("/?utm_source=gemini").source).toBe("gemini");
    expect(touchFor("/?utm_source=copilot.microsoft.com").source).toBe("copilot");
  });

  it("does not treat generic sources as assistants", () => {
    const t = deriveChannel(touchFor("/?utm_source=you"));
    expect(t.channel).toBe("you");
    expect(t.channelType).toBe(ChannelType.CAMPAIGN);
    expect(deriveChannel(touchFor("/?utm_source=youtube")).channelType).toBe(
      ChannelType.CAMPAIGN,
    );
  });

  it("an AI referrer host without UTM is an AI assistant channel, not organic", () => {
    const t = deriveChannel(touchFor("/", "https://chat.openai.com/c/abc?x=1"));
    expect(t.source).toBeNull();
    expect(t.channel).toBe("chatgpt");
    expect(t.channelType).toBe(ChannelType.AI_ASSISTANT);
    const g = deriveChannel(touchFor("/", "https://www.perplexity.ai/search"));
    expect(g.channel).toBe("perplexity");
    expect(g.channelType).toBe(ChannelType.AI_ASSISTANT);
  });

  it("a search engine referrer stays organic; a ref code still wins over a referrer", () => {
    expect(
      deriveChannel(touchFor("/", "https://www.google.com/")).channelType,
    ).toBe(ChannelType.ORGANIC);
    const t = deriveChannel(touchFor("/?ref=ABC", "https://chatgpt.com/"));
    expect(t.channelType).toBe(ChannelType.REFERRAL);
  });
});

describe("isWebmailHost", () => {
  it("recognises webmail front ends, not search engines or sites", () => {
    for (const host of [
      "mail.google.com",
      "outlook.live.com",
      "outlook.office.com",
      "wx.mail.qq.com",
      "webmail.example.org",
      "web.de",
    ]) {
      expect(isWebmailHost(host), host).toBe(true);
    }
    for (const host of ["google.com", "chatgpt.com", "mailchimp.com", null]) {
      expect(isWebmailHost(host), String(host)).toBe(false);
    }
  });
});
