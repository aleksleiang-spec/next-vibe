/** A cloned voice ready for one TTS request. */
export interface VoiceForSynthesis {
  id: string;
  name: string;
  /** Reference clip as a data: URI (OpenRouter input_references). */
  referenceAudio: string;
  /** Words spoken in the clip, when the owner gave them. */
  transcript: string | null;
}
