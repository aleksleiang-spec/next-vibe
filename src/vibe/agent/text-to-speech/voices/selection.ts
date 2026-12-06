/**
 * Voice selection helpers shared by the skill and favorite editors.
 */

import { ModelSelectionType } from "../../skills/enum";
import type { VoiceModelSelection } from "../models";

/**
 * Picking another stock voice keeps the cloned voice chosen next to it: the
 * stock voice is what everyone but the owner hears.
 */
export function keepClonedVoice(
  next: VoiceModelSelection | null,
  previous: VoiceModelSelection | null | undefined,
): VoiceModelSelection | null {
  if (
    next?.selectionType !== ModelSelectionType.MANUAL ||
    previous?.selectionType !== ModelSelectionType.MANUAL ||
    !previous.customVoiceId ||
    next.customVoiceId
  ) {
    return next;
  }
  return { ...next, customVoiceId: previous.customVoiceId };
}
