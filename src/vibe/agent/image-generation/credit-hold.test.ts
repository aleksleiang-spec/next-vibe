/**
 * Image generation holds its credits from admission to billing (prod
 * 2026-12-06, U72o8f8EsJhBPOsA): inside a chat turn two qwen-edit calls
 * debited 6.5 credits each from a plain balance check that ignored the turn's
 * live model-step holds, and the turn's own settlement came up 4.1 short.
 */

import { afterEach, describe, expect, it, mock, spyOn } from "bun:test";
import { rootlessToolExecutionContext } from "next-vibe/core/execution-context";
import {
  ErrorResponseTypes,
  fail,
  success,
} from "next-vibe/core/route/response.schema";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { createEndpointLogger } from "next-vibe/logger/server";
import { Platform } from "next-vibe/platforms/platforms";
import sharp from "sharp";

import { scopedTranslation as creditsTranslation } from "@/credits/i18n";

import * as fixtureFetch from "../ai-stream/testing/fetch-cache";
import * as storageIndex from "../chat/storage/index";
import * as envAvailability from "../env-availability";
import { ApiProvider } from "../models/models";
import { UncensoredConsentRepository } from "../models/uncensored-consent/repository";
import * as media from "../shared/media-generation";
import definition from "./definition";
import { scopedTranslation } from "./i18n";
import * as models from "./models";
import * as modelsLabProvider from "./providers/modelslab";
import { ImageGenerationRepository } from "./repository";

afterEach(() => mock.restore());

describe("ImageGenerationRepository credit hold lifecycle", () => {
  it("reserves before dispatch, settles the hold once on success, and releases on provider failure", async () => {
    const model = models.imageGenModelOptions.find(
      (option) =>
        option.apiProvider === ApiProvider.MODELSLAB &&
        option.inputs.includes("text") &&
        !option.inputs.includes("image"),
    );
    if (!model) {
      expect.unreachable("missing a ModelsLab text-to-image route");
    }
    spyOn(models, "getImageGenModelById").mockReturnValue(model);
    spyOn(UncensoredConsentRepository, "gate").mockResolvedValue(
      success(undefined),
    );
    spyOn(envAvailability, "getEnvAvailability").mockResolvedValue({
      ...(await envAvailability.getEnvAvailability()),
      modelsLab: true,
    });
    const { t } = scopedTranslation.scopedT("en-US");
    const { t: tCredits } = creditsTranslation.scopedT("en-US");
    const logger = createEndpointLogger(false, "en-US");
    const user = {
      isPublic: false as const,
      id: "22222222-2222-4222-8222-222222222222",
      leadId: "11111111-1111-4111-8111-111111111111",
      roles: [UserPermissionRole.CUSTOMER],
    };
    const releaseCalls: boolean[] = [];
    const balance = spyOn(media, "checkMediaBalance").mockImplementation(
      async () =>
        success({
          tCredits,
          holdId: "hold-image-1",
          releaseHold: async (settled = false) => {
            releaseCalls.push(settled);
          },
        }),
    );
    const deduct = spyOn(media, "deductMediaCredits").mockResolvedValue(
      success(undefined),
    );
    const png = await sharp({
      create: {
        width: 8,
        height: 8,
        channels: 3,
        background: { r: 200, g: 40, b: 40 },
      },
    })
      .png()
      .toBuffer();
    spyOn(fixtureFetch, "createFixtureFetch").mockReturnValue(
      Object.assign(
        mock(async () => new Response(new Uint8Array(png), { status: 200 })),
        { preconnect: fetch.preconnect },
      ),
    );
    spyOn(storageIndex.getStorageAdapter(), "uploadFile").mockResolvedValue({
      url: "/api/en-US/vibe/agent/chat/threads/files/t/image.png",
      fileId: "image.png",
      metadata: {
        id: "image.png",
        filename: "image.png",
        originalFilename: "image.png",
        mimeType: "image/png",
        size: png.byteLength,
        uploadedAt: new Date(),
        threadId: "t",
      },
    });
    const provider = spyOn(modelsLabProvider, "generateImageWithModelsLab")
      .mockResolvedValueOnce(
        success({
          imageUrl: "https://modelslab.example.test/image.png",
          providerJobId: "195872464",
        }),
      )
      .mockResolvedValueOnce(
        fail({
          message: t("post.errors.generationFailed"),
          errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        }),
      );

    const request = definition.POST.requestSchema.parse({
      model: model.id,
      prompt: "A red apple on a wooden table",
    });

    const ok = await ImageGenerationRepository.generateImage(
      request,
      user,
      "en-US",
      logger,
      t,
      rootlessToolExecutionContext(),
      Platform.NEXT_API,
    );
    expect(ok.success, JSON.stringify(ok)).toBe(true);
    expect(balance.mock.calls[0]?.[5]).toEqual({ reserve: true });
    expect(deduct).toHaveBeenCalledTimes(1);
    expect(deduct.mock.calls[0]?.[8]).toEqual(["hold-image-1"]);
    expect(releaseCalls).toEqual([true]);

    const failed = await ImageGenerationRepository.generateImage(
      request,
      user,
      "en-US",
      logger,
      t,
      rootlessToolExecutionContext(),
      Platform.NEXT_API,
    );
    expect(failed.success).toBe(false);
    expect(provider).toHaveBeenCalledTimes(2);
    expect(deduct).toHaveBeenCalledTimes(1);
    expect(releaseCalls).toEqual([true, false]);
  });
});
