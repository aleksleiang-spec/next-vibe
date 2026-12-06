/**
 * Speech-to-Text Hooks
 * React hooks for STT functionality
 */

"use client";

import type { CountryLanguage } from "next-vibe/core/i18n/core/config";
import { ErrorResponseTypes } from "next-vibe/core/route/response.schema";
import { parseError } from "next-vibe/core/utils/parse-error";
import type { JwtPayloadType } from "next-vibe/identity/auth/types";
import { OperationalOutcome } from "next-vibe/logger/operational-outcomes";
import type { EndpointLogger } from "next-vibe/logger/types";
import { downloadBinaryFile } from "next-vibe/ui/lib/download";
import {
  getMicrophoneDiagnostics,
  getUserAgent,
  requestMicrophoneStream,
} from "next-vibe/ui/lib/media";
import { apiClient } from "next-vibe/unified-ui/hooks/store";
import { useEndpoint } from "next-vibe/unified-ui/hooks/use-endpoint";
import { useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";

import {
  type ChatT,
  scopedTranslation as chatScopedTranslation,
} from "../chat/i18n";
import chatSettingsDefinition from "../chat/settings/definition";
import speechToTextDefinitions from "./definition";
import { type DirectRecordingResult, finishDirectRecording } from "./recording";

/** Machine-readable context for a user-visible STT failure (for logging). */
export interface SttErrorDetails {
  /** getUserMedia rejection name (NotAllowedError, NotFoundError, ...) */
  errorName: string | null;
  permissionState?: string | null;
  audioInputCount?: number | null;
  isSecureContext?: boolean;
  promptDismissed?: boolean;
  requestDurationMs?: number;
  /** True when the STT hook already logged this failure so callers do not double-log. */
  alreadyLogged?: boolean;
}

/**
 * Minimum time `getUserMedia` stays pending before a `NotAllowedError` with
 * `permissionState === "prompt"` is treated as a human dismissing a one-time
 * prompt (Firefox and Safari do not include "dismissed" in `error.message` and
 * leave `permissions.query({ name: "microphone" })` at `"prompt"`). Instant
 * rejections stay warnings so OS/policy failures remain visible.
 */
export const PROMPT_DISMISSAL_MIN_DURATION_MS = 250;

/**
 * True when the user closed or declined a one-time browser microphone prompt.
 * Chrome reports `"dismissed"` in `errorMessage`; Firefox and Safari return a
 * generic `NotAllowedError` after waiting for user input while leaving
 * `permissionState === "prompt"`.
 */
export function isMicrophonePromptDismissed({
  errorName,
  errorMessage,
  userActivationActive,
  durationMs,
  diagnostics,
}: {
  errorName: string;
  errorMessage: string | null;
  userActivationActive: boolean | null;
  durationMs: number;
  diagnostics: Awaited<ReturnType<typeof getMicrophoneDiagnostics>>;
}): boolean {
  if (
    errorName !== "NotAllowedError" &&
    errorName !== "PermissionDeniedError"
  ) {
    return false;
  }
  if (/dismissed/i.test(errorMessage ?? "")) {
    return true;
  }
  return (
    diagnostics.permissionState === "prompt" &&
    userActivationActive === true &&
    diagnostics.isSecureContext &&
    diagnostics.hasMediaDevices &&
    !diagnostics.isEmbeddedDocument &&
    diagnostics.microphoneAllowedByPolicy !== false &&
    (diagnostics.audioInputCount ?? 0) > 0 &&
    durationMs >= PROMPT_DISMISSAL_MIN_DURATION_MS
  );
}

/**
 * The UI provides retry guidance for prompt dismissal and for a confirmed
 * browser permission block on a working microphone surface.
 */
export function classifyMicrophoneUnavailableLog({
  promptDismissed,
  errorName,
  errorMessage,
  userActivationActive,
  diagnostics,
}: {
  promptDismissed: boolean;
  errorName: string;
  errorMessage?: string | null;
  userActivationActive: boolean | null;
  diagnostics: Awaited<ReturnType<typeof getMicrophoneDiagnostics>>;
}): {
  level: "info" | "warn";
  message: string;
} {
  if (promptDismissed) {
    return {
      level: "info",
      message: "STT: Microphone prompt dismissed",
    };
  }
  // iOS WKWebView browsers (e.g. DuckDuckGo iOS, prod Uqg4F87qebrkFw9t) report
  // permissionState: "prompt" even when OS-level microphone access is off and
  // immediately reject getUserMedia with NotAllowedError("Permission denied")
  // while the UI displays platform settings guidance.
  const explicitPermissionDenied =
    diagnostics.permissionState === "denied" ||
    (diagnostics.permissionState === "prompt" &&
      /^\s*permission denied\.?\s*$/i.test(errorMessage ?? ""));
  if (
    (errorName === "NotAllowedError" ||
      errorName === "PermissionDeniedError") &&
    userActivationActive === true &&
    explicitPermissionDenied &&
    diagnostics.isSecureContext &&
    diagnostics.hasMediaDevices &&
    !diagnostics.isEmbeddedDocument &&
    diagnostics.microphoneAllowedByPolicy !== false &&
    (diagnostics.audioInputCount ?? 0) > 0
  ) {
    return {
      level: "info",
      message: OperationalOutcome.MICROPHONE_PERMISSION_HANDLED,
    };
  }
  return {
    level: "warn",
    message: "STT: Microphone stream unavailable",
  };
}

interface UseEdenAISpeechOptions {
  language?: string;
  offersCreditRecovery?: boolean;
  onTranscript?: (text: string) => void;
  onError?: (error: string, details?: SttErrorDetails) => void;
  locale: CountryLanguage;
  user: JwtPayloadType;
  logger: EndpointLogger;
}

interface UseEdenAISpeechReturn {
  isRecording: boolean;
  isPaused: boolean;
  isProcessing: boolean;
  startRecording: () => Promise<void>;
  stopRecording: () => void;
  /** Stop recording and validate the raw audio without transcribing. */
  stopRecordingAndGetBlob: () => Promise<DirectRecordingResult | null>;
  /** Cancel recording and discard all audio data */
  cancelRecording: () => void;
  pauseRecording: () => void;
  resumeRecording: () => void;
  toggleRecording: () => Promise<void>;
  togglePause: () => void;
  error: string | null;
  creditRecovery: "guest" | "member" | undefined;
  transcript: string | null;
  stream: MediaStream | null;
  clearError: () => void;
  /** Whether there is a saved audio file available to retry */
  hasSavedAudio: boolean;
  /** Retry transcription using the saved audio file from the last failed attempt */
  retryTranscription: () => Promise<void>;
  /** Download the saved audio file from the last failed attempt */
  downloadSavedAudio: () => void;
}

/**
 * Detect device platform from userAgent for device-specific microphone hints
 */
function getDevicePlatform():
  | "ios"
  | "android"
  | "mac"
  | "windows"
  | "generic" {
  if (typeof navigator === "undefined") {
    return "generic";
  }
  const ua = getUserAgent();
  // iOS check must come before Mac check (iPad reports as Macintosh with touch)
  if (
    /iPhone|iPad|iPod/.test(ua) ||
    (/Macintosh/.test(ua) && "ontouchend" in document)
  ) {
    return "ios";
  }
  if (/Android/.test(ua)) {
    return "android";
  }
  if (/Macintosh|Mac OS X/.test(ua)) {
    return "mac";
  }
  if (/Windows/.test(ua)) {
    return "windows";
  }
  return "generic";
}

/**
 * Map getUserMedia errors to device-specific, actionable i18n messages
 */
export function getMicrophoneErrorMessage(
  name: string,
  t: ChatT,
  context: {
    errorMessage?: string | null;
    permissionState?: string | null;
    promptDismissed?: boolean;
  },
): string {
  switch (name) {
    case "NotAllowedError":
    case "PermissionDeniedError": {
      // User closed or declined a one-time prompt without blocking the site.
      // Nothing is permanently blocked; tapping the mic again re-prompts.
      if (
        context.promptDismissed ||
        /dismissed/i.test(context.errorMessage ?? "")
      ) {
        return t("hooks.stt.permission-dismissed");
      }
      const platform = getDevicePlatform();
      // Desktop with the SITE permission denied: the fix is the site
      // settings next to the address bar, not the OS privacy settings.
      if (
        platform !== "ios" &&
        platform !== "android" &&
        context.permissionState === "denied"
      ) {
        return t("hooks.stt.permission-denied-site");
      }
      const permissionKeys = {
        ios: "hooks.stt.permission-denied-ios",
        android: "hooks.stt.permission-denied-android",
        mac: "hooks.stt.permission-denied-mac",
        windows: "hooks.stt.permission-denied-windows",
        generic: "hooks.stt.permission-denied",
      } as const;
      return t(permissionKeys[platform]);
    }
    case "NotFoundError":
    case "DevicesNotFoundError":
      return t("hooks.stt.no-microphone");
    case "NotReadableError":
    case "TrackStartError":
    case "AbortError":
      return t("hooks.stt.microphone-in-use");
    case "TypeError":
    case "NotSupportedError":
      return t("hooks.stt.not-supported");
    default:
      return t("hooks.stt.failed-to-start");
  }
}

// Silence detection thresholds (module-level constants, stable across renders)
const SILENCE_THRESHOLD_RMS = 0.015; // RMS below this = silence
const SILENCE_DURATION_MS = 1500; // silence duration needed to consider sealing
const CHUNK_SEAL_THRESHOLD_MS = 3 * 60 * 1000; // only seal at silence when chunk is ≥3min
const MAX_CHUNK_MS = 4 * 60 * 1000; // force-seal at 4 minutes regardless

export function useEdenAISpeech({
  onTranscript,
  onError,
  offersCreditRecovery = false,
  locale,
  language,
  user,
  logger,
}: UseEdenAISpeechOptions): UseEdenAISpeechReturn {
  const { t } = useMemo(() => chatScopedTranslation.scopedT(locale), [locale]);
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | { needsCredits: string } | null>(
    null,
  );
  const [transcript, setTranscript] = useState<string | null>(null);
  const [hasSavedAudio, setHasSavedAudio] = useState(false);
  // Mirrors streamRef for render consumers (refs must not be read during render)
  const [activeStream, setActiveStream] = useState<MediaStream | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  // Raw MediaRecorder blobs for the current in-progress chunk
  const audioChunksRef = useRef<Blob[]>([]);
  // Completed silence-sealed chunks ready for submission
  const sealedChunksRef = useRef<File[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  // AnalyserNode for silence detection
  const analyserRef = useRef<AnalyserNode | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const silenceRafRef = useRef<number | null>(null);
  const silenceStartRef = useRef<number | null>(null);
  // True while the user is actively recording (false once stopRecording is called).
  // Used by onstop to distinguish mid-recording chunk cycles from the final stop.
  const activeRecordingRef = useRef<boolean>(false);
  // Saved chunks retained on failure so the user can retry without re-recording
  const savedAudioFilesRef = useRef<File[] | null>(null);

  // Use endpoint for type-safe API calls
  // Use a ref so processRecording doesn't need endpoint in its dep array
  const endpointRef = useRef<ReturnType<
    typeof useEndpoint<typeof speechToTextDefinitions>
  > | null>(null);
  const endpoint = useEndpoint(
    speechToTextDefinitions,
    {
      read: {
        queryOptions: {
          enabled: false, // Manual control
        },
      },
    },
    logger,
    user,
  );

  useLayoutEffect(() => {
    endpointRef.current = endpoint;
  }, [endpoint]);

  // Cleanup function
  const cleanup = useCallback((): void => {
    // Stop silence detection
    if (silenceRafRef.current !== null) {
      cancelAnimationFrame(silenceRafRef.current);
      silenceRafRef.current = null;
    }
    analyserRef.current?.disconnect();
    analyserRef.current = null;
    void audioContextRef.current?.close();
    audioContextRef.current = null;
    silenceStartRef.current = null;

    // Signal final stop so onstop doesn't cycle to a new recorder
    activeRecordingRef.current = false;

    // Stop media recorder if active
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== "inactive"
    ) {
      mediaRecorderRef.current.stop();
    }
    mediaRecorderRef.current = null;

    // Stop all media stream tracks
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track): void => track.stop());
      streamRef.current = null;
      setActiveStream(null);
    }

    // Clear audio chunks
    audioChunksRef.current = [];
    sealedChunksRef.current = [];
  }, []);

  /**
   * Submit audio chunks for transcription.
   * Shared by processRecording (fresh recording) and retryTranscription (saved files).
   */
  const submitAudioFiles = useCallback(
    async (audioFiles: File[]): Promise<void> => {
      const currentEndpoint = endpointRef.current;
      if (!currentEndpoint?.create) {
        const errorMsg = t("hooks.stt.endpoint-not-available");
        logger.error("STT: Endpoint not available", errorMsg);
        setError(errorMsg);
        onError?.(errorMsg, { errorName: null, alreadyLogged: true });
        setIsProcessing(false);
        return;
      }

      if (audioFiles.every((f) => f.size === 0)) {
        logger.error("STT: No valid audio files to submit");
        setError(t("hooks.stt.transcription-failed"));
        onError?.(t("hooks.stt.transcription-failed"), {
          errorName: null,
          alreadyLogged: true,
        });
        setIsProcessing(false);
        return;
      }

      logger.debug("STT: Submitting to endpoint", {
        chunkCount: audioFiles.length,
        totalSize: audioFiles.reduce((s, f) => s + f.size, 0),
      });

      // Set form values
      currentEndpoint.create.form.setValue("fileUpload", { files: audioFiles });
      const settings = apiClient.getEndpointData(
        chatSettingsDefinition.GET,
        logger,
      );
      currentEndpoint.create.form.setValue(
        "language",
        language ?? (settings?.success ? settings.data.sttLanguage : undefined),
      );

      // Submit form with callbacks
      await currentEndpoint.create.submitForm({
        onSuccess: ({ responseData }) => {
          logger.debug("STT: Response received", {
            responseData: JSON.stringify(responseData),
            hasResponse: !!responseData.response,
            keys: Object.keys(responseData),
          });

          if (responseData.response?.success) {
            const transcribedText = responseData.response.text;
            logger.debug("STT: Transcription received successfully", {
              textLength: transcribedText.length,
            });

            // Success: discard saved audio
            savedAudioFilesRef.current = null;
            setHasSavedAudio(false);
            setTranscript(transcribedText);
            onTranscript?.(transcribedText);
            setIsProcessing(false);
            cleanup();
          } else {
            const errorMessage = t("hooks.stt.transcription-failed");
            logger.error("STT: Transcription failed", errorMessage);
            // Keep savedAudioFileRef so user can retry
            setError(errorMessage);
            onError?.(errorMessage, { errorName: null, alreadyLogged: true });
            setIsProcessing(false);
          }
        },
        onError: ({ error: apiError }) => {
          // Server already interpolated its placeholders, so the message is
          // display-ready - no client-side substitution left to do.
          const errorMessage =
            apiError.message || t("hooks.stt.transcription-failed");
          const canRecoverCredits =
            offersCreditRecovery &&
            savedAudioFilesRef.current === audioFiles &&
            apiError.errorType?.errorKey ===
              ErrorResponseTypes.PAYMENT_REQUIRED.errorKey &&
            apiError.errorType.errorCode ===
              ErrorResponseTypes.PAYMENT_REQUIRED.errorCode;
          const isServerFailure = (apiError.errorType?.errorCode ?? 500) >= 500;
          const details = {
            errorType: apiError.errorType,
            errorMessage: apiError.message,
            chunkCount: audioFiles.length,
            refusalDetail: {
              audioBytes: audioFiles.reduce((sum, file) => sum + file.size, 0),
              mimeType: audioFiles[0]?.type ?? null,
              retryAvailable: savedAudioFilesRef.current !== null,
            },
          };
          if (canRecoverCredits) {
            logger.info(OperationalOutcome.STT_CREDIT_REFUSAL_HANDLED, details);
          } else {
            (isServerFailure ? logger.error : logger.warn).bind(logger)(
              "STT: API returned error",
              details,
            );
          }
          setError(
            canRecoverCredits ? { needsCredits: errorMessage } : errorMessage,
          );
          onError?.(errorMessage, { errorName: null, alreadyLogged: true });
          setIsProcessing(false);
        },
      });
    },
    [logger, t, onTranscript, onError, cleanup, language, offersCreditRecovery],
  );

  /**
   * Seal the current in-progress audioChunksRef into a File and push to sealedChunksRef.
   * Called on silence boundary and on stop.
   */
  const sealCurrentChunk = useCallback((): void => {
    if (audioChunksRef.current.length === 0) {
      return;
    }
    const mimeType = mediaRecorderRef.current?.mimeType || "audio/webm";
    const blob = new Blob(audioChunksRef.current, { type: mimeType });
    // Discard chunks too small to contain real audio (just container headers)
    if (blob.size < 5000) {
      audioChunksRef.current = [];
      return;
    }
    const ext = mimeType.includes("ogg")
      ? "ogg"
      : mimeType.includes("mp4") || mimeType.includes("mpeg")
        ? "mp4"
        : "webm";
    const idx = sealedChunksRef.current.length;
    sealedChunksRef.current.push(
      new File([blob], `chunk-${idx}.${ext}`, { type: mimeType }),
    );
    audioChunksRef.current = [];
    logger.debug("STT: Chunk sealed", { idx, size: blob.size });
  }, [logger]);

  const processRecording = useCallback(async (): Promise<void> => {
    logger.debug("STT: Processing recording");

    try {
      setIsProcessing(true);
      setError(null);

      // Capture the recorder output before sealing discards small blobs.
      const recorderChunkCount = audioChunksRef.current.length;
      const recorderMimeType = mediaRecorderRef.current?.mimeType ?? null;
      const recorderBytes = audioChunksRef.current.reduce(
        (sum, chunk) => sum + chunk.size,
        0,
      );
      // Seal any remaining audio as the final chunk
      sealCurrentChunk();

      const allChunks = sealedChunksRef.current;
      // The completed files survive cleanup. Release the microphone and
      // analyser before uploading, including when transcription fails.
      cleanup();

      if (allChunks.every((f) => f.size < 500)) {
        logger.warn("STT: Recording too short - discarded", {
          operation: "processRecording",
          chunkCount: allChunks.length,
          totalBytes: allChunks.reduce((sum, f) => sum + f.size, 0),
          mimeType: allChunks[0]?.type ?? recorderMimeType,
          refusalDetail: { recorderChunkCount, recorderBytes },
        });
        const errorMsg = t("hooks.stt.audio-too-short");
        setError(errorMsg);
        onError?.(errorMsg, { errorName: null, alreadyLogged: true });
        setIsProcessing(false);
        return;
      }

      logger.debug("STT: Submitting chunks", {
        chunkCount: allChunks.length,
        totalSize: allChunks.reduce((s, f) => s + f.size, 0),
      });

      // Save chunks so user can retry on failure
      savedAudioFilesRef.current = allChunks;
      setHasSavedAudio(true);

      await submitAudioFiles(allChunks);
    } catch (err) {
      const errorMsg =
        err instanceof Error
          ? err.message
          : t("hooks.stt.transcription-failed");
      logger.error("STT: Exception during transcription", parseError(err));
      setError(errorMsg);
      onError?.(errorMsg, { errorName: null, alreadyLogged: true });
      setIsProcessing(false);
      cleanup();
    }
  }, [logger, t, onError, cleanup, submitAudioFiles, sealCurrentChunk]);

  /** Retry transcription using the saved chunks from the last failed attempt */
  const retryTranscription = useCallback(async (): Promise<void> => {
    const audioFiles = savedAudioFilesRef.current;
    if (!audioFiles?.length) {
      logger.warn("STT: retryTranscription called but no saved audio");
      return;
    }
    logger.debug("STT: Retrying transcription", {
      chunkCount: audioFiles.length,
      totalSize: audioFiles.reduce((s, f) => s + f.size, 0),
    });
    setIsProcessing(true);
    setError(null);
    await submitAudioFiles(audioFiles);
  }, [logger, submitAudioFiles]);

  /** Download all saved chunks concatenated as a single file */
  const downloadSavedAudio = useCallback(async (): Promise<void> => {
    const audioFiles = savedAudioFilesRef.current;
    if (!audioFiles?.length) {
      logger.warn("STT: downloadSavedAudio called but no saved audio");
      return;
    }
    const mimeType = audioFiles[0].type || "audio/webm";
    const ext = mimeType.includes("ogg")
      ? "ogg"
      : mimeType.includes("mp4") || mimeType.includes("mpeg")
        ? "mp4"
        : mimeType.includes("wav")
          ? "wav"
          : "webm";
    const blob = new Blob(audioFiles, { type: mimeType });
    const filename = `recording-${Date.now()}.${ext}`;
    const arrayBuf = await blob.arrayBuffer();
    downloadBinaryFile(filename, new Uint8Array(arrayBuf), mimeType);
    logger.debug("STT: Audio downloaded", {
      fileName: filename,
      chunks: audioFiles.length,
      size: blob.size,
    });
  }, [logger]);

  const startRecording = useCallback(async (): Promise<void> => {
    try {
      // Clear any previous errors and chunk state
      setError(null);
      sealedChunksRef.current = [];
      audioChunksRef.current = [];
      silenceStartRef.current = null;

      // getUserMedia must be the FIRST await in the tap handler: the
      // permission prompt is gated on the transient user activation of the
      // tap, and every await before it (permission query, device list) spends
      // part of it. No pre-check is needed to avoid a futile prompt: with the
      // permission already granted the browser rejects NotFoundError directly.
      logger.debug("STT: Requesting microphone access");
      const microphoneRequestedAt = Date.now();
      const micResult = await requestMicrophoneStream();
      const stream = micResult.stream;
      if (!stream) {
        const durationMs = Date.now() - microphoneRequestedAt;
        // Map the REAL rejection (permission denied / no device / mic busy /
        // insecure context) to its own message - this used to always say
        // "No microphone found".
        const errorName = micResult.errorName ?? "UnknownError";
        const diagnostics = await getMicrophoneDiagnostics();
        const promptDismissed = isMicrophonePromptDismissed({
          errorName,
          errorMessage: micResult.errorMessage,
          userActivationActive: micResult.userActivationActive,
          durationMs,
          diagnostics,
        });
        const micLog = classifyMicrophoneUnavailableLog({
          promptDismissed,
          errorName,
          errorMessage: micResult.errorMessage,
          userActivationActive: micResult.userActivationActive,
          diagnostics,
        });
        const errorMsg = getMicrophoneErrorMessage(errorName, t, {
          errorMessage: micResult.errorMessage,
          permissionState: diagnostics.permissionState,
          promptDismissed,
        });
        setError(errorMsg);
        onError?.(errorMsg, {
          errorName,
          permissionState: diagnostics.permissionState,
          audioInputCount: diagnostics.audioInputCount,
          isSecureContext: diagnostics.isSecureContext,
          promptDismissed,
          requestDurationMs: durationMs,
          alreadyLogged: true,
        });
        const logFn = (
          micLog.level === "info" ? logger.info : logger.warn
        ).bind(logger);
        logFn(micLog.message, {
          operation: "startRecording",
          errorName,
          errorMessage: micResult.errorMessage,
          userActivationActive: micResult.userActivationActive,
          permissionState: diagnostics.permissionState,
          audioInputCount: diagnostics.audioInputCount,
          isSecureContext: diagnostics.isSecureContext,
          hasMediaDevices: diagnostics.hasMediaDevices,
          isEmbeddedDocument: diagnostics.isEmbeddedDocument,
          microphoneDetail: {
            policyAllowsMicrophone: diagnostics.microphoneAllowedByPolicy,
            labelledAudioInputCount: diagnostics.labelledAudioInputCount,
            guidanceShownFor: getDevicePlatform(),
          },
          promptDismissed,
          durationMs,
        });
        return;
      }
      streamRef.current = stream;
      setActiveStream(stream);

      // Set up AnalyserNode for RMS-based silence detection
      const audioContext = new AudioContext();
      audioContextRef.current = audioContext;
      // iOS Safari creates the context "suspended" when it isn't built
      // synchronously inside the tap handler (we awaited getUserMedia above).
      // A suspended analyser reads pure silence (RMS 0), which would make VAD
      // cut the recording into tiny chunks forever.
      if (audioContext.state === "suspended") {
        await audioContext.resume().catch((err: Error): void => {
          logger.warn("STT: AudioContext resume failed", {
            error: err.message,
          });
        });
      }
      const vadAvailable = audioContext.state === "running";
      if (!vadAvailable) {
        logger.warn("STT: AudioContext not running - silence detection off", {
          state: audioContext.state,
        });
      }
      const source = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 2048;
      source.connect(analyser);
      analyserRef.current = analyser;

      logger.debug("STT: Creating MediaRecorder");
      // Format priority: audio/ogg;codecs=opus (universally accepted by STT providers,
      // supported by Firefox natively, Chrome/Edge via fallback chain).
      // audio/mp4 for Safari which doesn't support ogg.
      const preferredMime = ((): string => {
        const candidates = [
          "audio/ogg;codecs=opus",
          "audio/mp4",
          "audio/webm;codecs=opus",
          "audio/webm",
        ];
        return candidates.find((m) => MediaRecorder.isTypeSupported(m)) ?? "";
      })();
      logger.debug("STT: Recorder format", {
        preferredMime,
        userAgent: getUserAgent(),
      });
      const chunkStartTime = { value: Date.now() };

      // startChunkRecorder: creates a fresh MediaRecorder on the existing stream.
      // Each stop() produces one complete, self-contained file (proper container header).
      const startChunkRecorder = (): void => {
        const rec = preferredMime
          ? new MediaRecorder(stream, { mimeType: preferredMime })
          : new MediaRecorder(stream);
        mediaRecorderRef.current = rec;
        audioChunksRef.current = [];

        rec.ondataavailable = (event): void => {
          if (event.data.size > 0) {
            audioChunksRef.current.push(event.data);
          }
        };

        rec.addEventListener("error", (event): void => {
          logger.error("STT: MediaRecorder error", {
            operation: "startChunkRecorder",
            eventType: event.type,
            mimeType: rec.mimeType,
            recorderState: rec.state,
          });
        });

        rec.onstop = (): void => {
          // Only seal if this stop was a mid-recording chunk cycle (not the final stop).
          // The final stop is detected via activeRecordingRef being false.
          if (activeRecordingRef.current) {
            sealCurrentChunk();
            chunkStartTime.value = Date.now();
            silenceStartRef.current = null;
            startChunkRecorder();
          } else {
            logger.debug("STT: Final recording stopped, processing...");
            void processRecording();
          }
        };

        rec.start();
      };

      activeRecordingRef.current = true;
      startChunkRecorder();
      setIsRecording(true);
      logger.debug("STT: Recording started");

      // VAD loop using requestAnimationFrame - AnalyserNode stays connected to stream
      // across recorder restarts, so silence detection continues uninterrupted.
      const dataArray = new Float32Array(analyser.fftSize);
      const tick = (): void => {
        if (!activeRecordingRef.current) {
          return;
        }

        analyser.getFloatTimeDomainData(dataArray);
        let sum = 0;
        for (const s of dataArray) {
          sum += s * s;
        }
        const rms = Math.sqrt(sum / dataArray.length);
        const now = Date.now();
        const chunkAge = now - chunkStartTime.value;

        if (mediaRecorderRef.current?.state === "paused") {
          // Don't detect silence while paused
          silenceStartRef.current = null;
          silenceRafRef.current = requestAnimationFrame(tick);
          return;
        }

        if (!vadAvailable) {
          // No reliable level data: record as one chunk, never cycle on "silence"
          silenceRafRef.current = requestAnimationFrame(tick);
          return;
        }

        if (rms < SILENCE_THRESHOLD_RMS) {
          if (silenceStartRef.current === null) {
            silenceStartRef.current = now;
          }
          const silenceDuration = now - silenceStartRef.current;
          const shouldSeal =
            (silenceDuration >= SILENCE_DURATION_MS &&
              chunkAge >= CHUNK_SEAL_THRESHOLD_MS) ||
            chunkAge >= MAX_CHUNK_MS;

          if (shouldSeal && mediaRecorderRef.current?.state === "recording") {
            logger.debug("STT: Silence detected, cycling recorder for chunk", {
              silenceDuration,
              chunkAge,
            });
            // Stop current recorder - onstop will seal chunk and start a new recorder
            mediaRecorderRef.current.stop();
          }
        } else {
          silenceStartRef.current = null;
        }

        silenceRafRef.current = requestAnimationFrame(tick);
      };

      silenceRafRef.current = requestAnimationFrame(tick);
    } catch (err) {
      const errorMsg =
        err instanceof DOMException || err instanceof Error
          ? getMicrophoneErrorMessage(err.name, t, {
              errorMessage: err.message,
            })
          : t("hooks.stt.failed-to-start");
      const errorName =
        err instanceof DOMException || err instanceof Error ? err.name : null;
      logger.error("STT: Failed to start recording", {
        error: parseError(err).message,
        errorName,
      });
      setError(errorMsg);
      onError?.(errorMsg, { errorName, alreadyLogged: true });
      cleanup();
    }
  }, [logger, t, onError, cleanup, processRecording, sealCurrentChunk]);

  const stopRecording = useCallback((): void => {
    logger.debug("STT: Stop recording called");
    if (mediaRecorderRef.current && isRecording) {
      // Signal final stop before calling stop() so onstop routes to processRecording
      activeRecordingRef.current = false;
      mediaRecorderRef.current.stop();
      setIsProcessing(true);
      setIsRecording(false);
      setIsPaused(false);
    }
  }, [isRecording, logger]);

  /**
   * Stop recording and return raw audio blob without transcribing
   * Used for direct audio submission to ai-stream
   */
  const stopRecordingAndGetBlob =
    useCallback(async (): Promise<DirectRecordingResult | null> => {
      logger.debug("STT: Stop recording and get blob called");

      if (!mediaRecorderRef.current || !isRecording) {
        logger.warn("STT: Cannot get blob - not recording");
        return null;
      }

      return new Promise((resolve) => {
        const mediaRecorder = mediaRecorderRef.current;
        if (!mediaRecorder) {
          resolve(null);
          return;
        }

        // Override the onstop handler for blob extraction
        mediaRecorder.onstop = (): void => {
          logger.debug("STT: Recording stopped for blob extraction", {
            chunksCount: audioChunksRef.current.length,
          });

          // Create audio blob from chunks
          const mimeType = mediaRecorder.mimeType || "audio/webm";
          const audioBlob = new Blob(audioChunksRef.current, {
            type: mimeType,
          });

          // Create File object with correct extension for the actual container
          const blobExt = mimeType.includes("ogg")
            ? "ogg"
            : mimeType.includes("mp4") || mimeType.includes("mpeg")
              ? "mp4"
              : "webm";
          const audioFile = new File([audioBlob], `recording.${blobExt}`, {
            type: mimeType,
          });

          logger.debug("STT: Audio file created", {
            size: audioFile.size,
            type: audioFile.type,
          });

          // Cleanup without processing
          if (streamRef.current) {
            streamRef.current.getTracks().forEach((track) => track.stop());
            streamRef.current = null;
            setActiveStream(null);
          }
          audioChunksRef.current = [];
          mediaRecorderRef.current = null;

          setIsRecording(false);
          setIsPaused(false);

          // Note: Don't restore handler since we nullified mediaRecorderRef

          resolve(
            finishDirectRecording(audioFile, () => {
              const message = t("hooks.stt.audio-too-short");
              setError(message);
              onError?.(message);
            }),
          );
        };

        // Stop recording to trigger onstop
        mediaRecorder.stop();
      });
    }, [isRecording, logger, onError, t]);

  const pauseRecording = useCallback((): void => {
    logger.debug("STT: Pause recording called");
    if (mediaRecorderRef.current && isRecording && !isPaused) {
      mediaRecorderRef.current.pause();
      setIsPaused(true);
    }
  }, [isRecording, isPaused, logger]);

  const resumeRecording = useCallback((): void => {
    logger.debug("STT: Resume recording called");
    if (mediaRecorderRef.current && isRecording && isPaused) {
      mediaRecorderRef.current.resume();
      setIsPaused(false);
    }
  }, [isRecording, isPaused, logger]);

  const togglePause = useCallback((): void => {
    if (isPaused) {
      resumeRecording();
    } else {
      pauseRecording();
    }
  }, [isPaused, pauseRecording, resumeRecording]);

  /**
   * Cancel recording and discard all audio data (including any saved retry file)
   * Does not trigger transcription or any processing
   */
  const cancelRecording = useCallback((): void => {
    logger.debug("STT: Cancel recording called");

    // Override onstop to prevent processing
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.onstop = (): void => {
        logger.debug("STT: Recording cancelled - discarding audio");
      };
    }

    // Discard saved audio too
    savedAudioFilesRef.current = null;
    setHasSavedAudio(false);

    // Clean up everything
    cleanup();
    setIsRecording(false);
    setIsPaused(false);
    setError(null);
  }, [cleanup, logger]);

  const toggleRecording = useCallback(async (): Promise<void> => {
    if (isRecording) {
      stopRecording();
    } else {
      await startRecording();
    }
  }, [isRecording, startRecording, stopRecording]);

  const clearError = useCallback((): void => {
    setError(null);
  }, []);

  return {
    isRecording,
    isPaused,
    isProcessing,
    startRecording,
    stopRecording,
    stopRecordingAndGetBlob,
    cancelRecording,
    pauseRecording,
    resumeRecording,
    toggleRecording,
    togglePause,
    error: typeof error === "string" ? error : (error?.needsCredits ?? null),
    creditRecovery:
      error !== null && typeof error !== "string"
        ? user.isPublic
          ? "guest"
          : "member"
        : undefined,
    transcript,
    stream: activeStream,
    clearError,
    hasSavedAudio,
    retryTranscription,
    downloadSavedAudio,
  };
}
