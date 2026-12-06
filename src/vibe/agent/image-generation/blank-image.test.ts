import { describe, expect, it } from "bun:test";
import sharp from "sharp";

import { isAllBlackImage } from "./blank-image";
import { getImageGenModelById, ImageGenModelId } from "./models";

async function solid(
  width: number,
  height: number,
  rgb: { r: number; g: number; b: number },
  format: "webp" | "png" | "jpeg",
): Promise<Buffer> {
  return sharp({
    create: { width, height, channels: 3, background: rgb },
  })
    .toFormat(format)
    .toBuffer();
}

describe("isAllBlackImage", () => {
  it("flags the solid black square Venice Qwen Edit returned", async () => {
    expect(
      await isAllBlackImage(
        await solid(1024, 1024, { r: 0, g: 0, b: 0 }, "webp"),
      ),
    ).toBe(true);
    // Lossy encoders leave a few levels of noise.
    expect(
      await isAllBlackImage(await solid(64, 64, { r: 3, g: 2, b: 4 }, "jpeg")),
    ).toBe(true);
  });

  it("keeps dark but real images and undecodable bytes", async () => {
    const dark = await sharp({
      create: {
        width: 64,
        height: 64,
        channels: 3,
        background: { r: 0, g: 0, b: 0 },
      },
    })
      .composite([
        {
          input: await solid(4, 4, { r: 200, g: 40, b: 40 }, "png"),
          top: 30,
          left: 30,
        },
      ])
      .png()
      .toBuffer();
    expect(await isAllBlackImage(dark)).toBe(false);
    expect(
      await isAllBlackImage(
        await solid(64, 64, { r: 255, g: 255, b: 255 }, "png"),
      ),
    ).toBe(false);
    expect(await isAllBlackImage(Buffer.from("not an image"))).toBe(false);
  });
});

function keepsReferenceRatio(id: ImageGenModelId): boolean {
  const model = getImageGenModelById(id);
  return (
    model !== undefined &&
    "editKeepsReferenceAspectRatio" in model &&
    model.editKeepsReferenceAspectRatio === true
  );
}

describe("Qwen Edit aspect ratio", () => {
  it("keeps the reference shape instead of sending a ratio", () => {
    expect(keepsReferenceRatio(ImageGenModelId.QWEN_EDIT)).toBe(true);
    // Other edit models still get the requested ratio.
    expect(keepsReferenceRatio(ImageGenModelId.FIRERED_IMAGE_EDIT)).toBe(false);
  });
});
