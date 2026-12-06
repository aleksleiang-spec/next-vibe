/**
 * Audio playback failure classification for TTS players.
 *
 * Two failure channels exist and both used to be swallowed:
 *  - `audio.play()` rejects (DOMException): NotAllowedError = autoplay policy
 *    (no recent user gesture), AbortError = interrupted by pause()/new src,
 *    NotSupportedError = the source cannot be decoded/played.
 *  - the element fires `error` with `audio.error.code` (MediaError):
 *    1 ABORTED, 2 NETWORK, 3 DECODE, 4 SRC_NOT_SUPPORTED.
 */

import { resourceTiming } from "../../logger/resource-diagnostics";

/** 10 ms of silence, played inside the click to unlock the shared player. */
export const SILENT_WAV_DATA_URI =
  "data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==";

export type AudioFailureKind =
  | "autoplay-policy"
  | "interrupted"
  | "network"
  | "decode"
  | "unsupported-source"
  | "aborted"
  | "unknown";

const MEDIA_ERROR_KIND: Record<number, AudioFailureKind> = {
  1: "aborted",
  2: "network",
  3: "decode",
  4: "unsupported-source",
};

/** Kind of an HTMLMediaElement `error` event, from `audio.error.code`. */
export function classifyMediaError(code: number | null): AudioFailureKind {
  return code === null ? "unknown" : (MEDIA_ERROR_KIND[code] ?? "unknown");
}

/**
 * True only for the AbortError our own stop()/pause() teardown causes: the
 * caller marked the playback as stopped by us AND the rejection is an
 * AbortError. Any other rejection (or an AbortError we did not cause, e.g.
 * the browser interrupting playback) must still be logged.
 */
export function isOwnTeardownAbort(
  error: Error | null,
  stoppedByUs: boolean,
): boolean {
  return stoppedByUs && error instanceof Error && error.name === "AbortError";
}

/** Kind of an `audio.play()` rejection. */
export function classifyPlayRejection(
  error: Error | string | null,
): AudioFailureKind {
  const name = error instanceof Error ? error.name : "";
  const message = error instanceof Error ? error.message : String(error);
  if (
    name === "NotAllowedError" ||
    /user (?:gesture|didn't interact|interact)/i.test(message)
  ) {
    return "autoplay-policy";
  }
  if (name === "AbortError" || /interrupted/i.test(message)) {
    return "interrupted";
  }
  if (name === "NotSupportedError" || /no supported source/i.test(message)) {
    return "unsupported-source";
  }
  return "unknown";
}

/** Inspect only enough base64 for container signatures. Never retain the bytes. */
function inlineAudioPayloadKind(base64Prefix: string): string {
  if (!base64Prefix) {
    return "empty";
  }
  let prefix: string;
  try {
    prefix = atob(base64Prefix);
  } catch {
    return "unreadable-prefix";
  }
  if (prefix.startsWith("ID3")) {
    return "id3";
  }
  const firstByte = prefix.charCodeAt(0);
  const secondByte = prefix.charCodeAt(1);
  if (firstByte === 0xff && (secondByte & 0xe0) === 0xe0) {
    return "mpeg-sync";
  }
  if (prefix.startsWith("RIFF") && prefix.slice(8, 12) === "WAVE") {
    return "wave";
  }
  if (prefix.startsWith("OggS")) {
    return "ogg";
  }
  if (prefix.startsWith("fLaC")) {
    return "flac";
  }
  if (prefix.slice(4, 8) === "ftyp") {
    return "mp4";
  }
  const leading = prefix.trimStart()[0];
  if (leading === "<") {
    return "markup";
  }
  return leading === "{" || leading === "[" ? "json-like" : "unrecognized";
}

/**
 * What the player was handed, safe to log: the data URI header (never the
 * base64 payload) or the URL path (never the query, which may carry tokens),
 * plus whether this browser claims it can decode the declared format.
 */
export function describeAudioSource(
  audio: Pick<HTMLAudioElement, "canPlayType" | "currentSrc" | "src">,
  audioData: string,
  observedSource = audio.currentSrc || audio.src,
): {
  audioDataLength: number;
  srcPrefix: string;
  declaredMime: string | null;
  inlinePayloadKind: string | null;
  canPlayDeclared: string | null;
  canPlayMpeg: string;
  browserTransportDetail?: {
    audioResource: ReturnType<typeof resourceTiming>;
  };
} {
  let srcPrefix = "";
  let declaredMime: string | null = null;
  let inlinePayloadKind: string | null = null;
  let audioResource: ReturnType<typeof resourceTiming> | undefined;
  if (audioData.startsWith("data:")) {
    const comma = audioData.indexOf(",");
    const header = comma === -1 ? "" : audioData.slice(5, comma);
    const mime = header.split(";")[0];
    const hasBase64Header = /;base64$/i.test(header);
    inlinePayloadKind = hasBase64Header
      ? inlineAudioPayloadKind(audioData.slice(comma + 1, comma + 25))
      : "no-base64-header";
    declaredMime =
      mime && /^audio\/[a-z0-9][a-z0-9.+-]{0,40}$/i.test(mime)
        ? mime.toLowerCase()
        : null;
    srcPrefix = declaredMime
      ? `data:${declaredMime}${hasBase64Header ? ";base64" : ""},`
      : "data:";
  } else if (audioData.startsWith("blob:")) {
    srcPrefix = "blob:";
  } else if (audioData.length > 0) {
    const queryStart = audioData.search(/[?#]/);
    srcPrefix = (
      queryStart === -1 ? audioData : audioData.slice(0, queryStart)
    ).slice(0, 120);
    if (/^https?:\/\//i.test(observedSource)) {
      audioResource = resourceTiming(
        observedSource,
        undefined,
        typeof performance === "undefined" ? undefined : performance.now(),
      );
    }
  }
  return {
    audioDataLength: audioData.length,
    srcPrefix,
    declaredMime,
    inlinePayloadKind,
    canPlayDeclared: declaredMime ? audio.canPlayType(declaredMime) : null,
    canPlayMpeg: audio.canPlayType("audio/mpeg"),
    ...(audioResource && { browserTransportDetail: { audioResource } }),
  };
}

/** `audio.error` + element state, safe to log (no audio data, no URL query). */
export function describeAudioElement(audio: HTMLAudioElement): {
  mediaErrorCode: number | null;
  mediaErrorMessage: string | null;
  failureKind: AudioFailureKind;
  networkState: number;
  readyState: number;
  currentTime: number;
  duration: number | null;
  srcKind: "blob" | "data" | "http" | "none";
} {
  const code = audio.error?.code ?? null;
  const src = audio.currentSrc || audio.src || "";
  return {
    mediaErrorCode: code,
    mediaErrorMessage: audio.error?.message || null,
    failureKind: classifyMediaError(code),
    networkState: audio.networkState,
    readyState: audio.readyState,
    currentTime: audio.currentTime,
    duration: Number.isFinite(audio.duration) ? audio.duration : null,
    srcKind: src.startsWith("blob:")
      ? "blob"
      : src.startsWith("data:")
        ? "data"
        : src.length > 0
          ? "http"
          : "none",
  };
}
