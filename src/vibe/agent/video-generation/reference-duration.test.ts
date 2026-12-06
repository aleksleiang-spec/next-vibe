import { afterEach, expect, it, mock, spyOn } from "bun:test";
import { rootlessToolExecutionContext } from "next-vibe/core/execution-context";
import { ErrorResponseTypes, fail } from "next-vibe/core/route/response.schema";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { createEndpointLogger } from "next-vibe/logger/server";
import { Platform } from "next-vibe/platforms/platforms";

import { ApiProvider } from "../models/models";
import * as media from "../shared/media-generation";
import definition from "./definition";
import { scopedTranslation } from "./i18n";
import * as models from "./models";
import { VideoGenerationRepository } from "./repository";

afterEach(() => mock.restore());

it.each([models.VideoGenModelId.SORA_2, models.VideoGenModelId.SORA_2_PRO])(
  "keeps a retired %s request out of the model picker and refuses it before billing",
  async (model) => {
    const user = {
      isPublic: true as const,
      leadId: crypto.randomUUID(),
      roles: [UserPermissionRole.PUBLIC],
    };
    const platform = Platform.AI;
    const toolExecutionContext = rootlessToolExecutionContext();
    const { t } = scopedTranslation.scopedT("en-US");
    const balance = spyOn(media, "checkMediaBalance").mockResolvedValue(
      fail({
        message: t("post.errors.modelUnavailable"),
        errorType: ErrorResponseTypes.PAYMENT_REQUIRED,
      }),
    );

    expect(models.videoGenModelOptions.some((option) => option.id === model)).toBe(
      false,
    );
    expect(
      await VideoGenerationRepository.getRequestDefaults(
        { user, toolExecutionContext, platform },
        model,
      ),
    ).toEqual({});
    expect(
      await VideoGenerationRepository.generateVideo(
        definition.POST.requestSchema.parse({
          prompt: "Retired model fixture",
          model,
        }),
        user,
        "en-US",
        createEndpointLogger(false, "en-US"),
        t,
        toolExecutionContext,
        platform,
      ),
    ).toMatchObject({
      success: false,
      errorType: ErrorResponseTypes.NOT_FOUND,
      message: t("post.errors.modelDiscontinued", {
        model: models.videoGenModelDefinitions[model].name,
      }),
    });
    expect(balance).not.toHaveBeenCalled();
  },
);

it("prices omitted Veo guide durations at eight seconds, snaps an AI four and rejects a typed four before billing", async () => {
  const model = models.videoGenModelOptions.find(
    (option) =>
      option.id === models.VideoGenModelId.VEO_3_1_FAST &&
      option.apiProvider === ApiProvider.OPENROUTER,
  );
  if (!model) return expect(model).toBeDefined();
  spyOn(models, "getVideoGenModelById").mockReturnValue(model);
  const { t } = scopedTranslation.scopedT("en-US");
  const balance = spyOn(media, "checkMediaBalance").mockResolvedValue(
    fail({
      message: t("post.errors.modelUnavailable"),
      errorType: ErrorResponseTypes.PAYMENT_REQUIRED,
    }),
  );
  const generate = (
    role: "reference" | "first" | "last" | undefined,
    duration?: number,
    url = "https://example.test/frame.png",
    platform: Platform = Platform.AI,
  ): ReturnType<typeof VideoGenerationRepository.generateVideo> =>
    VideoGenerationRepository.generateVideo(
      definition.POST.requestSchema.parse({
        prompt: "Saved duration replay",
        model: model.id,
        duration,
        frameReferences: [{ role, url }],
      }),
      {
        isPublic: true,
        leadId: crypto.randomUUID(),
        roles: [UserPermissionRole.PUBLIC],
      },
      "en-US",
      createEndpointLogger(false, "en-US"),
      t,
      rootlessToolExecutionContext(),
      platform,
    );
  // A person who picked 4 s corrects it before spending.
  expect(
    await generate("reference", 4, undefined, Platform.NEXT_API),
  ).toMatchObject({
    success: false,
    errorType: ErrorResponseTypes.BAD_REQUEST,
  });
  expect(balance).not.toHaveBeenCalled();
  // A model's 4 s snaps to the only supported length.
  await generate("reference", 4);
  expect(balance.mock.lastCall?.[1]).toBe(
    models.videoClipCredits(model, 8, undefined),
  );
  balance.mockClear();
  const clip =
    "/api/en-US/agent/chat/threads/files/eb3a8c4c-de39-4d30-baad-fa32f10d555e/aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee.mp4";
  for (const [role, url] of [
    ["first", clip],
    ["last", "data:audio/wav;base64,UklGRg=="],
  ] as const) {
    expect(await generate(role, undefined, url)).toMatchObject({
      success: false,
      errorType: ErrorResponseTypes.BAD_REQUEST,
      message: t("post.errors.inputMediaRequired"),
    });
  }
  expect(balance).not.toHaveBeenCalled();
  for (const role of ["reference", undefined, "first"] as const) {
    await generate(role);
    expect(balance.mock.lastCall?.[1]).toBe(
      models.videoClipCredits(model, role === "first" ? 4 : 8, undefined),
    );
  }
});
