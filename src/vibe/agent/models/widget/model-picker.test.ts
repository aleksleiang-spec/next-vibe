import { describe, expect, test } from "bun:test";

import { ContentLevel, IntelligenceLevel } from "../../skills/enum";
import { ModelPickerGroup } from "../enum";
import {
  CONTENT_GROUP_ORDER,
  type ModelPickerItem,
  resolveModelPickerGroup,
} from "./model-picker";

function item(
  id: string,
  content: ModelPickerItem["content"],
  family?: string,
): ModelPickerItem {
  return {
    id,
    name: id,
    icon: "sparkles",
    provider: "openAI",
    content,
    intelligence: IntelligenceLevel.SMART,
    fast: false,
    addedAt: null,
    price: 1,
    priceLabel: "1",
    voice: family
      ? { gender: null, nativeLanguage: null, languages: ["en"], family }
      : undefined,
  };
}

describe("ModelPicker grouping", () => {
  test("filter-level groups lead with uncensored, then open, then mainstream", () => {
    expect([...CONTENT_GROUP_ORDER]).toEqual([
      ContentLevel.UNCENSORED,
      ContentLevel.OPEN,
      ContentLevel.MAINSTREAM,
    ]);
  });

  test("filter level is the default whenever the list has more than one tier", () => {
    const models = [
      item("a", ContentLevel.MAINSTREAM),
      item("b", ContentLevel.UNCENSORED),
    ];
    expect(resolveModelPickerGroup(models, ModelPickerGroup.CONTENT)).toBe(
      ModelPickerGroup.CONTENT,
    );
    const voices = [
      item("v1", ContentLevel.MAINSTREAM, "ElevenLabs v3"),
      item("v2", ContentLevel.OPEN, "MAI-Voice"),
    ];
    expect(resolveModelPickerGroup(voices, ModelPickerGroup.CONTENT)).toBe(
      ModelPickerGroup.CONTENT,
    );
  });

  test("voices on a single tier fall back to voice family, other lists to none", () => {
    const voices = [
      item("v1", ContentLevel.MAINSTREAM, "ElevenLabs v3"),
      item("v2", ContentLevel.MAINSTREAM, "MAI-Voice"),
    ];
    expect(resolveModelPickerGroup(voices, ModelPickerGroup.CONTENT)).toBe(
      ModelPickerGroup.FAMILY,
    );
    const models = [
      item("a", ContentLevel.OPEN),
      item("b", ContentLevel.OPEN),
    ];
    expect(resolveModelPickerGroup(models, ModelPickerGroup.CONTENT)).toBe(
      ModelPickerGroup.NONE,
    );
  });
});
