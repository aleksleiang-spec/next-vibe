/**
 * Growth journey context: first touch is set once (referrer URL, locale,
 * country, device), the last campaign touch moves, the signup page is
 * recorded until the signup completes, and the checkout page moves with
 * every checkout. PGlite, no server.
 */

import { ok } from "node:assert/strict";
import { randomUUID } from "node:crypto";

import { PGlite, type Results } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, mock, test } from "bun:test";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/pglite";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { DeviceType } from "next-vibe/identity/lead/enum";
import { createEndpointLogger } from "next-vibe/logger/server";

import { extractTouch } from "./attribution";
import { growthJourneys } from "./db";
import { ChannelType, SignupFlow } from "./enum";
import type { GrowthJourneyRepository as GrowthJourneyRepositoryType } from "./repository";

const pg = new PGlite();
const testDb = drizzle(pg);
mock.module("next-vibe/database", () => ({ db: testDb }));

// Loaded after the database mock is registered.
let GrowthJourneyRepository: typeof GrowthJourneyRepositoryType;

const APP = "https://unbottled.ai";
const OWN = ["unbottled.ai"];
const lead = "7d3c1f2a-5b6e-4c8d-9a0b-1c2d3e4f5a01";
const apiLead = "7d3c1f2a-5b6e-4c8d-9a0b-1c2d3e4f5a02";
const secondLead = "7d3c1f2a-5b6e-4c8d-9a0b-1c2d3e4f5a04";
const secondUser = "7d3c1f2a-5b6e-4c8d-9a0b-1c2d3e4f5a05";
const placeholderLead = "7d3c1f2a-5b6e-4c8d-9a0b-1c2d3e4f5a06";
const internalLead = "7d3c1f2a-5b6e-4c8d-9a0b-1c2d3e4f5a07";
const user = "7d3c1f2a-5b6e-4c8d-9a0b-1c2d3e4f5a03";
const logger = createEndpointLogger(false, defaultLocale);

async function journeyOf(
  leadId: string,
): Promise<typeof growthJourneys.$inferSelect> {
  const [row] = await testDb
    .select()
    .from(growthJourneys)
    .where(eq(growthJourneys.leadId, leadId));
  ok(row, `no journey for ${leadId}`);
  return row;
}

beforeAll(async () => {
  ({ GrowthJourneyRepository } = await import("./repository"));
  await pg.exec(`
    CREATE TABLE leads (
      id uuid PRIMARY KEY, geo_country text, accept_language text, accept_languages text,
      metadata jsonb NOT NULL DEFAULT '{}'::jsonb, is_bot boolean NOT NULL DEFAULT false
    );
    CREATE TABLE growth_campaign_links (id uuid PRIMARY KEY, visits integer NOT NULL DEFAULT 0);
    CREATE TABLE growth_visits (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(), lead_id uuid NOT NULL,
      visited_at timestamp NOT NULL, source text, medium text, campaign text,
      content text, referrer_host text, ref_code text, landing_path text, geo_country text
    );
    CREATE TABLE growth_journeys (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(), lead_id uuid NOT NULL UNIQUE,
      user_id uuid UNIQUE, first_channel text NOT NULL, first_channel_type text NOT NULL,
      first_source text, first_medium text, first_campaign text, first_content text,
      first_term text, first_referrer_host text, first_referrer_url text,
      first_landing_path text, first_ref_code text, first_link_id uuid,
      first_touch_at timestamp NOT NULL DEFAULT now(), first_locale text,
      first_geo_country text, first_device_type text, first_browser text,
      last_channel text NOT NULL, last_channel_type text NOT NULL, last_source text,
      last_medium text, last_campaign text, last_content text, last_term text,
      last_referrer_host text, last_referrer_url text, last_landing_path text,
      last_ref_code text, last_link_id uuid, last_touch_at timestamp NOT NULL DEFAULT now(),
      signup_path text, signup_flow text, last_checkout_path text, last_checkout_at timestamp,
      first_chat_at timestamp, first_model text, signed_up_at timestamp, newsletter_confirmed_at timestamp,
      first_paid_at timestamp, first_paid_kind text, retained_at timestamp,
      created_at timestamp NOT NULL DEFAULT now(), updated_at timestamp NOT NULL DEFAULT now()
    );
  `);
  await pg.query(
    "INSERT INTO leads (id, geo_country) VALUES ($1, null), ($2, null), ($3, null), ($4, null), ($5, null)",
    [lead, apiLead, secondLead, placeholderLead, internalLead],
  );
});

afterAll(async () => {
  await pg.close();
});

describe("first / last touch", () => {
  test("first touch stores referrer URL (no query), locale, country, device", async () => {
    await GrowthJourneyRepository.recordTouch(
      lead,
      extractTouch(
        new URL("/de-DE/story/blog/best-uncensored-llm", APP),
        "https://www.google.com/search?q=private+words",
        OWN,
      ),
      logger,
      "DE",
      {
        deviceType: DeviceType.MOBILE,
        browser: "Firefox",
        acceptLanguage: "hi",
        acceptLanguages: "hi-IN,hi,en-US",
      },
    );
    const journey = await journeyOf(lead);
    expect(journey.firstChannel).toBe("google.com");
    expect(journey.firstChannelType).toBe(ChannelType.ORGANIC);
    expect(journey.firstReferrerUrl).toBe("https://www.google.com/search");
    expect(journey.firstLandingPath).toBe("/de-DE/story/blog/best-uncensored-llm");
    expect(journey.firstLocale).toBe("de-DE");
    expect(journey.firstGeoCountry).toBe("DE");
    expect(journey.firstDeviceType).toBe(DeviceType.MOBILE);
    expect(journey.firstBrowser).toBe("Firefox");
    const firstLang = await pg.query<{
      accept_language: string | null;
      accept_languages: string | null;
    }>("SELECT accept_language, accept_languages FROM leads WHERE id = $1", [
      lead,
    ]);
    expect(firstLang.rows[0]).toEqual({
      accept_language: "hi",
      accept_languages: "hi-IN,hi,en-US",
    });
  });

  test("a touch skips the lead update until a missing field has an input", async () => {
    const partialLead = randomUUID();
    await pg.query(
      "INSERT INTO leads (id, geo_country, accept_language) VALUES ($1, 'AT', 'de')",
      [partialLead],
    );
    const readLead = (): Promise<
      Results<{
        version: string;
        geo_country: string;
        accept_language: string;
        accept_languages: string | null;
      }>
    > =>
      pg.query(
        "SELECT xmin::text AS version, geo_country, accept_language, accept_languages FROM leads WHERE id = $1",
        [partialLead],
      );
    const touch = extractTouch(new URL("/en-US/story", APP), null, OWN);
    const browser = {
      deviceType: DeviceType.DESKTOP,
      browser: "Chrome",
      acceptLanguage: "en",
    };
    const [before] = (await readLead()).rows;
    expect(before).toBeDefined();
    await GrowthJourneyRepository.recordTouch(partialLead, touch, logger, "US", browser);
    expect((await readLead()).rows[0]).toEqual(before);
    await GrowthJourneyRepository.recordTouch(partialLead, touch, logger, "US", {
      ...browser,
      acceptLanguages: "en-US,en",
    });
    expect((await readLead()).rows[0]).toMatchObject({
      geo_country: "AT",
      accept_language: "de",
      accept_languages: "en-US,en",
    });
  });

  test("a later campaign visit moves only the last touch", async () => {
    await GrowthJourneyRepository.recordTouch(
      lead,
      extractTouch(
        new URL("/en-US/story?utm_source=youtube&utm_campaign=moemoe", APP),
        "https://www.youtube.com/watch?v=secret",
        OWN,
      ),
      logger,
      "AT",
      {
        deviceType: DeviceType.DESKTOP,
        browser: "Chrome",
        acceptLanguage: "de",
        acceptLanguages: "de-AT,de",
      },
    );
    const journey = await journeyOf(lead);
    expect(journey.lastSource).toBe("youtube");
    expect(journey.lastReferrerUrl).toBe("https://www.youtube.com/watch");
    expect(journey.firstReferrerUrl).toBe("https://www.google.com/search");
    expect(journey.firstLocale).toBe("de-DE");
    expect(journey.firstGeoCountry).toBe("DE");
    expect(journey.firstDeviceType).toBe(DeviceType.MOBILE);
    // First-touch Accept-Language stays immutable on subsequent visits
    const secondLang = await pg.query<{
      accept_language: string | null;
      accept_languages: string | null;
    }>("SELECT accept_language, accept_languages FROM leads WHERE id = $1", [
      lead,
    ]);
    expect(secondLang.rows[0]).toEqual({
      accept_language: "hi",
      accept_languages: "hi-IN,hi,en-US",
    });
  });
});

describe("signup page", () => {
  test("the page that led to the signup page is the signup path", async () => {
    await GrowthJourneyRepository.recordSignupEntry(
      lead,
      "/de-DE/story/compare/unbottled-vs-nanogpt",
      logger,
    );
    const journey = await journeyOf(lead);
    expect(journey.signupPath).toBe("/de-DE/story/compare/unbottled-vs-nanogpt");
    expect(journey.signupFlow).toBe(SignupFlow.COMPARE);
  });

  test("a form on the signup page keeps the entry page, its callback wins", async () => {
    await GrowthJourneyRepository.recordSignupAttempt(
      lead,
      { formPath: "/de-DE/user/signup", callbackPath: null },
      logger,
    );
    expect((await journeyOf(lead)).signupFlow).toBe(SignupFlow.COMPARE);

    await GrowthJourneyRepository.recordSignupAttempt(
      lead,
      { formPath: "/de-DE/user/signup", callbackPath: "/de-DE/subscription" },
      logger,
    );
    const journey = await journeyOf(lead);
    expect(journey.signupPath).toBe("/de-DE/subscription");
    expect(journey.signupFlow).toBe(SignupFlow.CHECKOUT);
  });

  test("frozen once the signup completes", async () => {
    await GrowthJourneyRepository.attachUser(lead, user, logger);
    await GrowthJourneyRepository.recordSignupEntry(
      lead,
      "/de-DE/threads/incognito/new",
      logger,
    );
    await GrowthJourneyRepository.recordSignupAttempt(
      lead,
      { formPath: "/de-DE/threads/incognito/new", callbackPath: null },
      logger,
    );
    const journey = await journeyOf(lead);
    expect(journey.userId).toBe(user);
    expect(journey.signupFlow).toBe(SignupFlow.CHECKOUT);
  });

  test("an inline signup without a recorded visit starts a direct journey", async () => {
    await GrowthJourneyRepository.recordSignupAttempt(
      apiLead,
      { formPath: "/en-GLOBAL/threads/incognito/new", callbackPath: null },
      logger,
    );
    const journey = await journeyOf(apiLead);
    expect(journey.firstChannel).toBe("direct");
    expect(journey.signupFlow).toBe(SignupFlow.CHAT);
  });
});

describe("checkout page", () => {
  test("moves with every checkout, matched by user", async () => {
    await GrowthJourneyRepository.recordCheckoutPage(
      { userId: user, leadId: lead },
      "/de-DE/pricing",
      logger,
    );
    await GrowthJourneyRepository.recordCheckoutPage(
      { userId: user, leadId: lead },
      "/de-DE/subscription",
      logger,
    );
    const journey = await journeyOf(lead);
    expect(journey.lastCheckoutPath).toBe("/de-DE/subscription");
    expect(journey.lastCheckoutAt).not.toBe(null);
  });
});

describe("signup attribution gaps", () => {
  test("a separate lead inherits the browser lead's attribution and gets the IP country", async () => {
    await GrowthJourneyRepository.attachUser(secondLead, secondUser, logger, {
      inheritFromLeadId: lead,
      geoCountry: "AT",
    });
    const journey = await journeyOf(secondLead);
    const source = await journeyOf(lead);
    expect(journey.userId).toBe(secondUser);
    expect(journey.firstChannel).toBe(source.firstChannel);
    expect(journey.firstLandingPath).toBe(source.firstLandingPath);
    expect(journey.firstReferrerUrl).toBe(source.firstReferrerUrl);
    expect(journey.lastSource).toBe(source.lastSource);
    // The visit recorded a country: the signup IP does not overwrite it.
    expect(journey.firstGeoCountry).toBe("DE");
    const [row] = (
      await pg.query<{ geo_country: string | null }>(
        "SELECT geo_country FROM leads WHERE id = $1",
        [secondLead],
      )
    ).rows;
    expect(row?.geo_country).toBe("AT");
  });

  test("without a recorded visit the signup IP fills the country", async () => {
    await GrowthJourneyRepository.attachUser(
      placeholderLead,
      "7d3c1f2a-5b6e-4c8d-9a0b-1c2d3e4f5a08",
      logger,
      { geoCountry: "BR" },
    );
    const journey = await journeyOf(placeholderLead);
    expect(journey.firstChannel).toBe("direct");
    expect(journey.firstLandingPath).toBe(null);
    expect(journey.firstGeoCountry).toBe("BR");
  });

  test("a first page after a signup attempt becomes the first touch", async () => {
    const lonely = "7d3c1f2a-5b6e-4c8d-9a0b-1c2d3e4f5a09";
    await pg.query("INSERT INTO leads VALUES ($1, null)", [lonely]);
    await GrowthJourneyRepository.recordSignupAttempt(
      lonely,
      { formPath: "/en-US/user/signup", callbackPath: null },
      logger,
    );
    expect((await journeyOf(lonely)).firstLandingPath).toBe(null);
    await GrowthJourneyRepository.recordTouch(
      lonely,
      extractTouch(
        new URL("/en-US/story/blog/x", APP),
        "https://chatgpt.com/",
        OWN,
      ),
      logger,
      "US",
      { deviceType: DeviceType.DESKTOP, browser: "Chrome" },
    );
    const journey = await journeyOf(lonely);
    expect(journey.firstSource ?? journey.firstReferrerHost).toBe("chatgpt.com");
    expect(journey.firstLandingPath).toBe("/en-US/story/blog/x");
    expect(journey.firstGeoCountry).toBe("US");
    expect(journey.signupFlow).toBe(SignupFlow.SIGNUP_PAGE);
  });

  test("an internal page load records the first touch only for a lead without a journey", async () => {
    const touch = extractTouch(
      new URL("/en-US/threads/incognito/new", APP),
      `${APP}/en-US/story`,
      OWN,
    );
    let geoLookups = 0;
    const geo = async (): Promise<string | null> => {
      geoLookups += 1;
      return "FR";
    };
    await GrowthJourneyRepository.recordFirstTouchIfMissing(
      internalLead,
      touch,
      logger,
      geo,
      { deviceType: DeviceType.MOBILE, browser: "Chrome" },
    );
    const first = await journeyOf(internalLead);
    expect(first.firstChannel).toBe("direct");
    expect(first.firstLandingPath).toBe("/en-US/threads/incognito/new");
    expect(first.firstGeoCountry).toBe("FR");
    // Already has a journey: nothing changes and no geo lookup happens.
    await GrowthJourneyRepository.recordFirstTouchIfMissing(
      internalLead,
      extractTouch(new URL("/en-US/pricing", APP), `${APP}/en-US/story`, OWN),
      logger,
      geo,
      null,
    );
    expect(geoLookups).toBe(1);
    expect((await journeyOf(internalLead)).firstLandingPath).toBe(
      "/en-US/threads/incognito/new",
    );
  });
});
