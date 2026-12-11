import type { EndpointLogger } from "../../../logger/types";

export function getUserAgent(): string {
  return navigator.userAgent;
}

/** Touch points the browser reports (iOS "desktop mode" sends a Mac UA). */
export function getMaxTouchPoints(): number {
  return navigator.maxTouchPoints;
}

export function getLanguage(): string {
  return navigator.language;
}

/**
 * Microphone stream or null. Every failure is reported with the rejection
 * name (permission denied vs no device vs mic busy vs insecure context).
 */
export async function getMicrophoneStream(
  logger: EndpointLogger,
): Promise<MediaStream | null> {
  const result = await requestMicrophoneStream();
  if (!result.stream) {
    logger.warn("[media] getMicrophoneStream failed", {
      platform: "web",
      errorName: result.errorName,
      errorMessage: result.errorMessage,
      permissionDenied: result.errorName === "NotAllowedError",
      noDevice: result.errorName === "NotFoundError",
      deviceBusy: result.errorName === "NotReadableError",
      isSecureContext: globalThis.isSecureContext,
    });
  }
  return result.stream;
}

export interface MicrophoneRequestResult {
  stream: MediaStream | null;
  /** getUserMedia rejection name: NotAllowedError, NotFoundError, NotReadableError, ... */
  errorName: string | null;
  errorMessage: string | null;
  /**
   * `navigator.userActivation.isActive` at the moment getUserMedia was called.
   * false = no transient user gesture, which some browsers (Firefox Android)
   * answer with NotAllowedError without ever showing a prompt. null = the
   * browser has no User Activation API.
   */
  userActivationActive: boolean | null;
}

/**
 * Like getMicrophoneStream, but keeps WHY it failed so the caller can show the
 * right message (permission denied vs no device vs mic busy) and log it.
 */
export async function requestMicrophoneStream(): Promise<MicrophoneRequestResult> {
  const userActivationActive = navigator.userActivation?.isActive ?? null;
  if (!navigator.mediaDevices?.getUserMedia) {
    // Insecure context (http) or an old browser: the API is simply absent.
    return {
      stream: null,
      errorName: "NotSupportedError",
      errorMessage: "navigator.mediaDevices.getUserMedia unavailable",
      userActivationActive,
    };
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    return {
      stream,
      errorName: null,
      errorMessage: null,
      userActivationActive,
    };
  } catch (err) {
    return {
      stream: null,
      errorName: err instanceof Error ? err.name : "UnknownError",
      errorMessage: err instanceof Error ? err.message : String(err),
      userActivationActive,
    };
  }
}

export interface MicrophoneDiagnostics {
  /** Permissions API state for "microphone"; null where the query is unsupported (Firefox, older Safari). */
  permissionState: PermissionState | null;
  /** audioinput devices the browser lists; null when enumerateDevices is unavailable. */
  audioInputCount: number | null;
  isSecureContext: boolean;
  hasMediaDevices: boolean;
  isEmbeddedDocument: boolean;
  microphoneAllowedByPolicy: boolean | null;
  labelledAudioInputCount: number | null;
}

/** Microphone environment snapshot - never prompts the user. */
export async function getMicrophoneDiagnostics(): Promise<MicrophoneDiagnostics> {
  const hasMediaDevices = !!navigator.mediaDevices;
  let permissionState: PermissionState | null = null;
  try {
    const status = await navigator.permissions?.query({ name: "microphone" });
    permissionState = status?.state ?? null;
  } catch {
    permissionState = null;
  }
  let audioInputCount: number | null = null;
  let labelledAudioInputCount: number | null = null;
  try {
    const devices = await navigator.mediaDevices?.enumerateDevices();
    if (devices) {
      const inputs = devices.filter((device) => device.kind === "audioinput");
      audioInputCount = inputs.length;
      labelledAudioInputCount = inputs.filter(
        (device) => device.label !== "",
      ).length;
    }
  } catch {
    // Some browsers deny enumeration after a permission refusal.
  }
  let microphoneAllowedByPolicy: boolean | null = null;
  try {
    const policy =
      "permissionsPolicy" in document
        ? document.permissionsPolicy
        : "featurePolicy" in document
          ? document.featurePolicy
          : null;
    if (
      policy &&
      typeof policy === "object" &&
      "allowsFeature" in policy &&
      typeof policy.allowsFeature === "function"
    ) {
      microphoneAllowedByPolicy = policy.allowsFeature("microphone") === true;
    }
  } catch {
    // The policy API is absent or blocked in this browsing context.
  }
  return {
    permissionState,
    audioInputCount,
    isSecureContext: globalThis.isSecureContext,
    hasMediaDevices,
    isEmbeddedDocument: window.top !== window,
    microphoneAllowedByPolicy,
    labelledAudioInputCount,
  };
}

export function getGeolocation(): Promise<GeolocationCoordinates | null> {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve(null);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve(pos.coords),
      () => resolve(null),
    );
  });
}

/** Browser connectivity flag (false = the OS/browser reports offline). */
export function isOnline(): boolean {
  return navigator.onLine;
}

/**
 * Transient / sticky user activation (null when the browser has no
 * UserActivation API). Explains autoplay and permission rejections.
 */
export function getUserActivation(): {
  isActive: boolean | null;
  hasBeenActive: boolean | null;
} {
  return {
    isActive: navigator.userActivation?.isActive ?? null,
    hasBeenActive: navigator.userActivation?.hasBeenActive ?? null,
  };
}

export interface NetworkConnectionInfo {
  /** "wifi", "cellular", "ethernet"... */
  type: string | null;
  /** "slow-2g" .. "4g" (measured, not the radio type). */
  effectiveType: string | null;
  rttMs: number | null;
  downlinkMbps: number | null;
  saveData: boolean | null;
}

/**
 * Network Information API (Chromium; null fields elsewhere). Explains a
 * request that died on a weak or switching link.
 */
export function getNetworkConnection(): NetworkConnectionInfo {
  const empty: NetworkConnectionInfo = {
    type: null,
    effectiveType: null,
    rttMs: null,
    downlinkMbps: null,
    saveData: null,
  };
  if (typeof navigator === "undefined" || !("connection" in navigator)) {
    return empty;
  }
  const connection = navigator.connection;
  if (typeof connection !== "object" || connection === null) {
    return empty;
  }
  return {
    type:
      "type" in connection && typeof connection.type === "string"
        ? connection.type
        : null,
    effectiveType:
      "effectiveType" in connection &&
      typeof connection.effectiveType === "string"
        ? connection.effectiveType
        : null,
    rttMs:
      "rtt" in connection && typeof connection.rtt === "number"
        ? connection.rtt
        : null,
    downlinkMbps:
      "downlink" in connection && typeof connection.downlink === "number"
        ? connection.downlink
        : null,
    saveData:
      "saveData" in connection && typeof connection.saveData === "boolean"
        ? connection.saveData
        : null,
  };
}
