import { expect, spyOn, test } from "bun:test";
import * as providers from "next-vibe/agent/env-availability";
import { MediaHistoryRepository } from "next-vibe/agent/media-studio/history/repository";
import { isUncensoredContent } from "next-vibe/agent/models/uncensored-consent/constants";
import {
  videoGenModelDefinitions,
  VideoGenModelId,
} from "next-vibe/agent/video-generation/models";
import { success } from "next-vibe/core/route/response.schema";
import { AuthRepository } from "next-vibe/identity/auth/repository";
import type { JWTPublicPayloadType } from "next-vibe/identity/auth/types";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { listMediaFacts } from "@/_pages/models/_shared/model-media-facts";
import { listUserMediaModels } from "@/v1/shared/media-models";

import {
  CommercialUseOverview,
  type CommercialUseRow,
} from "./commercial-use-overview";
import { CreateAnswerSection } from "./create-answer";
import { CREATE_KINDS } from "./create-kinds";
import { studioData, studioHubModels } from "./studio-data";

const availability: providers.AgentEnvAvailability = {
  openRouter: true,
  claudeCode: false,
  voice: true,
  braveSearch: false,
  mojeekSearch: false,
  yepSearch: false,
  kagiSearch: false,
  anySearch: false,
  uncensoredAI: true,
  freedomGPT: false,
  gabAI: false,
  veniceAI: true,
  nanoGPT: true,
  scrappey: false,
  openAiImages: true,
  openAiStt: true,
  replicate: true,
  falAi: true,
  modelsLab: true,
  edenAiStt: true,
  deepgram: true,
  openAiTts: true,
  edenAiTts: true,
  elevenlabs: true,
  unbottledSystem: false,
  unbottledForce: false,
};

const videosWithoutPublicDetail = [
  VideoGenModelId.HAILUO_3,
  VideoGenModelId.HAILUO_3_MAX,
  VideoGenModelId.FLUX_3_VIDEO,
];

function modelLinks(html: string): string[] {
  return [...html.matchAll(/href="([^"]+\/models\/[^"]+)"/g)]
    .map((match) => match[1] ?? "")
    .toSorted();
}

test("studio hub and each tool link once per model to canonical public details", async () => {
  const locale = "de-DE";
  const user: JWTPublicPayloadType = {
    isPublic: true,
    leadId: "00000000-0000-4000-8000-000000000000",
    roles: [UserPermissionRole.PUBLIC],
  };
  const eligible = listUserMediaModels(user, availability);
  const details = listMediaFacts(availability);
  const availabilitySpy = spyOn(
    providers,
    "getEnvAvailability",
  ).mockResolvedValue(availability);
  const auth = spyOn(AuthRepository, "getAuthMinimalUser").mockResolvedValue(
    user,
  );
  const history = spyOn(MediaHistoryRepository, "list").mockResolvedValue(
    success({
      items: [],
      nextCursor: null,
      paginationInfo: { totalCount: 0, pageCount: 0 },
    }),
  );
  try {
    const { summaries, commercialUse } = await studioHubModels(user, locale);
    expect(summaries.map((summary) => summary.kind)).toEqual([...CREATE_KINDS]);
    const allRows: CommercialUseRow[] = [];
    for (const { kind, count, cheapest } of summaries) {
      const eligibleIds = new Set(
        eligible
          .filter(
            (entry) =>
              entry.modality ===
              (kind === "transcribe" ? "transcription" : kind),
          )
          .map((entry) => entry.id),
      );
      const { models, commercialUse: rows } = await studioData(locale, kind);
      expect(models.length).toBeGreaterThan(0);
      expect(new Set(models.map((model) => model.id))).toEqual(eligibleIds);
      expect(models).toHaveLength(eligibleIds.size);
      expect(count).toBe(eligibleIds.size);
      expect(cheapest).toEqual(
        models.find(
          (model) =>
            !model.requiresImage && !isUncensoredContent(model.content),
        ) ?? models[0],
      );

      const modelPaths = models.flatMap(({ id, detailPath }) => {
        const facts = details.find(({ modelId }) => modelId === id);
        const path = facts ? `/models/${facts.slug}` : null;
        expect(detailPath).toBe(path);
        return path ? [`/${locale}${path}`] : [];
      });
      expect(modelPaths.length).toBeGreaterThan(0);
      const rowLinks = rows.flatMap(({ id, href }) => {
        const facts = details.find(({ modelId }) => modelId === id);
        expect(href).toBe(facts ? `/${locale}/models/${facts.slug}` : null);
        return href ? [href] : [];
      });
      const usage = renderToStaticMarkup(
        createElement(CommercialUseOverview, { locale, rows }),
      );
      expect(modelLinks(usage)).toEqual(rowLinks.toSorted());
      const answer = renderToStaticMarkup(
        createElement(CreateAnswerSection, { locale, kind, models }),
      );
      expect(modelLinks(answer)).toEqual(
        kind === "image" || kind === "video" ? modelPaths.toSorted() : [],
      );

      if (kind === "video") {
        for (const id of videosWithoutPublicDetail) {
          expect(
            models.find((model) => model.id === id)?.detailPath,
          ).toBeNull();
          expect(rows.find((row) => row.id === id)?.href).toBeNull();
          const name = videoGenModelDefinitions[id].name;
          expect(answer).toContain(`>${name}</span>`);
          expect(usage).toContain(`>${name}</span>`);
        }
      }
      allRows.push(...rows);
    }

    expect(commercialUse).toEqual([
      ...new Map(allRows.map((row) => [row.id, row])).values(),
    ]);
    const hubUsage = renderToStaticMarkup(
      createElement(CommercialUseOverview, {
        locale,
        rows: commercialUse,
        showKind: true,
      }),
    );
    expect(modelLinks(hubUsage)).toEqual(
      commercialUse.flatMap(({ href }) => (href ? [href] : [])).toSorted(),
    );
    for (const id of videosWithoutPublicDetail) {
      expect(hubUsage).toContain(`>${videoGenModelDefinitions[id].name} · `);
    }
  } finally {
    history.mockRestore();
    auth.mockRestore();
    availabilitySpy.mockRestore();
  }
});

// /create/video and /story/blog/ai-video-generators-compared answer "Is there an
// uncensored AI video generator?" by naming exactly these models (nudity and
// sensual scenes, explicit sex acts softened). Adding or removing an uncensored
// video model makes that copy false: rewrite both answers, then update this test.
test("the uncensored video models are the ones the video answer copy names", () => {
  const uncensored = Object.values(videoGenModelDefinitions)
    .filter((model) => isUncensoredContent(model.content))
    .map((model) => model.name);
  expect(uncensored).toEqual([
    "Seedance 2.5 Uncensored",
    "Seedance 2.5 Flash Uncensored",
  ]);
});
