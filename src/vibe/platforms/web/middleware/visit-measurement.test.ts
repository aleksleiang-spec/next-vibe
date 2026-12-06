import { randomUUID } from "node:crypto";
import { eq, inArray } from "drizzle-orm";
import { coreEnv } from "next-vibe/core/env";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { createEndpointLogger } from "next-vibe/logger/server";
import { db } from "next-vibe/database";
import { leads } from "next-vibe/identity/lead/db";
import { NextRequest } from "next-vibe/ui/lib/request";
import { expect, it } from "vitest";

import { LEAD_ID_COOKIE_NAME } from "@/env/constants";
import { growthJourneys, growthVisits } from "@/leads/growth/db";

import { middleware } from "./index";

it("keeps outreach campaign data, rejects a cross-site objection, and stops on a same-origin objection", async () => {
  const origin = new URL(coreEnv.NEXT_PUBLIC_APP_URL).origin;
  const userAgent = `Mozilla/5.0 (X11; Linux x86_64) Chrome/133.0.0.0 ${randomUUID()}`;
  const options = {
    defaultLocale,
    allowMixedLocales: true,
    supportedLocales: [defaultLocale],
  };
  const landingPath = `/${defaultLocale}/story/about-us`;
  const privacyPath = `/${defaultLocale}/story/privacy-policy?visit-measurement=stop`;
  const visit = (
    query: string,
    cookie?: string,
    extraHeaders?: HeadersInit,
  ): ReturnType<typeof middleware> => {
    const headers = new Headers(extraHeaders);
    headers.set("accept", "text/html");
    headers.set("referer", "https://www.google.com/search?q=do-not-store");
    headers.set("sec-fetch-dest", "document");
    headers.set("user-agent", userAgent);
    if (cookie) {
      headers.set("cookie", `${LEAD_ID_COOKIE_NAME}=${cookie}`);
    }
    return middleware(
      new NextRequest(new URL(`${landingPath}?${query}`, origin), { headers }),
      options,
    );
  };
  const leadIds: string[] = [];
  try {
    const landing = await visit(
      "utm_source=outreach&utm_medium=email&utm_campaign=batch&utm_content=recipient.slug",
    );
    const id = landing.cookies.get(LEAD_ID_COOKIE_NAME)?.value;
    if (!id) {
      return expect.fail("Expected a visitor identity");
    }
    leadIds.push(id);
    const objectToMeasurement = (fromOrigin: string, site: string) =>
      middleware(
        new NextRequest(new URL(privacyPath, origin), {
          method: "POST",
          headers: {
            cookie: `${LEAD_ID_COOKIE_NAME}=${id}`,
            origin: fromOrigin,
            "sec-fetch-site": site,
          },
        }),
        options,
      );
    expect(
      (await objectToMeasurement("https://another-site.invalid", "cross-site"))
        .status,
    ).toBe(403);
    await visit("utm_source=chatgpt&ref=partner", id);
    await visit("utm_source=prefetch", id, { "sec-purpose": "prefetch" });
    expect((await objectToMeasurement(origin, "same-origin")).status).toBe(303);
    await visit("utm_source=after-objection", id);

    const [visitor] = await db.select().from(leads).where(eq(leads.id, id));
    expect(visitor?.metadata["visitMeasurementOptOut"]).toBe(true);
    const visits = await db
      .select()
      .from(growthVisits)
      .where(eq(growthVisits.leadId, id))
      .orderBy(growthVisits.visitedAt);
    expect(visits).toHaveLength(2);
    expect(visits[0]).toMatchObject({
      source: "outreach",
      campaign: "batch",
      content: null,
      referrerHost: "google.com",
      geoCountry: null,
      landingPath,
    });
    expect(visits[1]).toMatchObject({ source: "chatgpt", refCode: "partner" });
    const [journey] = await db
      .select()
      .from(growthJourneys)
      .where(eq(growthJourneys.leadId, id));
    expect(journey).toMatchObject({
      firstSource: "outreach",
      firstReferrerUrl: null,
      firstBrowser: null,
      firstDeviceType: null,
      lastSource: "chatgpt",
      lastReferrerUrl: null,
    });

    const otherLanding = await visit("utm_source=separate-browser");
    const otherId = otherLanding.cookies.get(LEAD_ID_COOKIE_NAME)?.value;
    if (!otherId) {
      return expect.fail("Expected another browser’s visitor identity");
    }
    leadIds.push(otherId);
    expect(otherId).not.toBe(id);
    const [otherVisit] = await db
      .select({ source: growthVisits.source })
      .from(growthVisits)
      .where(eq(growthVisits.leadId, otherId));
    expect(otherVisit?.source).toBe("separate-browser");
  } finally {
    if (leadIds.length > 0) {
      await db.delete(leads).where(inArray(leads.id, leadIds));
    }
  }
});

it("measures a guest chat landing without its thread id and lets the first sourced arrival replace a direct first touch", async () => {
  const origin = new URL(coreEnv.NEXT_PUBLIC_APP_URL).origin;
  const userAgent = `Mozilla/5.0 (X11; Linux x86_64) Chrome/133.0.0.0 ${randomUUID()}`;
  const options = {
    defaultLocale,
    allowMixedLocales: true,
    supportedLocales: [defaultLocale],
  };
  const arrive = (
    path: string,
    referer: string | null,
    cookie?: string,
  ): ReturnType<typeof middleware> => {
    const headers = new Headers({
      accept: "text/html",
      "sec-fetch-dest": "document",
      "sec-fetch-site": referer ? "cross-site" : "none",
      "user-agent": userAgent,
    });
    if (referer) {
      headers.set("referer", referer);
    }
    if (cookie) {
      headers.set("cookie", `${LEAD_ID_COOKIE_NAME}=${cookie}`);
    }
    return middleware(
      new NextRequest(new URL(path, origin), { headers }),
      options,
    );
  };
  const journeyOf = async (
    leadId: string,
  ): Promise<typeof growthJourneys.$inferSelect | undefined> =>
    (
      await db
        .select()
        .from(growthJourneys)
        .where(eq(growthJourneys.leadId, leadId))
    )[0];
  const leadIds: string[] = [];
  try {
    const typed = await arrive(`/${defaultLocale}/story`, null);
    const id = typed.cookies.get(LEAD_ID_COOKIE_NAME)?.value;
    if (!id) {
      return expect.fail("Expected a visitor identity");
    }
    leadIds.push(id);
    expect(await journeyOf(id)).toMatchObject({
      firstChannel: "direct",
      firstLandingPath: `/${defaultLocale}/story`,
    });

    // An untagged click in one of our mails is not how the visitor found us.
    await arrive(`/${defaultLocale}/story`, "https://outlook.live.com/", id);
    expect(await journeyOf(id)).toMatchObject({ firstChannel: "direct" });

    const threadPath = `/${defaultLocale}/threads/incognito/${randomUUID()}`;
    await arrive(threadPath, "https://chatgpt.com/", id);
    const chatLanding = `/${defaultLocale}/threads/incognito/:id`;
    const visits = await db
      .select({ landingPath: growthVisits.landingPath })
      .from(growthVisits)
      .where(eq(growthVisits.leadId, id))
      .orderBy(growthVisits.visitedAt);
    expect(visits.map((visit) => visit.landingPath)).toEqual([
      `/${defaultLocale}/story`,
      `/${defaultLocale}/story`,
      chatLanding,
    ]);
    expect(await journeyOf(id)).toMatchObject({
      firstChannel: "chatgpt",
      firstReferrerHost: "chatgpt.com",
      firstLandingPath: chatLanding,
    });

    // A later arrival never replaces a sourced first touch.
    await arrive(`/${defaultLocale}/story`, "https://www.google.com/", id);
    expect(await journeyOf(id)).toMatchObject({
      firstChannel: "chatgpt",
      firstLandingPath: chatLanding,
    });

    // The chat entry starts a visit for a new browser too.
    const chatFirst = await arrive(
      `/${defaultLocale}/threads/incognito/new`,
      "https://www.bing.com/",
    );
    const chatFirstId = chatFirst.cookies.get(LEAD_ID_COOKIE_NAME)?.value;
    if (!chatFirstId) {
      return expect.fail("Expected a chat visitor identity");
    }
    leadIds.push(chatFirstId);
    expect(await journeyOf(chatFirstId)).toMatchObject({
      firstReferrerHost: "bing.com",
      firstLandingPath: `/${defaultLocale}/threads/incognito/new`,
    });
  } finally {
    if (leadIds.length > 0) {
      await db.delete(leads).where(inArray(leads.id, leadIds));
    }
  }
});

it("records the first page of a lead whose arrival was never measured, once, and never for bots, prefetches, HEAD or API calls", async () => {
  const origin = new URL(coreEnv.NEXT_PUBLIC_APP_URL).origin;
  const userAgent = `Mozilla/5.0 (X11; Linux x86_64) Chrome/133.0.0.0 ${randomUUID()}`;
  const options = {
    defaultLocale,
    allowMixedLocales: true,
    supportedLocales: [defaultLocale],
  };
  const page = (path: string): string => `/${defaultLocale}${path}`;
  const navigate = (
    path: string,
    {
      referer = null,
      cookie,
      method = "GET",
      headers: extra,
    }: {
      referer?: string | null;
      cookie?: string;
      method?: string;
      headers?: Record<string, string>;
    } = {},
  ): ReturnType<typeof middleware> => {
    const headers = new Headers({
      accept: "text/html",
      "sec-fetch-dest": "document",
      "sec-fetch-mode": "navigate",
      "sec-fetch-site": referer?.startsWith(origin)
        ? "same-origin"
        : referer
          ? "cross-site"
          : "none",
      "user-agent": userAgent,
      ...extra,
    });
    if (referer) {
      headers.set("referer", referer);
    }
    if (cookie) {
      headers.set("cookie", `${LEAD_ID_COOKIE_NAME}=${cookie}`);
    }
    return middleware(
      new NextRequest(new URL(path, origin), { method, headers }),
      options,
    );
  };
  const journeyOf = async (
    leadId: string,
  ): Promise<typeof growthJourneys.$inferSelect | undefined> =>
    (
      await db
        .select()
        .from(growthJourneys)
        .where(eq(growthJourneys.leadId, leadId))
    )[0];
  const leadIds: string[] = [];
  const leadOf = (
    response: Awaited<ReturnType<typeof middleware>>,
  ): string | undefined => {
    const id = response.cookies.get(LEAD_ID_COOKIE_NAME)?.value;
    if (id) {
      leadIds.push(id);
    }
    return id;
  };
  try {
    // A leadless public page linked into the guest chat: the first request
    // that minted the lead is an internal navigation. The page it came from
    // is the landing page; its query string is never stored.
    const fromBlog = leadOf(
      await navigate(`${page("/threads/incognito/new")}?q=secret`, {
        referer: `${origin}${page("/story/blog/ai-chat-no-sign-up")}?email=a%40b.c`,
      }),
    );
    if (!fromBlog) {
      return expect.fail("Expected a visitor identity");
    }
    expect(await journeyOf(fromBlog)).toMatchObject({
      firstChannel: "direct",
      firstReferrerHost: null,
      firstLandingPath: page("/story/blog/ai-chat-no-sign-up"),
      firstLocale: defaultLocale,
    });
    // A recorded first page is never overwritten by later navigations.
    await navigate(page("/user/signup"), {
      referer: `${origin}${page("/threads/incognito/new")}`,
      cookie: fromBlog,
    });
    expect((await journeyOf(fromBlog))?.firstLandingPath).toBe(
      page("/story/blog/ai-chat-no-sign-up"),
    );

    // Incognito flow: a sourced story landing stays the first touch through
    // the chat and the signup page.
    const guest = leadOf(
      await navigate(page("/story"), { referer: "https://www.google.com/" }),
    );
    if (!guest) {
      return expect.fail("Expected a guest identity");
    }
    await navigate(page(`/threads/incognito/${randomUUID()}`), {
      referer: `${origin}${page("/story")}`,
      cookie: guest,
    });
    await navigate(page("/user/signup"), {
      referer: `${origin}${page("/threads/incognito/new")}`,
      cookie: guest,
    });
    expect(await journeyOf(guest)).toMatchObject({
      firstChannel: "google.com",
      firstLandingPath: page("/story"),
    });

    // Typed /user/signup: the signup page is the landing page.
    const direct = leadOf(await navigate(page("/user/signup")));
    if (!direct) {
      return expect.fail("Expected a direct visitor identity");
    }
    expect(await journeyOf(direct)).toMatchObject({
      firstChannel: "direct",
      firstLandingPath: page("/user/signup"),
    });

    // A journey a signup attempt started without a page gets its first page.
    const { GrowthJourneyRepository } =
      await import("@/leads/growth/repository");
    const placeholder = leadOf(
      await navigate(page("/user/signup"), {
        referer: `${origin}${page("/pricing")}`,
        headers: { "sec-fetch-mode": "cors" },
      }),
    );
    if (!placeholder) {
      return expect.fail("Expected a placeholder identity");
    }
    expect(await journeyOf(placeholder)).toBeUndefined();
    await GrowthJourneyRepository.recordSignupAttempt(
      placeholder,
      { formPath: page("/user/signup"), callbackPath: null },
      createEndpointLogger(false, defaultLocale),
    );
    expect((await journeyOf(placeholder))?.firstLandingPath).toBeNull();
    await navigate(page("/user/signup"), {
      referer: `${origin}${page("/models")}`,
      cookie: placeholder,
    });
    expect(await journeyOf(placeholder)).toMatchObject({
      firstChannel: "direct",
      firstLandingPath: page("/models"),
      signupPath: page("/user/signup"),
    });

    // None of these is a page view: no journey for their leads.
    const internal = `${origin}${page("/story")}`;
    const skipped = await Promise.all([
      navigate(page("/pricing"), { referer: internal, method: "HEAD" }),
      navigate(page("/pricing"), {
        referer: internal,
        headers: { "sec-purpose": "prefetch" },
      }),
      navigate(page("/pricing"), { referer: internal, headers: { rsc: "1" } }),
      navigate(page("/pricing"), {
        referer: internal,
        headers: { "user-agent": "Googlebot/2.1" },
      }),
      navigate(page("/pricing"), {
        referer: internal,
        headers: { "sec-fetch-dest": "empty", accept: "*/*" },
      }),
      navigate(page("/user/settings"), { referer: internal }),
    ]);
    for (const response of skipped) {
      const id = leadOf(response);
      if (id) {
        expect(await journeyOf(id)).toBeUndefined();
      }
    }
    const apiLead = leadOf(
      await navigate(`/api/${defaultLocale}/credits`, {
        referer: internal,
        headers: { accept: "text/html" },
      }),
    );
    if (apiLead) {
      expect(await journeyOf(apiLead)).toBeUndefined();
    }
  } finally {
    if (leadIds.length > 0) {
      await db
        .delete(growthVisits)
        .where(inArray(growthVisits.leadId, leadIds));
      await db
        .delete(growthJourneys)
        .where(inArray(growthJourneys.leadId, leadIds));
      await db.delete(leads).where(inArray(leads.id, leadIds));
    }
  }
});
