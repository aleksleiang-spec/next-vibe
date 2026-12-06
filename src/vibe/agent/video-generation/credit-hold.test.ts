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

import { scopedTranslation as creditsTranslation } from "@/credits/i18n";

import * as fixtureFetch from "../ai-stream/testing/fetch-cache";
import * as storageIndex from "../chat/storage/index";
import { ApiProvider } from "../models/models";
import * as media from "../shared/media-generation";
import definition from "./definition";
import { scopedTranslation } from "./i18n";
import * as models from "./models";
import * as modelsLabProvider from "./providers/modelslab";
import { VideoGenerationRepository } from "./repository";

afterEach(() => mock.restore());

describe("VideoGenerationRepository credit hold lifecycle", () => {
  it("reserves before dispatch, settles the hold once on success, and releases on provider failure", async () => {
    const model = models.videoGenModelOptions.find(
      ({ id, apiProvider }) =>
        id === models.VideoGenModelId.KLING_V2_5_TURBO_T2V &&
        apiProvider === ApiProvider.MODELSLAB,
    );
    if (!model) {
      expect.unreachable("missing ModelsLab Kling T2V route");
    }
    spyOn(models, "getVideoGenModelById").mockReturnValue(model);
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
          holdId: "hold-kling-1",
          releaseHold: async (settled = false) => {
            releaseCalls.push(settled);
          },
        }),
    );
    const deduct = spyOn(media, "deductMediaCredits").mockResolvedValue(
      success(undefined),
    );
    spyOn(fixtureFetch, "createFixtureFetch").mockReturnValue(
      Object.assign(
        mock(async () => new Response(new Uint8Array([0, 0, 0, 8]), { status: 200 })),
        { preconnect: fetch.preconnect },
      ),
    );
    spyOn(storageIndex.getStorageAdapter(), "uploadFile").mockResolvedValue({
      url: "/api/en-US/vibe/agent/chat/threads/files/t/clip.mp4",
      fileId: "clip.mp4",
      metadata: {
        id: "clip.mp4",
        filename: "clip.mp4",
        originalFilename: "clip.mp4",
        mimeType: "video/mp4",
        size: 4,
        uploadedAt: new Date(),
        threadId: "t",
      },
    });
    const provider = spyOn(modelsLabProvider, "generateVideoWithModelsLab")
      .mockResolvedValueOnce(
        success({
          videoUrl: "https://modelslab.example.test/clip.mp4",
          videoBuffer: Buffer.from([0x00, 0x00, 0x00, 0x18]),
          providerJobId: "195872463",
        }),
      )
      .mockResolvedValueOnce(
        fail({
          message: t("post.errors.generationFailedUnknown"),
          errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
        }),
      );

    const request = definition.POST.requestSchema.parse({
      model: model.id,
      prompt: "Ocean waves at dusk",
    });

    const ok = await VideoGenerationRepository.generateVideo(
      request,
      user,
      "en-US",
      logger,
      t,
      rootlessToolExecutionContext(),
      Platform.NEXT_API,
    );
    expect(ok.success).toBe(true);
    expect(balance.mock.calls[0]?.[5]).toEqual({ reserve: true });
    expect(deduct).toHaveBeenCalledTimes(1);
    expect(deduct.mock.calls[0]?.[8]).toEqual(["hold-kling-1"]);
    expect(releaseCalls).toEqual([true]);

    const failed = await VideoGenerationRepository.generateVideo(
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
