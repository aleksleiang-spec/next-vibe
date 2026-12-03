import { expect, it } from "bun:test";
import { zodSchemaToJsonSchema } from "next-vibe/core/definition/endpoint-to-metadata";
import { toolInputToJsonSchema } from "next-vibe/platforms/ai/tool-json-schema";

import { CreditGrantReason } from "../enum";
import { grantReviewInputSchema } from "./action";
import definitions from "./definition";

it("accepts numeric credit amounts and decimal digit strings in the grant request", () => {
  const request = {
    targetUserId: "123e4567-e89b-12d3-a456-426614174000",
    reason: CreditGrantReason.TESTER,
  };

  for (const amount of [137, "137", "00137"]) {
    expect(
      definitions.POST.requestSchema.safeParse({ ...request, amount }),
    ).toMatchObject({ success: true, data: { amount: 137 } });
  }

  for (const amount of [
    "1e3",
    "0x10",
    "1.0",
    "1.5",
    "+137",
    " 137 ",
    "",
    true,
    [137],
    0,
    -1,
    1.5,
    "10000000000",
  ]) {
    expect(
      definitions.POST.requestSchema.safeParse({ ...request, amount }).success,
    ).toBe(false);
  }
});

it("publishes integer bounds and decimal string syntax in tool metadata", () => {
  for (const convert of [zodSchemaToJsonSchema, toolInputToJsonSchema]) {
    expect(convert(definitions.POST.requestSchema)).toMatchObject({
      properties: {
        amount: {
          anyOf: [
            {
              type: "integer",
              exclusiveMinimum: 0,
              maximum: 9_999_999_999,
            },
            { type: "string", pattern: "^[0-9]+$" },
          ],
        },
      },
    });
  }
});

it("validates the short grant band and exact typed digits separately from the legacy request", () => {
  for (const amount of ["1", "000137", "10000"]) {
    const input = { amount, reason: CreditGrantReason.FEEDBACK };
    expect(grantReviewInputSchema.safeParse(input).data).toEqual(input);
  }
  for (const amount of ["", "0", "2.5", "1e3", "10001", " 100 "]) {
    expect(grantReviewInputSchema.safeParse({ amount, reason: CreditGrantReason.FEEDBACK }).success).toBe(false);
  }
});
