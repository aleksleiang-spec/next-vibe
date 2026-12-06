#!/usr/bin/env node
// Server-side real-browser smoke check for one pinned unbottled.ai edge.
// Runs inside the pinned Playwright Docker image (one Chromium browser, one
// fresh context per page, sequential pages) so S2 checks S1's edge and S1
// checks S2's edge even when the operator's workstation is offline.
//
// Usage:
//   node edge-smoke.mjs --edge s1|s2|dns [--ip <ipv4>] [--origin <url>]
//       [--hosts <csv>] [--json <file>] [--out <dir>] [--page <substr>]...
//       [--quiet]
//
// Exit codes:
//   0  all pages passed
//   1  one or more page checks failed
//   2  invalid arguments or setup error

import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright-core");

const DEFAULT_ORIGIN = "https://unbottled.ai";
const DEFAULT_HOSTS = ["unbottled.ai", "www.unbottled.ai"];
const DEFAULT_EDGES = {
  s1: "72.61.156.49",
  s2: "179.198.214.41",
  dns: null,
};
const ONBOARDING_KEY = "chat-selector-onboarding-v3";

// Known visible + React-hydrated element checks across multiple locales and
// core public/app routes. Kept free of brittle price/copy regexes so i18n
// wording tweaks do not trigger false alerts.
const PAGES = [
  {
    path: "/en-US/story",
    what: "story hero h1",
    selector: "main h1, h1",
  },
  {
    path: "/fr-FR/story",
    what: "story hero h1 (fr-FR)",
    selector: "main h1, h1",
  },
  {
    path: "/en-US/models",
    what: "models list item (en-US)",
    selector: 'a[href^="/en-US/models/"]:not([href$="/changelog"])',
  },
  {
    path: "/sk-SK/models",
    what: "models list item (sk-SK)",
    selector: 'a[href^="/sk-SK/models/"]:not([href$="/changelog"])',
  },
  {
    path: "/en-US/threads/incognito/new",
    what: "chat composer",
    selector:
      'form[data-hydrated] :is(textarea[name="prompt"], [data-testid="out-of-credits-card"])',
    suppressOnboarding: true,
  },
  {
    path: "/en-US/subscription/buy",
    what: "plan tier button",
    selector: '[data-testid="plan-tier-subscription"]',
    flow: guestPlanSelectFlow,
  },
];

// Next.js / app error boundary signatures (straight and curly apostrophe).
const ERROR_TEXT = [
  /This page couldn['’]t load/i,
  /Application error: a (client|server)-side exception/i,
  /Unhandled Runtime Error/i,
  /Internal Server Error/i,
];

const PAGE_BUDGET_MS = 25_000;
const IDLE_MS = 10_000;
const RUN_BUDGET_MS = 105_000;

function outLine(msg) {
  process.stdout.write(`${msg}\n`);
}

function errLine(msg) {
  process.stderr.write(`${msg}\n`);
}

function usage(msg) {
  if (msg) {
    errLine(`edge-smoke: ${msg}`);
  }
  errLine(
    "usage: edge-smoke.mjs --edge <s1|s2|dns|name> [--ip <ipv4>] [--origin <url>] [--hosts <csv>] [--json <file>] [--out <dir>] [--page <substr>]... [--quiet]",
  );
  process.exit(2);
}

const args = process.argv.slice(2);
const opt = {
  edge: process.env.EDGE_NAME || "",
  ip: process.env.EDGE_IP || "",
  origin: process.env.EDGE_ORIGIN || DEFAULT_ORIGIN,
  hosts: process.env.EDGE_HOSTS
    ? process.env.EDGE_HOSTS.split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : DEFAULT_HOSTS,
  json: null,
  out: null,
  pages: [],
  quiet: false,
};

for (let i = 0; i < args.length; i++) {
  const a = args[i];
  const val = () => {
    const v = args[++i];
    if (v === undefined) {
      usage(`${a} needs a value`);
    }
    return v;
  };
  if (a === "--edge") {
    opt.edge = val();
  } else if (a.startsWith("--edge=")) {
    opt.edge = a.slice(7);
  } else if (a === "--ip") {
    opt.ip = val();
  } else if (a.startsWith("--ip=")) {
    opt.ip = a.slice(5);
  } else if (a === "--origin") {
    opt.origin = val();
  } else if (a.startsWith("--origin=")) {
    opt.origin = a.slice(9);
  } else if (a === "--hosts") {
    opt.hosts = val()
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  } else if (a === "--json") {
    opt.json = val();
  } else if (a.startsWith("--json=")) {
    opt.json = a.slice(7);
  } else if (a === "--out") {
    opt.out = val();
  } else if (a.startsWith("--out=")) {
    opt.out = a.slice(6);
  } else if (a === "--page") {
    opt.pages.push(val());
  } else if (a.startsWith("--page=")) {
    opt.pages.push(a.slice(7));
  } else if (a === "--quiet") {
    opt.quiet = true;
  } else if (a === "-h" || a === "--help") {
    usage();
  } else {
    usage(`unknown arg: ${a}`);
  }
}

if (!opt.edge) {
  usage("missing --edge");
}
const targetIp =
  opt.ip !== ""
    ? opt.ip === "none"
      ? null
      : opt.ip
    : Object.hasOwn(DEFAULT_EDGES, opt.edge)
      ? DEFAULT_EDGES[opt.edge]
      : usage(`unknown edge '${opt.edge}' without --ip`);

const origin = opt.origin.replace(/\/+$/, "");
let originHost;
try {
  originHost = new URL(origin).hostname;
} catch {
  usage(`invalid --origin: ${opt.origin}`);
}
const ownHosts = new Set([...opt.hosts, originHost]);

const pages = opt.pages.length
  ? PAGES.filter((p) => opt.pages.some((s) => p.path.includes(s)))
  : PAGES;
if (pages.length === 0) {
  usage("no pages matched --page filter");
}

const isOwn = (u) => {
  try {
    return ownHosts.has(new URL(u).hostname);
  } catch {
    return false;
  }
};
const clip = (s, n = 300) => String(s).replace(/\s+/g, " ").slice(0, n);

async function guestPlanSelectFlow(page, res, left) {
  const t0 = Date.now();
  const tier = page.locator('[data-testid="plan-tier-subscription"]').first();
  await tier.click({ timeout: Math.min(5_000, left()) });
  const pressed = await page
    .waitForFunction(
      () =>
        // oxlint-disable-next-line restricted/no-browser-globals -- runs in browser page via Playwright
        document
          .querySelector('[data-testid="plan-tier-subscription"]')
          ?.getAttribute("aria-pressed") === "true",
      null,
      { timeout: Math.min(5_000, left()) },
    )
    .then(
      () => true,
      () => false,
    );
  if (!pressed) {
    res.errors.push(
      "plan tier click did not select tier (aria-pressed stayed false)",
    );
  }
  const signup = page.locator('a[href$="/user/signup"]').first();
  const signupVisible = await signup
    .waitFor({ state: "visible", timeout: Math.min(5_000, left()) })
    .then(
      () => true,
      () => false,
    );
  if (!signupVisible) {
    res.errors.push("guest signup link not visible after selecting plan tier");
  }
  if (!isOwn(page.url())) {
    res.errors.push(`navigated off origin: ${clip(page.url(), 120)}`);
  }
  res.flowMs = Date.now() - t0;
}

const started = Date.now();
const deadlineAt = started + RUN_BUDGET_MS;

async function checkPage(browser, pg) {
  const res = {
    edge: opt.edge,
    targetIp,
    path: pg.path,
    ok: false,
    ms: 0,
    serverIp: null,
    errors: [],
    noise: [],
    screenshot: null,
  };
  const t0 = Date.now();
  const ctx = await browser.newContext({
    viewport: { width: 1280, height: 900 },
    bypassCSP: false,
    serviceWorkers: "block",
  });
  if (pg.suppressOnboarding) {
    await ctx.addInitScript((k) => {
      try {
        // oxlint-disable-next-line restricted/no-browser-globals -- runs in browser page via Playwright
        localStorage.setItem(k, "true");
      } catch {
        // ignore storage errors
      }
    }, ONBOARDING_KEY);
  }
  // Self-test hook: SMOKE_BREAK=js aborts Next JS chunks to prove broken hydration fails.
  if (process.env.SMOKE_BREAK === "js") {
    await ctx.route(/\/_next\/static\/chunks\//, (r) => r.abort());
  }
  const page = await ctx.newPage();
  page.on("pageerror", (e) =>
    res.errors.push(`pageerror: ${clip(e.message || e)}`),
  );
  page.on("console", (m) => {
    if (m.type() !== "error") {
      return;
    }
    const loc = m.location()?.url || "";
    const line = `console.error${loc ? ` @${clip(loc, 120)}` : ""}: ${clip(m.text())}`;
    if (loc && !isOwn(loc)) {
      res.noise.push(line);
    } else {
      res.errors.push(line);
    }
  });
  page.on("response", (r) => {
    const t = r.request().resourceType();
    if (
      r.status() >= 400 &&
      isOwn(r.url()) &&
      ["script", "stylesheet", "document", "fetch", "xhr"].includes(t)
    ) {
      res.errors.push(`http ${r.status()} ${t} ${clip(r.url(), 160)}`);
    }
  });
  page.on("requestfailed", (r) => {
    const t = r.resourceType();
    const reason = r.failure()?.errorText || "failed";
    if (reason.includes("ERR_ABORTED")) {
      return;
    }
    const line = `requestfailed ${t} ${clip(r.url(), 160)}: ${reason}`;
    if (isOwn(r.url()) && ["script", "stylesheet", "document"].includes(t)) {
      res.errors.push(line);
    } else {
      res.noise.push(line);
    }
  });

  try {
    const budget = Math.min(
      PAGE_BUDGET_MS,
      Math.max(5_000, deadlineAt - Date.now()),
    );
    const stop = t0 + budget;
    const left = () => Math.max(1_000, stop - Date.now());

    const resp = await page.goto(origin + pg.path, {
      waitUntil: "domcontentloaded",
      timeout: left(),
    });
    if (resp) {
      res.serverIp =
        (await resp.serverAddr().catch(() => null))?.ipAddress ?? null;
    }
    if (targetIp && res.serverIp && res.serverIp !== targetIp) {
      res.errors.push(
        `pinning failed: expected ${targetIp}, served by ${res.serverIp}`,
      );
    }
    if (!resp) {
      res.errors.push("no response");
    } else if (resp.status() >= 400) {
      res.errors.push(`document status ${resp.status()}`);
    }

    await page
      .waitForLoadState("networkidle", { timeout: Math.min(IDLE_MS, left()) })
      .catch(() => res.noise.push("networkidle not reached (long-poll/ws?)"));

    const el = page.locator(pg.selector).first();
    const visible = await el
      .waitFor({ state: "visible", timeout: left() })
      .then(
        () => true,
        () => false,
      );
    if (!visible) {
      res.errors.push(`missing ${pg.what} (${pg.selector})`);
    } else {
      // Hydration proof: React attaches __reactFiber$ / __reactProps$ only after client JS runs.
      const hydrated = await el
        .evaluate((n) =>
          Object.keys(n).some(
            (k) =>
              k.startsWith("__reactFiber$") || k.startsWith("__reactProps$"),
          ),
        )
        .catch(() => false);
      if (!hydrated) {
        const hydratedAfterWait = await page
          .waitForFunction(
            (sel) => {
              // oxlint-disable-next-line restricted/no-browser-globals -- runs in browser page via Playwright
              const n = document.querySelector(sel);
              return (
                !!n &&
                Object.keys(n).some(
                  (k) =>
                    k.startsWith("__reactFiber$") ||
                    k.startsWith("__reactProps$"),
                )
              );
            },
            pg.selector,
            { timeout: Math.min(5_000, left()) },
          )
          .then(
            () => true,
            () => false,
          );
        if (!hydratedAfterWait) {
          res.errors.push(
            `${pg.what} visible but never hydrated (client JS did not run)`,
          );
        }
      }
    }

    if (visible && pg.flow && res.errors.length === 0) {
      await pg.flow(page, res, left);
    }

    const text = await page
      .evaluate(
        // oxlint-disable-next-line restricted/no-browser-globals -- runs in browser page via Playwright
        () => document.body?.innerText || "",
      )
      .catch(() => "");
    for (const re of ERROR_TEXT) {
      const m = text.match(re);
      if (m) {
        res.errors.push(`error UI text: ${clip(m[0])}`);
      }
    }
    res.finalUrl = page.url();
  } catch (e) {
    res.errors.push(`exception: ${clip(e.message || e)}`);
  }

  res.ms = Date.now() - t0;
  if (res.errors.length > 8) {
    res.errors = [
      ...res.errors.slice(0, 4),
      `... ${res.errors.length - 7} more ...`,
      ...res.errors.slice(-3),
    ];
  }
  res.noise = [...new Set(res.noise)].slice(0, 10);
  res.ok = res.errors.length === 0;

  if (!res.ok && opt.out) {
    try {
      fs.mkdirSync(opt.out, { recursive: true });
      const f = path.join(
        opt.out,
        `${opt.edge}${pg.path.replace(/\//g, "_")}.png`,
      );
      await page.screenshot({ path: f, timeout: 5_000 });
      res.screenshot = f;
    } catch {
      // screenshot is best-effort
    }
  }
  await ctx.close().catch(() => undefined);
  return res;
}

const launchArgs = ["--disable-quic", "--disk-cache-size=1", "--disable-gpu"];
if (targetIp) {
  const rules = [...ownHosts].map((h) => `MAP ${h} ${targetIp}`).join(",");
  launchArgs.push(`--host-resolver-rules=${rules}`);
}

let results = [];
let browser;
try {
  browser = await chromium.launch({ args: launchArgs });
  for (const pg of pages) {
    results.push(await checkPage(browser, pg));
  }
} catch (e) {
  results = pages.map((pg) => ({
    edge: opt.edge,
    targetIp,
    path: pg.path,
    ok: false,
    ms: 0,
    serverIp: null,
    errors: [`browser launch: ${clip(e.message || e)}`],
    noise: [],
    screenshot: null,
  }));
} finally {
  if (browser) {
    await browser.close().catch(() => undefined);
  }
}

const summary = {
  ok: results.every((r) => r.ok),
  at: new Date().toISOString(),
  ms: Date.now() - started,
  edge: opt.edge,
  targetIp,
  passed: results.filter((r) => r.ok).length,
  failed: results.filter((r) => !r.ok).length,
  results,
};

if (opt.json) {
  fs.mkdirSync(path.dirname(path.resolve(opt.json)), { recursive: true });
  fs.writeFileSync(opt.json, JSON.stringify(summary, null, 2));
}

outLine(
  JSON.stringify({
    ok: summary.ok,
    at: summary.at,
    ms: summary.ms,
    edge: summary.edge,
    targetIp: summary.targetIp,
    passed: summary.passed,
    failed: summary.failed,
    failures: results
      .filter((r) => !r.ok)
      .map((r) => ({
        edge: r.edge,
        path: r.path,
        errors: r.errors,
        screenshot: r.screenshot,
      })),
  }),
);

if (!opt.quiet) {
  outLine(
    `\nedge smoke (${summary.edge}${targetIp ? ` @ ${targetIp}` : ""}): ${summary.ok ? "PASS" : "FAIL"}  ${summary.passed}/${results.length} in ${(summary.ms / 1000).toFixed(1)} s`,
  );
  for (const r of results) {
    outLine(
      `  ${r.ok ? "ok  " : "FAIL"} ${r.edge.padEnd(3)} ${r.path.padEnd(32)} ${String(r.ms).padStart(6)} ms  ${r.serverIp ?? ""}`,
    );
    for (const e of r.errors) {
      outLine(`         ! ${e}`);
    }
    if (r.screenshot) {
      outLine(`         screenshot ${r.screenshot}`);
    }
  }
  const noise = [...new Set(results.flatMap((r) => r.noise))];
  if (noise.length) {
    outLine("  ignored third-party/benign noise:");
    for (const n of noise) {
      outLine(`    - ${n}`);
    }
  }
}

process.exit(summary.ok ? 0 : 1);
