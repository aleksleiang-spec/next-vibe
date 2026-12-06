"use client";

/**
 * My voices outside their own widget: the speech studio picker, the TTS
 * tool widget and chat read-aloud read the same cached GET.
 */

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";
import { apiClient } from "next-vibe/unified-ui/hooks/store";
import { useApiQuery } from "next-vibe/unified-ui/hooks/use-api-query";

import { estimateReadAloudCredits, type TtsModelId } from "../models";
import { estimateClonedReadAloudCredits } from "./clone-models";
import type { CustomVoiceItem } from "./definition";
import voicesEndpoints from "./definition";

const VOICES_STALE_MS = 60 * 1000;

export interface UseMyVoicesReturn {
  /** Usable voices (blocked ones left out), newest first. */
  voices: CustomVoiceItem[];
  /** Credits per 1,000 characters; undefined until loaded. */
  creditsPer1000Characters: number | undefined;
  /** Current consent text confirmed; undefined until loaded. */
  consentAccepted: boolean | undefined;
  /** False for guests: voice cloning needs an account. */
  available: boolean;
}

export function useMyVoices(
  user: JwtPayloadType,
  logger: EndpointLogger,
): UseMyVoicesReturn {
  const available = !user.isPublic;
  const query = useApiQuery({
    endpoint: voicesEndpoints.GET,
    logger,
    user,
    options: {
      enabled: available,
      staleTime: VOICES_STALE_MS,
      refetchOnWindowFocus: false,
    },
  });
  const data = available ? query.data : undefined;
  return {
    voices: data?.voices.filter((voice) => !voice.blocked) ?? [],
    creditsPer1000Characters: data?.creditsPer1000Characters,
    consentAccepted: data?.consent.accepted,
    available,
  };
}

/** The voice chosen for reading chat replies, if the account has one. */
export async function fetchReadAloudVoiceId(
  user: JwtPayloadType,
  logger: EndpointLogger,
  locale: CountryLanguage,
): Promise<string | undefined> {
  if (user.isPublic) {
    return undefined;
  }
  const result = await apiClient.fetch(
    voicesEndpoints.GET,
    logger,
    user,
    undefined,
    undefined,
    locale,
    { staleTime: VOICES_STALE_MS },
  );
  return result.success
    ? (result.data.readAloudVoiceId ?? undefined)
    : undefined;
}

/**
 * Price hint for a read-aloud button: the account's cloned read-aloud voice
 * when it has one (that is what useTTSAudio sends), else `voiceId`.
 */
export function useReadAloudEstimate(
  text: string,
  voiceId: TtsModelId,
  user: JwtPayloadType,
  logger: EndpointLogger,
): number {
  const { voices } = useMyVoices(user, logger);
  return voices.some((voice) => voice.readAloud)
    ? estimateClonedReadAloudCredits(text)
    : estimateReadAloudCredits(text, voiceId);
}
