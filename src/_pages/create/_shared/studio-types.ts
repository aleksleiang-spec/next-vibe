import type { CommercialUseInfo } from "next-vibe/agent/models/commercial-use/enum";
import type { ApiProvider } from "next-vibe/agent/models/models";
import type { ContentLevelValue } from "next-vibe/agent/skills/enum";

export interface StudioModel {
  id: string;
  name: string;
  /** Locale-less canonical path when this model has a public detail page. */
  detailPath: string | null;
  content: typeof ContentLevelValue;
  rate: number;
  isTokenPriced: boolean;
  requiresImage: boolean;
  providerRate: number;
  /** Provider of the voice or transcription route; null for other kinds. */
  providerApi: ApiProvider | null;
  /** Omitted when unknown; restricted/unclear models get a label in the picker. */
  commercialUse?: CommercialUseInfo;
}
