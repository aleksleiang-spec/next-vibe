/**
 * Image page modes: links from a history image into Edit / Upscale and back
 * through "Run again" keep the mode and the source picture.
 */

import { describe, expect, it } from "bun:test";

import {
  CREATE_SETTINGS_PARAM,
  IMAGE_MODE_PARAM,
  imageToolHref,
  parseImageMode,
  parseSettingsParam,
  rerunHref,
} from "./create-kinds";

const SOURCE = "https://unbottled.ai/api/en-GLOBAL/files/t1/generated.webp";

function query(href: string): URLSearchParams {
  return new URL(href, "https://unbottled.ai").searchParams;
}

describe("image page modes", () => {
  it("opens Edit and Upscale with the picture prefilled", () => {
    for (const mode of ["edit", "upscale"] as const) {
      const params = query(imageToolHref("en-US", mode, SOURCE));
      expect(parseImageMode(params.get(IMAGE_MODE_PARAM))).toBe(mode);
      expect(
        parseSettingsParam(params.get(CREATE_SETTINGS_PARAM))?.inputMediaUrl,
      ).toBe(SOURCE);
    }
  });

  it("falls back to Create for a missing or unknown mode", () => {
    expect(parseImageMode(null)).toBe("generate");
    expect(parseImageMode("paint")).toBe("generate");
  });

  it("adds the mode only to image links", () => {
    expect(
      query(rerunHref("de-DE", "image", { prompt: "x" }, "generate")).has(
        IMAGE_MODE_PARAM,
      ),
    ).toBe(false);
    expect(
      query(rerunHref("de-DE", "sound", { prompt: "x" }, "upscale")).has(
        IMAGE_MODE_PARAM,
      ),
    ).toBe(false);
    expect(
      query(rerunHref("de-DE", "image", { scale: 4 }, "upscale")).get(
        IMAGE_MODE_PARAM,
      ),
    ).toBe("upscale");
  });
});
