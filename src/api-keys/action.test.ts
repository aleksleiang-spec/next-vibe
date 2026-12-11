import { expect, test } from "bun:test";

import {
  apiKeyCreateDraftSchema,
  apiKeyCreateReviewSchema,
  apiKeyRevokeReviewSchema,
} from "./action";

const revision = "00000000-0000-4000-8000-000000000001";
const id = "00000000-0000-4000-8000-000000000002";

test("keeps typed caps and validates a separate exact review value", () => {
  for (const cap of ["", "00001", "100000"]) {
    expect(apiKeyCreateDraftSchema.safeParse({ name: " Laptop ", cap, acceptProviderPolicies: true }).data)
      .toEqual({ name: " Laptop ", cap, acceptProviderPolicies: true });
  }
  for (const cap of ["2.5", "1.0", "1e2", "0x10", "0", "100001", " 12 ", "-12"]) {
    expect(apiKeyCreateDraftSchema.safeParse({ name: "Laptop", cap, acceptProviderPolicies: true }).success).toBe(false);
  }
  const input = { kind: "create", name: "Laptop", requestRevision: revision };
  expect(apiKeyCreateReviewSchema.safeParse({ ...input, monthlySpendLimit: "00001" }).data?.monthlySpendLimit).toBe(1);
  expect(apiKeyCreateReviewSchema.safeParse({ ...input, monthlySpendLimit: "1.0" }).success).toBe(false);
  expect(apiKeyCreateReviewSchema.safeParse(input).data?.monthlySpendLimit).toBeUndefined();
});

test("a key draft needs the provider policies accepted", () => {
  expect(apiKeyCreateDraftSchema.safeParse({ name: "Laptop", cap: "", acceptProviderPolicies: false }).success).toBe(false);
  expect(apiKeyCreateDraftSchema.safeParse({ name: "Laptop", cap: "" }).success).toBe(false);
});

test("a revoke evaluation accepts one specific UUID", () => {
  const input = { kind: "revoke", requestRevision: revision, id };
  expect(apiKeyRevokeReviewSchema.safeParse(input).success).toBe(true);
  expect(apiKeyRevokeReviewSchema.safeParse({ ...input, id: [id] }).success).toBe(false);
  expect(apiKeyRevokeReviewSchema.safeParse({ ...input, name: "Other key" }).success).toBe(false);
});
