import { describe, expect, it } from "bun:test";
import { z } from "zod";

import { repairBlankOptionalFields } from "./blank-optional-repair";

const schema = z.object({
  prompt: z.string().min(1),
  inputMediaUrl: z.url().optional(),
  note: z.string().optional(),
});

describe("repairBlankOptionalFields", () => {
  it("drops a blank optional field the schema rejects (prod UZfXCgJZTHLTcRQ-)", () => {
    const result = repairBlankOptionalFields(
      { prompt: "a cat", inputMediaUrl: "" },
      schema,
    );
    expect(result.removed).toEqual(["inputMediaUrl"]);
    expect(result.data).toEqual({ prompt: "a cat" });
    expect(schema.safeParse(result.data).success).toBe(true);
  });

  it("keeps a blank value the field accepts", () => {
    const data = { prompt: "a cat", note: "" };
    const result = repairBlankOptionalFields(data, schema);
    expect(result.removed).toEqual([]);
    expect(result.data).toBe(data);
  });

  it("keeps a blank required field so its validation error stays", () => {
    const data = { prompt: "", inputMediaUrl: "" };
    const result = repairBlankOptionalFields(data, schema);
    expect(result.removed).toEqual(["inputMediaUrl"]);
    expect(result.data).toEqual({ prompt: "" });
    expect(schema.safeParse(result.data).success).toBe(false);
  });

  it("leaves a non-blank invalid value for the normal error", () => {
    const data = { prompt: "a cat", inputMediaUrl: "not a url" };
    const result = repairBlankOptionalFields(data, schema);
    expect(result.removed).toEqual([]);
    expect(result.data).toBe(data);
  });
});
