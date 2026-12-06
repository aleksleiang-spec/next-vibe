import type { CommercialUseInfo } from "next-vibe/agent/models/commercial-use/enum";
import type { ApiProvider } from "next-vibe/agent/models/models";
import type {
  ContentLevelValue,
  IntelligenceLevelValue,
} from "next-vibe/agent/skills/enum";
import type { IconKey } from "next-vibe/unified-ui/widgets/form-fields/icon-field/icons";

export interface StudioModel {
  id: string;
  name: string;
  /** Locale-less canonical path when this model has a public detail page. */
  detailPath: string | null;
  content: typeof ContentLevelValue;
  rate: number;
  isTokenPriced: boolean;
  requiresImage: boolean;
  /** Takes an input image (edit / image-to-video); offered in the image Edit mode. */
  acceptsImage: boolean;
  providerRate: number;
  /** Provider of the voice or transcription route; null for other kinds. */
  providerApi: ApiProvider | null;
  /** Omitted when unknown; restricted/unclear models get a label in the picker. */
  commercialUse?: CommercialUseInfo;
  /** Picker data from the catalog: icon, maker, quality tier, fast tag. */
  icon: IconKey;
  provider: string;
  intelligence: typeof IntelligenceLevelValue;
  fast: boolean;
  /** YYYY-MM-DD the model joined the catalog (model changelog), else null. */
  addedAt: string | null;
  /** Speech only: voice facets for the picker filters. */
  voice?: StudioVoice;
}

export interface StudioVoice {
  gender: "male" | "female" | "neutral" | null;
  /** Base language the voice was recorded in (e.g. "de"), when known */
  nativeLanguage: string | null;
  /** Base languages this voice can read, from the TTS language rules */
  languages: string[];
  /** Model family the voice belongs to, e.g. "ElevenLabs v3" */
  family: string;
}
