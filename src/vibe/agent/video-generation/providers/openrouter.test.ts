import { afterEach, beforeEach, expect, it, mock, spyOn } from "bun:test";
import { rootlessToolExecutionContext } from "next-vibe/core/execution-context";
import { ErrorResponseTypes, success } from "next-vibe/core/route/response.schema";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import { hasReportedHttpRefusal } from "next-vibe/logger/security-event";
import { createEndpointLogger } from "next-vibe/logger/server";
import { Platform } from "next-vibe/platforms/platforms";
import sharp from "sharp";

import { scopedTranslation as creditsTranslation } from "@/credits/i18n";

import * as fixtureFetch from "../../ai-stream/testing/fetch-cache";
import { agentEnv } from "../../env";
import { ApiProvider } from "../../models/models";
import * as media from "../../shared/media-generation";
import definition from "../definition";
import { scopedTranslation } from "../i18n";
import * as models from "../models";
import { VideoGenerationRepository } from "../repository";
import { generateVideoWithOpenRouter } from "./openrouter";

let originalKey: typeof agentEnv.OPENROUTER_API_KEY;
beforeEach(() => {
  originalKey = agentEnv.OPENROUTER_API_KEY;
  agentEnv.OPENROUTER_API_KEY = "local-provider-fixture";
});
afterEach(() => {
  agentEnv.OPENROUTER_API_KEY = originalKey;
  mock.restore();
});

it("records a non-JSON submit outage without copying its body into the error log", async () => {
  const logger = createEndpointLogger(false, "en-US");
  const error = spyOn(logger, "error").mockImplementation(() => undefined);
  const handler = mock(async () => new Response("<html>private fixture</html>", {
    status: 502,
    headers: { "content-type": "text/html", "x-request-id": "fixture-outage" },
  }));
  const result = await generateVideoWithOpenRouter({
    providerModel: "fixture",
    prompt: "fixture",
    fetchImpl: Object.assign(handler, { preconnect: fetch.preconnect }),
    logger,
    locale: "en-US",
  });
  expect(result.success).toBe(false);
  expect(handler).toHaveBeenCalledTimes(1);
  expect(error).toHaveBeenCalledWith(
    "[OpenRouter Video] Submit failed",
    expect.objectContaining({
      status: 502,
      submittedSettings: { duration: null, aspectRatio: null, resolution: null },
      providerJobId: "fixture-outage",
      failureKind: "outage",
      responseKind: "non-json",
    }),
  );
  expect(JSON.stringify(error.mock.calls)).not.toContain("private fixture");
});

it.each(["text", "image"])(
  "recognizes a bounded submit policy decision for %s without copying provider text",
  async (subject) => {
    const logger = createEndpointLogger(false, "en-US");
    const error = spyOn(logger, "error").mockImplementation(() => undefined);
    const reason = `Input ${subject} 'content[0]' may contain sensitive information. private fixture`;
    const handler = mock(async () =>
      Response.json({ error: { code: 400, message: reason } }, { status: 400 }),
    );

    const result = await generateVideoWithOpenRouter({
      providerModel: "fixture",
      prompt: "local prompt fixture",
      fetchImpl: Object.assign(handler, { preconnect: fetch.preconnect }),
      logger,
      locale: "en-US",
    });

    expect(result).toMatchObject({
      success: true,
      data: {
        policyRefused: true,
        stage: "submit",
        policySubject: subject,
        httpStatus: 400,
      },
    });
    expect(handler).toHaveBeenCalledTimes(1);
    expect(error).not.toHaveBeenCalled();
    expect(JSON.stringify(result)).not.toContain("private fixture");
  },
);

it("submits WebP bookends as PNG, preserves audio references and returns a structured rejection's message", async () => {
  const webp = await sharp({
    create: { width: 4, height: 3, channels: 4, background: "#1358" },
  })
    .webp()
    .toBuffer();
  const detail = "Unsupported reference video duration";
  const handler = mock(
    async (input: RequestInfo | URL, init?: RequestInit) => {
      expect(String(input)).toBe("https://openrouter.ai/api/v1/videos");
      const body: {
        frame_images: { image_url: { url: string } }[];
        input_references: { type: string }[];
      } = JSON.parse(String(init?.body));
      const frame = body.frame_images[0]?.image_url.url ?? "";
      expect(frame).toStartWith("data:image/png;base64,");
      expect(
        await sharp(
          Buffer.from(frame.split(",")[1] ?? "", "base64"),
        ).metadata(),
      ).toMatchObject({
        format: "png",
        width: 4,
        height: 3,
        hasAlpha: true,
      });
      expect(body.input_references[0]?.type).toBe("audio_url");
      return Response.json(
        { error: { code: 400, message: detail } },
        { status: 400 },
      );
    },
  );
  const result = await generateVideoWithOpenRouter({
    providerModel: "fixture",
    prompt: "fixture",
    frameReferences: [
      {
        role: "first",
        url: `data:image/webp;base64,${webp.toString("base64")}`,
      },
      { role: "reference", url: "data:audio/mpeg;base64,AAAA" },
    ],
    fetchImpl: Object.assign(handler, { preconnect: fetch.preconnect }),
    logger: createEndpointLogger(false, "en-US"),
    locale: "en-US",
  });
  expect(handler).toHaveBeenCalledTimes(1);
  expect(result.success).toBe(false);
  if (!result.success) {
    expect(result.message).toContain(detail);
  }
});

it("stops retrying a BYOK-only model on the same unconfigured account", async () => {
  const handler = mock(async () =>
    Response.json(
      {
        error: {
          code: 404,
          message: "No endpoints found for minimax/hailuo-3.",
          metadata: {
            routing_funnel: [
              { step: "Initial Endpoints", endpoint_count: 1 },
              {
                step: "Add BYOK Endpoints",
                endpoint_count: 0,
                reason: "The matches are BYOK-only and you have no MiniMax key",
              },
            ],
          },
        },
      },
      { status: 404 },
    ),
  );
  const params = {
    providerModel: "minimax/hailuo-3",
    prompt: "fixture",
    fetchImpl: Object.assign(handler, { preconnect: fetch.preconnect }),
    logger: createEndpointLogger(false, "en-US"),
    locale: "en-US",
  } satisfies Parameters<typeof generateVideoWithOpenRouter>[0];
  const result = await generateVideoWithOpenRouter(params);
  expect(result.success).toBe(false);
  if (!result.success) {
    expect(result.message).toContain("minimax/hailuo-3");
  }
  await generateVideoWithOpenRouter(params);
  expect(handler).toHaveBeenCalledTimes(1);
  const clock = spyOn(Date, "now").mockReturnValue(Date.now() + 300_001);
  try {
    await generateVideoWithOpenRouter(params);
    expect(handler).toHaveBeenCalledTimes(2);
  } finally {
    clock.mockRestore();
  }
  agentEnv.OPENROUTER_API_KEY = "another-local-provider-fixture";
  await generateVideoWithOpenRouter(params);
  expect(handler).toHaveBeenCalledTimes(3);
});

it("keeps the generation and poll receipts when a terminal job has no reason", async () => {
  const logger = createEndpointLogger(false, "en-US");
  const error = spyOn(logger, "error").mockImplementation(() => undefined);
  const fetchFixture = mock(async (input: RequestInfo | URL) =>
    String(input).endsWith("/videos")
      ? Response.json(
          { id: "fixture-job", status: "pending" },
          { status: 202, headers: { "x-vibe-fixture-replay": "true" } },
        )
      : Response.json(
          { id: "fixture-job", generation_id: "fixture-gen", status: "failed" },
          { headers: { "x-request-id": "fixture-poll" } },
        ),
  );
  const result = await generateVideoWithOpenRouter({
    providerModel: "fixture",
    prompt: "fixture",
    durationSeconds: 8,
    aspectRatio: "16:9",
    resolution: "720p",
    fetchImpl: Object.assign(fetchFixture, { preconnect: fetch.preconnect }),
    logger,
    locale: "en-US",
  });

  expect(result).toMatchObject({
    success: false,
    errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
  });
  expect(fetchFixture).toHaveBeenCalledTimes(2);
  expect(error).toHaveBeenCalledWith(
    "[OpenRouter Video] Job terminal failure",
    expect.objectContaining({
      jobId: "fixture-job",
      providerJobId: "fixture-gen",
      pollRequestId: "fixture-poll",
      hasProviderMessage: false,
      submittedSettings: { duration: 8, aspectRatio: "16:9", resolution: "720p" },
      terminalUsage: { costReported: false, outputUrlCount: 0 },
    }),
  );
});

it.each([Platform.AI, Platform.NEXT_API])(
  "returns a visible no-charge Veo refusal to %s before probing or billing",
  async (platform) => {
    const model = models.videoGenModelOptions.find(
      ({ id, apiProvider }) =>
        id === models.VideoGenModelId.VEO_3_1_FAST && apiProvider === ApiProvider.OPENROUTER,
    );
    if (!model) {
      expect.unreachable("missing Veo OpenRouter route");
    }
    spyOn(models, "getVideoGenModelById").mockReturnValue(model);
    spyOn(media, "checkMediaBalance").mockResolvedValue(
      success({ tCredits: creditsTranslation.scopedT("en-US").t }),
    );
    const debit = spyOn(media, "deductMediaCredits");
    const fetchFixture = mock(async (input: RequestInfo | URL) =>
      String(input).endsWith("/videos")
        ? Response.json(
            { id: "fixture-job", status: "pending" },
            { status: 202, headers: { "x-vibe-fixture-replay": "true" } },
          )
        : Response.json(
            {
              id: "fixture-job",
              generation_id: "fixture-generation",
              status: "failed",
              error: { message: "Responsible AI policy violation. Private fixture." },
            },
            { headers: { "x-request-id": "fixture-poll" } },
          ),
    );
    spyOn(fixtureFetch, "createFixtureFetch").mockReturnValue(
      Object.assign(fetchFixture, { preconnect: fetch.preconnect }),
    );
    const logger = createEndpointLogger(false, "en-US");
    const info = spyOn(logger, "info").mockImplementation(() => undefined);
    const error = spyOn(logger, "error").mockImplementation(() => undefined);
    const { t } = scopedTranslation.scopedT("en-US");
    const result = await VideoGenerationRepository.generateVideo(
      definition.POST.requestSchema.parse({
        model: model.id,
        prompt: "Animate the lighthouse",
        duration: 4,
        frameReferences: [{ url: "https://images.example.test/frame.png", role: "first" }],
      }),
      { isPublic: true, leadId: crypto.randomUUID(), roles: [UserPermissionRole.PUBLIC] },
      "en-US",
      logger,
      t,
      rootlessToolExecutionContext(),
      platform,
    );

    expect(result).toMatchObject({
      success: false,
      errorType: ErrorResponseTypes.BAD_REQUEST,
      message: t(
        platform === Platform.AI
          ? "post.errors.providerPolicyRefusedTool"
          : "post.errors.providerPolicyRefused",
      ),
    });
    expect(!result.success && hasReportedHttpRefusal(result)).toBe(true);
    expect(fetchFixture).toHaveBeenCalledTimes(2);
    expect(debit).not.toHaveBeenCalled();
    expect(error).not.toHaveBeenCalled();
    expect(info).toHaveBeenCalledTimes(1);
    expect(info).toHaveBeenCalledWith(
      OperationalOutcome.OPENROUTER_VIDEO_POLICY_REFUSED,
      expect.objectContaining({
        stage: "poll",
        providerJobId: "fixture-generation",
        providerRequestId: "fixture-poll",
        httpStatus: 200,
      }),
    );
    expect(JSON.stringify(info.mock.calls)).not.toContain("Private fixture");
  },
);

it("returns the no-charge refusal when Grok Imagine moderation rejects the video", async () => {
  const logger = createEndpointLogger(false, "en-US");
  const error = spyOn(logger, "error").mockImplementation(() => undefined);
  const fetchFixture = mock(async (input: RequestInfo | URL) =>
    String(input).endsWith("/videos")
      ? Response.json(
          { id: "gen-vid-fixture", status: "pending" },
          { status: 202, headers: { "x-vibe-fixture-replay": "true" } },
        )
      : Response.json(
          {
            id: "gen-vid-fixture",
            status: "failed",
            error: { message: "Generated video rejected by content moderation." },
          },
          { headers: { "x-request-id": "fixture-poll" } },
        ),
  );
  const result = await generateVideoWithOpenRouter({
    providerModel: "x-ai/grok-imagine-video-1.5-lite",
    prompt: "Animate the lighthouse",
    fetchImpl: Object.assign(fetchFixture, { preconnect: fetch.preconnect }),
    logger,
    locale: "en-US",
  });

  expect(result).toMatchObject({
    success: true,
    data: { policyRefused: true, stage: "poll", httpStatus: 200 },
  });
  expect(error).not.toHaveBeenCalled();
});

it("retains the error when a failed policy job reports a charge", async () => {
  const logger = createEndpointLogger(false, "en-US");
  const error = spyOn(logger, "error").mockImplementation(() => undefined);
  const fetchFixture = mock(async (input: RequestInfo | URL) =>
    String(input).endsWith("/videos")
      ? Response.json(
          { id: "fixture-job", status: "pending" },
          { status: 202, headers: { "x-vibe-fixture-replay": "true" } },
        )
      : Response.json({
          status: "failed",
          error: { message: "Responsible AI policy violation" },
          usage: { cost: 0.1 },
        }),
  );
  const result = await generateVideoWithOpenRouter({
    providerModel: "google/veo-3.1-fast",
    prompt: "Animate the lighthouse",
    fetchImpl: Object.assign(fetchFixture, { preconnect: fetch.preconnect }),
    logger,
    locale: "en-US",
  });

  expect(result).toMatchObject({
    success: false,
    errorType: ErrorResponseTypes.EXTERNAL_SERVICE_ERROR,
  });
  expect(error).toHaveBeenCalledWith(
    "[OpenRouter Video] Job terminal failure",
    expect.objectContaining({
      failureKind: "contentPolicy",
      terminalUsage: { costReported: true, outputUrlCount: 0 },
    }),
  );
});

it("names an external frame the serving model could not download", async () => {
  const logger = createEndpointLogger(false, "en-US");
  const error = spyOn(logger, "error").mockImplementation(() => undefined);
  const frame = "https://images.example.test/frame.png?signed=fixture";
  const fetchFixture = mock(async (input: RequestInfo | URL) =>
    String(input).endsWith("/videos")
      ? Response.json(
          { id: "fixture-job", status: "pending" },
          { headers: { "x-vibe-fixture-replay": "true" } },
        )
      : Response.json({
          status: "failed",
          error: {
            message: `Failed to download the image (HTTP status: 403) from ${frame}`,
          },
        }),
  );
  const result = await generateVideoWithOpenRouter({
    providerModel: "fixture",
    prompt: "fixture",
    frameReferences: [{ url: frame, role: "first" }],
    fetchImpl: Object.assign(fetchFixture, { preconnect: fetch.preconnect }),
    logger,
    locale: "en-US",
  });
  expect(fetchFixture).toHaveBeenCalledTimes(2);
  expect(result).toMatchObject({
    success: false,
    errorType: ErrorResponseTypes.VALIDATION_ERROR,
  });
  if (!result.success) {
    expect(result.message).toContain(
      "The image link on images.example.test does not load (HTTP 403).",
    );
    expect(result.message).toContain("upload the image");
  }
  expect(error).toHaveBeenCalledWith(
    "[OpenRouter Video] Job terminal failure",
    expect.objectContaining({
      failureKind: "reference-download-blocked",
      referenceDownloadStatus: 403,
      submittedMedia: expect.objectContaining({
        remoteImageCount: 1,
        inlineImageCount: 0,
      }),
    }),
  );
  expect(JSON.stringify(error.mock.calls)).not.toContain("signed=fixture");
});
