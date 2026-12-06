import type { EndpointLogger } from "../../../logger/types";

export function getUserAgent(): string {
  return "React Native";
}

/** Touch points the browser reports (iOS "desktop mode" sends a Mac UA). */
export function getMaxTouchPoints(): number {
  // Not a browser: no navigator touch points to report.
  return 0;
}

export function getLanguage(): string {
  return "en-US";
}

export async function getMicrophoneStream(
  logger: EndpointLogger,
): Promise<null> {
  logger.debug("[media] getMicrophoneStream unsupported", {
    platform: "native",
  });
  return null;
}

export async function requestMicrophoneStream(): Promise<{
  stream: null;
  errorName: string | null;
  errorMessage: string | null;
  userActivationActive: boolean | null;
}> {
  return {
    stream: null,
    errorName: "NotSupportedError",
    errorMessage: "microphone capture unavailable on this platform",
    userActivationActive: null,
  };
}

export async function getMicrophoneDiagnostics(): Promise<{
  permissionState: null;
  audioInputCount: number | null;
  isSecureContext: boolean;
  hasMediaDevices: boolean;
  isEmbeddedDocument: null;
  microphoneAllowedByPolicy: null;
  labelledAudioInputCount: null;
}> {
  return {
    permissionState: null,
    audioInputCount: null,
    isSecureContext: true,
    hasMediaDevices: false,
    isEmbeddedDocument: null,
    microphoneAllowedByPolicy: null,
    labelledAudioInputCount: null,
  };
}

export async function getGeolocation(): Promise<{
  latitude: number;
  longitude: number;
  accuracy: number;
} | null> {
  const Geolocation = await import("@react-native-community/geolocation");
  return new Promise((resolve) => {
    Geolocation.default.getCurrentPosition(
      (pos) => resolve(pos.coords),
      () => resolve(null),
    );
  });
}

export function isOnline(): boolean {
  return true;
}

/** No browser user-activation concept on this platform. */
export function getUserActivation(): {
  isActive: boolean | null;
  hasBeenActive: boolean | null;
} {
  return { isActive: null, hasBeenActive: null };
}

export interface NetworkConnectionInfo {
  type: string | null;
  effectiveType: string | null;
  rttMs: number | null;
  downlinkMbps: number | null;
  saveData: boolean | null;
}

/** No Network Information API on this platform. */
export function getNetworkConnection(): NetworkConnectionInfo {
  return {
    type: null,
    effectiveType: null,
    rttMs: null,
    downlinkMbps: null,
    saveData: null,
  };
}
