import { describe, expect, it, mock } from "bun:test";
import { defaultLocale } from "next-vibe/core/i18n/core/config";
import { success } from "next-vibe/core/route/response.schema";
import { createEndpointLogger } from "next-vibe/logger/server";

import { scopedTranslation } from "./i18n";

const logger = createEndpointLogger(false, defaultLocale);
const { t } = scopedTranslation.scopedT(defaultLocale);

const linkedPairs: Array<[string, string]> = [];
let onLinkHook: ((leadId1: string, leadId2: string) => void) | undefined;

mock.module("next-vibe/identity/lead/repository", () => ({
  LeadsRepository: {
    findLeadPairsByIp: async () => [
      { leadId1: "lead-1", leadId2: "lead-2" },
      { leadId1: "lead-3", leadId2: "lead-4" },
      { leadId1: "lead-5", leadId2: "lead-6" },
    ],
    linkLeadToLead: async (leadId1: string, leadId2: string) => {
      linkedPairs.push([leadId1, leadId2]);
      onLinkHook?.(leadId1, leadId2);
      return success({ linked: true });
    },
  },
}));

describe("IpMatchLinkingRepository", () => {
  it("yields timer turns between link iterations and stops on abortSignal", async () => {
    const { IpMatchLinkingRepository } = await import("./repository");
    const controller = new AbortController();
    linkedPairs.length = 0;

    let timerTicksDuringRun = 0;
    onLinkHook = (leadId1) => {
      if (leadId1 === "lead-1") {
        setTimeout(() => {
          timerTicksDuringRun++;
        }, 0);
      }
      if (leadId1 === "lead-3") {
        controller.abort();
      }
    };

    const result = await IpMatchLinkingRepository.run(
      { windowDays: 30, dryRun: false },
      logger,
      t,
      defaultLocale,
      controller.signal,
    );

    expect(result.success).toBe(true);
    expect(linkedPairs).toEqual([
      ["lead-1", "lead-2"],
      ["lead-3", "lead-4"],
    ]);
    expect(timerTicksDuringRun).toBe(1);
    if (result.success) {
      expect(result.data.pairsFound).toBe(3);
      expect(result.data.pairsLinked).toBe(2);
    }
  });
});
