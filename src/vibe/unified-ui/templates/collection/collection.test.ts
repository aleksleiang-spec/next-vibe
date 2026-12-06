import { permissionsRegistry } from "next-vibe/core/permissions/registry";
import type {
  UiActionEvaluation,
  UiActionRequest,
} from "next-vibe/core/definition/ui-action-result";
import type { JwtPrivatePayloadType } from "next-vibe/identity/auth/types";
import { UserRole } from "next-vibe/identity/roles/enum";
import { Platform } from "next-vibe/platforms/platforms";
import type { CacheKeyRequestData } from "next-vibe/unified-ui/hooks/query-key-builder";
import { describe, expect, it } from "vitest";

import { billCollectionDestination } from "@/payment/bill/list/collection";
import billList from "@/payment/bill/list/definition";
import billRecord from "@/payment/bill/[billId]/get/definition";
import { PaymentProvider, PaymentStatus, CheckoutMode } from "@/payment/enum";
import {
  paymentCollectionDestination,
  paymentCollectionScope,
} from "@/payment/processor/collection-model";
import processor from "@/payment/processor/definition";
import { canStartStripeRefund } from "@/payment/refund/eligibility";
import { userCollectionDestination } from "@/users/list/collection";
import users from "@/users/list/definition";
import { GET as userRecord } from "@/users/view/definition";

import {
  collectionAmounts,
  collectionExport,
  collectionRecordKey,
  collectionSelectionScope,
  currentCollectionExport,
  eligibleCollectionBulkAction,
  toggleCollectionSelection,
} from "./model";
import { formatCollectionAmount } from "./workspace";

const personA = "22cca261-5789-4d02-aa9c-26d1b6b986af";
const personB = "9dcfcdaa-6f32-4ea7-8180-4d662aaef27f";
const transactionId = "456e7890-e89b-42d3-a456-426614174000";
const customer: JwtPrivatePayloadType = {
  isPublic: false,
  id: personA,
  leadId: "5484c849-b20e-4dde-8971-ef0da51059b6",
  roles: [UserRole.CUSTOMER],
};
const admin: JwtPrivatePayloadType = { ...customer, roles: [UserRole.ADMIN] };

describe("collection workspace", () => {
  it("scopes selection to the authorized page, independent of display and export options", () => {
    const initial = collectionSelectionScope("scope", {});
    expect(
      collectionSelectionScope("scope", {
        page: 1,
        search: "",
        columns: ["id"],
        export: true,
      }),
    ).toBe(initial);
    expect(collectionSelectionScope("another-scope", {})).not.toBe(initial);
    expect(collectionSelectionScope("scope", { page: 2 })).not.toBe(initial);
    expect(collectionSelectionScope("scope", { search: "samira" })).not.toBe(
      initial,
    );
    expect(
      collectionSelectionScope("scope", {
        sort: { column: "date", direction: "desc" },
      }),
    ).not.toBe(initial);
  });

  it("adds exact decimals per currency and keeps full record identity in selection", () => {
    const payment = { recordOf: "payment", id: transactionId };
    const bill = { recordOf: "bill", id: transactionId };
    let selected = toggleCollectionSelection(new Set(), payment);
    selected = toggleCollectionSelection(selected, bill);
    selected = toggleCollectionSelection(selected, payment);
    expect([...selected]).toEqual([collectionRecordKey(bill)]);

    expect(
      collectionAmounts([
        { currency: "USD", amount: "0.10" },
        { currency: "EUR", amount: "9007199254740992.01" },
        { currency: "USD", amount: "0.20" },
        { currency: "EUR", amount: "-0.0001" },
      ]),
    ).toEqual([
      { currency: "EUR", amount: "9007199254740992.0099" },
      { currency: "USD", amount: "0.30" },
    ]);
  });

  it("exports the authorized rows, matches the exact filters and keeps denomination", () => {
    const input = processor.GET.requestSchema.parse({
      userId: personA,
      from: "2026-11-01",
    });
    const filters = paymentCollectionScope(input);
    const query = { export: true, columns: ["id", "amount"] };
    const result = collectionExport(
      [
        {
          key: transactionId,
          cells: { id: transactionId, amount: "10.25", currency: "EUR" },
        },
        {
          key: personB,
          cells: { id: personB, amount: "0.30", currency: "USD" },
        },
      ],
      ["id", "amount", "currency"],
      query,
      {
        filters,
        currency: "per-row",
        timezone: "UTC",
      },
    );
    expect(result?.csv).toContain(
      `id,amount,currency\r\n${transactionId},10.25,EUR\r\n${personB},0.30,USD`,
    );
    expect(currentCollectionExport(result, query, filters)).toBe(result);
    expect(
      currentCollectionExport(result, { ...query, columns: ["id"] }, filters),
    ).toBeUndefined();
    expect(
      currentCollectionExport(
        result,
        query,
        paymentCollectionScope({ ...input, userId: personB }),
      ),
    ).toBeUndefined();
  });

  it("keeps existing users-list cache callers valid", () => {
    const cacheFields: CacheKeyRequestData<typeof users.GET> = {
      payer: undefined,
    };
    expect(
      users.GET.requestSchema.parse(cacheFields).collection,
    ).toBeUndefined();
  });

  it("declares the collection options as a read cache key", () => {
    for (const endpoint of [users.GET, processor.GET, billList.GET]) {
      expect(endpoint.fields.children.collection.includeInCacheKey).toBe(true);
    }
  });

  it("keeps the normal authorization and exact record destinations", () => {
    for (const endpoint of [
      processor.GET,
      users.GET,
      userRecord,
      billList.GET,
      billRecord.GET,
    ]) {
      expect(
        permissionsRegistry.validateEndpointAccess(
          endpoint,
          customer,
          Platform.NEXT_API,
        ).allowed,
      ).toBe(false);
      expect(
        permissionsRegistry.validateEndpointAccess(
          endpoint,
          admin,
          Platform.NEXT_API,
        ).allowed,
      ).toBe(true);
    }
    const input = processor.GET.requestSchema.parse({
      from: "2026-11-01",
      to: "2026-11-23",
      status: PaymentStatus.SUCCEEDED,
      collection: { export: true },
      page: 2,
    });
    expect(
      processor.GET.requestSchema.parse(
        paymentCollectionDestination(input, {
          id: transactionId,
          userId: personB,
          currency: "EUR",
        }),
      ),
    ).toMatchObject({
      transactionId,
      userId: personB,
      currency: "EUR",
      from: input.from,
      to: input.to,
      status: input.status,
      page: 1,
    });
    expect(
      userRecord.requestSchema.parse(
        userCollectionDestination({ id: personB }),
      ),
    ).toMatchObject({ userId: personB });
    expect(billCollectionDestination({ id: transactionId })).toEqual({
      billId: transactionId,
    });
  });

  it("requires the server decision for the current selection and refund subject", () => {
    const record = { recordOf: "payment", id: transactionId };
    const request: UiActionRequest = {
      action: { method: "POST", path: ["payment", "refund"] },
      selection: {
        scope: { kind: "platform", instanceId: "atlas" },
        records: [record],
        requestRevision: "selection-1",
      },
    };
    const allowed: UiActionEvaluation = {
      ...request,
      version: 1,
      outcome: { status: "eligible", quoteId: "quote-1", effects: [] },
    };
    expect(eligibleCollectionBulkAction([record], request, allowed)).toBe(true);
    expect(
      eligibleCollectionBulkAction([record], request, {
        ...allowed,
        outcome: { status: "ineligible", reason: "refunded" },
      }),
    ).toBe(false);
    expect(
      eligibleCollectionBulkAction(
        [{ ...record, id: personB }],
        request,
        allowed,
      ),
    ).toBe(false);
    expect(
      eligibleCollectionBulkAction(
        [record],
        {
          ...request,
          selection: { ...request.selection, requestRevision: "selection-2" },
        },
        allowed,
      ),
    ).toBe(false);
    expect(
      canStartStripeRefund({
        provider: PaymentProvider.STRIPE,
        status: PaymentStatus.REFUNDED,
        mode: CheckoutMode.PAYMENT,
        amount: "12.50",
        providerPaymentIntentId: "pi_reference",
        providerSessionId: null,
      }),
    ).toBe(false);
  });

  it("trims trailing zeros past two decimals while preserving exact sub-cent amounts", () => {
    expect(
      formatCollectionAmount({ currency: "EUR", amount: "297.5000" }, "en-US"),
    ).toBe("EUR\u00a0297.50");
    expect(
      formatCollectionAmount({ currency: "EUR", amount: "0.0099" }, "en-US"),
    ).toBe("EUR\u00a00.0099");
  });
});
