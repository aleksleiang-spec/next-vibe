"use client";

/**
 * Composer gate: opens the consent dialog when an uncensored model becomes
 * active (model picker, skill variant, deep link, saved favorite) or when a
 * send was held back for missing consent (client check or server refusal).
 * Mounted once by the chat composer.
 */

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import {
  useWidgetLogger,
  useWidgetUser,
} from "next-vibe/unified-ui/_shared/use-widget-context";
import type { JSX } from "react";
import { useEffect, useRef, useState } from "react";

import { sendWallBeacon } from "@/leads/tracking/wall-beacon";

import { type ChatModelId, getChatModelById } from "../../../ai-stream/models";
import { useModelSelectorState } from "../../../chat/model-selector-state";
import { isUncensoredContent } from "../constants";
import { useUncensoredConsent, useUncensoredConsentGate } from "../hooks";
import { UncensoredConsentDialog } from "./consent-dialog";

export function UncensoredConsentGate({
  modelId,
  locale,
  onResend,
  onPickAnother,
}: {
  modelId: ChatModelId | null | undefined;
  locale: CountryLanguage;
  /** Re-send the held-back message (the composer still has it) */
  onResend: () => void;
  /** Open the model picker */
  onPickAnother: () => void;
}): JSX.Element {
  const user = useWidgetUser();
  const logger = useWidgetLogger();
  const consent = useUncensoredConsent(user, logger);
  const gate = useUncensoredConsentGate();
  const [dismissedFor, setDismissedFor] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  // First-run onboarding is up: ask after it, never stack two dialogs.
  const onboardingOpen = useModelSelectorState((s) => s.onboardingOpen);

  const model = getChatModelById(modelId);
  const selectionNeedsConsent =
    !!model &&
    isUncensoredContent(model.content) &&
    consent.consented === false &&
    dismissedFor !== model.id &&
    !onboardingOpen;
  const open =
    (gate.open || selectionNeedsConsent) && consent.consented !== true;

  const prompt = gate.open ? gate.prompt : "select";
  const beaconModel = model?.id ?? gate.modelName ?? "";

  // Opened: one "shown" step per opening, so the funnel can tell a dialog
  // that was never shown from one that was shown and left open.
  const shownRef = useRef(false);
  useEffect(() => {
    if (!open) {
      shownRef.current = false;
      return;
    }
    if (shownRef.current) {
      return;
    }
    shownRef.current = true;
    sendWallBeacon({
      wall: "consent-shown",
      model: beaconModel,
      user,
      locale,
      logger,
      prompt,
    });
  }, [open, beaconModel, user, locale, logger, prompt]);

  const dismiss = (): void => {
    // Closed without agreeing: a consent decline for the admin funnel.
    sendWallBeacon({
      wall: "consent",
      model: beaconModel,
      user,
      locale,
      logger,
      prompt,
    });
    setError(null);
    setDismissedFor(model?.id ?? null);
    gate.close();
  };

  return (
    <UncensoredConsentDialog
      open={open}
      locale={locale}
      modelName={
        gate.open
          ? (gate.modelName ?? model?.name ?? null)
          : (model?.name ?? null)
      }
      isSaving={consent.isSaving}
      error={error}
      onDismiss={dismiss}
      onPickAnother={(): void => {
        dismiss();
        onPickAnother();
      }}
      onAgree={(): void => {
        setError(null);
        const resend = gate.resendOnAgree;
        void (async (): Promise<void> => {
          const result = await consent.agree();
          if (!result.success) {
            setError(result.message);
            return;
          }
          gate.close();
          if (resend) {
            onResend();
          }
        })();
      }}
    />
  );
}
