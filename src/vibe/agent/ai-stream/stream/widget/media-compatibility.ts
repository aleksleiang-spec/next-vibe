import type { JwtPayloadType } from "next-vibe/identity/auth/types";

import type { AgentEnvAvailability } from "../../../env-availability";
import { getModelPrice } from "../../../models/models";
import {
  ContentLevelDB,
  IntelligenceLevelDB,
  ModelSelectionType,
} from "../../../skills/enum";
import {
  type ChatModelOption,
  filterChatModels,
  getChatModelForUser,
} from "../../models";

type MediaInput = "image" | "audio" | "video";

export function getAttachmentMedia(
  attachments: readonly { type: string }[],
): MediaInput[] {
  return (["image", "audio", "video"] satisfies MediaInput[]).filter((media) =>
    attachments.some(({ type }) => type.toLowerCase().startsWith(`${media}/`)),
  );
}

// Plain text has no structured output intent. Recognize explicit commands and
// common direct requests. Leave open-ended discussions to the chat model.
const imageRequests = [
  /^\/image(?=\s+\S)/iu,
  /^(?:(?:can|could|would)\s+you\s+)?(?:please\s+)?(?:generate|create|draw|make|render)\s+(?:(?:me|us)\s+)?(?:an?\s+|the\s+)?(?:image|picture|illustration|photo|drawing)\b(?!\s+(?:prompt|description|caption|idea|file name)\b)/iu,
  /^(?:(?:bitte\s+)?(?:erstell[ee]?|generier[ee]?|zeichne|mach[ee]?)\s+)(?:mir\s+)?(?:bitte\s+)?(?:ein\s+|eine\s+|das\s+)?(?:bild|foto|zeichnung|illustration)\b/iu,
  /^(?:proszę\s+)?(?:wygeneruj|stwórz|narysuj|zrób)\s+(?:mi\s+)?(?:obraz(?:ek)?|ilustrację|zdjęcie|rysunek)(?=\s|[.,:!?]|$)/iu,
  /^(?:por favor,?\s+)?(?:genera|crea|dibuja|haz)\s+(?:una?\s+)?(?:imagen|ilustración|foto|dibujo)(?=\s|[.,:!?]|$)/iu,
  /^(?:génère|crée|dessine|fais)\s+(?:moi\s+)?(?:une?\s+)?(?:image|illustration|photo|dessin)(?=\s|[.,:!?]|$)/iu,
  /^(?:per favore,?\s+)?(?:genera|crea|disegna|fai)\s+(?:un[’']|un[oa]?\s+)?(?:immagine|illustrazione|foto|disegno)\b/iu,
  /^(?:prosím,?\s+)?(?:vygeneruj|vytvor|nakresli|sprav)\s+(?:mi\s+)?(?:obrázok|obraz|ilustráciu|fotku|fotografiu|kresbu)(?=\s|[.,:!?]|$)/iu,
  /^(?:(?:कृपया\s+)?(?:मेरे लिए\s+)?(?:(?:एक\s+)?(?:चित्र|तस्वीर|इमेज|फ़ोटो|फोटो))(?:\s+\S+){0,8}\s+(?:बनाओ|बनाएँ|बनाइए|बना दो|बना दें|तैयार करें))(?=\s|[।.,:!?]|$)/u,
];

export function requestsImage(content: string): boolean {
  const request = content.trimStart();
  return imageRequests.some((pattern) => pattern.test(request));
}

export function assessMediaRequest(params: {
  model: ChatModelOption | null;
  content: string;
  attachments: readonly { type: string }[];
  acceptedMedia: Record<MediaInput, boolean>;
  canUseImageTool: boolean;
}): {
  attachedMedia: MediaInput[];
  needsAttachmentSupport: boolean;
  canBridgeAttachments: boolean;
  needsImageOutput: boolean;
  canSend: boolean;
} {
  const { model, content, attachments, acceptedMedia, canUseImageTool } =
    params;
  const attachedMedia = getAttachmentMedia(attachments);
  const needsAttachmentSupport =
    !!model && attachedMedia.some((media) => !model.inputs.includes(media));
  const canBridgeAttachments = attachedMedia.every(
    (media) => acceptedMedia[media],
  );
  const needsImageOutput =
    !!model && !model.outputs.includes("image") && requestsImage(content);
  return {
    attachedMedia,
    needsAttachmentSupport,
    canBridgeAttachments,
    needsImageOutput,
    canSend: canBridgeAttachments && (!needsImageOutput || canUseImageTool),
  };
}

export function recommendMediaModel(params: {
  model: ChatModelOption;
  media: readonly MediaInput[];
  imageOutput: boolean;
  user: JwtPayloadType;
  availability: AgentEnvAvailability;
}): ChatModelOption | null {
  const { model, media, imageOutput, user, availability } = params;
  const contentRank = ContentLevelDB.indexOf(model.content);
  const intelligenceRank = IntelligenceLevelDB.indexOf(model.intelligence);
  const price = getModelPrice(model);

  const contentDistance = (candidate: ChatModelOption): number =>
    Math.abs(ContentLevelDB.indexOf(candidate.content) - contentRank);
  const intelligenceDistance = (candidate: ChatModelOption): number =>
    Math.abs(
      IntelligenceLevelDB.indexOf(candidate.intelligence) - intelligenceRank,
    );
  const priceDistance = (candidate: ChatModelOption): number =>
    Math.abs(getModelPrice(candidate) - price);

  return (
    filterChatModels(
      { selectionType: ModelSelectionType.FILTERS },
      user,
      availability,
    )
      .map(({ id }) => getChatModelForUser(id, user, availability))
      .filter(
        (candidate) =>
          candidate.id !== model.id &&
          (imageOutput
            ? candidate.outputs.includes("image")
            : candidate.outputs.includes("text")) &&
          media.every((input) => candidate.inputs.includes(input)),
      )
      .toSorted(
        (a, b) =>
          contentDistance(a) - contentDistance(b) ||
          intelligenceDistance(a) - intelligenceDistance(b) ||
          priceDistance(a) - priceDistance(b),
      )[0] ?? null
  );
}
