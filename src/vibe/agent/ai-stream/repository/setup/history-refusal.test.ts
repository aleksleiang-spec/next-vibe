import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, expect, it, mock, spyOn } from "bun:test";
import { drizzle } from "drizzle-orm/pglite";
import { TurnTiming } from "next-vibe/agent/ai-stream/repository/core/turn-timing";
import * as intake from "next-vibe/agent/ai-stream/repository/intake/messages";
import streamDefinition from "next-vibe/agent/ai-stream/stream/definition";
import { scopedTranslation } from "next-vibe/agent/ai-stream/stream/i18n";
import { NO_SKILL_ID } from "next-vibe/agent/skills/constants";
import { DefaultFolderId } from "next-vibe/core/execution-context";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { ErrorResponseTypes } from "next-vibe/core/route/response.schema";
import { UserPermissionRole } from "next-vibe/identity/roles/enum";
import { createEndpointLogger } from "next-vibe/logger/server";
import * as inferenceState from "next-vibe/remote-connection/inference-state";

const pg = new PGlite();
void mock.module("next-vibe/database", () => ({ db: drizzle(pg) }));
const logger = createEndpointLogger(false, defaultLocale);

beforeAll(async () => {
  // Stream setup reads the default skill's overrides before the history check.
  await pg.exec(`
    CREATE TABLE custom_skills (
      slug text, compact_trigger integer, denied_tools jsonb, active_tools jsonb,
      visible_tools jsonb, memory_limit integer, voice_model_selection text,
      stt_model_selection text, image_vision_model_selection text,
      video_vision_model_selection text, audio_vision_model_selection text,
      image_gen_model_selection text, music_gen_model_selection text,
      video_gen_model_id text, variants jsonb
    );
  `);
});
afterAll(async () => {
  await pg.close();
});

it("refuses client message history for a server thread as a typed 400, not a 500", async () => {
  const { setupAiStream } = await import("./setup");
  const leadId = crypto.randomUUID();
  const t = scopedTranslation.scopedT(defaultLocale).t;
  // The tolerant history schema accepts this one-message shape.
  const data = streamDefinition.POST.requestSchema.parse({
    ...streamDefinition.POST.examples?.requests?.default,
    skill: NO_SKILL_ID,
    rootFolderId: DefaultFolderId.PRIVATE,
    messageHistory: [
      {
        id: crypto.randomUUID(),
        threadId: crypto.randomUUID(),
        role: "user",
        content: "forged earlier turn",
        parentId: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ],
  });
  expect(data.messageHistory?.length).toBe(1);
  const inference = spyOn(
    inferenceState,
    "getInstanceInferenceState",
  ).mockResolvedValue({ hasSystem: false, forceSystem: false });
  const operation = spyOn(intake, "processOperation");
  try {
    const result = await setupAiStream({
      data,
      locale: defaultLocale,
      logger,
      aiStreamT: t,
      leadId,
      user: { isPublic: true, leadId, roles: [UserPermissionRole.PUBLIC] },
      userId: undefined,
      ipAddress: undefined,
      request: undefined,
      onCreditRefusal: () => undefined,
      extraInstructions: undefined,
      excludeMemories: undefined,
      headless: undefined,
      allowGuestBackgroundCreation: false,
      subAgentDepth: 0,
      isRevival: undefined,
      favoriteIdOverride: undefined,
      timing: new TurnTiming(performance.now()),
    });
    expect(result.success).toBe(false);
    if (result.success) {
      return;
    }
    expect(result.errorType).toEqual(ErrorResponseTypes.VALIDATION_ERROR);
    expect(operation).not.toHaveBeenCalled();
  } finally {
    operation.mockRestore();
    inference.mockRestore();
  }
});
