/**
 * Voice cloning ("My voices"): limits, aliases and the consent text version.
 * Client-safe: the upload widget and the server check the same numbers.
 */

export const VOICES_ALIAS = "voices" as const;
export const VOICE_UPLOAD_ALIAS = "voice-upload" as const;
export const VOICE_UPDATE_ALIAS = "voice-update" as const;
export const VOICE_DELETE_ALIAS = "voice-delete" as const;
export const VOICE_BLOCK_ALIAS = "voice-block" as const;

/**
 * Version of the voice consent text. Bump it when the wording changes in
 * substance: everyone who agreed to an older version confirms again before
 * the next upload.
 */
export const VOICE_CONSENT_VERSION = 1;

/** Reference clip limits. Fish Audio clones best from 10 to 30 seconds. */
export const VOICE_SAMPLE_MIN_SECONDS = 5;
export const VOICE_SAMPLE_MAX_SECONDS = 90;
export const VOICE_SAMPLE_MAX_BYTES = 10 * 1024 * 1024;
/** Anything smaller cannot hold 5 seconds of audio in any accepted format. */
export const VOICE_SAMPLE_MIN_BYTES = 8 * 1024;

/** Saved voices per account. */
export const VOICES_PER_USER_MAX = 20;

export const VOICE_NAME_MAX_LENGTH = 60;
export const VOICE_TRANSCRIPT_MAX_LENGTH = 2000;

/** MIME types accepted for a reference clip (browsers report these). */
export const VOICE_SAMPLE_MIME_TYPES = [
  "audio/mpeg",
  "audio/mp3",
  "audio/wav",
  "audio/x-wav",
  "audio/wave",
  "audio/mp4",
  "audio/x-m4a",
  "audio/m4a",
  "audio/aac",
  "audio/ogg",
  "audio/opus",
  "audio/webm",
  "audio/flac",
  "audio/x-flac",
  // Bun reports webm/ogg recordings as video/*.
  "video/webm",
  "video/ogg",
] as const;

/** File input accept list. */
export const VOICE_SAMPLE_ACCEPT =
  ".mp3,.wav,.m4a,.aac,.ogg,.opus,.webm,.flac,audio/*";

export function isAcceptedVoiceSampleType(mimeType: string): boolean {
  const base = mimeType.split(";")[0]?.trim().toLowerCase() ?? "";
  return VOICE_SAMPLE_MIME_TYPES.some((type) => type === base);
}

/** File extension stored for a sample of this MIME type. */
export function voiceSampleExtension(mimeType: string): string {
  const base = mimeType.split(";")[0]?.trim().toLowerCase() ?? "";
  if (base === "audio/mpeg" || base === "audio/mp3") {
    return "mp3";
  }
  if (base.includes("wav") || base === "audio/wave") {
    return "wav";
  }
  if (base.includes("m4a") || base === "audio/mp4" || base === "audio/aac") {
    return "m4a";
  }
  if (base.includes("flac")) {
    return "flac";
  }
  if (base.includes("webm")) {
    return "webm";
  }
  return "ogg";
}
