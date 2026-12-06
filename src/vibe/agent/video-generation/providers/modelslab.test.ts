import { afterEach, beforeEach, describe, expect, spyOn, test } from "bun:test";
import sharp from "sharp";
import { z } from "zod";

import { defaultLocale } from "../../../core/i18n/core/config";
import { createEndpointLogger } from "../../../logger/server";
import { FIXTURE_REPLAY_HEADER } from "../../ai-stream/testing/fetch-cache";
import { agentEnv } from "../../env";
import { ApiProvider } from "../../models/models";
import { videoGenModelDefinitions } from "../models";
import {
  buildModelsLabVideoRequest,
  generateVideoWithModelsLab,
  MODELSLAB_VIDEO_MODELS,
} from "./modelslab";

const V7 = "https://modelslab.com/api/v7/video-fusion";
const IMAGE = "https://example.com/frame.jpg";
const VIDEO = "https://cdn.modelslab.example/v.mp4";

describe("buildModelsLabVideoRequest", () => {
  test("every ModelsLab video route in models.ts has a v7 spec", () => {
    // A providerModel without a spec falls back to the legacy v6 route, which
    // ignores unknown model_ids and caps clips at 25 frames (~1.56 s).
    const missing: string[] = [];
    for (const def of Object.values(videoGenModelDefinitions)) {
      for (const provider of def.providers) {
        if (
          provider.apiProvider === ApiProvider.MODELSLAB &&
          !MODELSLAB_VIDEO_MODELS[provider.providerModel]
        ) {
          missing.push(provider.providerModel);
        }
      }
    }
    expect(missing).toEqual([]);
  });

  test("Kling V2.5 Turbo T2V sends seconds + aspect ratio on v7 text-to-video", () => {
    const request = buildModelsLabVideoRequest({
      providerModel: "kling-v2-5-turbo-t2v",
      prompt: "a cat",
      durationSeconds: 5,
      aspectRatio: "9:16",
    });
    expect(request).toEqual({
      ok: true,
      endpoint: `${V7}/text-to-video`,
      body: {
        model_id: "kling-v2-5-turbo-t2v",
        prompt: "a cat",
        duration: "5",
        aspect_ratio: "9:16",
      },
    });
  });

  test("Kling V2.5 Turbo I2V uses ModelsLab's model_id casing and init_image", () => {
    const request = buildModelsLabVideoRequest({
      providerModel: "kling-v2-5-turbo-i2v",
      prompt: "wave",
      durationSeconds: 10,
      aspectRatio: "9:16",
      initImage: IMAGE,
    });
    expect(request).toEqual({
      ok: true,
      endpoint: `${V7}/image-to-video`,
      body: {
        model_id: "Kling-V2-5-Turbo-i2v",
        prompt: "wave",
        duration: "10",
        init_image: IMAGE,
      },
    });
  });

  test("LTX 2.3 Pro I2V maps resolution labels and defaults to the billed FHD tier", () => {
    const fhd = buildModelsLabVideoRequest({
      providerModel: "ltx-2-3-pro-i2v",
      prompt: "p",
      durationSeconds: 6,
      initImage: IMAGE,
    });
    expect(fhd.ok && fhd.body).toEqual({
      model_id: "ltx-2-3-pro-i2v",
      prompt: "p",
      duration: "6",
      init_image: IMAGE,
      resolution: "1920x1080",
    });
    const fourK = buildModelsLabVideoRequest({
      providerModel: "ltx-2-3-pro-i2v",
      prompt: "p",
      durationSeconds: 8,
      resolution: "4K",
      initImage: IMAGE,
    });
    expect(fourK.ok && fourK.body.resolution).toBe("3840x2160");
    expect(fourK.ok && fourK.body.duration).toBe("8");
  });

  test("never sends num_frames for hosted models", () => {
    for (const providerModel of Object.keys(MODELSLAB_VIDEO_MODELS)) {
      const request = buildModelsLabVideoRequest({
        providerModel,
        prompt: "p",
        durationSeconds: 6,
        initImage: IMAGE,
      });
      if (request.ok) {
        expect(request.endpoint.startsWith(V7)).toBe(true);
        expect(request.body.num_frames).toBeUndefined();
        expect(request.body.duration).toBe("6");
      }
    }
  });

  test("v7 refuses an unstaged data URI (prod 11-27: init_image(s) must be a valid URL)", () => {
    expect(
      buildModelsLabVideoRequest({
        providerModel: "ltx-2-3-pro-i2v",
        prompt: "p",
        durationSeconds: 6,
        initImage: "data:image/png;base64,AAAA",
      }),
    ).toEqual({ ok: false, reason: "imageNotStaged" });
  });

  test("Sora without a requested ratio still sends the 16:9 size (prod 11-27)", () => {
    const sora = buildModelsLabVideoRequest({
      providerModel: "sora-2-pro-t2v",
      prompt: "p",
      durationSeconds: 4,
    });
    expect(sora.ok && sora.body.aspect_ratio).toBe("1280x720");
  });

  test("Sora gets a WxH size, Grok its own model_id", () => {
    const sora = buildModelsLabVideoRequest({
      providerModel: "sora-2",
      prompt: "p",
      durationSeconds: 4,
      aspectRatio: "16:9",
    });
    expect(sora.ok && sora.body.aspect_ratio).toBe("1280x720");
    const grok = buildModelsLabVideoRequest({
      providerModel: "grok-t2v",
      prompt: "p",
      durationSeconds: 6,
      resolution: "720p",
    });
    expect(grok.ok && grok.body.model_id).toBe("grok-imagine-video-t2v");
    expect(grok.ok && grok.body.resolution).toBe("720P");
  });

  test("image-to-video without an image fails before submitting", () => {
    expect(
      buildModelsLabVideoRequest({
        providerModel: "ltx-2-3-pro-i2v",
        prompt: "p",
        durationSeconds: 6,
      }),
    ).toEqual({ ok: false, reason: "imageRequired" });
  });

  test("video-editing models are refused (no init_video support)", () => {
    expect(
      buildModelsLabVideoRequest({
        providerModel: "lipsync-2",
        prompt: "p",
        durationSeconds: 5,
      }),
    ).toEqual({ ok: false, reason: "unsupportedInput" });
  });

  test("unknown open models keep the legacy v6 frame-based route", () => {
    const request = buildModelsLabVideoRequest({
      providerModel: "wan2.2",
      prompt: "p",
      durationSeconds: 3,
    });
    expect(request.ok && request.endpoint).toBe(
      "https://modelslab.com/api/v6/video/text2video_ultra",
    );
    expect(request.ok && request.body.num_frames).toBe(24);
  });
});

describe("generateVideoWithModelsLab init_image rejections", () => {
  const rejection = "The init_image is invalid. Make sure the image is a JPG or PNG.";
  // No network: the HEAD probe and the submit both answer from here.
  const fetchImpl: typeof globalThis.fetch = Object.assign(
    async (...[, init]: [RequestInfo | URL, RequestInit?]): Promise<Response> =>
      init?.method === "HEAD"
        ? new Response(null, { status: 200 })
        : Response.json({ status: "error", message: rejection }),
    { preconnect: (): void => undefined },
  );

  async function run(providerModel: string): Promise<string | undefined> {
    const result = await generateVideoWithModelsLab({
      providerModel,
      prompt: "waves",
      durationSeconds: 5,
      logger: createEndpointLogger(false, defaultLocale),
      locale: defaultLocale,
      inputImageUrl: IMAGE,
      fetchImpl,
    });
    return result.success ? undefined : result.message;
  }

  test("an image-to-video model shows the provider's reason (prod 11-26 grok-i2v / kling i2v)", async () => {
    const message = await run("kling-v2-5-turbo-i2v");
    expect(message).toContain(rejection);
    expect(message).not.toContain("does not support image-to-video");
  });

  test("a text-to-video model still gets the drop-the-model hint", async () => {
    expect(await run("kling-v2-5-turbo-t2v")).toContain(
      "does not support image-to-video",
    );
  });
});

function fetchFrom(
  handler: (url: string, init?: RequestInit) => Response,
  calls: string[],
): typeof globalThis.fetch {
  return Object.assign(
    async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
      const url = String(input);
      calls.push(url);
      return handler(url, init);
    },
    { preconnect: (): void => undefined },
  );
}

describe("generateVideoWithModelsLab staging and submit failures", () => {
  let originalKey: typeof agentEnv.MODELSLAB_API_KEY;
  beforeEach(() => {
    originalKey = agentEnv.MODELSLAB_API_KEY;
    agentEnv.MODELSLAB_API_KEY = "local-provider-fixture";
  });
  afterEach(() => {
    agentEnv.MODELSLAB_API_KEY = originalKey;
  });

  test("an inline image is staged through base64_to_url before the v7 submit", async () => {
    const calls: string[] = [];
    let submitted: Record<string, string> | undefined;
    const fetchImpl = fetchFrom((url, init) => {
      if (url === VIDEO) {
        return new Response(new Uint8Array([0, 1, 2]));
      }
      if (url.endsWith("/v6/base64_to_url")) {
        return Response.json({
          status: "success",
          output: ["https://pub.modelslab.example/temp/a.png"],
        });
      }
      submitted = JSON.parse(String(init?.body)) as Record<string, string>;
      return Response.json({
        status: "success",
        output: [VIDEO],
      });
    }, calls);
    const result = await generateVideoWithModelsLab({
      providerModel: "ltx-2-3-pro-i2v",
      prompt: "waves",
      durationSeconds: 6,
      logger: createEndpointLogger(false, defaultLocale),
      locale: defaultLocale,
      inputImageUrl: "data:image/png;base64,AAAA",
      fetchImpl,
    });
    expect(result.success).toBe(true);
    expect(calls[0]).toBe("https://modelslab.com/api/v6/base64_to_url");
    expect(submitted?.init_image).toBe(
      "https://pub.modelslab.example/temp/a.png",
    );
    expect(submitted?.base64).toBeUndefined();
  });

  test("stages a generated WebP frame as PNG before the paid submit", async () => {
    const webp = await sharp({
      create: { width: 4, height: 3, channels: 4, background: "#1358" },
    })
      .webp()
      .toBuffer();
    const calls: string[] = [];
    let uploadedFrame = "";
    const fetchImpl = fetchFrom((url, init) => {
      if (url === VIDEO) {
        return new Response(new Uint8Array([0, 1, 2]));
      }
      if (url.endsWith("/v6/base64_to_url")) {
        uploadedFrame = z
          .object({ base64_string: z.string() })
          .parse(JSON.parse(String(init?.body))).base64_string;
        return uploadedFrame.startsWith("data:image/png;base64,")
          ? Response.json({
              status: "success",
              output: ["https://pub.modelslab.example/temp/a.png"],
            })
          : Response.json({ status: "error", message: "Unsupported format" });
      }
      return Response.json({
        status: "success",
        output: [VIDEO],
      });
    }, calls);
    const result = await generateVideoWithModelsLab({
      providerModel: "wan2.6-i2v",
      prompt: "waves",
      durationSeconds: 5,
      logger: createEndpointLogger(false, defaultLocale),
      locale: defaultLocale,
      inputImageUrl: `data:image/webp;base64,${webp.toString("base64")}`,
      fetchImpl,
    });
    expect(result.success).toBe(true);
    expect(calls).toEqual([
      "https://modelslab.com/api/v6/base64_to_url",
      `${V7}/image-to-video`,
      VIDEO,
    ]);
    expect(
      await sharp(
        Buffer.from(uploadedFrame.split(",")[1] ?? "", "base64"),
      ).metadata(),
    ).toMatchObject({ format: "png", width: 4, height: 3, hasAlpha: true });
  });

  test.each(["processing", "success"])(
    "waits for nonempty video bytes when the job reports %s",
    async (status) => {
      const calls: string[] = [];
      const fetchUrl = `${V7}/fetch/195387777`;
      const bytes = new Uint8Array([0, 1, 2]);
      let downloads = 0;
      const replayHeaders = { [FIXTURE_REPLAY_HEADER]: "true" };
      const fetchImpl = fetchFrom((url, init) => {
        if (url === IMAGE || (url === VIDEO && init?.method === "HEAD")) {
          return new Response(null, { headers: replayHeaders });
        }
        if (url === VIDEO) {
          downloads++;
          return new Response(downloads === 1 ? null : bytes);
        }
        if (url === fetchUrl) {
          return Response.json(
            { status, output: status === "success" ? [VIDEO] : [] },
            { headers: replayHeaders },
          );
        }
        return Response.json(
          {
            id: 195387777,
            status: "processing",
            eta: 3,
            fetch_result: fetchUrl,
            future_links: [VIDEO],
          },
          { headers: replayHeaders },
        );
      }, calls);

      const result = await generateVideoWithModelsLab({
        providerModel: "wan2.6-i2v-flash",
        prompt: "waves",
        durationSeconds: 10,
        logger: createEndpointLogger(false, defaultLocale),
        locale: defaultLocale,
        inputImageUrl: IMAGE,
        fetchImpl,
      });

      expect(result.success && result.data).toEqual({
        videoUrl: VIDEO,
        videoBuffer: Buffer.from(bytes),
        providerJobId: "195387777",
      });
      expect(downloads).toBe(2);
      expect(
        calls.filter((url) => url === `${V7}/image-to-video`),
      ).toHaveLength(1);
    },
  );

  test("retains the empty delivery and terminal poll evidence without logging the supplier message", async () => {
    const calls: string[] = [];
    const fetchUrl = `${V7}/fetch/195387777`;
    const reason = "The supplier failed for this fixture.";
    const logger = createEndpointLogger(false, defaultLocale);
    const logged = spyOn(logger, "error").mockImplementation(() => undefined);
    const fetchImpl = fetchFrom((url) => {
      if (url === VIDEO) {
        return new Response(null);
      }
      if (url === fetchUrl) {
        return Response.json({ id: 195387777, status: "failed", message: reason });
      }
      return Response.json(
        {
          id: 195387777,
          status: "success",
          output: [VIDEO],
          fetch_result: fetchUrl,
        },
        { headers: { [FIXTURE_REPLAY_HEADER]: "true" } },
      );
    }, calls);
    try {
      const result = await generateVideoWithModelsLab({
        providerModel: "kling-v2-5-turbo-t2v",
        prompt: "waves",
        durationSeconds: 5,
        logger,
        locale: defaultLocale,
        fetchImpl,
      });

      expect(result.success ? null : result.message).toContain(reason);
      expect(calls).toEqual([`${V7}/text-to-video`, VIDEO, fetchUrl]);
      expect(logged).toHaveBeenCalledWith(
        "[ModelsLab Video] Job terminal failure",
        expect.objectContaining({
          providerJobId: "195387777",
          providerStatus: "failed",
          pollHttpStatus: 200,
          pollAttempts: 1,
          hasProviderMessage: true,
          outputUrlCount: 0,
          proxyUrlCount: 0,
          futureUrlCount: 0,
          downloadEvidence: { attempts: 1, status: 200, failure: "empty" },
        }),
      );
      expect(JSON.stringify(logged.mock.calls)).not.toContain(reason);
    } finally {
      logged.mockRestore();
    }
  });

  test("a failed staging upload stops before the paid submit", async () => {
    const calls: string[] = [];
    const fetchImpl = fetchFrom(
      () => Response.json({ status: "error", message: "bad" }, { status: 400 }),
      calls,
    );
    const result = await generateVideoWithModelsLab({
      providerModel: "ltx-2-3-pro-i2v",
      prompt: "waves",
      durationSeconds: 6,
      logger: createEndpointLogger(false, defaultLocale),
      locale: defaultLocale,
      inputImageUrl: "data:image/png;base64,AAAA",
      fetchImpl,
    });
    expect(result.success).toBe(false);
    expect(calls).toEqual(["https://modelslab.com/api/v6/base64_to_url"]);
  });

  test("a discontinued model reads as retired, not as a raw JSON body", async () => {
    const fetchImpl = fetchFrom(
      () =>
        Response.json(
          {
            status: "error",
            code: "provider_error",
            message:
              "The model 'kling-v2-1-master' has been discontinued and is no longer available.",
          },
          { status: 404 },
        ),
      [],
    );
    const result = await generateVideoWithModelsLab({
      providerModel: "kling-v2-1-master-t2v",
      prompt: "waves",
      durationSeconds: 5,
      logger: createEndpointLogger(false, defaultLocale),
      locale: defaultLocale,
      fetchImpl,
    });
    expect(result.success).toBe(false);
    expect(result.success ? "" : result.message).toContain(
      "kling-v2-1-master-t2v",
    );
    expect(result.success ? "" : result.message).not.toContain("{");
  });
});

describe("generateVideoWithModelsLab init_image redirect probe", () => {
  test("never follows a redirect from a user link to a non-http target", async () => {
    const calls: string[] = [];
    const methods: (string | undefined)[] = [];
    const redirects: (RequestRedirect | undefined)[] = [];
    let submitted: Record<string, string> | undefined;
    const fetchImpl = fetchFrom((url, init) => {
      methods.push(init?.method);
      redirects.push(init?.redirect);
      if (url === IMAGE) {
        return new Response(null, {
          status: 302,
          headers: { location: "file:///etc/passwd" },
        });
      }
      if (url === VIDEO) {
        return new Response(new Uint8Array([0, 1, 2]));
      }
      submitted = JSON.parse(String(init?.body)) as Record<string, string>;
      return Response.json({ status: "success", output: [VIDEO] });
    }, calls);
    await generateVideoWithModelsLab({
      providerModel: "kling-v2-5-turbo-i2v",
      prompt: "waves",
      durationSeconds: 5,
      logger: createEndpointLogger(false, defaultLocale),
      locale: defaultLocale,
      inputImageUrl: IMAGE,
      fetchImpl,
    });
    expect(calls[0]).toBe(IMAGE);
    expect(methods[0]).toBe("HEAD");
    // Hops are walked (and re-checked) by us, never auto-followed by fetch.
    expect(redirects[0]).toBe("manual");
    expect(calls.some((url) => url.startsWith("file:"))).toBe(false);
    expect(submitted?.init_image).toBe(IMAGE);
  });

  test("stops polling immediately when aborted without logging a provider error", async () => {
    const calls: string[] = [];
    const fetchUrl = `${V7}/fetch/195899133`;
    const controller = new AbortController();
    const logger = createEndpointLogger(false, defaultLocale);
    const logged = spyOn(logger, "error").mockImplementation(() => undefined);
    const fetchImpl = fetchFrom((url) => {
      if (url === fetchUrl) {
        controller.abort();
        return Response.json(
          { id: 195899133, status: "processing" },
          { headers: { [FIXTURE_REPLAY_HEADER]: "true" } },
        );
      }
      return Response.json(
        {
          id: 195899133,
          status: "processing",
          fetch_result: fetchUrl,
          future_links: [VIDEO],
          eta: 5,
        },
        { headers: { [FIXTURE_REPLAY_HEADER]: "true" } },
      );
    }, calls);
    try {
      const result = await generateVideoWithModelsLab({
        providerModel: "Hailuo-2.3-i2v",
        prompt: "waves",
        durationSeconds: 6,
        signal: controller.signal,
        logger,
        locale: defaultLocale,
        inputImageUrl: IMAGE,
        fetchImpl,
      });

      expect(result.success).toBe(false);
      expect(calls.filter((url) => url === fetchUrl)).toHaveLength(1);
      expect(logged).not.toHaveBeenCalled();
    } finally {
      logged.mockRestore();
    }
  });

  test("skips downloading an empty content-length=0 future_links placeholder", async () => {
    const calls: string[] = [];
    const methods: (string | undefined)[] = [];
    const fetchUrl = `${V7}/fetch/195899134`;
    let pollCount = 0;
    const fetchImpl = fetchFrom((url, init) => {
      methods.push(init?.method);
      if (url === VIDEO && init?.method === "HEAD") {
        return new Response(null, {
          status: 200,
          headers: { "content-length": "0" },
        });
      }
      if (url === VIDEO) {
        return new Response(new Uint8Array([0, 1, 2, 3]), { status: 200 });
      }
      if (url === fetchUrl) {
        pollCount++;
        if (pollCount < 3) {
          return Response.json(
            { id: 195899134, status: "processing" },
            { headers: { [FIXTURE_REPLAY_HEADER]: "true" } },
          );
        }
        return Response.json({
          id: 195899134,
          status: "success",
          output: [VIDEO],
        });
      }
      return Response.json(
        {
          id: 195899134,
          status: "processing",
          fetch_result: fetchUrl,
          future_links: [VIDEO],
          eta: 5,
        },
        { headers: { [FIXTURE_REPLAY_HEADER]: "true" } },
      );
    }, calls);

    const result = await generateVideoWithModelsLab({
      providerModel: "kling-v2-5-turbo-t2v",
      prompt: "waves",
      durationSeconds: 5,
      logger: createEndpointLogger(false, defaultLocale),
      locale: defaultLocale,
      fetchImpl,
    });

    expect(result.success).toBe(true);
    const videoGets = calls.filter(
      (url, index) => url === VIDEO && methods[index] !== "HEAD",
    );
    expect(videoGets).toHaveLength(1);
  });

  test("returns a typed policy refusal on content-policy terminal poll without logging an error", async () => {
    const calls: string[] = [];
    const fetchUrl = `${V7}/fetch/195899135`;
    const reason = "Input rejected by content policy moderation.";
    const logger = createEndpointLogger(false, defaultLocale);
    const logged = spyOn(logger, "error").mockImplementation(() => undefined);
    const fetchImpl = fetchFrom((url) => {
      if (url === fetchUrl) {
        return Response.json({ id: 195899135, status: "failed", message: reason });
      }
      return Response.json(
        {
          id: 195899135,
          status: "processing",
          fetch_result: fetchUrl,
          eta: 60,
        },
        { headers: { [FIXTURE_REPLAY_HEADER]: "true" } },
      );
    }, calls);
    try {
      const result = await generateVideoWithModelsLab({
        providerModel: "kling-v2-5-turbo-t2v",
        prompt: "waves",
        durationSeconds: 5,
        logger,
        locale: defaultLocale,
        fetchImpl,
      });

      expect(result).toEqual({
        success: true,
        data: {
          policyRefused: true,
          stage: "poll",
          providerJobId: "195899135",
          httpStatus: 200,
        },
      });
      expect(logged).not.toHaveBeenCalled();
    } finally {
      logged.mockRestore();
    }
  });
});
