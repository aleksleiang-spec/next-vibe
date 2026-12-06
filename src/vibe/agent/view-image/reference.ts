import { z } from "zod";

import { isStorageUrl } from "../chat/storage/storage-url";

export const VIEW_IMAGE_REFERENCE_HINT =
  "Copy the image URL from a previous tool result. Use a thread storage URL, a Cortex image upload path, or a base64 image. For PDFs, use the attachment text in the conversation.";

const inlineImage = /^data:image\/[a-z0-9.+-]+(?:;[^;,]+)*;base64,./i;
const cortexImage = /^\/uploads\/images\/[\w-]+\/[\w-]+\.md$/;

function httpImageUrl(value: string): URL | null {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url : null;
  } catch {
    return null;
  }
}

function isStoredImageReference(value: string): boolean {
  if (
    isStorageUrl(value) ||
    inlineImage.test(value) ||
    cortexImage.test(value)
  ) {
    return true;
  }
  const url = httpImageUrl(value);
  return url !== null && cortexImage.test(url.pathname);
}

/** Direct callers may also submit a public HTTP link, subject to the fetch guard. */
export const viewImageReferenceSchema = z
  .string()
  .refine(
    (value) => isStoredImageReference(value) || httpImageUrl(value) !== null,
    {
      message:
        "Use a stored image reference, a base64 image, or an HTTP or HTTPS image URL.",
    },
  );

export const viewImageToolReferenceSchema = z
  .string()
  .refine(isStoredImageReference, { message: VIEW_IMAGE_REFERENCE_HINT });
