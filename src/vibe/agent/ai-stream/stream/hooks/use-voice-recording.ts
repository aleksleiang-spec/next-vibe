/**
 * Voice Recording Hook
 * Handles voice recording state, STT, and submission logic
 * Used by both ChatInput and MessageEditor
 */

import { platform } from "next-vibe/core/env-client";
import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import type { EndpointLogger } from "next-vibe/logger/types";
import { useCallback, useLayoutEffect, useMemo, useRef } from "react";

import {
  type SttErrorDetails,
  useEdenAISpeech,
} from "../../../speech-to-text/hooks";

/** Recording submit mode - determines what happens after recording stops */
type RecordingSubmitMode = "toInput" | "directSubmit" | "transcribeAndSubmit";

interface UseVoiceRecordingOptions {
  /** The surface renders the credit recovery actions next to the saved recording. */
  offersCreditRecovery?: boolean;
  /** Current input value */
  currentValue: string;
  /** Callback to update input value */
  onValueChange: (value: string) => void;
  /** Callback to submit with text content */
  onSubmitText?: (text: string) => void | Promise<void>;
  /** Callback to submit with audio file */
  onSubmitAudio?: (file: File) => void | Promise<void>;
  /** User */
  user: JwtPayloadType;
  /** Logger instance */
  logger: EndpointLogger;
  /** User locale */
  locale: CountryLanguage;
}

export interface UseVoiceRecordingReturn {
  /** Whether currently recording */
  isRecording: boolean;
  /** Whether recording is paused */
  isPaused: boolean;
  /** Whether STT is processing */
  isProcessing: boolean;
  /** Current error message */
  error: string | null;
  creditRecovery: "guest" | "member" | undefined;
  /** Media stream for waveform visualization */
  stream: MediaStream | null;
  /** Start recording */
  startRecording: () => Promise<void>;
  /** Stop and transcribe to input */
  transcribeToInput: () => void;
  /** Stop and submit audio directly */
  submitAudioDirectly: () => Promise<void>;
  /**
   * Smart submit: if no existing input → submit audio directly;
   * if existing input → transcribe and append to input, then submit combined text.
   */
  submitVoice: () => Promise<void>;
  /** Cancel recording without saving */
  cancelRecording: () => void;
  /** Toggle pause/resume */
  togglePause: () => void;
  /** Clear error */
  clearError: () => void;
  /** Whether there's existing input (affects UI) */
  hasExistingInput: boolean;
  /** Whether a saved audio file is available to retry transcription */
  hasSavedAudio: boolean;
  /** Retry the last failed transcription */
  retryTranscription: () => Promise<void>;
  /** Download the saved audio file from the last failed attempt */
  downloadSavedAudio: () => void;
}

/**
 * Hook for voice recording functionality
 * Encapsulates all voice recording state and handlers
 */
export function useVoiceRecording({
  offersCreditRecovery = false,
  currentValue,
  onValueChange,
  onSubmitText,
  onSubmitAudio,
  user,
  logger,
  locale,
}: UseVoiceRecordingOptions): UseVoiceRecordingReturn {
  // Track which voice mode was used when starting recording
  const voiceModeRef = useRef<RecordingSubmitMode>("toInput");

  // Stable ref for currentValue - avoids onTranscript depending on it
  const currentValueRef = useRef(currentValue);
  useLayoutEffect(() => {
    currentValueRef.current = currentValue;
  }, [currentValue]);

  // Stable callbacks for useEdenAISpeech - must not be inline arrows
  const onTranscript = useCallback(
    (text: string) => {
      const mode = voiceModeRef.current;
      if (mode === "directSubmit" && onSubmitText) {
        void onSubmitText(text);
      } else if (mode === "transcribeAndSubmit" && onSubmitText) {
        // Append transcribed text to existing input, then submit combined
        const cur = currentValueRef.current;
        const combined = cur ? `${cur}\n${text}` : text;
        onValueChange(combined);
        void onSubmitText(combined);
      } else {
        const cur = currentValueRef.current;
        const newValue = cur ? `${cur}\n${text}` : text;
        onValueChange(newValue);
      }
    },
    [onValueChange, onSubmitText],
  );

  const onError = useCallback(
    (err: string, details?: SttErrorDetails) => {
      // Genuine STT and microphone failures are already logged with full
      // diagnostics inside useEdenAISpeech; skip double-logging them here so
      // one failure produces a single error_logs row. Unlogged user-facing
      // notices (such as "recording too short") still log once here.
      if (details?.alreadyLogged) {
        return;
      }
      logger.warn("Voice input error", {
        error: err,
        errorName: details?.errorName ?? null,
        permissionState: details?.permissionState ?? null,
        audioInputCount: details?.audioInputCount ?? null,
        isSecureContext: details?.isSecureContext ?? null,
        promptDismissed: details?.promptDismissed ?? null,
        requestDurationMs: details?.requestDurationMs ?? null,
      });
    },
    [logger],
  );

  // STT hook
  const {
    isRecording,
    isPaused,
    isProcessing,
    stopRecording,
    stopRecordingAndGetBlob,
    cancelRecording: cancelSTT,
    togglePause,
    error,
    creditRecovery,
    stream,
    clearError,
    startRecording: startSTT,
    hasSavedAudio,
    retryTranscription,
    downloadSavedAudio,
  } = useEdenAISpeech({
    onTranscript,
    onError,
    offersCreditRecovery: offersCreditRecovery && platform.isBrowser,
    locale,
    user,
    logger,
  });

  // Start recording
  const startRecording = useCallback(async (): Promise<void> => {
    if (error) {
      clearError();
    }
    voiceModeRef.current = "toInput";
    await startSTT();
  }, [error, clearError, startSTT]);

  // Stop recording and transcribe to input
  const transcribeToInput = useCallback((): void => {
    voiceModeRef.current = "toInput";
    stopRecording();
  }, [stopRecording]);

  // Stop recording and submit audio directly
  const submitAudioDirectly = useCallback(async (): Promise<void> => {
    if (!onSubmitAudio) {
      logger.warn("submitAudioDirectly called but no onSubmitAudio handler");
      return;
    }

    logger.debug("Direct submit: Getting audio blob");
    const result = await stopRecordingAndGetBlob();

    if (!result) {
      logger.error("Direct submit: Failed to get audio file");
      return;
    }
    if (result.status === "too-short") {
      return;
    }

    const audioFile = result.file;
    logger.debug("Direct submit: Sending audio", {
      fileSize: audioFile.size,
      fileType: audioFile.type,
    });

    await onSubmitAudio(audioFile);
  }, [stopRecordingAndGetBlob, onSubmitAudio, logger]);

  /**
   * Smart submit triggered by the main send button during STT mode.
   * - No existing input: submit raw audio directly (voice-to-voice)
   * - Existing input: transcribe and append to existing text, then submit combined
   */
  const submitVoice = useCallback(async (): Promise<void> => {
    const hasExisting = currentValueRef.current.trim().length > 0;
    if (hasExisting) {
      // Transcribe and merge with existing input, then submit
      voiceModeRef.current = "transcribeAndSubmit";
      stopRecording();
    } else {
      // No existing input - submit raw audio directly
      await submitAudioDirectly();
    }
  }, [stopRecording, submitAudioDirectly]);

  // Cancel recording
  const cancelRecording = useCallback((): void => {
    cancelSTT();
  }, [cancelSTT]);

  const hasExistingInput = currentValue.trim().length > 0;

  return useMemo(
    () => ({
      isRecording,
      isPaused,
      isProcessing,
      error,
      creditRecovery,
      stream,
      startRecording,
      transcribeToInput,
      submitAudioDirectly,
      submitVoice,
      cancelRecording,
      togglePause,
      clearError,
      hasExistingInput,
      hasSavedAudio,
      retryTranscription,
      downloadSavedAudio,
    }),
    [
      isRecording,
      isPaused,
      isProcessing,
      error,
      creditRecovery,
      stream,
      startRecording,
      transcribeToInput,
      submitAudioDirectly,
      submitVoice,
      cancelRecording,
      togglePause,
      clearError,
      hasExistingInput,
      hasSavedAudio,
      retryTranscription,
      downloadSavedAudio,
    ],
  );
}
