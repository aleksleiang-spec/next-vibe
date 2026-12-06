import { describe, expect, it } from "bun:test";
import { defaultLocale } from "next-vibe/core/i18n/core/config";

import { scopedTranslation } from "./i18n";
import {
  buildDeletedAttachmentNotFoundResponse,
  isStaleDeletedAttachmentNavigation,
} from "./repository";

const BASE_URL =
  "https://unbottled.ai/api/en-GLOBAL/vibe/agent/chat/threads/files/00000000-0000-4000-8000-000000000001/f3b41c6b-3426-4b2f-8fdd-1af537022c1d.webp";

function navRequest(
  overrides?: {
    url?: string;
    method?: string;
    headers?: Record<string, string | null>;
  },
): Request {
  const headers = new Headers({
    "sec-fetch-mode": "navigate",
    "sec-fetch-dest": "document",
    "sec-fetch-user": "?1",
    "sec-fetch-site": "same-origin",
  });
  for (const [key, value] of Object.entries(overrides?.headers ?? {})) {
    if (value === null) {
      headers.delete(key);
    } else {
      headers.set(key, value);
    }
  }
  return new Request(overrides?.url ?? BASE_URL, {
    method: overrides?.method ?? "GET",
    headers,
  });
}

describe("deleted thread attachment document navigation", () => {
  it("matches direct user-activated document navigations without app referer", () => {
    expect(
      isStaleDeletedAttachmentNavigation(
        "attachment-thread-deleted",
        navRequest(),
      ),
    ).toBe(true);
  });

  it("keeps embedded loads, app-referred requests, downloads, ranges and other denials at warn", () => {
    expect(
      isStaleDeletedAttachmentNavigation(
        "attachment-thread-deleted",
        navRequest({ headers: { "sec-fetch-dest": "image" } }),
      ),
    ).toBe(false);
    expect(
      isStaleDeletedAttachmentNavigation(
        "attachment-thread-deleted",
        navRequest({
          headers: {
            referer:
              "https://unbottled.ai/en-GLOBAL/threads/private/00000000-0000-4000-8000-000000000001",
          },
        }),
      ),
    ).toBe(false);
    expect(
      isStaleDeletedAttachmentNavigation(
        "attachment-thread-deleted",
        navRequest({ url: `${BASE_URL}?download=image.webp` }),
      ),
    ).toBe(false);
    expect(
      isStaleDeletedAttachmentNavigation(
        "attachment-thread-deleted",
        navRequest({ headers: { range: "bytes=0-1023" } }),
      ),
    ).toBe(false);
    expect(
      isStaleDeletedAttachmentNavigation(
        "attachment-thread-deleted",
        navRequest({ headers: { "sec-fetch-user": null } }),
      ),
    ).toBe(false);
    expect(
      isStaleDeletedAttachmentNavigation(
        "attachment-thread-deleted",
        navRequest({ method: "HEAD" }),
      ),
    ).toBe(false);
    expect(
      isStaleDeletedAttachmentNavigation(
        "attachment-thread-access-denied",
        navRequest(),
      ),
    ).toBe(false);
    expect(
      isStaleDeletedAttachmentNavigation(
        "attachment-no-thread-or-metadata",
        navRequest(),
      ),
    ).toBe(false);
  });

  it("renders a locked-down localized HTML 404 page linking back to Chat", async () => {
    const { t } = scopedTranslation.scopedT(defaultLocale);
    const response = buildDeletedAttachmentNotFoundResponse(defaultLocale, t);
    expect(response.status).toBe(404);
    expect(response.headers.get("content-type")).toBe(
      "text/html; charset=utf-8",
    );
    expect(response.headers.get("cache-control")).toBe("private, no-store");
    expect(response.headers.get("x-content-type-options")).toBe("nosniff");
    expect(response.headers.get("content-security-policy")).toBe(
      "default-src 'none'; style-src 'unsafe-inline'",
    );
    const body = await response.text();
    expect(body).toContain(t("get.errors.notFound.title"));
    expect(body).toContain(t("get.errors.notFound.description"));
    expect(body).toContain(`href="/${defaultLocale}/threads"`);
  });
});
