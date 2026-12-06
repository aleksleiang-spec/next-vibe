import { describe, expect, it } from "bun:test";

import { CLIENT_LOG_FINGERPRINT_IGNORE_KEYS } from "../../logger/error-monitor/client-log/fingerprint-keys";
import {
  isClientOperationalOutcome,
  OperationalOutcome,
} from "../../logger/operational-outcomes";
import {
  classifyMicrophoneUnavailableLog,
  getMicrophoneErrorMessage,
  isMicrophonePromptDismissed,
  PROMPT_DISMISSAL_MIN_DURATION_MS,
} from "./hooks";
import { scopedTranslation as chatScopedTranslation } from "../chat/i18n";

describe("STT logging and client fingerprint ignore keys", () => {
  const denied: Parameters<typeof classifyMicrophoneUnavailableLog>[0] = {
    promptDismissed: false,
    errorName: "NotAllowedError",
    userActivationActive: true,
    diagnostics: {
      permissionState: "denied",
      audioInputCount: 1,
      isSecureContext: true,
      hasMediaDevices: true,
      isEmbeddedDocument: false,
      microphoneAllowedByPolicy: true,
      labelledAudioInputCount: 0,
    },
  };

  it("counts a confirmed browser permission block and distinguishes a dismissed prompt", () => {
    expect(classifyMicrophoneUnavailableLog(denied)).toEqual({
      level: "info",
      message: OperationalOutcome.MICROPHONE_PERMISSION_HANDLED,
    });
    expect(
      isClientOperationalOutcome(OperationalOutcome.MICROPHONE_PERMISSION_HANDLED),
    ).toBe(true);
    expect(
      classifyMicrophoneUnavailableLog({ ...denied, promptDismissed: true }),
    ).toEqual({
      level: "info",
      message: "STT: Microphone prompt dismissed",
    });
  });

  it("keeps ambiguous denials, policy blocks, and microphone failures at warn", () => {
    const warning: ReturnType<typeof classifyMicrophoneUnavailableLog> = {
      level: "warn",
      message: "STT: Microphone stream unavailable",
    };
    for (const diagnostic of [
      { permissionState: "prompt" },
      { microphoneAllowedByPolicy: false },
      { isEmbeddedDocument: true },
      { isSecureContext: false },
      { audioInputCount: 0 },
      { hasMediaDevices: false },
    ] satisfies Partial<typeof denied.diagnostics>[]) {
      expect(
        classifyMicrophoneUnavailableLog({
          ...denied,
          diagnostics: { ...denied.diagnostics, ...diagnostic },
        }),
      ).toEqual(warning);
    }
    expect(
      classifyMicrophoneUnavailableLog({ ...denied, errorName: "NotReadableError" }),
    ).toEqual(warning);
    expect(
      classifyMicrophoneUnavailableLog({ ...denied, userActivationActive: false }),
    ).toEqual(warning);
    // Explicit "Permission denied" while iOS WebKit still reports permissionState "prompt"
    // (prod Uqg4F87qebrkFw9t on iOS DuckDuckGo) is counted as handled permission guidance,
    // whereas generic WebKit "not allowed" strings remain warnings.
    expect(
      classifyMicrophoneUnavailableLog({
        ...denied,
        errorMessage: "Permission denied",
        diagnostics: {
          ...denied.diagnostics,
          permissionState: "prompt",
          microphoneAllowedByPolicy: null,
        },
      }),
    ).toEqual({
      level: "info",
      message: OperationalOutcome.MICROPHONE_PERMISSION_HANDLED,
    });
    expect(
      classifyMicrophoneUnavailableLog({
        ...denied,
        errorMessage:
          "The request is not allowed by the user agent or the platform in the current context.",
        diagnostics: {
          ...denied.diagnostics,
          permissionState: "prompt",
          microphoneAllowedByPolicy: null,
        },
      }),
    ).toEqual(warning);
  });

  it("recognizes Firefox and Safari one-time prompt dismissals and selects retry guidance", () => {
    const promptDiagnostics = {
      ...denied.diagnostics,
      permissionState: "prompt" as const,
      microphoneAllowedByPolicy: null,
    };
    const genericErrorMessage =
      "The request is not allowed by the user agent or the platform in the current context.";

    // Prod samples: iOS Safari (1643 ms) and Firefox Android (2283 ms).
    expect(
      isMicrophonePromptDismissed({
        errorName: "NotAllowedError",
        errorMessage: genericErrorMessage,
        userActivationActive: true,
        durationMs: 1643,
        diagnostics: promptDiagnostics,
      }),
    ).toBe(true);
    expect(
      isMicrophonePromptDismissed({
        errorName: "NotAllowedError",
        errorMessage: genericErrorMessage,
        userActivationActive: true,
        durationMs: 2283,
        diagnostics: promptDiagnostics,
      }),
    ).toBe(true);

    // Chrome explicit dismissal string stays recognized regardless of duration.
    expect(
      isMicrophonePromptDismissed({
        errorName: "NotAllowedError",
        errorMessage: "Permission dismissed",
        userActivationActive: true,
        durationMs: 20,
        diagnostics: promptDiagnostics,
      }),
    ).toBe(true);

    // Instant rejection without a prompt, policy block, embedded context, or
    // missing user activation must NOT be treated as a user dismissal.
    expect(
      isMicrophonePromptDismissed({
        errorName: "NotAllowedError",
        errorMessage: genericErrorMessage,
        userActivationActive: true,
        durationMs: PROMPT_DISMISSAL_MIN_DURATION_MS - 1,
        diagnostics: promptDiagnostics,
      }),
    ).toBe(false);
    expect(
      isMicrophonePromptDismissed({
        errorName: "NotAllowedError",
        errorMessage: genericErrorMessage,
        userActivationActive: false,
        durationMs: 2000,
        diagnostics: promptDiagnostics,
      }),
    ).toBe(false);
    expect(
      isMicrophonePromptDismissed({
        errorName: "NotAllowedError",
        errorMessage: genericErrorMessage,
        userActivationActive: true,
        durationMs: 2000,
        diagnostics: { ...promptDiagnostics, microphoneAllowedByPolicy: false },
      }),
    ).toBe(false);
    expect(
      isMicrophonePromptDismissed({
        errorName: "NotAllowedError",
        errorMessage: genericErrorMessage,
        userActivationActive: true,
        durationMs: 2000,
        diagnostics: { ...promptDiagnostics, audioInputCount: 0 },
      }),
    ).toBe(false);

    // UX: a dismissed prompt tells the user to tap the mic again and choose Allow.
    const { t } = chatScopedTranslation.scopedT("en-US");
    expect(
      getMicrophoneErrorMessage("NotAllowedError", t, {
        errorMessage: genericErrorMessage,
        permissionState: "prompt",
        promptDismissed: true,
      }),
    ).toBe(t("hooks.stt.permission-dismissed"));
    expect(
      getMicrophoneErrorMessage("NotAllowedError", t, {
        errorMessage: genericErrorMessage,
        permissionState: "prompt",
        promptDismissed: false,
      }),
    ).not.toBe(t("hooks.stt.permission-dismissed"));
  });

  it("ignores per-occurrence request ids and mic prompt durations in client fingerprints", () => {
    expect(CLIENT_LOG_FINGERPRINT_IGNORE_KEYS.has("firstRequestId")).toBe(true);
    expect(CLIENT_LOG_FINGERPRINT_IGNORE_KEYS.has("requestDurationMs")).toBe(
      true,
    );
  });
});
