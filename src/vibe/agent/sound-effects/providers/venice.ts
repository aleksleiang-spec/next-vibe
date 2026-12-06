/**
 * Venice audio queue: POST /audio/queue, then poll POST /audio/retrieve until
 * the body is the audio file itself (JSON means still processing). The media
 * is deleted from Venice storage on the final retrieve.
 * https://docs.venice.ai/api-reference/endpoint/audio/queue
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
import { pollDelay } from "../../shared/poll-delay";
import type { SoundEffectsT } from "../i18n";

const VENICE_AUDIO_QUEUE_URL = "https://api.venice.ai/api/v1/audio/queue";
const VENICE_AUDIO_RETRIEVE_URL = "https://api.venice.ai/api/v1/audio/retrieve";
const POLL_INTERVAL_MS = 2000;
/** A queued clip that never finishes is a dead job, not a slow one. */
const MAX_POLLS = 300;

const queueResponseSchema = z.object({
  queue_id: z.string().min(1),
  status: z.string(),
});

const processingSchema = z.object({
  status: z.string(),
  average_execution_time: z.number().optional(),
  execution_duration: z.number().optional(),
});

const errorBodySchema = z.object({
  error: z.union([z.string(), z.object({ message: z.string() })]).optional(),
  details: z.unknown().optional(),
});

export interface VeniceSoundResult {
  audio: Buffer;
  mimeType: string;
  providerJobId: string;
}

export type VeniceSoundFailure =
  | { kind: "contentRejected" }
  | { kind: "failed"; message: string };

function readError(text: string): string {
  try {
    const parsed = errorBodySchema.safeParse(JSON.parse(text));
    const error = parsed.data?.error;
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

export async function generateSoundWithVenice(params: {
  providerModel: string;
  prompt: string;
  durationSeconds: number;
  loop: boolean;
  onProviderJobId?: (providerJobId: string) => void;
  logger: EndpointLogger;
  t: SoundEffectsT;
  fetchImpl: typeof globalThis.fetch;
}): Promise<
  ResponseType<
    | { ok: true; result: VeniceSoundResult }
    | { ok: false; failure: VeniceSoundFailure }
  >
> {
  const { providerModel, prompt, durationSeconds, loop, logger, fetchImpl } =
    params;
  const headers = {
    // eslint-disable-next-line i18next/no-literal-string
    Authorization: `Bearer ${agentEnv.VENICE_AI_API_KEY}`,
    "Content-Type": "application/json",
  };
  try {
    const queued = await fetchImpl(VENICE_AUDIO_QUEUE_URL, {
      method: "POST",
      headers,
      body: JSON.stringify({
        model: providerModel,
        prompt,
        duration_seconds: durationSeconds,
        ...(loop ? { loop: true } : {}),
      }),
    });
    const queuedText = await queued.text();
    if (!queued.ok) {
      const message = readError(queuedText);
      if (queued.status === 422) {
        logger.info("[SoundFX] Venice refused the prompt", {
          model: providerModel,
          status: queued.status,
          message,
        });
        return success({ ok: false, failure: { kind: "contentRejected" } });
      }
      logger.error("[SoundFX] Venice queue failed", {
        model: providerModel,
        status: queued.status,
        message,
        durationSeconds,
        promptLength: prompt.length,
      });
      return success({
        ok: false,
        failure: {
          kind: "failed",
          message: `${message} (HTTP ${String(queued.status)})`,
        },
      });
    }
    const job = queueResponseSchema.safeParse(JSON.parse(queuedText));
    if (!job.success) {
      logger.error("[SoundFX] Venice queue answered without a queue id", {
        model: providerModel,
        body: queuedText.slice(0, 200),
      });
      return success({
        ok: false,
        failure: { kind: "failed", message: "no queue_id" },
      });
    }
    const queueId = job.data.queue_id;
    params.onProviderJobId?.(queueId);

    let last: Response | undefined;
    for (let poll = 0; poll < MAX_POLLS; poll++) {
      if (poll > 0) {
        await pollDelay(POLL_INTERVAL_MS, last);
      }
      const res = await fetchImpl(VENICE_AUDIO_RETRIEVE_URL, {
        method: "POST",
        headers,
        body: JSON.stringify({
          model: providerModel,
          queue_id: queueId,
          delete_media_on_completion: true,
        }),
      });
      last = res;
      const contentType =
        res.headers.get("content-type")?.split(";")[0]?.trim() ?? "";
      if (!res.ok) {
        const message = readError(await res.text());
        if (res.status === 422) {
          logger.info("[SoundFX] Venice refused the prompt while rendering", {
            model: providerModel,
            queueId,
            message,
          });
          return success({ ok: false, failure: { kind: "contentRejected" } });
        }
        logger.error("[SoundFX] Venice retrieve failed", {
          model: providerModel,
          queueId,
          status: res.status,
          message,
          poll,
        });
        return success({
          ok: false,
          failure: {
            kind: "failed",
            message: `${message} (HTTP ${String(res.status)})`,
          },
        });
      }
      if (contentType === "application/json") {
        const state = processingSchema.safeParse(await res.json());
        logger.debug("[SoundFX] Venice still processing", {
          queueId,
          status: state.data?.status ?? null,
          elapsedMs: state.data?.execution_duration ?? null,
        });
        continue;
      }
      const audio = Buffer.from(await res.arrayBuffer());
      return success({
        ok: true,
        result: {
          audio,
          mimeType: contentType.startsWith("audio/")
            ? contentType
            : "audio/mpeg",
          providerJobId: queueId,
        },
      });
    }
    logger.error("[SoundFX] Venice job never finished", {
      model: providerModel,
      queueId,
      polls: MAX_POLLS,
    });
    return success({
      ok: false,
      failure: { kind: "failed", message: "job did not finish" },
    });
  } catch (error) {
    const message = parseError(error).message;
    logger.error("[SoundFX] Venice request failed", {
      model: providerModel,
      error: message,
    });
    return fail({
      message: params.t("post.errors.generationFailed", { error: message }),
      errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
    });
  }
}
