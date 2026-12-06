import "server-only";

/**
 * Brightest channel value an "all-black" image may contain. Encoders (webp,
 * jpeg) leave a few levels of noise in a solid black frame.
 */
const BLACK_MAX_CHANNEL_VALUE = 8;

/**
 * True when every pixel of the image is (near) black. Venice's Qwen Edit
 * answered an edit with an explicit aspect ratio with a solid black square
 * and HTTP 200 (prod 2026-12-05); such a frame is no image and must fail
 * unbilled instead of reaching the user. An undecodable buffer is not
 * judged here (false): the dimension and delivery checks own that case.
 */
export async function isAllBlackImage(buffer: Buffer): Promise<boolean> {
  try {
    const { default: sharp } = await import("sharp");
    const { channels } = await sharp(buffer, {
      limitInputPixels: 40_000_000,
    })
      .removeAlpha()
      .stats();
    return (
      channels.length > 0 &&
      channels.every((channel) => channel.max <= BLACK_MAX_CHANNEL_VALUE)
    );
  } catch {
    return false;
  }
}
