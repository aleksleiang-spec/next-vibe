/**
 * Venice image upscale: POST /image/upscale with the image as base64; the
 * answer is the PNG itself (errors are JSON).
 * https://docs.venice.ai/api-reference/endpoint/image/upscale
 */

import "server-only";

import {
  ErrorResponseTypes,
  fail,
  type ResponseType,
  success,
} from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import type { EndpointLogger } from "next-vibe/logger/types";
import { z } from "zod";

import { agentEnv } from "../../env";
import { extractHeaderRequestId } from "../../shared/provider-job-id";
import type { ImageUpscaleT } from "../i18n";
import type { UpscaleFactor } from "../models";

const VENICE_UPSCALE_URL = "https://api.venice.ai/api/v1/image/upscale";

const errorBodySchema = z.object({
  error: z.union([z.string(), z.object({ message: z.string() })]).optional(),
});

export type VeniceUpscaleOutcome =
  | { ok: true; image: Buffer; providerJobId: string | undefined }
  | { ok: false; kind: "contentRejected" | "failed"; message: string };

function readError(text: string): string {
  try {
    const error = errorBodySchema.safeParse(JSON.parse(text)).data?.error;
    if (typeof error === "string") {
      return error;
    }
    if (error) {
      return error.message;
    }
  } catch {
    // Non-JSON error body: report its start below.
  }
  return text.slice(0, 200);
}

export async function upscaleWithVenice(params: {
  providerModel: string;
  image: Buffer;
  factor: UpscaleFactor;
  logger: EndpointLogger;
  t: ImageUpscaleT;
  fetchImpl: typeof globalThis.fetch;
}): Promise<ResponseType<VeniceUpscaleOutcome>> {
  const { providerModel, image, factor, logger, fetchImpl } = params;
  try {
    const response = await fetchImpl(VENICE_UPSCALE_URL, {
      method: "POST",
      headers: {
        // eslint-disable-next-line i18next/no-literal-string
        Authorization: `Bearer ${agentEnv.VENICE_AI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        image: image.toString("base64"),
        scale: factor,
      }),
    });
    const providerJobId = extractHeaderRequestId(response.headers, [
      "x-venice-request-id",
      "x-request-id",
      "request-id",
    ]);
    if (!response.ok) {
      const message = readError(await response.text());
      const evidence = {
        model: providerModel,
        factor,
        status: response.status,
        message,
        inputBytes: image.length,
        providerJobId: providerJobId ?? null,
      };
      if (response.status === 422) {
        logger.info("[Upscale] Venice refused the image", evidence);
        return success({ ok: false, kind: "contentRejected", message });
      }
      logger.error("[Upscale] Venice upscale failed", evidence);
      return success({
        ok: false,
        kind: "failed",
        message: `${message} (HTTP ${String(response.status)})`,
      });
    }
    const output = Buffer.from(await response.arrayBuffer());
    return success({ ok: true, image: output, providerJobId });
  } catch (error) {
    const message = parseError(error).message;
    logger.error("[Upscale] Venice request failed", {
      model: providerModel,
      error: message,
    });
    return fail({
      message: params.t("post.errors.upscaleFailed", { error: message }),
      errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
    });
  }
}
