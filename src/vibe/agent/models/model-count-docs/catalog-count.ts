/**
 * Model count for copy that lives outside the running app (README, docs,
 * directory listings). The site itself counts per request with
 * {@link getAvailableChatModelCount}; static copy uses the same rule against
 * the production provider set.
 */

import type { AgentEnvAvailability } from "../../env-availability";
import { getAvailableChatModelCount } from "../all-models";

/**
 * Providers configured on production. Claude Code (local CLI) and the
 * unbottled system connection (self-hosted instances) are not part of the
 * public catalog.
 */
export const PRODUCTION_CATALOG_AVAILABILITY: AgentEnvAvailability = {
  openRouter: true,
  claudeCode: false,
  voice: true,
  braveSearch: true,
  mojeekSearch: true,
  yepSearch: true,
  kagiSearch: true,
  anySearch: true,
  uncensoredAI: true,
  freedomGPT: true,
  gabAI: true,
  veniceAI: true,
  nanoGPT: true,
  openUncensored: true,
  refuseless: true,
  scrappey: true,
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

/** Chat models a public user can pick on unbottled.ai (the site's "N models"). */
export function getCatalogChatModelCount(): number {
  return getAvailableChatModelCount(false, PRODUCTION_CATALOG_AVAILABILITY);
}
